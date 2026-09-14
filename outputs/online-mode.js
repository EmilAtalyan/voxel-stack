(function () {
  "use strict";

  const MODE_NAMES = {
    classic: "Классический режим",
    relax: "Режим отдыха",
    tower: "Режим Башня"
  };
  const STATE_SEND_INTERVAL = 120;
  const AI_BOT_STORAGE_KEY = "voxelStackAIBotProfile";
  const elements = {};
  let socket = null;
  let reconnectTimer = null;
  let manualDisconnect = false;
  let room = null;
  let localPlayerId = null;
  let role = null;
  let onlineDuelViewState = "start";
  let matchActive = false;
  let localGameOver = false;
  let stateTimer = null;
  let opponentState = null;
  let opponentRenderInstance = null;
  let opponentRenderFrame = null;
  let localMatchRewarded = false;
  const opponentVisualEvents = new Set();
  let preservedSinglePlayerSave = null;
  let aiBotProfile = loadAIBotProfile();
  let processedBotMatchId = null;

  function createDefaultAIBotProfile() {
    const now = Date.now();
    return {
      nickname: "Voxel Bot",
      level: 1,
      xp: 0,
      xpToNextLevel: 500,
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      totalScore: 0,
      bestScore: 0,
      totalLines: 0,
      bestSurvivalTime: 0,
      skill: {
        reaction: 0.25,
        planning: 0.20,
        safety: 0.25,
        lineClearFocus: 0.20,
        holeAvoidance: 0.25
      },
      difficultyParams: {
        errorChance: 0.30,
        moveDelay: 180,
        thinkingDepth: 1,
        useHoldChance: 0.15
      },
      recentMatches: [],
      createdAt: now,
      updatedAt: now
    };
  }

  function loadAIBotProfile() {
    const fallback = createDefaultAIBotProfile();
    try {
      const saved = localStorage.getItem(AI_BOT_STORAGE_KEY);
      if (!saved) {
        localStorage.setItem(AI_BOT_STORAGE_KEY, JSON.stringify(fallback));
        return fallback;
      }
      return normalizeAIBotProfile(JSON.parse(saved), fallback);
    } catch (error) {
      localStorage.removeItem(AI_BOT_STORAGE_KEY);
      localStorage.setItem(AI_BOT_STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }
  }

  function normalizeAIBotProfile(value, fallback = createDefaultAIBotProfile()) {
    const source = value && typeof value === "object" ? value : {};
    const profile = {
      ...fallback,
      ...source,
      level: Math.max(1, Math.floor(Number(source.level) || 1)),
      xp: Math.max(0, Math.floor(Number(source.xp) || 0)),
      matchesPlayed: Math.max(0, Math.floor(Number(source.matchesPlayed) || 0)),
      wins: Math.max(0, Math.floor(Number(source.wins) || 0)),
      losses: Math.max(0, Math.floor(Number(source.losses) || 0)),
      totalScore: Math.max(0, Math.floor(Number(source.totalScore) || 0)),
      bestScore: Math.max(0, Math.floor(Number(source.bestScore) || 0)),
      totalLines: Math.max(0, Math.floor(Number(source.totalLines) || 0)),
      bestSurvivalTime: Math.max(0, Math.floor(Number(source.bestSurvivalTime) || 0)),
      skill: { ...fallback.skill, ...(source.skill || {}) },
      difficultyParams: { ...fallback.difficultyParams, ...(source.difficultyParams || {}) },
      recentMatches: Array.isArray(source.recentMatches) ? source.recentMatches.slice(-10) : [],
      createdAt: Number(source.createdAt) || fallback.createdAt
    };
    Object.keys(profile.skill).forEach((key) => {
      profile.skill[key] = clamp(Number(profile.skill[key]) || fallback.skill[key], 0, 1);
    });
    profile.xpToNextLevel = profile.level * 500;
    updateAIBotDifficultyParams(profile);
    return profile;
  }

  function saveAIBotProfile(profile) {
    profile.updatedAt = Date.now();
    localStorage.setItem(AI_BOT_STORAGE_KEY, JSON.stringify(profile));
  }

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value));
  }

  function updateAIBotDifficultyParams(profile) {
    const skills = Object.values(profile.skill);
    const average = skills.reduce((sum, value) => sum + value, 0) / skills.length;
    profile.difficultyParams.errorChance = clamp(0.35 - average * 0.25, 0.04, 0.35);
    profile.difficultyParams.moveDelay = Math.round(clamp(200 - profile.skill.reaction * 130, 65, 200));
    profile.difficultyParams.thinkingDepth = profile.level >= 20 ? 3 : profile.level >= 8 ? 2 : 1;
    profile.difficultyParams.useHoldChance = clamp(0.10 + profile.skill.planning * 0.55, 0.10, 0.65);
  }

  function getAIBotRank(level) {
    if (level >= 51) return "Неоновый чемпион";
    if (level >= 31) return "Мастер блоков";
    if (level >= 16) return "Соперник";
    if (level >= 6) return "Ученик";
    return "Новичок";
  }

  function getAIBotSkillPercent(profile) {
    const skills = Object.values(profile.skill);
    return Math.round(skills.reduce((sum, value) => sum + value, 0) / skills.length * 100);
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function cacheElements() {
    [
      "onlineButton", "onlineScreen", "onlineConnectionBadge", "onlineMessage", "onlineEntryView",
      "onlineLobbyView", "createOnlineRoomButton", "onlineRoomCodeInput", "joinOnlineRoomButton",
      "onlineRoomCode", "copyOnlineRoomCodeButton", "onlinePlayersList", "onlineModePanel", "onlineModeControl",
      "onlineModeSelect", "onlineGuestMode", "onlineHostHint", "startOnlineMatchButton",
      "onlineBotControls", "addOnlineBotButton", "removeOnlineBotButton", "onlineBotProfileCard",
      "onlineBotNickname", "onlineBotRank", "onlineBotLevel", "onlineBotSkill", "onlineBotWins",
      "onlineBotLosses", "onlineBotXpBar", "onlineBotXpText", "onlineBotRecentMatches", "resetOnlineBotButton",
      "onlineGuestWaiting", "leaveOnlineRoomButton", "onlineBackButton", "onlineMatchBanner",
      "onlineMatchRoomCode", "onlineMatchModeLabel", "onlineMatchStatus", "onlineExitMatchButton",
      "onlineLocalPlayerHeader", "onlineLocalNickname",
      "onlineLocalScore", "onlineLocalLines", "onlineLocalLevel", "onlineLocalGameOver", "onlineLocalGameOverText",
      "onlineVs", "onlineOpponentPanel", "onlineOpponentType", "onlineOpponentNickname", "onlineOpponentScore", "onlineOpponentLines",
      "onlineOpponentLevel", "onlineOpponentCanvas", "onlineOpponentGameOver", "onlineOpponentGameOverText", "onlineResultOverlay",
      "onlineLocalNextCanvas", "onlineOpponentHoldCanvas", "onlineOpponentNextCanvas",
      "onlineOpponentBonusTitle", "onlineOpponentBonusText", "onlineOpponentLives",
      "onlineWinnerText", "onlineResultsList", "onlineRestartMatchButton", "onlineReturnLobbyButton",
      "onlineResultHint", "onlineBotLearning", "onlineBotLearningXp", "onlineBotLearningLevel",
      "onlineBotLearningSkills", "pauseButton"
    ].forEach((id) => {
      elements[id] = byId(id);
    });
  }

  function getServerUrl() {
    const configured = localStorage.getItem("voxelStackOnlineServerUrl") || window.VOXEL_STACK_ONLINE_SERVER_URL;
    if (configured) return String(configured).replace(/\/$/, "");
    const protocol = location.protocol === "https:" ? "wss:" : "ws:";
    return `${protocol}//${location.host}/online`;
  }

  function connect() {
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) return;
    manualDisconnect = false;
    setConnection("Подключение...", "connecting");
    try {
      socket = new WebSocket(getServerUrl());
    } catch (error) {
      showMessage("Не удалось открыть подключение к онлайн-серверу.", true);
      return;
    }

    socket.addEventListener("open", () => {
      setConnection(getText("serverConnected"), "online");
      showMessage("");
    });
    socket.addEventListener("message", (event) => {
      try {
        const message = JSON.parse(event.data);
        handleServerEvent(message.event, message.payload || {});
      } catch (error) {
        showMessage("Сервер прислал некорректный ответ.", true);
      }
    });
    socket.addEventListener("close", () => {
      socket = null;
      setConnection("Нет соединения", "offline");
      const wasInRoom = Boolean(room);
      if (wasInRoom) {
        cleanupMatch();
        room = null;
        role = null;
        localPlayerId = null;
        showEntry();
        showScreen(GAME_STATES.online);
        showMessage("Связь с комнатой потеряна. Подключитесь заново после восстановления сервера.", true);
      }
      if (!manualDisconnect && !reconnectTimer) {
        reconnectTimer = window.setTimeout(() => {
          reconnectTimer = null;
          connect();
        }, 1600);
      }
    });
    socket.addEventListener("error", () => {
      setConnection("Сервер недоступен", "offline");
    });
  }

  function send(event, payload = {}) {
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      showMessage("Онлайн-сервер пока недоступен. Запустите игру через OPEN-VOXEL-STACK.cmd.", true);
      connect();
      return false;
    }
    socket.send(JSON.stringify({ event, payload }));
    return true;
  }

  function setConnection(text, state) {
    if (!elements.onlineConnectionBadge) return;
    elements.onlineConnectionBadge.textContent = text;
    elements.onlineConnectionBadge.dataset.state = state;
  }

  function showMessage(text, isError = false) {
    if (!elements.onlineMessage) return;
    elements.onlineMessage.textContent = text;
    elements.onlineMessage.classList.toggle("is-error", isError);
  }

  function setOnlineDuelViewState(nextState) {
    const allowedStates = new Set(["start", "room", "match"]);
    onlineDuelViewState = allowedStates.has(nextState) ? nextState : "start";
    const isStart = onlineDuelViewState === "start";
    const isRoom = onlineDuelViewState === "room";

    elements.onlineEntryView.classList.toggle("hidden", !isStart);
    elements.onlineLobbyView.classList.toggle("hidden", !isRoom);
    elements.onlineBackButton.classList.toggle("hidden", !isStart);
    elements.onlineScreen.dataset.viewState = onlineDuelViewState;
  }

  function showOnlineDuelStart() {
    setOnlineDuelViewState("start");
    elements.onlineRoomCodeInput.value = "";
  }

  function showOnlineDuelRoom() {
    setOnlineDuelViewState("room");
  }

  function showOnlineDuelMatch() {
    setOnlineDuelViewState("match");
  }

  function open() {
    if (room) {
      send("leaveRoom", { roomCode: room.roomCode });
      cleanupMatch();
      room = null;
      role = null;
      localPlayerId = null;
    }
    gameState = GAME_STATES.online;
    showScreen(GAME_STATES.online);
    showOnlineDuelStart();
    showMessage("");
    connect();
  }

  function createRoom() {
    send("createRoom", { nickname: PlayerProfile.name || "PLAYER" });
  }

  function joinRoom() {
    const roomCode = elements.onlineRoomCodeInput.value.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,6}$/.test(roomCode)) {
      showMessage("Введите код комнаты из 4-6 символов.", true);
      return;
    }
    send("joinRoom", { roomCode, nickname: PlayerProfile.name || "PLAYER" });
  }

  function leaveRoom({ returnToMenu = false } = {}) {
    if (room) send("leaveRoom", { roomCode: room.roomCode });
    cleanupMatch();
    room = null;
    role = null;
    localPlayerId = null;
    showEntry();
    showMessage("");
    if (returnToMenu) {
      gameState = GAME_STATES.mainMenu;
      showScreen(GAME_STATES.mainMenu);
    }
  }

  function showEntry() {
    showOnlineDuelStart();
  }

  function handleServerEvent(event, payload) {
    switch (event) {
      case "roomJoined":
      case "roomState":
        localPlayerId = payload.playerId || localPlayerId;
        updateRoom(payload.room || payload);
        showLobby();
        break;
      case "roomModeChanged":
        if (room) room.mode = payload.mode;
        renderLobby();
        break;
      case "botProfileUpdated":
        if (room) {
          const bot = Object.values(room.players || {}).find((player) => player.isBot);
          if (bot) bot.botProfile = payload.botProfile;
        }
        renderLobby();
        break;
      case "matchStart":
        beginMatch(payload);
        break;
      case "opponentStateUpdate":
        applyOpponentState(payload);
        break;
      case "opponentGameOver":
        markOpponentGameOver(payload);
        break;
      case "matchFinished":
        finishMatch(payload);
        break;
      case "returnToLobby":
        cleanupMatch();
        updateRoom(payload.room || payload);
        showLobby();
        break;
      case "roomClosed":
        cleanupMatch();
        room = null;
        role = null;
        localPlayerId = null;
        showEntry();
        showScreen(GAME_STATES.online);
        showMessage(payload.message || "Комната закрыта.", true);
        break;
      case "playerLeft":
        cleanupMatch();
        updateRoom(payload.room || payload);
        showLobby();
        showMessage(payload.message || "Игрок вышел из комнаты.");
        break;
      case "roomError":
        showMessage(payload.message || "Ошибка комнаты.", true);
        break;
      default:
        break;
    }
  }

  function updateRoom(nextRoom) {
    room = nextRoom;
    if (!room) return;
    const me = room.players?.[localPlayerId];
    role = me?.role || (room.hostSocketId === localPlayerId ? "host" : "guest");
  }

  function showLobby() {
    gameState = GAME_STATES.online;
    showScreen(GAME_STATES.online);
    showOnlineDuelRoom();
    showMessage("");
    renderLobby();
  }

  function renderLobby() {
    if (!room) return;
    elements.onlineRoomCode.textContent = room.roomCode;
    elements.onlineModeSelect.value = room.mode || "classic";
    elements.onlineGuestMode.textContent = MODE_NAMES[room.mode] || room.mode;
    if (elements.onlineModePanel) {
      elements.onlineModePanel.dataset.mode = normalizeMode(room.mode || "classic");
    }
    const isHost = role === "host";
    elements.onlineModeControl.classList.toggle("hidden", !isHost);
    elements.onlineGuestMode.classList.toggle("hidden", isHost);
    elements.startOnlineMatchButton.classList.toggle("hidden", !isHost);
    elements.onlineGuestWaiting.classList.toggle("hidden", isHost);
    elements.onlineHostHint.textContent = isHost
      ? "Только вы управляете режимом и запуском матча."
      : "Режим выбирает создатель комнаты.";
    const players = Object.values(room.players || {});
    const botPlayer = players.find((player) => player.isBot);
    elements.startOnlineMatchButton.disabled = players.length < 2 || room.status !== "lobby";
    elements.onlineBotControls.classList.toggle("hidden", !isHost);
    elements.addOnlineBotButton.classList.toggle("hidden", Boolean(botPlayer) || players.length >= 2);
    elements.removeOnlineBotButton.classList.toggle("hidden", !botPlayer);
    elements.onlineBotProfileCard.classList.toggle("hidden", !botPlayer);
    elements.onlinePlayersList.innerHTML = "";
    players.forEach((player) => {
      const row = document.createElement("div");
      row.className = `online-player-row${player.isBot ? " is-bot" : ""}`;
      const name = document.createElement("strong");
      name.textContent = player.nickname + (player.id === localPlayerId ? " (Вы)" : "");
      const badge = document.createElement("span");
      badge.textContent = player.isBot ? "ИИ-БОТ" : player.role === "host" ? "Хост" : "Игрок";
      badge.className = player.isBot ? "is-bot" : player.role === "host" ? "is-host" : "";
      row.append(name, badge);
      elements.onlinePlayersList.appendChild(row);
    });
    if (botPlayer) renderAIBotCard(botPlayer.botProfile || aiBotProfile);
    if (players.length < 2 && isHost) showMessage("Передайте код другу и дождитесь подключения.");
  }

  function renderAIBotCard(serverProfile = aiBotProfile) {
    const profile = role === "host" ? aiBotProfile : serverProfile;
    if (!profile) return;
    const skillPercent = profile.skill ? getAIBotSkillPercent(profile) : number(profile.skillPercent);
    const xpNeeded = Math.max(1, number(profile.xpToNextLevel, number(profile.level, 1) * 500));
    const xp = Math.min(xpNeeded, number(profile.xp));
    elements.onlineBotNickname.textContent = String(profile.nickname || "Voxel Bot").toUpperCase();
    elements.onlineBotRank.textContent = profile.rank || getAIBotRank(number(profile.level, 1));
    elements.onlineBotLevel.textContent = `Уровень ${number(profile.level, 1)}`;
    elements.onlineBotSkill.textContent = `${skillPercent}%`;
    elements.onlineBotWins.textContent = number(profile.wins);
    elements.onlineBotLosses.textContent = number(profile.losses);
    elements.onlineBotXpText.textContent = `XP: ${xp} / ${xpNeeded}`;
    elements.onlineBotXpBar.style.width = `${clamp(xp / xpNeeded * 100, 0, 100)}%`;
    elements.onlineBotRecentMatches.innerHTML = "";
    const recent = Array.isArray(profile.recentMatches) ? profile.recentMatches.slice(-3).reverse() : [];
    if (!recent.length) {
      const empty = document.createElement("span");
      empty.textContent = "Матчей с ботом пока нет";
      elements.onlineBotRecentMatches.appendChild(empty);
    } else {
      recent.forEach((match) => {
        const item = document.createElement("span");
        item.textContent = match.isDraw ? "Ничья" : match.botWon ? "Победа бота" : "Победа игрока";
        elements.onlineBotRecentMatches.appendChild(item);
      });
    }
    elements.resetOnlineBotButton.classList.toggle("hidden", role !== "host");
  }

  function addAIBotToRoom() {
    if (role !== "host" || !room) return;
    send("hostAddBot", { roomCode: room.roomCode, botProfile: aiBotProfile });
  }

  function removeAIBotFromRoom() {
    if (role !== "host" || !room) return;
    send("hostRemoveBot", { roomCode: room.roomCode });
  }

  function resetAIBotLearning() {
    if (!window.confirm("Вы точно хотите сбросить обучение Voxel Bot?")) return;
    aiBotProfile = createDefaultAIBotProfile();
    saveAIBotProfile(aiBotProfile);
    if (room && role === "host") {
      send("hostUpdateBotProfile", { roomCode: room.roomCode, botProfile: aiBotProfile });
    }
    renderAIBotCard(aiBotProfile);
    showMessage("Обучение Voxel Bot сброшено.");
  }

  function beginMatch(payload) {
    room = { ...(room || {}), ...payload, status: "playing" };
    role = payload.hostSocketId === localPlayerId ? "host" : "guest";
    selectedMode = normalizeMode(payload.mode);
    localStorage.setItem(STORAGE_KEYS.selectedMode, selectedMode);
    updateModeCards();
    matchActive = true;
    showOnlineDuelMatch();
    localGameOver = false;
    localMatchRewarded = false;
    opponentState = null;
    opponentVisualEvents.clear();
    document.body.classList.add("online-match-active");
    elements.onlineMatchBanner.classList.remove("hidden");
    elements.onlineMatchRoomCode.textContent = payload.roomCode;
    elements.onlineMatchModeLabel.textContent = getSelectedModeText();
    elements.onlineMatchStatus.textContent = getText("matchRunning");
    elements.onlineLocalPlayerHeader.classList.remove("hidden");
    elements.onlineOpponentPanel.classList.remove("hidden");
    elements.onlineVs.classList.remove("hidden");
    elements.onlineLocalGameOver.classList.add("hidden");
    elements.onlineOpponentGameOver.classList.add("hidden");
    elements.onlineResultOverlay.classList.add("hidden");
    elements.onlineResultOverlay.setAttribute("aria-hidden", "true");
    const players = Object.values(payload.players || {});
    const me = players.find((player) => player.id === localPlayerId);
    const opponent = players.find((player) => player.id !== localPlayerId);
    elements.onlineLocalNickname.textContent = me?.nickname || PlayerProfile.name;
    elements.onlineOpponentNickname.textContent = opponent?.nickname || "Игрок";
    elements.onlineOpponentPanel.classList.toggle("is-bot", opponent?.isBot === true);
    if (elements.onlineOpponentType) elements.onlineOpponentType.textContent = getText(opponent?.isBot ? "bot" : "friend");
    if (elements.onlineLocalGameOverText) elements.onlineLocalGameOverText.textContent = opponent?.isBot
      ? "Смотрим за Voxel Bot"
      : "Смотрим за соперником";
    if (elements.onlineOpponentGameOverText) elements.onlineOpponentGameOverText.textContent = opponent?.isBot
      ? "VOXEL BOT ПРОИГРАЛ"
      : "СОПЕРНИК ПРОИГРАЛ";
    const pauseLabel = elements.pauseButton?.querySelector(".topbar-button-label");
    if (pauseLabel) pauseLabel.textContent = "Выйти";
    resetOpponentDisplay();
    resizeDuelCanvases();
    startOpponentRenderLoop();
    preservedSinglePlayerSave = localStorage.getItem(STORAGE_KEYS.savedGame);
    startGame();
    if (preservedSinglePlayerSave) {
      localStorage.setItem(STORAGE_KEYS.savedGame, preservedSinglePlayerSave);
    }
    startStateUpdates();
  }

  function createLocalState(isOver = false) {
    return {
      score,
      lines,
      level,
      mode: selectedMode,
      survivalTime: getCurrentPlayTimeMs(),
      board: board.map((row) => row.slice()),
      currentPiece: currentPiece ? {
        type: currentPiece.type,
        matrix: currentPiece.matrix.map((row) => row.slice()),
        x: currentPiece.x,
        y: currentPiece.y,
        color: currentPiece.color,
        towerVariants: Array.isArray(currentPiece.towerVariants)
          ? currentPiece.towerVariants.map((row) => row.slice())
          : null
      } : null,
      nextQueue: nextQueue.slice(0, 5),
      holdPiece: holdPieceType,
      combo: comboStreak,
      relaxLives: selectedMode === "relax" ? relaxSavesRemaining : null,
      lockDelay: 0,
      fallTimer: dropCounter,
      isGameOver: isOver
    };
  }

  function startStateUpdates() {
    stopStateUpdates();
    stateTimer = window.setInterval(() => {
      updateLocalStats();
      if (!matchActive || localGameOver || !room) return;
      send("playerStateUpdate", { roomCode: room.roomCode, state: createLocalState(false) });
    }, STATE_SEND_INTERVAL);
  }

  function stopStateUpdates() {
    if (stateTimer) window.clearInterval(stateTimer);
    stateTimer = null;
  }

  function updateLocalStats() {
    elements.onlineLocalScore.textContent = score;
    elements.onlineLocalLines.textContent = lines;
    elements.onlineLocalLevel.textContent = level;
    drawDuelPreview(elements.onlineLocalNextCanvas, nextQueue.slice(0, 3), { emptyText: "Нет фигур" });
  }

  function handleLocalGameOver() {
    if (!matchActive || localGameOver || !room) return false;
    localGameOver = true;
    stopPlayTimer();
    clearHeldKeys();
    gameState = GAME_STATES.gameOver;
    currentPiece = null;
    playSound("game-over");
    elements.onlineLocalGameOver.classList.remove("hidden");
    elements.onlineMatchStatus.textContent = "Ожидаем результат друга";
    updateLocalStats();
    send("playerGameOver", {
      roomCode: room.roomCode,
      playerId: localPlayerId,
      finalState: createLocalState(true)
    });
    return true;
  }

  function applyOpponentState(payload) {
    const previousState = opponentState;
    opponentState = payload.state;
    if (!opponentState) return;
    if (!opponentRenderInstance) createOpponentRenderInstance();
    opponentRenderInstance.board = opponentState.board || emptyBoard();
    opponentRenderInstance.currentPiece = opponentState.currentPiece || null;
    opponentRenderInstance.mode = opponentState.mode || selectedMode;
    opponentRenderInstance.isGameOver = opponentState.isGameOver === true;
    if (payload.visualEvent?.id && !opponentVisualEvents.has(payload.visualEvent.id)) {
      opponentVisualEvents.add(payload.visualEvent.id);
      if (opponentVisualEvents.size > 80) opponentVisualEvents.delete(opponentVisualEvents.values().next().value);
      applyOpponentVisualEvent(payload.visualEvent, previousState, opponentState);
    } else if (!payload.visualEvent) {
      inferOpponentVisualEvents(previousState, opponentState);
    }
    renderOpponentState();
  }

  function renderOpponentState() {
    if (!opponentState) return;
    elements.onlineOpponentScore.textContent = opponentState.score || 0;
    elements.onlineOpponentLines.textContent = opponentState.lines || 0;
    elements.onlineOpponentLevel.textContent = opponentState.level || 1;
    drawDuelPreview(elements.onlineOpponentHoldCanvas, opponentState.holdPiece ? [opponentState.holdPiece] : [], {
      emptyText: "Пусто",
      compact: true
    });
    drawDuelPreview(elements.onlineOpponentNextCanvas, opponentState.nextQueue || [], { emptyText: "Нет фигур" });
    renderOpponentExtras();
    if (opponentRenderInstance) drawBoard(opponentRenderInstance);
  }

  function drawDuelPreview(canvas, types, options = {}) {
    const context = canvas?.getContext("2d");
    if (!context) return;
    const safeTypes = Array.isArray(types) ? types.filter(Boolean).slice(0, options.compact ? 1 : 3) : [];
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#101522";
    context.fillRect(0, 0, canvas.width, canvas.height);

    if (!safeTypes.length) {
      context.fillStyle = "#6f7b93";
      context.font = "13px system-ui, -apple-system, Segoe UI, sans-serif";
      context.textAlign = "center";
      context.fillText(options.emptyText || "Пусто", canvas.width / 2, canvas.height / 2 + 4);
      return;
    }

    const slotHeight = canvas.height / safeTypes.length;
    safeTypes.forEach((type, index) => {
      const blockSize = options.compact ? 28 : index === 0 ? 18 : 16;
      const previewSize = blockSize * 4;
      const originX = Math.floor((canvas.width - previewSize) / 2);
      const originY = Math.floor(index * slotHeight + (slotHeight - previewSize) / 2);
      drawMiniPiece(context, type, originX, originY, blockSize);
    });
  }

  function renderOpponentExtras() {
    const isRelax = (opponentState?.mode || selectedMode) === "relax";
    const combo = Math.max(0, Number(opponentState?.combo) || 0);
    elements.onlineOpponentBonusTitle.textContent = getText("bonuses");
    elements.onlineOpponentBonusText.textContent = combo > 1 ? `Комбо x${combo}` : getText("bonusReady");
    elements.onlineOpponentLives.classList.add("hidden");
    const lives = Math.min(3, Math.max(0, Number(opponentState?.relaxLives ?? 3)));
    const hearts = document.getElementById("opponentRelaxLivesHearts");
    const count = document.getElementById("opponentRelaxLivesCount");
    if (hearts && count) {
      hearts.replaceChildren(...Array.from({ length: 3 }, (_, index) => {
        const heart = document.createElement("span");
        heart.className = "relax-heart " + (index < lives ? "active" : "empty");
        heart.textContent = "\u2665";
        return heart;
      }));
      count.textContent = `${lives} / 3`;
    }
  }

  function createOpponentRenderInstance() {
    const remoteCanvas = elements.onlineOpponentCanvas;
    const context = remoteCanvas?.getContext("2d");
    if (!context) return null;
    opponentRenderInstance = {
      canvas: remoteCanvas,
      ctx: context,
      board: emptyBoard(),
      currentPiece: null,
      mode: selectedMode,
      isGameOver: false,
      particles: [],
      hardDropTrail: null,
      landingEffect: null,
      lineClearEffect: null,
      shake: null
    };
    return opponentRenderInstance;
  }

  function applyOpponentVisualEvent(event, previousState, nextState) {
    if (!opponentRenderInstance) return;
    if (event.type === "hardDrop" && event.piece) {
      const trailPiece = { ...event.piece, y: event.startY };
      createHardDropTrail(trailPiece, event.endY, opponentRenderInstance);
      return;
    }
    if (event.type === "blockTouch" && event.piece) {
      createPieceLandingEffect(opponentRenderInstance, event.piece);
      playOpponentSound("blockTouch");
      return;
    }
    if (event.type === "lineBreak") {
      const rows = Array.isArray(event.clearedRows) ? event.clearedRows : findCompleteRows(event.preBoard || previousState?.board);
      createInstanceLineClearEffect(
        opponentRenderInstance,
        event.preBoard || previousState?.board || emptyBoard(),
        event.postBoard || nextState.board || emptyBoard(),
        rows
      );
      playOpponentSound("lineBreak");
    }
  }

  function inferOpponentVisualEvents(previousState, nextState) {
    if (!previousState || !opponentRenderInstance) return;
    const previousPiece = previousState.currentPiece;
    const nextPiece = nextState.currentPiece;
    const boardChanged = !boardsEqual(previousState.board, nextState.board);
    if (previousPiece && nextPiece && nextPiece.y - previousPiece.y > 3) {
      createHardDropTrail(previousPiece, nextPiece.y, opponentRenderInstance);
    }
    if (previousPiece && boardChanged) {
      const landedPiece = getRemoteLandingPiece(previousState.board, previousPiece);
      createPieceLandingEffect(opponentRenderInstance, landedPiece);
      playOpponentSound("blockTouch");
    }
    if ((nextState.lines || 0) > (previousState.lines || 0)) {
      const rows = findCompleteRows(previousState.board);
      createInstanceLineClearEffect(
        opponentRenderInstance,
        previousState.board || emptyBoard(),
        nextState.board || emptyBoard(),
        rows.length ? rows : [19]
      );
      playOpponentSound("lineBreak");
    }
  }

  function playOpponentSound(soundId) {
    if (settings.opponentSounds === false) return;
    playSound(soundId, { volume: 0.5 });
  }

  function emptyBoard() {
    return Array.from({ length: 20 }, () => Array(10).fill(null));
  }

  function boardsEqual(first, second) {
    if (!first || !second) return false;
    for (let y = 0; y < 20; y += 1) {
      for (let x = 0; x < 10; x += 1) {
        if (!boardCellsEqual(first[y]?.[x], second[y]?.[x])) return false;
      }
    }
    return true;
  }

  function boardCellsEqual(first, second) {
    if (!first && !second) return true;
    if (typeof first === "string" || typeof second === "string") return first === second;
    if (!first || !second || typeof first !== "object" || typeof second !== "object") return false;
    return first.type === second.type &&
      first.material === second.material &&
      first.variant === second.variant;
  }

  function findCompleteRows(sourceBoard) {
    if (!Array.isArray(sourceBoard)) return [];
    return sourceBoard.reduce((rows, row, index) => {
      if (Array.isArray(row) && row.length >= 10 && row.every(Boolean)) rows.push(index);
      return rows;
    }, []);
  }

  function getRemoteLandingPiece(sourceBoard, sourcePiece) {
    const piece = {
      ...sourcePiece,
      matrix: sourcePiece.matrix.map((row) => row.slice())
    };
    const collides = (nextY) => piece.matrix.some((row, y) => row.some((filled, x) => {
      if (!filled) return false;
      const boardX = piece.x + x;
      const boardY = nextY + y;
      return boardX < 0 || boardX >= 10 || boardY >= 20 || (boardY >= 0 && sourceBoard?.[boardY]?.[boardX]);
    }));
    while (!collides(piece.y + 1)) piece.y += 1;
    return piece;
  }

  function startOpponentRenderLoop() {
    stopOpponentRenderLoop();
    const render = () => {
      if (!matchActive && !localGameOver) return;
      if (opponentRenderInstance) drawBoard(opponentRenderInstance);
      opponentRenderFrame = window.requestAnimationFrame(render);
    };
    opponentRenderFrame = window.requestAnimationFrame(render);
  }

  function stopOpponentRenderLoop() {
    if (opponentRenderFrame) window.cancelAnimationFrame(opponentRenderFrame);
    opponentRenderFrame = null;
  }

  function getDuelCellSize() {
    if (window.innerWidth <= 760) return Math.max(20, Math.min(27, Math.floor((window.innerWidth - 44) / 10)));
    if (window.innerHeight <= 800) return 23;
    if (window.innerHeight <= 940) return 28;
    return 31;
  }

  function resizeDuelCanvases() {
    if (!matchActive && !localGameOver) return;
    const cellSize = getDuelCellSize();
    [byId("gameCanvas"), elements.onlineOpponentCanvas].forEach((duelCanvas) => {
      if (!duelCanvas) return;
      duelCanvas.style.width = `${10 * cellSize}px`;
      duelCanvas.style.height = `${20 * cellSize}px`;
    });
    document.documentElement.style.setProperty("--duel-board-width", `${10 * cellSize}px`);
    document.documentElement.style.setProperty("--duel-board-height", `${20 * cellSize}px`);
  }

  function markOpponentGameOver(payload) {
    if (payload.state) {
      opponentState = payload.state;
      renderOpponentState();
    }
    elements.onlineOpponentGameOver.classList.remove("hidden");
    const opponentIsBot = Object.values(room?.players || {}).some((player) => player.id === payload.playerId && player.isBot);
    if (!localGameOver) elements.onlineMatchStatus.textContent = opponentIsBot
      ? "Voxel Bot завершил игру. Продолжайте матч"
      : "Друг проиграл. Продолжайте игру";
  }

  function finishMatch(payload) {
    matchActive = false;
    stopStateUpdates();
    stopOpponentRenderLoop();
    gameState = GAME_STATES.gameOver;
    clearHeldKeys();
    stopPlayTimer();
    rewardLocalPlayerOnce(payload);
    elements.onlineMatchStatus.textContent = getText("duelFinished");
    const winner = payload.playersResult?.find((player) => player.playerId === payload.winnerPlayerId);
    elements.onlineWinnerText.textContent = payload.isDraw ? "Ничья" : `Победитель: ${winner?.nickname || "Игрок"}`;
    elements.onlineResultsList.innerHTML = "";
    (payload.playersResult || []).forEach((player) => {
      const card = document.createElement("article");
      card.className = "online-result-player";
      card.innerHTML = `<h3></h3><dl><dt>Счёт</dt><dd>${number(player.score)}</dd><dt>Линии</dt><dd>${number(player.lines)}</dd><dt>Уровень</dt><dd>${number(player.level, 1)}</dd><dt>Время</dt><dd>${formatDuration(player.survivalTime)}</dd></dl>`;
      card.querySelector("h3").textContent = `${player.nickname}${player.role === "host" ? " · Хост" : player.isBot ? " · ИИ" : ""}`;
      elements.onlineResultsList.appendChild(card);
    });
    renderBotLearning(payload);
    const isHost = role === "host";
    elements.onlineRestartMatchButton.disabled = !isHost;
    elements.onlineReturnLobbyButton.disabled = !isHost;
    elements.onlineRestartMatchButton.textContent = isHost ? "Начать снова" : "Ожидание хоста";
    elements.onlineReturnLobbyButton.textContent = isHost ? "Выйти в комнату" : "Ожидание хоста";
    elements.onlineResultHint.textContent = isHost ? "Вы управляете следующим действием комнаты." : "Хост выберет следующее действие.";
    elements.onlineResultOverlay.classList.remove("hidden");
    elements.onlineResultOverlay.setAttribute("aria-hidden", "false");
  }

  function rewardLocalPlayerOnce(payload) {
    if (localMatchRewarded) return;
    const result = (payload.playersResult || []).find((player) => player.playerId === localPlayerId);
    if (!result) return;
    localMatchRewarded = true;
    PlayerProfile.addGameResult({
      mode: selectedMode,
      score: number(result.score),
      lines: number(result.lines),
      level: number(result.level, 1),
      playTimeMs: number(result.survivalTime)
    });
    updateStats();
  }

  function renderBotLearning(payload) {
    elements.onlineBotLearning.classList.add("hidden");
    if (!payload.hasBot || role !== "host") return;
    if (processedBotMatchId === payload.matchId) return;
    const botResult = (payload.playersResult || []).find((player) => player.isBot);
    const playerResult = (payload.playersResult || []).find((player) => player.playerId === localPlayerId);
    if (!botResult || !playerResult) return;
    processedBotMatchId = payload.matchId;

    const previousLevel = aiBotProfile.level;
    const previousSkill = getAIBotSkillPercent(aiBotProfile);
    const botWon = payload.winnerPlayerId === botResult.playerId;
    const learningMultiplier = getBotLearningMultiplier(aiBotProfile.recentMatches);
    const earnedXp = Math.max(20, Math.round(calculateBotMatchXP(botResult, botWon) * learningMultiplier));

    aiBotProfile.matchesPlayed += 1;
    if (!payload.isDraw) {
      if (botWon) aiBotProfile.wins += 1;
      else aiBotProfile.losses += 1;
    }
    aiBotProfile.totalScore += number(botResult.score);
    aiBotProfile.bestScore = Math.max(aiBotProfile.bestScore, number(botResult.score));
    aiBotProfile.totalLines += number(botResult.lines);
    aiBotProfile.bestSurvivalTime = Math.max(aiBotProfile.bestSurvivalTime, number(botResult.survivalTime));
    aiBotProfile.recentMatches.push({
      date: Date.now(),
      botWon,
      isDraw: payload.isDraw === true,
      botScore: number(botResult.score),
      playerScore: number(playerResult.score),
      botLines: number(botResult.lines),
      playerLines: number(playerResult.lines),
      botSurvivalTime: number(botResult.survivalTime),
      playerSurvivalTime: number(playerResult.survivalTime)
    });
    aiBotProfile.recentMatches = aiBotProfile.recentMatches.slice(-10);
    addAIBotXP(aiBotProfile, earnedXp);
    saveAIBotProfile(aiBotProfile);
    send("hostUpdateBotProfile", { roomCode: room?.roomCode, botProfile: aiBotProfile });

    const currentSkill = getAIBotSkillPercent(aiBotProfile);
    elements.onlineBotLearningXp.textContent = `Voxel Bot получил: +${earnedXp} XP`;
    elements.onlineBotLearningLevel.textContent = aiBotProfile.level > previousLevel
      ? `Новый уровень: ${previousLevel} → ${aiBotProfile.level}`
      : `До следующего уровня: ${aiBotProfile.xpToNextLevel - aiBotProfile.xp} XP`;
    elements.onlineBotLearningSkills.textContent = currentSkill > previousSkill
      ? `Общий навык улучшен: ${previousSkill}% → ${currentSkill}%`
      : `Текущий навык: ${currentSkill}% · ${getAIBotRank(aiBotProfile.level)}`;
    elements.onlineBotLearning.classList.remove("hidden");
  }

  function calculateBotMatchXP(botResult, botWon) {
    let xp = 20;
    xp += Math.floor(number(botResult.score) / 1000) * 5;
    xp += number(botResult.lines) * 2;
    xp += Math.floor(number(botResult.survivalTime) / 60000) * 10;
    xp += botWon ? 50 : 20;
    return Math.max(20, xp);
  }

  function getBotLearningMultiplier(recentMatches) {
    const decided = (recentMatches || []).filter((match) => !match.isDraw);
    if (!decided.length) return 1;
    const winRate = decided.filter((match) => match.botWon).length / decided.length;
    if (winRate < 0.35) return 1.25;
    if (winRate > 0.75) return 0.75;
    return 1;
  }

  function addAIBotXP(profile, xpAmount) {
    profile.xp += Math.max(0, Math.floor(xpAmount));
    while (profile.xp >= profile.xpToNextLevel) {
      profile.xp -= profile.xpToNextLevel;
      profile.level += 1;
      profile.xpToNextLevel = profile.level * 500;
      improveAIBotSkills(profile);
    }
  }

  function improveAIBotSkills(profile) {
    profile.skill.reaction = Math.min(1, profile.skill.reaction + 0.025);
    profile.skill.planning = Math.min(1, profile.skill.planning + 0.020);
    profile.skill.safety = Math.min(1, profile.skill.safety + 0.018);
    profile.skill.lineClearFocus = Math.min(1, profile.skill.lineClearFocus + 0.015);
    profile.skill.holeAvoidance = Math.min(1, profile.skill.holeAvoidance + 0.022);
    updateAIBotDifficultyParams(profile);
  }

  function number(value, fallback = 0) {
    const result = Number(value);
    return Number.isFinite(result) ? Math.max(fallback, Math.floor(result)) : fallback;
  }

  function formatDuration(milliseconds) {
    const seconds = Math.max(0, Math.floor(number(milliseconds) / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function resetOpponentDisplay() {
    elements.onlineOpponentScore.textContent = "0";
    elements.onlineOpponentLines.textContent = "0";
    elements.onlineOpponentLevel.textContent = "1";
    opponentState = { board: emptyBoard(), currentPiece: null, mode: selectedMode };
    createOpponentRenderInstance();
    opponentRenderInstance.board = opponentState.board;
    drawDuelPreview(elements.onlineLocalNextCanvas, nextQueue.slice(0, 3), { emptyText: "Нет фигур" });
    renderOpponentState();
  }

  function cleanupMatch() {
    matchActive = false;
    localGameOver = false;
    stopStateUpdates();
    stopOpponentRenderLoop();
    stopCountdown();
    stopPlayTimer();
    clearHeldKeys();
    gameState = GAME_STATES.online;
    currentPiece = null;
    lineClearAnimation = null;
    document.body.classList.remove("online-match-active");
    elements.onlineMatchBanner.classList.add("hidden");
    elements.onlineLocalPlayerHeader.classList.add("hidden");
    elements.onlineOpponentPanel.classList.add("hidden");
    elements.onlineVs.classList.add("hidden");
    elements.onlineLocalGameOver.classList.add("hidden");
    elements.onlineOpponentGameOver.classList.add("hidden");
    elements.onlineResultOverlay.classList.add("hidden");
    elements.onlineBotLearning.classList.add("hidden");
    elements.onlineResultOverlay.setAttribute("aria-hidden", "true");
    elements.onlineOpponentPanel.classList.remove("is-bot");
    opponentRenderInstance = null;
    opponentVisualEvents.clear();
    document.documentElement.style.removeProperty("--duel-board-width");
    document.documentElement.style.removeProperty("--duel-board-height");
    const pauseLabel = elements.pauseButton?.querySelector(".topbar-button-label");
    if (pauseLabel) pauseLabel.textContent = getText("pause");
    hideOverlay();
    if (preservedSinglePlayerSave) {
      localStorage.setItem(STORAGE_KEYS.savedGame, preservedSinglePlayerSave);
    }
    preservedSinglePlayerSave = null;
    updateMenuUI();
    AudioManager.switchToMenuMusic({ restart: false });
  }

  function bindEvents() {
    elements.onlineButton?.addEventListener("click", open);
    elements.createOnlineRoomButton?.addEventListener("click", createRoom);
    elements.joinOnlineRoomButton?.addEventListener("click", joinRoom);
    elements.addOnlineBotButton?.addEventListener("click", addAIBotToRoom);
    elements.removeOnlineBotButton?.addEventListener("click", removeAIBotFromRoom);
    elements.resetOnlineBotButton?.addEventListener("click", resetAIBotLearning);
    elements.onlineRoomCodeInput?.addEventListener("input", (event) => {
      event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    });
    elements.onlineRoomCodeInput?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") joinRoom();
    });
    elements.onlineModeSelect?.addEventListener("change", (event) => {
      if (role !== "host") {
        showMessage("Только создатель комнаты может управлять матчем", true);
        return;
      }
      send("hostChangeMode", { roomCode: room?.roomCode, mode: event.target.value });
    });
    elements.startOnlineMatchButton?.addEventListener("click", () => send("hostStartMatch", { roomCode: room?.roomCode }));
    elements.leaveOnlineRoomButton?.addEventListener("click", () => leaveRoom());
    elements.onlineExitMatchButton?.addEventListener("click", () => leaveRoom({ returnToMenu: true }));
    elements.onlineBackButton?.addEventListener("click", () => {
      gameState = GAME_STATES.mainMenu;
      showScreen(GAME_STATES.mainMenu);
    });
    elements.copyOnlineRoomCodeButton?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(room?.roomCode || "");
        showMessage("Код комнаты скопирован.");
      } catch (error) {
        showMessage(`Код комнаты: ${room?.roomCode || ""}`);
      }
    });
    elements.onlineRestartMatchButton?.addEventListener("click", () => {
      if (role !== "host") return showMessage("Ожидание хоста", true);
      send("hostRestartMatch", { roomCode: room?.roomCode });
    });
    elements.onlineReturnLobbyButton?.addEventListener("click", () => {
      if (role !== "host") return showMessage("Ожидание хоста", true);
      send("hostReturnToLobby", { roomCode: room?.roomCode });
    });
    elements.pauseButton?.addEventListener("click", (event) => {
      if (!matchActive) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      leaveRoom({ returnToMenu: true });
    }, true);
    window.addEventListener("resize", resizeDuelCanvases);
    document.addEventListener("keydown", (event) => {
      if (!matchActive && !localGameOver) return;
      if (event.code === "KeyR" && gameState === GAME_STATES.gameOver) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
    window.addEventListener("beforeunload", () => {
      if (room && socket?.readyState === WebSocket.OPEN) send("leaveRoom", { roomCode: room.roomCode });
    });
  }

  cacheElements();
  bindEvents();
  window.VoxelOnline = {
    open,
    handleLocalGameOver,
    isMatchActive: () => matchActive
  };
}());
