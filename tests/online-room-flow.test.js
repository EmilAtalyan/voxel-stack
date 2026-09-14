const assert = require("node:assert/strict");
const test = require("node:test");
const { botInternals } = require("../outputs/dev-server.js");

const serverUrl = process.env.VOXEL_TEST_SERVER || "ws://127.0.0.1:4180/online";

function createClient() {
  const socket = new WebSocket(serverUrl);
  const messages = [];
  const waiters = [];

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    for (let index = 0; index < waiters.length; index += 1) {
      const waiter = waiters[index];
      if (waiter.event === message.event && (!waiter.predicate || waiter.predicate(message.payload))) {
        waiters.splice(index, 1);
        clearTimeout(waiter.timer);
        waiter.resolve(message.payload);
        return;
      }
    }
    messages.push(message);
  });

  return {
    socket,
    messages,
    open() {
      if (socket.readyState === WebSocket.OPEN) return Promise.resolve();
      return new Promise((resolve, reject) => {
        socket.addEventListener("open", resolve, { once: true });
        socket.addEventListener("error", reject, { once: true });
      });
    },
    send(event, payload = {}) {
      socket.send(JSON.stringify({ event, payload }));
    },
    waitFor(event, predicate, timeout = 2500) {
      const existingIndex = messages.findIndex((message) => message.event === event && (!predicate || predicate(message.payload)));
      if (existingIndex >= 0) return Promise.resolve(messages.splice(existingIndex, 1)[0].payload);
      return new Promise((resolve, reject) => {
        const waiter = { event, predicate, resolve };
        waiter.timer = setTimeout(() => {
          const index = waiters.indexOf(waiter);
          if (index >= 0) waiters.splice(index, 1);
          reject(new Error(`Timed out waiting for ${event}`));
        }, timeout);
        waiters.push(waiter);
      });
    },
    close() {
      socket.close();
    }
  };
}

function finalState(score, survivalTime) {
  return {
    score,
    lines: Math.floor(score / 1000),
    level: 3,
    mode: "relax",
    survivalTime,
    board: Array.from({ length: 20 }, () => Array(10).fill(null)),
    isGameOver: true
  };
}

test("bot game over depends only on the next piece spawn collision", () => {
  const emptyBoard = Array.from({ length: botInternals.BOT_ROWS }, () => Array(botInternals.BOT_COLS).fill(null));
  const lowerHalfBoard = emptyBoard.map((row, y) => y >= 10 ? row.map(() => "#22d3ee") : row.slice());

  Object.keys(botInternals.BOT_SHAPES).forEach((type) => {
    const piece = botInternals.createBotSpawnPiece(type);
    assert.equal(piece.y, 0);
    assert.equal(botInternals.canSpawnBotPiece(emptyBoard, piece), true);
    assert.equal(botInternals.canSpawnBotPiece(lowerHalfBoard, piece), true);
  });

  const blockedBoard = emptyBoard.map((row) => row.slice());
  const blockedPiece = botInternals.createBotSpawnPiece("T");
  blockedBoard[blockedPiece.y][blockedPiece.x + 1] = "#fb7185";
  assert.equal(botInternals.canSpawnBotPiece(blockedBoard, blockedPiece), false);

  const runtime = botInternals.createBotRuntime({ mode: "classic" });
  assert.equal(Object.hasOwn(runtime, "endAt"), false);
  assert.equal(runtime.nextQueue.length, 5);
});

test("host controls a full two-player room lifecycle", async () => {
  const host = createClient();
  const guest = createClient();
  await Promise.all([host.open(), guest.open()]);

  try {
    host.send("createRoom", { nickname: "Emil" });
    const hostJoin = await host.waitFor("roomJoined");
    const roomCode = hostJoin.room.roomCode;
    assert.equal(hostJoin.room.players[hostJoin.playerId].role, "host");

    guest.send("joinRoom", { roomCode, nickname: "Alex" });
    const guestJoin = await guest.waitFor("roomJoined");
    assert.equal(guestJoin.room.players[guestJoin.playerId].role, "guest");
    await host.waitFor("roomState", (payload) => Object.keys(payload.room.players).length === 2);

    guest.send("hostChangeMode", { roomCode, mode: "relax" });
    const denied = await guest.waitFor("roomError", (payload) => payload.message.includes("Только"));
    assert.match(denied.message, /Только/);

    host.send("hostChangeMode", { roomCode, mode: "tower" });
    await Promise.all([
      host.waitFor("roomModeChanged", (payload) => payload.mode === "tower"),
      guest.waitFor("roomModeChanged", (payload) => payload.mode === "tower")
    ]);

    host.send("hostStartMatch", { roomCode });
    const [hostStart, guestStart] = await Promise.all([
      host.waitFor("matchStart"),
      guest.waitFor("matchStart")
    ]);
    assert.equal(hostStart.mode, "tower");
    assert.equal(guestStart.mode, "tower");

    const liveState = finalState(3210, 45000);
    liveState.isGameOver = false;
    host.send("playerStateUpdate", { roomCode, state: liveState });
    const relayedState = await guest.waitFor("opponentStateUpdate");
    assert.equal(relayedState.state.score, 3210);
    assert.equal(relayedState.state.isGameOver, false);

    host.send("playerGameOver", { roomCode, finalState: finalState(8000, 180000) });
    await guest.waitFor("opponentGameOver");
    assert.equal(guest.messages.some((message) => message.event === "matchFinished"), false);

    guest.send("playerGameOver", { roomCode, finalState: finalState(12000, 240000) });
    const [hostFinished, guestFinished] = await Promise.all([
      host.waitFor("matchFinished"),
      guest.waitFor("matchFinished")
    ]);
    assert.equal(hostFinished.winnerPlayerId, guestJoin.playerId);
    assert.equal(guestFinished.playersResult.length, 2);

    guest.send("hostRestartMatch", { roomCode });
    await guest.waitFor("roomError", (payload) => payload.message.includes("Только"));
    host.send("hostRestartMatch", { roomCode });
    await Promise.all([host.waitFor("matchStart"), guest.waitFor("matchStart")]);

    host.send("playerGameOver", { roomCode, finalState: finalState(1000, 60000) });
    guest.send("playerGameOver", { roomCode, finalState: finalState(1000, 60000) });
    await Promise.all([host.waitFor("matchFinished"), guest.waitFor("matchFinished")]);
    host.send("hostReturnToLobby", { roomCode });
    const [hostLobby, guestLobby] = await Promise.all([
      host.waitFor("returnToLobby"),
      guest.waitFor("returnToLobby")
    ]);
    assert.equal(hostLobby.room.status, "lobby");
    assert.equal(guestLobby.room.status, "lobby");
  } finally {
    host.close();
    guest.close();
  }
});

test("closing the host closes the room for the guest", async () => {
  const host = createClient();
  const guest = createClient();
  await Promise.all([host.open(), guest.open()]);

  try {
    host.send("createRoom", { nickname: "Host" });
    const joined = await host.waitFor("roomJoined");
    guest.send("joinRoom", { roomCode: joined.room.roomCode, nickname: "Guest" });
    await guest.waitFor("roomJoined");
    host.close();
    const closed = await guest.waitFor("roomClosed");
    assert.match(closed.message, /Хост вышел/);
  } finally {
    guest.close();
  }
});

test("guest can leave while the host keeps the lobby", async () => {
  const host = createClient();
  const guest = createClient();
  await Promise.all([host.open(), guest.open()]);

  try {
    host.send("createRoom", { nickname: "Host" });
    const joined = await host.waitFor("roomJoined");
    guest.send("joinRoom", { roomCode: joined.room.roomCode, nickname: "Guest" });
    await guest.waitFor("roomJoined");
    await host.waitFor("roomState", (payload) => Object.keys(payload.room.players).length === 2);
    guest.send("leaveRoom", { roomCode: joined.room.roomCode });
    const left = await host.waitFor("playerLeft");
    assert.equal(left.room.status, "lobby");
    assert.equal(Object.keys(left.room.players).length, 1);
  } finally {
    host.close();
    guest.close();
  }
});

test("adaptive bot keeps playing after the host loses", async () => {
  const host = createClient();
  await host.open();

  try {
    host.send("createRoom", { nickname: "Emil" });
    const joined = await host.waitFor("roomJoined");
    const roomCode = joined.room.roomCode;
    const botProfile = {
      nickname: "Voxel Bot",
      level: 7,
      xp: 240,
      wins: 5,
      losses: 8,
      skill: {
        reaction: 0.38,
        planning: 0.34,
        safety: 0.36,
        lineClearFocus: 0.32,
        holeAvoidance: 0.37
      },
      difficultyParams: { errorChance: 0.2, moveDelay: 140, thinkingDepth: 1, useHoldChance: 0.3 }
    };

    host.send("hostAddBot", { roomCode, botProfile });
    const botRoom = await host.waitFor("roomState", (payload) => {
      return Object.values(payload.room.players).some((player) => player.isBot);
    });
    const bot = Object.values(botRoom.room.players).find((player) => player.isBot);
    assert.equal(Object.keys(botRoom.room.players).length, 2);
    assert.equal(bot.role, "bot");
    assert.equal(bot.botProfile.level, 7);
    assert.equal(bot.botProfile.rank, "Ученик");

    host.send("hostStartMatch", { roomCode });
    const started = await host.waitFor("matchStart");
    assert.equal(started.players[bot.id].isBot, true);
    const liveBotState = await host.waitFor("opponentStateUpdate", (payload) => payload.playerId === bot.id, 5000);
    assert.equal(liveBotState.state.board.length, 20);
    assert.equal(liveBotState.state.board[0].length, 10);
    assert.ok(liveBotState.state.currentPiece);
    assert.ok(Array.isArray(liveBotState.state.currentPiece.matrix));
    const hardDrop = await host.waitFor("opponentStateUpdate", (payload) => {
      return payload.playerId === bot.id && payload.visualEvent?.type === "hardDrop";
    }, 5000);
    assert.ok(hardDrop.visualEvent.endY >= hardDrop.visualEvent.startY);
    assert.ok(hardDrop.visualEvent.piece);

    host.send("hostUpdateBotProfile", { roomCode, botProfile: { ...botProfile, level: 8, xp: 25 } });
    const updated = await host.waitFor("botProfileUpdated");
    assert.equal(updated.botProfile.level, 8);
    assert.equal(updated.botProfile.xpToNextLevel, 4000);

    host.messages.length = 0;
    host.send("playerGameOver", { roomCode, finalState: finalState(4500, 60000) });
    await new Promise((resolve) => setTimeout(resolve, 500));
    assert.equal(host.messages.some((message) => message.event === "opponentGameOver"), false);
    assert.equal(host.messages.some((message) => message.event === "matchFinished"), false);
    assert.equal(host.messages.some((message) => message.event === "opponentStateUpdate"), true);
  } finally {
    host.close();
  }
});
