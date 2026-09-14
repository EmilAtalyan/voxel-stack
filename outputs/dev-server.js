const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const port = Number(process.env.PORT) || 4173;
const host = process.env.HOST || "127.0.0.1";
const rooms = new Map();
const clients = new Map();
const AVAILABLE_MODES = new Set(["classic", "relax", "tower"]);
const BOT_TICK_SCALE = Math.max(0.01, Math.min(1, Number(process.env.BOT_TICK_SCALE) || 1));
const BOT_COLS = 10;
const BOT_ROWS = 20;
const BOT_SHAPES = {
  I: [[1, 1, 1, 1]],
  J: [[1, 0, 0], [1, 1, 1]],
  L: [[0, 0, 1], [1, 1, 1]],
  O: [[1, 1], [1, 1]],
  S: [[0, 1, 1], [1, 1, 0]],
  T: [[0, 1, 0], [1, 1, 1]],
  Z: [[1, 1, 0], [0, 1, 1]]
};
const BOT_COLORS = {
  I: "#22d3ee", J: "#3b82f6", L: "#fb923c", O: "#facc15",
  S: "#34d399", T: "#a855f7", Z: "#fb7185"
};

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav"
};

function sendFile(filePath, response, method) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }
    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store, max-age=0",
      "Access-Control-Allow-Origin": "*"
    });
    response.end(method === "HEAD" ? undefined : data);
  });
}

const server = http.createServer((request, response) => {
  if (request.url.split("?")[0] === "/health") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    response.end(JSON.stringify({ ok: true, rooms: rooms.size }));
    return;
  }
  let urlPath;
  try {
    urlPath = decodeURIComponent(request.url.split("?")[0]);
  } catch (error) {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }
  if (urlPath === "/" || urlPath === "") urlPath = "/index.html";
  const filePath = path.resolve(root, `.${urlPath}`);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }
  sendFile(filePath, response, request.method);
});

server.on("upgrade", (request, socket) => {
  const pathname = request.url.split("?")[0];
  const key = request.headers["sec-websocket-key"];
  if (pathname !== "/online" || !key || request.headers.upgrade?.toLowerCase() !== "websocket") {
    socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
    socket.destroy();
    return;
  }
  const accept = crypto.createHash("sha1")
    .update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")
    .digest("base64");
  socket.write([
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Accept: ${accept}`,
    "\r\n"
  ].join("\r\n"));
  const client = { id: crypto.randomUUID(), socket, buffer: Buffer.alloc(0), roomCode: null };
  clients.set(socket, client);
  socket.setNoDelay(true);
  socket.on("data", (chunk) => consumeFrames(client, chunk));
  socket.on("close", () => disconnectClient(client));
  socket.on("end", () => disconnectClient(client));
  socket.on("error", () => disconnectClient(client));
});

function consumeFrames(client, chunk) {
  client.buffer = Buffer.concat([client.buffer, chunk]);
  while (client.buffer.length >= 2) {
    const first = client.buffer[0];
    const second = client.buffer[1];
    const opcode = first & 0x0f;
    const isFinal = Boolean(first & 0x80);
    const isMasked = Boolean(second & 0x80);
    let payloadLength = second & 0x7f;
    let offset = 2;
    if (!isFinal) return closeSocket(client, 1003, "Fragmented frames are not supported");
    if (payloadLength === 126) {
      if (client.buffer.length < 4) return;
      payloadLength = client.buffer.readUInt16BE(2);
      offset = 4;
    } else if (payloadLength === 127) {
      if (client.buffer.length < 10) return;
      const largeLength = client.buffer.readBigUInt64BE(2);
      if (largeLength > BigInt(1024 * 1024)) return closeSocket(client, 1009, "Message too large");
      payloadLength = Number(largeLength);
      offset = 10;
    }
    const frameLength = offset + (isMasked ? 4 : 0) + payloadLength;
    if (client.buffer.length < frameLength) return;
    if (!isMasked) return closeSocket(client, 1002, "Client frames must be masked");
    const mask = client.buffer.subarray(offset, offset + 4);
    const payload = Buffer.from(client.buffer.subarray(offset + 4, frameLength));
    for (let index = 0; index < payload.length; index += 1) payload[index] ^= mask[index % 4];
    client.buffer = client.buffer.subarray(frameLength);
    if (opcode === 0x8) {
      closeSocket(client, 1000, "Bye");
      return;
    }
    if (opcode === 0x9) {
      sendFrame(client.socket, payload, 0xA);
      continue;
    }
    if (opcode === 0x1) handleClientMessage(client, payload.toString("utf8"));
  }
}

function sendFrame(socket, payload, opcode = 0x1) {
  if (!socket || socket.destroyed || !socket.writable) return;
  const body = Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload));
  let header;
  if (body.length < 126) {
    header = Buffer.from([0x80 | opcode, body.length]);
  } else if (body.length <= 0xffff) {
    header = Buffer.alloc(4);
    header[0] = 0x80 | opcode;
    header[1] = 126;
    header.writeUInt16BE(body.length, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x80 | opcode;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(body.length), 2);
  }
  socket.write(Buffer.concat([header, body]));
}

function closeSocket(client, code, reason) {
  const reasonBuffer = Buffer.from(reason || "");
  const payload = Buffer.alloc(2 + Math.min(reasonBuffer.length, 123));
  payload.writeUInt16BE(code, 0);
  reasonBuffer.copy(payload, 2, 0, payload.length - 2);
  sendFrame(client.socket, payload, 0x8);
  client.socket.end();
}

function send(client, event, payload = {}) {
  sendFrame(client?.socket, JSON.stringify({ event, payload }));
}

function roomError(client, message) {
  send(client, "roomError", { message });
}

function handleClientMessage(client, rawMessage) {
  let message;
  try {
    message = JSON.parse(rawMessage);
  } catch (error) {
    return roomError(client, "Некорректный запрос");
  }
  const payload = message.payload && typeof message.payload === "object" ? message.payload : {};
  switch (message.event) {
    case "createRoom": createRoom(client, payload); break;
    case "joinRoom": joinRoom(client, payload); break;
    case "leaveRoom": leaveRoom(client, true); break;
    case "hostChangeMode": changeMode(client, payload); break;
    case "hostAddBot": addBot(client, payload); break;
    case "hostRemoveBot": removeBot(client); break;
    case "hostUpdateBotProfile": updateBotProfile(client, payload); break;
    case "hostStartMatch": startMatch(client, false); break;
    case "hostRestartMatch": startMatch(client, true); break;
    case "hostReturnToLobby": returnToLobby(client); break;
    case "playerStateUpdate": relayPlayerState(client, payload); break;
    case "playerGameOver": registerGameOver(client, payload); break;
    default: roomError(client, "Неизвестное событие комнаты");
  }
}

function cleanNickname(value) {
  const nickname = String(value || "PLAYER").trim().replace(/\s+/g, " ").slice(0, 16);
  return nickname || "PLAYER";
}

function generateRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 100; attempt += 1) {
    let code = "";
    for (let index = 0; index < 4; index += 1) code += alphabet[crypto.randomInt(alphabet.length)];
    if (!rooms.has(code)) return code;
  }
  return crypto.randomBytes(3).toString("hex").toUpperCase();
}

function createPlayer(client, nickname, role) {
  return {
    id: client.id,
    nickname: cleanNickname(nickname),
    role,
    isReady: false,
    isGameOver: false,
    finalScore: 0,
    finalLines: 0,
    gameOverTime: null,
    finalState: null
  };
}

function createBotPlayer(roomCode, profile) {
  return {
    id: `bot-${roomCode}`,
    nickname: profile.nickname,
    role: "bot",
    isBot: true,
    isReady: false,
    isGameOver: false,
    finalScore: 0,
    finalLines: 0,
    gameOverTime: null,
    finalState: null
  };
}

function createRoom(client, payload) {
  leaveRoom(client, false);
  const roomCode = generateRoomCode();
  const room = {
    roomCode,
    hostSocketId: client.id,
    mode: "classic",
    status: "lobby",
    startedAt: null,
    botProfile: null,
    botRuntime: null,
    players: { [client.id]: createPlayer(client, payload.nickname, "host") }
  };
  rooms.set(roomCode, room);
  client.roomCode = roomCode;
  send(client, "roomJoined", { playerId: client.id, room: publicRoom(room) });
}

function joinRoom(client, payload) {
  const roomCode = String(payload.roomCode || "").trim().toUpperCase();
  const room = rooms.get(roomCode);
  if (!room) return roomError(client, "Комната не найдена");
  if (room.status !== "lobby") return roomError(client, "Матч уже начался");
  if (Object.keys(room.players).length >= 2) return roomError(client, "Комната уже заполнена");
  leaveRoom(client, false);
  room.players[client.id] = createPlayer(client, payload.nickname, "guest");
  client.roomCode = roomCode;
  send(client, "roomJoined", { playerId: client.id, room: publicRoom(room) });
  broadcastRoomState(room);
}

function getClientRoom(client, requestedCode) {
  const code = String(requestedCode || client.roomCode || "").toUpperCase();
  const room = rooms.get(code);
  if (!room || !room.players[client.id]) {
    roomError(client, "Комната не найдена");
    return null;
  }
  return room;
}

function requireHost(client, room) {
  if (room.hostSocketId !== client.id) {
    roomError(client, "Только создатель комнаты может управлять матчем");
    return false;
  }
  return true;
}

function changeMode(client, payload) {
  const room = getClientRoom(client, payload.roomCode);
  if (!room || !requireHost(client, room)) return;
  if (room.status !== "lobby") return roomError(client, "Режим можно менять только в комнате");
  const mode = String(payload.mode || "").toLowerCase();
  if (!AVAILABLE_MODES.has(mode)) return roomError(client, "Этот режим пока недоступен");
  room.mode = mode;
  broadcast(room, "roomModeChanged", { mode });
  broadcastRoomState(room);
}

function addBot(client, payload) {
  const room = getClientRoom(client, payload.roomCode);
  if (!room || !requireHost(client, room)) return;
  if (room.status !== "lobby") return roomError(client, "Бота можно добавить только в комнате");
  if (Object.keys(room.players).length >= 2) return roomError(client, "В комнате уже есть соперник");
  room.botProfile = sanitizeBotProfile(payload.botProfile);
  const bot = createBotPlayer(room.roomCode, room.botProfile);
  room.players[bot.id] = bot;
  broadcastRoomState(room);
}

function removeBot(client) {
  const room = getClientRoom(client);
  if (!room || !requireHost(client, room)) return;
  if (room.status !== "lobby") return roomError(client, "Бота можно убрать только в комнате");
  const bot = getBotPlayer(room);
  if (!bot) return;
  clearBotRuntime(room);
  delete room.players[bot.id];
  room.botProfile = null;
  broadcastRoomState(room);
}

function updateBotProfile(client, payload) {
  const room = getClientRoom(client, payload.roomCode);
  if (!room || !requireHost(client, room)) return;
  if (!getBotPlayer(room)) return roomError(client, "Voxel Bot не добавлен в комнату");
  room.botProfile = sanitizeBotProfile(payload.botProfile);
  broadcast(room, "botProfileUpdated", { botProfile: publicBotProfile(room.botProfile) });
}

function startMatch(client, isRestart) {
  const room = getClientRoom(client);
  if (!room || !requireHost(client, room)) return;
  if (Object.keys(room.players).length < 2) return roomError(client, "Для запуска нужны два игрока");
  const allowedStatus = isRestart ? "finished" : "lobby";
  if (room.status !== allowedStatus) {
    return roomError(client, isRestart ? "Сначала дождитесь окончания матча" : "Матч можно запустить только из комнаты");
  }
  if (!AVAILABLE_MODES.has(room.mode)) return roomError(client, "Выбранный режим недоступен");
  room.status = "playing";
  room.startedAt = Date.now();
  Object.values(room.players).forEach((player) => {
    player.isReady = true;
    player.isGameOver = false;
    player.finalScore = 0;
    player.finalLines = 0;
    player.gameOverTime = null;
    player.finalState = null;
  });
  broadcast(room, "matchStart", {
    roomCode: room.roomCode,
    mode: room.mode,
    players: publicPlayers(room),
    hostSocketId: room.hostSocketId,
    startedAt: room.startedAt
  });
  if (getBotPlayer(room)) startBotMatch(room);
}

function relayPlayerState(client, payload) {
  const room = getClientRoom(client, payload.roomCode);
  if (!room || room.status !== "playing" || room.players[client.id].isGameOver) return;
  broadcastExcept(room, client.id, "opponentStateUpdate", {
    playerId: client.id,
    state: sanitizeState(payload.state)
  });
}

function registerGameOver(client, payload) {
  const room = getClientRoom(client, payload.roomCode);
  if (!room || room.status !== "playing") return;
  const player = room.players[client.id];
  if (player.isGameOver) return;
  const state = sanitizeState(payload.finalState);
  state.isGameOver = true;
  player.isGameOver = true;
  player.finalScore = state.score;
  player.finalLines = state.lines;
  player.gameOverTime = Date.now();
  player.finalState = state;
  broadcastExcept(room, client.id, "opponentGameOver", { playerId: client.id, state });
  if (Object.keys(room.players).length === 2 && Object.values(room.players).every((item) => item.isGameOver)) {
    finishMatch(room);
  }
}

function sanitizeState(value) {
  const state = value && typeof value === "object" ? value : {};
  const board = Array.from({ length: 20 }, (_, y) => {
    const sourceRow = Array.isArray(state.board?.[y]) ? state.board[y] : [];
    return Array.from({ length: 10 }, (_, x) => sanitizeBoardCell(sourceRow[x]));
  });
  let currentPiece = null;
  if (state.currentPiece && Array.isArray(state.currentPiece.matrix)) {
    currentPiece = {
      type: typeof state.currentPiece.type === "string" ? state.currentPiece.type.slice(0, 2) : null,
      matrix: state.currentPiece.matrix.slice(0, 4).map((row) => Array.isArray(row) ? row.slice(0, 4).map(Boolean) : []),
      x: boundedNumber(state.currentPiece.x, -4, 10),
      y: boundedNumber(state.currentPiece.y, -4, 20),
      color: typeof state.currentPiece.color === "string" ? state.currentPiece.color.slice(0, 24) : "#22d3ee",
      towerVariants: sanitizeTowerVariants(state.currentPiece.towerVariants)
    };
  }
  return {
    score: boundedNumber(state.score, 0, 1000000000),
    lines: boundedNumber(state.lines, 0, 1000000),
    level: boundedNumber(state.level, 1, 100000),
    mode: AVAILABLE_MODES.has(state.mode) ? state.mode : "classic",
    survivalTime: boundedNumber(state.survivalTime, 0, 86400000),
    board,
    currentPiece,
    nextQueue: Array.isArray(state.nextQueue)
      ? state.nextQueue.slice(0, 5).filter((type) => typeof type === "string" && BOT_SHAPES[type])
      : [],
    holdPiece: typeof state.holdPiece === "string" && BOT_SHAPES[state.holdPiece] ? state.holdPiece : null,
    combo: boundedNumber(state.combo, 0, 100000),
    relaxLives: state.mode === "relax" ? boundedNumber(state.relaxLives, 0, 3) : null,
    lockDelay: boundedNumber(state.lockDelay, 0, 5000),
    fallTimer: boundedNumber(state.fallTimer, 0, 10000),
    gameOverReason: typeof state.gameOverReason === "string" ? state.gameOverReason.slice(0, 40) : null,
    isGameOver: state.isGameOver === true
  };
}

const TOWER_VARIANTS = new Set(["gold", "amber", "bronze", "darkGold", "blackGold"]);

function sanitizeBoardCell(cell) {
  if (typeof cell === "string") return cell.slice(0, 24);
  if (!cell || typeof cell !== "object" || cell.type !== "tower") return null;
  return {
    type: "tower",
    material: "gold_black",
    variant: TOWER_VARIANTS.has(cell.variant) ? cell.variant : "darkGold"
  };
}

function sanitizeTowerVariants(value) {
  if (!Array.isArray(value)) return null;
  return value.slice(0, 4).map((row) => Array.isArray(row)
    ? row.slice(0, 4).map((variant) => TOWER_VARIANTS.has(variant) ? variant : null)
    : []);
}

function boundedNumber(value, minimum, maximum) {
  const number = Number(value);
  if (!Number.isFinite(number)) return minimum;
  return Math.min(maximum, Math.max(minimum, Math.floor(number)));
}

function finishMatch(room) {
  clearBotRuntime(room);
  room.status = "finished";
  const players = Object.values(room.players);
  const [first, second] = players;
  const firstTime = first.finalState?.survivalTime || 0;
  const secondTime = second.finalState?.survivalTime || 0;
  let winnerPlayerId = null;
  let isDraw = false;
  if (Math.abs(firstTime - secondTime) > 1000) {
    winnerPlayerId = firstTime > secondTime ? first.id : second.id;
  } else if (first.finalScore !== second.finalScore) {
    winnerPlayerId = first.finalScore > second.finalScore ? first.id : second.id;
  } else {
    isDraw = true;
  }
  broadcast(room, "matchFinished", {
    matchId: room.startedAt,
    hasBot: Boolean(getBotPlayer(room)),
    winnerPlayerId,
    isDraw,
    playersResult: players.map((player) => ({
      playerId: player.id,
      nickname: player.nickname,
      score: player.finalScore,
      lines: player.finalLines,
      level: player.finalState?.level || 1,
      survivalTime: player.finalState?.survivalTime || 0,
      role: player.role,
      isBot: player.isBot === true
    }))
  });
}

function returnToLobby(client) {
  const room = getClientRoom(client);
  if (!room || !requireHost(client, room)) return;
  if (room.status !== "finished") return roomError(client, "Вернуться можно после окончания матча");
  clearBotRuntime(room);
  room.status = "lobby";
  room.startedAt = null;
  Object.values(room.players).forEach((player) => {
    player.isReady = false;
    player.isGameOver = false;
    player.finalScore = 0;
    player.finalLines = 0;
    player.gameOverTime = null;
    player.finalState = null;
  });
  broadcast(room, "returnToLobby", { room: publicRoom(room) });
}

function leaveRoom(client, notify) {
  const room = rooms.get(client.roomCode);
  if (!room || !room.players[client.id]) {
    client.roomCode = null;
    return;
  }
  const wasHost = room.hostSocketId === client.id;
  delete room.players[client.id];
  client.roomCode = null;
  if (wasHost) {
    clearBotRuntime(room);
    broadcast(room, "roomClosed", { message: "Хост вышел. Комната закрыта." });
    Object.keys(room.players).forEach((playerId) => {
      const other = findClient(playerId);
      if (other) other.roomCode = null;
    });
    rooms.delete(room.roomCode);
    return;
  }
  room.status = "lobby";
  room.startedAt = null;
  const hostPlayer = room.players[room.hostSocketId];
  if (hostPlayer) {
    hostPlayer.isGameOver = false;
    hostPlayer.finalState = null;
  }
  if (notify) broadcast(room, "playerLeft", { message: "Игрок вышел из комнаты", room: publicRoom(room) });
  else broadcastRoomState(room);
}

function disconnectClient(client) {
  if (!clients.has(client.socket)) return;
  clients.delete(client.socket);
  leaveRoom(client, true);
}

function findClient(playerId) {
  for (const client of clients.values()) if (client.id === playerId) return client;
  return null;
}

function publicPlayers(room) {
  return Object.fromEntries(Object.values(room.players).map((player) => [player.id, {
    id: player.id,
    nickname: player.nickname,
    role: player.role,
    isBot: player.isBot === true,
    botProfile: player.isBot ? publicBotProfile(room.botProfile) : undefined,
    isReady: player.isReady,
    isGameOver: player.isGameOver
  }]));
}

function publicRoom(room) {
  return {
    roomCode: room.roomCode,
    hostSocketId: room.hostSocketId,
    mode: room.mode,
    status: room.status,
    players: publicPlayers(room)
  };
}

function broadcastRoomState(room) {
  Object.keys(room.players).forEach((playerId) => {
    send(findClient(playerId), "roomState", { playerId, room: publicRoom(room) });
  });
}

function broadcast(room, event, payload) {
  Object.keys(room.players).forEach((playerId) => send(findClient(playerId), event, payload));
}

function broadcastExcept(room, excludedPlayerId, event, payload) {
  Object.keys(room.players).forEach((playerId) => {
    if (playerId !== excludedPlayerId) send(findClient(playerId), event, payload);
  });
}

function sanitizeBotProfile(value) {
  const source = value && typeof value === "object" ? value : {};
  const sourceSkill = source.skill && typeof source.skill === "object" ? source.skill : {};
  const level = boundedNumber(source.level, 1, 999);
  const skill = {
    reaction: boundedDecimal(sourceSkill.reaction, 0.25, 0, 1),
    planning: boundedDecimal(sourceSkill.planning, 0.20, 0, 1),
    safety: boundedDecimal(sourceSkill.safety, 0.25, 0, 1),
    lineClearFocus: boundedDecimal(sourceSkill.lineClearFocus, 0.20, 0, 1),
    holeAvoidance: boundedDecimal(sourceSkill.holeAvoidance, 0.25, 0, 1)
  };
  const average = Object.values(skill).reduce((sum, item) => sum + item, 0) / 5;
  return {
    nickname: cleanNickname(source.nickname || "Voxel Bot"),
    level,
    xp: boundedNumber(source.xp, 0, Math.max(0, level * 500 - 1)),
    xpToNextLevel: level * 500,
    matchesPlayed: boundedNumber(source.matchesPlayed, 0, 1000000),
    wins: boundedNumber(source.wins, 0, 1000000),
    losses: boundedNumber(source.losses, 0, 1000000),
    skill,
    difficultyParams: {
      errorChance: boundedDecimal(source.difficultyParams?.errorChance, 0.35 - average * 0.25, 0.04, 0.35),
      moveDelay: Number.isFinite(Number(source.difficultyParams?.moveDelay))
        ? boundedNumber(source.difficultyParams.moveDelay, 65, 200)
        : Math.round(200 - skill.reaction * 130),
      thinkingDepth: level >= 20 ? 3 : level >= 8 ? 2 : 1,
      useHoldChance: boundedDecimal(source.difficultyParams?.useHoldChance, 0.10 + skill.planning * 0.55, 0.10, 0.65)
    }
  };
}

function boundedDecimal(value, fallback, minimum, maximum) {
  const number = Number(value);
  return Math.max(minimum, Math.min(maximum, Number.isFinite(number) ? number : fallback));
}

function publicBotProfile(profile) {
  if (!profile) return null;
  const averageSkill = Object.values(profile.skill).reduce((sum, value) => sum + value, 0) / 5;
  return {
    nickname: profile.nickname,
    level: profile.level,
    xp: profile.xp,
    xpToNextLevel: profile.xpToNextLevel,
    matchesPlayed: profile.matchesPlayed,
    wins: profile.wins,
    losses: profile.losses,
    skillPercent: Math.round(averageSkill * 100),
    rank: getBotRank(profile.level)
  };
}

function getBotRank(level) {
  if (level >= 51) return "Неоновый чемпион";
  if (level >= 31) return "Мастер блоков";
  if (level >= 16) return "Соперник";
  if (level >= 6) return "Ученик";
  return "Новичок";
}

function getBotPlayer(room) {
  return Object.values(room.players).find((player) => player.isBot) || null;
}

function startBotMatch(room) {
  clearBotRuntime(room);
  const profile = sanitizeBotProfile(room.botProfile);
  room.botProfile = profile;
  room.botRuntime = createBotRuntime(room);
  scheduleBotMove(room);
}

function createBotRuntime(room) {
  const runtime = {
    board: Array.from({ length: BOT_ROWS }, () => Array(BOT_COLS).fill(null)),
    score: 0,
    lines: 0,
    level: 1,
    currentPiece: null,
    nextQueue: [],
    bag: [],
    holdPiece: null,
    canHold: true,
    combo: 0,
    relaxLives: room.mode === "relax" ? 3 : 0,
    lockDelay: 0,
    fallTimer: 0,
    fallSteps: 0,
    piecesPlaced: 0,
    pendingMove: null,
    phase: "waiting",
    eventSequence: 0,
    startedAt: Date.now(),
    gameOverReason: null,
    finished: false,
    timer: null
  };
  ensureBotQueue(runtime);
  return runtime;
}

function scheduleBotMove(room) {
  const runtime = room.botRuntime;
  if (!runtime || runtime.finished || room.status !== "playing") return;
  const delay = Math.max(24, room.botProfile.difficultyParams.moveDelay * BOT_TICK_SCALE);
  runtime.fallTimer = delay;
  runtime.timer = setTimeout(() => runBotMove(room), delay);
}

function runBotMove(room) {
  const runtime = room.botRuntime;
  const bot = getBotPlayer(room);
  if (!runtime || !bot || runtime.finished || room.status !== "playing") return;

  if (!runtime.pendingMove) {
    prepareBotMove(room);
    return;
  }

  const move = runtime.pendingMove;
  const piece = runtime.currentPiece;
  if (runtime.phase === "rotate") {
    const kick = findBotRotationKick(runtime.board, piece, move.matrix);
    if (kick === null) {
      runtime.pendingMove = null;
      runtime.currentPiece = null;
      runtime.phase = "waiting";
      return scheduleBotMove(room);
    }
    piece.matrix = move.matrix.map((row) => row.slice());
    piece.x += kick;
    runtime.phase = "move";
    broadcastBotState(room, { type: "rotate" });
    return scheduleBotMove(room);
  }

  if (runtime.phase === "move" && piece.x !== move.x) {
    const nextX = piece.x + Math.sign(move.x - piece.x);
    if (!botCollision(runtime.board, piece.matrix, nextX, piece.y)) {
      piece.x = nextX;
      broadcastBotState(room, { type: "move" });
      return scheduleBotMove(room);
    }
    runtime.phase = "fall";
  }

  if (runtime.phase === "move") {
    runtime.phase = "fall";
  }

  if (
    runtime.phase === "fall" &&
    runtime.fallSteps < 3 &&
    piece.y < move.y &&
    !botCollision(runtime.board, piece.matrix, piece.x, piece.y + 1)
  ) {
    piece.y += 1;
    runtime.fallSteps += 1;
    broadcastBotState(room, { type: "softDrop" });
    return scheduleBotMove(room);
  }

  if (runtime.phase === "fall") {
    const startY = piece.y;
    piece.y = move.y;
    runtime.phase = "impact";
    broadcastBotState(room, { type: "hardDrop", startY, endY: move.y, piece: cloneBotPiece(piece) });
    runtime.timer = setTimeout(() => runBotMove(room), Math.max(40, 90 * BOT_TICK_SCALE));
    return;
  }

  if (runtime.phase === "impact") {
    runtime.board = move.placedBoard.map((row) => row.slice());
    const landedPiece = cloneBotPiece(piece);
    runtime.currentPiece = null;
    runtime.score += 10;
    runtime.piecesPlaced += 1;
    runtime.canHold = true;
    runtime.lockDelay = 90;
    if (move.linesCleared === 0) runtime.combo = 0;
    runtime.phase = move.linesCleared > 0 ? "clear" : "waiting";
    broadcastBotState(room, { type: "blockTouch", piece: landedPiece });
    if (move.linesCleared > 0) {
      runtime.timer = setTimeout(() => runBotMove(room), Math.max(70, 210 * BOT_TICK_SCALE));
      return;
    }
    runtime.pendingMove = null;
    runtime.timer = setTimeout(() => runBotMove(room), Math.max(45, room.botProfile.difficultyParams.moveDelay * 1.35 * BOT_TICK_SCALE));
    return;
  }

  if (runtime.phase === "clear") {
    const preBoard = runtime.board.map((row) => row.slice());
    runtime.board = move.board.map((row) => row.slice());
    runtime.lines += move.linesCleared;
    runtime.level = 1 + Math.floor(runtime.lines / 10);
    runtime.combo += 1;
    runtime.score += [0, 100, 300, 500, 800][move.linesCleared] * runtime.level;
    runtime.pendingMove = null;
    runtime.phase = "waiting";
    broadcastBotState(room, {
      type: "lineBreak",
      clearedRows: move.clearedRows,
      preBoard,
      postBoard: runtime.board
    });
    runtime.timer = setTimeout(() => runBotMove(room), Math.max(80, 360 * BOT_TICK_SCALE));
  }
}

function useBotRelaxLife(runtime, mode) {
  if (mode !== "relax" || runtime.relaxLives <= 0) return false;
  runtime.relaxLives -= 1;
  runtime.relaxLivesUsed = (runtime.relaxLivesUsed || 0) + 1;
  runtime.board = runtime.board.map((row, index) => index < 4 ? row.map(() => null) : row);
  return true;
}

function prepareBotMove(room) {
  const runtime = room.botRuntime;
  ensureBotQueue(runtime);
  let type = runtime.nextQueue.shift();
  ensureBotQueue(runtime);
  const initialSpawnPiece = createBotSpawnPiece(type);
  if (!canSpawnBotPiece(runtime.board, initialSpawnPiece) && room.mode === "relax" && runtime.relaxLives > 0) {
    const preBoard = runtime.board.map(row => row.slice());
    useBotRelaxLife(runtime, room.mode);
    broadcastBotState(room, {
      type: "lineBreak", clearedRows: [0, 1, 2, 3], preBoard,
      postBoard: runtime.board, rescue: true
    });
  }
  if (!canSpawnBotPiece(runtime.board, initialSpawnPiece)) {
    return finishBotGame(room, "spawnBlocked");
  }

  let move = findBestBotMove(runtime.board, type, room.botProfile);
  if (runtime.canHold && Math.random() < room.botProfile.difficultyParams.useHoldChance) {
    const alternate = runtime.holdPiece || runtime.nextQueue[0];
    const alternateSpawn = alternate ? createBotSpawnPiece(alternate) : null;
    const alternateBest = alternateSpawn && canSpawnBotPiece(runtime.board, alternateSpawn)
      ? findBestBotMove(runtime.board, alternate, room.botProfile)
      : null;
    if (alternateBest?.score > (move?.score ?? -Infinity)) {
      if (runtime.holdPiece) {
        const heldType = runtime.holdPiece;
        runtime.holdPiece = type;
        type = heldType;
      } else {
        runtime.holdPiece = type;
        type = runtime.nextQueue.shift();
        ensureBotQueue(runtime);
      }
      move = alternateBest;
      runtime.canHold = false;
    }
  }
  if (!move) return finishBotGame(room, "spawnBlocked");
  move = chooseBotMove(getBotMoves(runtime.board, type, room.botProfile), room.botProfile) || move;
  const spawnPiece = createBotSpawnPiece(type);
  runtime.pendingMove = move;
  runtime.currentPiece = spawnPiece;
  runtime.fallSteps = 0;
  runtime.fallTimer = 0;
  runtime.lockDelay = 0;
  runtime.phase = "rotate";
  broadcastBotState(room, { type: "spawn" });
  scheduleBotMove(room);
}

function broadcastBotState(room, visualEvent) {
  const bot = getBotPlayer(room);
  if (!bot) return;
  const event = visualEvent ? {
    ...visualEvent,
    id: `${room.startedAt}-${++room.botRuntime.eventSequence}`
  } : null;
  broadcastExcept(room, bot.id, "opponentStateUpdate", {
    playerId: bot.id,
    state: createBotState(room, false),
    visualEvent: event
  });
}

function cloneBotPiece(piece) {
  return piece ? {
    type: piece.type,
    matrix: piece.matrix.map((row) => row.slice()),
    color: piece.color,
    x: piece.x,
    y: piece.y
  } : null;
}

function finishBotGame(room, reason = "spawnBlocked") {
  const runtime = room.botRuntime;
  const bot = getBotPlayer(room);
  if (!runtime || !bot || runtime.finished) return;
  runtime.finished = true;
  runtime.gameOverReason = reason;
  if (runtime.timer) clearTimeout(runtime.timer);
  runtime.currentPiece = null;
  const state = createBotState(room, true);
  bot.isGameOver = true;
  bot.finalScore = state.score;
  bot.finalLines = state.lines;
  bot.gameOverTime = Date.now();
  bot.finalState = state;
  broadcastExcept(room, bot.id, "opponentGameOver", { playerId: bot.id, state });
  if (Object.values(room.players).every((player) => player.isGameOver)) finishMatch(room);
}

function clearBotRuntime(room) {
  if (room?.botRuntime?.timer) clearTimeout(room.botRuntime.timer);
  if (room) room.botRuntime = null;
}

function createBotState(room, isGameOver) {
  const runtime = room.botRuntime;
  return sanitizeState({
    score: runtime.score,
    lines: runtime.lines,
    level: runtime.level,
    mode: room.mode,
    survivalTime: Date.now() - runtime.startedAt,
    board: runtime.board,
    currentPiece: cloneBotPiece(runtime.currentPiece),
    nextQueue: runtime.nextQueue,
    holdPiece: runtime.holdPiece,
    combo: runtime.combo,
    relaxLives: room.mode === "relax" ? runtime.relaxLives : null,
    lockDelay: runtime.lockDelay,
    fallTimer: runtime.fallTimer,
    gameOverReason: runtime.gameOverReason,
    isGameOver
  });
}

function createBotSpawnPiece(type) {
  const matrix = BOT_SHAPES[type].map((row) => row.slice());
  return {
    type,
    matrix,
    color: BOT_COLORS[type],
    x: Math.floor((BOT_COLS - matrix[0].length) / 2),
    y: 0
  };
}

function canSpawnBotPiece(board, piece) {
  return Boolean(piece) && !botCollision(board, piece.matrix, piece.x, piece.y);
}

function ensureBotQueue(runtime) {
  while (runtime.nextQueue.length < 5) runtime.nextQueue.push(takeBotPieceType(runtime));
}

function takeBotPieceType(runtime) {
  if (!runtime.bag.length) runtime.bag = shuffleBotPieces(Object.keys(BOT_SHAPES));
  return runtime.bag.pop();
}

function shuffleBotPieces(types) {
  const shuffled = types.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = crypto.randomInt(index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function randomBotPiece() {
  const types = Object.keys(BOT_SHAPES);
  return types[crypto.randomInt(types.length)];
}

function getBotMoves(board, type, profile) {
  const moves = [];
  const rotations = uniqueRotations(BOT_SHAPES[type]);
  rotations.forEach((matrix) => {
    for (let x = 0; x <= BOT_COLS - matrix[0].length; x += 1) {
      if (!canReachBotPlacement(board, type, matrix, x)) continue;
      let y = 0;
      if (botCollision(board, matrix, x, y)) continue;
      while (!botCollision(board, matrix, x, y + 1)) y += 1;
      const placed = placeBotPiece(board, matrix, x, y, BOT_COLORS[type]);
      if (!placed) continue;
      const cleared = clearBotLines(placed);
      const metrics = getBotBoardMetrics(cleared.board);
      const skill = profile.skill;
      const score = cleared.linesCleared * (800 + skill.lineClearFocus * 500)
        - metrics.holes * (300 + skill.holeAvoidance * 500)
        - metrics.aggregateHeight * (8 + skill.safety * 18)
        - metrics.bumpiness * (15 + skill.planning * 25)
        - metrics.maxHeight * (8 + skill.safety * 18);
      moves.push({
        board: cleared.board,
        placedBoard: placed,
        clearedRows: cleared.clearedRows,
        linesCleared: cleared.linesCleared,
        matrix: matrix.map((row) => row.slice()),
        x,
        y,
        score
      });
    }
  });
  return moves;
}

function canReachBotPlacement(board, type, targetMatrix, targetX) {
  const piece = createBotSpawnPiece(type);
  const kick = findBotRotationKick(board, piece, targetMatrix);
  if (kick === null) return false;
  piece.matrix = targetMatrix;
  piece.x += kick;
  while (piece.x !== targetX) {
    const nextX = piece.x + Math.sign(targetX - piece.x);
    if (botCollision(board, piece.matrix, nextX, piece.y)) return false;
    piece.x = nextX;
  }
  return true;
}

function findBotRotationKick(board, piece, targetMatrix) {
  for (const offset of [0, -1, 1, -2, 2]) {
    if (!botCollision(board, targetMatrix, piece.x + offset, piece.y)) return offset;
  }
  return null;
}

function findBestBotMove(board, type, profile) {
  return getBotMoves(board, type, profile).sort((a, b) => b.score - a.score)[0] || null;
}

function chooseBotMove(moves, profile) {
  if (!moves.length) return null;
  moves.sort((a, b) => b.score - a.score);
  if (Math.random() < profile.difficultyParams.errorChance) {
    return moves[crypto.randomInt(Math.min(3, moves.length))];
  }
  return moves[0];
}

function uniqueRotations(matrix) {
  const rotations = [];
  let current = matrix.map((row) => row.slice());
  for (let index = 0; index < 4; index += 1) {
    const key = JSON.stringify(current);
    if (!rotations.some((item) => JSON.stringify(item) === key)) rotations.push(current);
    current = current[0].map((_, column) => current.map((row) => row[column]).reverse());
  }
  return rotations;
}

function botCollision(board, matrix, offsetX, offsetY) {
  for (let y = 0; y < matrix.length; y += 1) {
    for (let x = 0; x < matrix[y].length; x += 1) {
      if (!matrix[y][x]) continue;
      const boardX = offsetX + x;
      const boardY = offsetY + y;
      if (boardX < 0 || boardX >= BOT_COLS || boardY >= BOT_ROWS) return true;
      if (boardY >= 0 && board[boardY][boardX]) return true;
    }
  }
  return false;
}

function placeBotPiece(board, matrix, offsetX, offsetY, color) {
  const next = board.map((row) => row.slice());
  for (let y = 0; y < matrix.length; y += 1) {
    for (let x = 0; x < matrix[y].length; x += 1) {
      if (!matrix[y][x]) continue;
      const boardY = offsetY + y;
      const boardX = offsetX + x;
      if (boardY < 0 || boardX < 0 || boardX >= BOT_COLS || boardY >= BOT_ROWS) return null;
      next[boardY][boardX] = color;
    }
  }
  return next;
}

function clearBotLines(board) {
  const clearedRows = [];
  board.forEach((row, index) => {
    if (row.every(Boolean)) clearedRows.push(index);
  });
  const remaining = board.filter((row) => row.some((cell) => !cell));
  const linesCleared = BOT_ROWS - remaining.length;
  while (remaining.length < BOT_ROWS) remaining.unshift(Array(BOT_COLS).fill(null));
  return { board: remaining, linesCleared, clearedRows };
}

function getBotBoardMetrics(board) {
  const heights = [];
  let holes = 0;
  for (let x = 0; x < BOT_COLS; x += 1) {
    let first = BOT_ROWS;
    let seen = false;
    for (let y = 0; y < BOT_ROWS; y += 1) {
      if (board[y][x]) {
        if (!seen) first = y;
        seen = true;
      } else if (seen) {
        holes += 1;
      }
    }
    heights.push(BOT_ROWS - first);
  }
  return {
    holes,
    aggregateHeight: heights.reduce((sum, value) => sum + value, 0),
    maxHeight: Math.max(...heights),
    bumpiness: heights.slice(1).reduce((sum, value, index) => sum + Math.abs(value - heights[index]), 0)
  };
}

if (require.main === module) {
  server.listen(port, host, () => {
    console.log(`Voxel Stack server: http://${host}:${port}/index.html`);
    console.log(`Voxel Stack online rooms: ws://${host}:${port}/online`);
  });

  server.on("error", (error) => {
    console.error(`Voxel Stack server error: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = {
  server,
  rooms,
  botInternals: {
    BOT_COLS,
    BOT_ROWS,
    BOT_SHAPES,
    createBotRuntime,
    createBotSpawnPiece,
    canSpawnBotPiece,
    getBotMoves,
    useBotRelaxLife
  }
};
