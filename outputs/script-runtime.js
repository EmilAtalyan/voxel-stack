const COLS = 10;
const ROWS = 20;
const BLOCK_SIZE = 30;
const NEXT_BLOCK_SIZE = 22;
const MINI_BLOCK_SIZE = 28;
const NEXT_QUEUE_SIZE = 3;

const STORAGE_KEYS = {
  settings: "voxelStackSettings",
  savedGame: "voxelStackSavedGame",
  highScore: "voxelStackHighScore",
  bestScores: "voxelStackBestScores",
  recordReset: "voxelStackRecordReset20260714Profile2",
  selectedMode: "voxelStackSelectedMode",
  language: "voxelStackLanguage",
  languageReset: "voxelStackLanguageReset20260712",
  selectedMenuTrack: "selectedMenuTrack",
  selectedGameplayTrack: "selectedGameplayTrack",
  selectedGameplayPlaylist: "selectedGameplayPlaylist",
  playerProfile: "voxelStackPlayerProfile"
};

const OVERLAY_ICON_SOURCES = {
  "icon-continue": "assets/images/menu/icon-continue.png",
  "icon-play": "assets/images/menu/icon-play.png",
  "icon-restart": "assets/images/menu/icon-play.png",
  "icon-settings": "assets/images/menu/icon-settings.png",
  "icon-modes": "assets/images/menu/icon-modes.png"
};

const MUSIC_TRACKS = [
  {
    id: "menu-background",
    name: "Menu Background",
    src: "assets/audio/music/menu-background.mp3",
    baseVolume: 0.42
  },
  {
    id: "cyberpunk-gameplay",
    name: "Cyberpunk Gameplay",
    src: "assets/audio/music/gameplay-music.mp3",
    baseVolume: 0.72
  },
  {
    id: "berry-groovy",
    name: "Berry Groovy",
    src: "assets/audio/music/berry-groovy.mp3",
    baseVolume: 0.68
  },
  {
    id: "the-mountain",
    name: "The Mountain",
    src: "assets/audio/music/the-mountain.mp3",
    baseVolume: 0.68
  }
];

const DEFAULT_MENU_TRACK_ID = "menu-background";
const DEFAULT_GAMEPLAY_TRACK_ID = "cyberpunk-gameplay";
const MENU_TRACKS = MUSIC_TRACKS;
const GAMEPLAY_TRACKS = MUSIC_TRACKS;

const SFX_SOURCES = {
  hover: "assets/audio/sfx/ui-hover.mp3",
  select: "assets/audio/sfx/ui-select.mp3",
  error: "assets/audio/sfx/ui-error.wav"
};

const SFX_ALIASES = {
  "line-clear": "lineClear",
  "game-over": "error"
};

const GAME_STATES = {
  mainMenu: "mainMenu",
  modeSelect: "modeSelect",
  settings: "settings",
  controls: "controls",
  playing: "playing",
  lineClearing: "lineClearing",
  paused: "paused",
  countdown: "countdown",
  gameOver: "gameOver"
};

const DEFAULT_SETTINGS = {
  language: "ru",
  masterVolume: 100,
  lastMasterVolume: 100,
  music: true,
  musicVolume: 75,
  lastMusicVolume: 75,
  soundEffects: true,
  effectsVolume: 85,
  lastEffectsVolume: 85,
  ghostPiece: true,
  showGrid: true,
  startLevel: 1
};

const translations = {
  ru: {
    startGame: "\u041d\u0430\u0447\u0430\u0442\u044c \u0438\u0433\u0440\u0443",
    continueGame: "\u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c \u0438\u0433\u0440\u0443",
    modes: "\u0420\u0435\u0436\u0438\u043c\u044b",
    settings: "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438",
    soundCategory: "\u0417\u0432\u0443\u043a",
    gameCategory: "\u0418\u0433\u0440\u0430",
    languagesCategory: "\u042f\u0437\u044b\u043a\u0438",
    controlsCategory: "\u0423\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435",
    aboutGame: "\u041e\u0431 \u0438\u0433\u0440\u0435",
    exit: "\u0412\u044b\u0445\u043e\u0434",
    selectedMode: "\u0412\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c",
    classicMode: "\u041a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u0440\u0435\u0436\u0438\u043c",
    relaxMode: "\u0420\u0435\u0436\u0438\u043c \u043e\u0442\u0434\u044b\u0445\u0430",
    speedMode: "\u0421\u043a\u043e\u0440\u043e\u0441\u0442\u043d\u043e\u0439 \u0440\u0435\u0436\u0438\u043c",
    survivalMode: "\u0420\u0435\u0436\u0438\u043c \u0432\u044b\u0436\u0438\u0432\u0430\u043d\u0438\u044f",
    challengeMode: "\u0420\u0435\u0436\u0438\u043c \u0438\u0441\u043f\u044b\u0442\u0430\u043d\u0438\u0439",
    timeAttackMode: "\u0418\u0433\u0440\u0430 \u043d\u0430 \u0432\u0440\u0435\u043c\u044f",
    hardcoreMode: "\u0425\u0430\u0440\u0434\u043a\u043e\u0440\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c",
    active: "\u0410\u043a\u0442\u0438\u0432\u0435\u043d",
    selected: "\u0412\u044b\u0431\u0440\u0430\u043d",
    available: "\u0414\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    comingSoon: "\u0421\u043a\u043e\u0440\u043e",
    soundEffects: "\u0417\u0432\u0443\u043a\u043e\u0432\u044b\u0435 \u044d\u0444\u0444\u0435\u043a\u0442\u044b",
    music: "\u041c\u0443\u0437\u044b\u043a\u0430",
    musicVolume: "\u0413\u0440\u043e\u043c\u043a\u043e\u0441\u0442\u044c \u043c\u0443\u0437\u044b\u043a\u0438",
    menuMusic: "\u041c\u0443\u0437\u044b\u043a\u0430 \u043c\u0435\u043d\u044e",
    menuMusicHint: "\u0413\u043b\u0430\u0432\u043d\u043e\u0435 \u043c\u0435\u043d\u044e, \u0440\u0435\u0436\u0438\u043c\u044b, \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438",
    gameplayMusicSetting: "\u041c\u0443\u0437\u044b\u043a\u0430 \u0438\u0433\u0440\u044b",
    gameplayMusicHint: "\u0412\u043e \u0432\u0440\u0435\u043c\u044f \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0439 \u0438\u0433\u0440\u044b",
    chooseMusic: "\u0412\u044b\u0431\u043e\u0440 \u043c\u0443\u0437\u044b\u043a\u0438",
    musicSelection: "\u0412\u044b\u0431\u043e\u0440 \u043c\u0443\u0437\u044b\u043a\u0438",
    musicSelectionHint: "\u041c\u0443\u0437\u044b\u043a\u0430 \u043c\u0435\u043d\u044e \u0438 \u043c\u0443\u0437\u044b\u043a\u0430 \u0438\u0433\u0440\u044b",
    chooseMenuMusic: "\u0412\u044b\u0431\u043e\u0440 \u043c\u0443\u0437\u044b\u043a\u0438 \u043c\u0435\u043d\u044e",
    chooseGameplayMusic: "\u0412\u044b\u0431\u043e\u0440 \u043c\u0443\u0437\u044b\u043a\u0438 \u0438\u0433\u0440\u044b",
    musicPickerHint: "\u041c\u043e\u0436\u0435\u0442\u0435 \u0438\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u0432\u044b\u0431\u043e\u0440 \u043f\u0435\u0440\u0435\u0434 \u043d\u0430\u0436\u0430\u0442\u0438\u0435\u043c \u043a\u043d\u043e\u043f\u043a\u0438 \u00ab\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c\u00bb.",
    open: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c",
    save: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c",
    cancel: "\u041e\u0442\u043c\u0435\u043d\u0430",
    effectsVolume: "\u0413\u0440\u043e\u043c\u043a\u043e\u0441\u0442\u044c \u044d\u0444\u0444\u0435\u043a\u0442\u043e\u0432",
    masterVolume: "\u041e\u0431\u0449\u0430\u044f \u0433\u0440\u043e\u043c\u043a\u043e\u0441\u0442\u044c",
    ghostPiece: "\u0422\u0435\u043d\u044c \u0444\u0438\u0433\u0443\u0440\u044b",
    showGrid: "\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u044c \u0441\u0435\u0442\u043a\u0443",
    language: "\u042f\u0437\u044b\u043a",
    controls: "\u0423\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435",
    back: "\u041d\u0430\u0437\u0430\u0434",
    close: "\u0417\u0430\u043a\u0440\u044b\u0442\u044c",
    pause: "\u041f\u0430\u0443\u0437\u0430",
    resume: "\u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c",
    restart: "\u041d\u0430\u0447\u0430\u0442\u044c \u0437\u0430\u043d\u043e\u0432\u043e",
    mainMenu: "\u0413\u043b\u0430\u0432\u043d\u043e\u0435 \u043c\u0435\u043d\u044e",
    gameOver: "\u0418\u0433\u0440\u0430 \u043e\u043a\u043e\u043d\u0447\u0435\u043d\u0430",
    getReady: "\u041f\u0440\u0438\u0433\u043e\u0442\u043e\u0432\u044c\u0441\u044f",
    go: "\u0412\u043f\u0435\u0440\u0451\u0434!",
    noSavedGame: "\u041d\u0435\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u043e\u0439 \u0438\u0433\u0440\u044b.",
    score: "\u0421\u0447\u0451\u0442",
    lines: "\u041b\u0438\u043d\u0438\u0438",
    level: "\u0423\u0440\u043e\u0432\u0435\u043d\u044c",
    highScore: "\u0420\u0435\u043a\u043e\u0440\u0434",
    next: "\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435",
    hold: "\u0417\u0430\u043f\u0430\u0441",
    bonuses: "\u0411\u043e\u043d\u0443\u0441\u044b",
    bonusReady: "\u041d\u0435\u0442 \u0431\u043e\u043d\u0443\u0441\u043e\u0432",
    moveLeft: "\u0414\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u0432\u043b\u0435\u0432\u043e",
    moveRight: "\u0414\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u0432\u043f\u0440\u0430\u0432\u043e",
    softDrop: "\u041c\u044f\u0433\u043a\u043e\u0435 \u043f\u0430\u0434\u0435\u043d\u0438\u0435",
    hardDrop: "\u041c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u043e\u0435 \u043f\u0430\u0434\u0435\u043d\u0438\u0435",
    rotate: "\u041f\u043e\u0432\u043e\u0440\u043e\u0442",
    pauseBack: "\u041f\u0430\u0443\u0437\u0430 / \u041d\u0430\u0437\u0430\u0434",
    modeSelect: "\u0412\u044b\u0431\u043e\u0440 \u0440\u0435\u0436\u0438\u043c\u0430",
    options: "\u041f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u044b",
    keyboard: "\u041a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",
    exitHelp: "\u041c\u043e\u0436\u043d\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u044c \u0432\u043a\u043b\u0430\u0434\u043a\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u0447\u0442\u043e\u0431\u044b \u0432\u044b\u0439\u0442\u0438.",
    classicModeSelected: "\u041a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u0440\u0435\u0436\u0438\u043c \u0432\u044b\u0431\u0440\u0430\u043d.",
    relaxModeSelected: "\u0420\u0435\u0436\u0438\u043c \u043e\u0442\u0434\u044b\u0445\u0430 \u0432\u044b\u0431\u0440\u0430\u043d.",
    relaxSaves: "\u0416\u0438\u0437\u043d\u0438",
    relaxSaveUsed: "\u0421\u043f\u0430\u0441\u0435\u043d\u0438\u0435 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u043e",
    relaxSavesUsed: "\u0421\u043f\u0430\u0441\u0435\u043d\u0438\u0439 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u043e",
    holdHint: "C \u2014 \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0444\u0438\u0433\u0443\u0440\u0443\n1 \u0440\u0430\u0437 \u0437\u0430 \u043f\u0430\u0434\u0435\u043d\u0438\u0435",
    gameplayHint: "\u0421\u0442\u0440\u0435\u043b\u043a\u0438 \u0434\u0432\u0438\u0433\u0430\u044e\u0442 \u0438 \u0432\u0440\u0430\u0449\u0430\u044e\u0442. Space \u0440\u043e\u043d\u044f\u0435\u0442. P \u0441\u0442\u0430\u0432\u0438\u0442 \u043f\u0430\u0443\u0437\u0443.",
    howToPlayTitle: "\u041a\u0430\u043a \u0438\u0433\u0440\u0430\u0442\u044c",
    howToPlayText: "\u0421\u043e\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u0433\u043e\u0440\u0438\u0437\u043e\u043d\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u043b\u0438\u043d\u0438\u0438. \u0427\u0435\u043c \u0431\u043e\u043b\u044c\u0448\u0435 \u043b\u0438\u043d\u0438\u0439 \u0432\u044b \u043e\u0447\u0438\u0449\u0430\u0435\u0442\u0435, \u0442\u0435\u043c \u0432\u044b\u0448\u0435 \u0443\u0440\u043e\u0432\u0435\u043d\u044c. \u0427\u0435\u043c \u0432\u044b\u0448\u0435 \u0443\u0440\u043e\u0432\u0435\u043d\u044c, \u0442\u0435\u043c \u0431\u044b\u0441\u0442\u0440\u0435\u0435 \u043f\u0430\u0434\u0430\u044e\u0442 \u0444\u0438\u0433\u0443\u0440\u044b.",
    bestCombo: "\u041b\u0443\u0447\u0448\u0435\u0435 \u043a\u043e\u043c\u0431\u043e",
    tetrisCount: "Tetris",
    perfectClearCount: "Perfect Clear",
    piecesPlaced: "\u0424\u0438\u0433\u0443\u0440 \u043f\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d\u043e",
    playTime: "\u0412\u0440\u0435\u043c\u044f \u0438\u0433\u0440\u044b",
    pausedDetails: "\u041f\u0430\u0434\u0430\u044e\u0449\u0430\u044f \u0444\u0438\u0433\u0443\u0440\u0430 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0430.",
    newHighScore: "\u041d\u043e\u0432\u044b\u0439 \u0440\u0435\u043a\u043e\u0440\u0434!",
    empty: "\u041f\u0443\u0441\u0442\u043e",
    on: "\u0412\u041a\u041b",
    off: "\u0412\u042b\u041a\u041b",
    modeDescriptionClassic: "\u041a\u043b\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u0440\u0435\u0436\u0438\u043c \u043f\u0430\u0434\u0430\u044e\u0449\u0438\u0445 \u0431\u043b\u043e\u043a\u043e\u0432. \u041e\u0447\u0438\u0449\u0430\u0439\u0442\u0435 \u043b\u0438\u043d\u0438\u0438, \u043d\u0430\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u043e\u0447\u043a\u0438, \u043f\u043e\u0432\u044b\u0448\u0430\u0439\u0442\u0435 \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u0438 \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u043f\u043e\u0431\u0438\u0442\u044c \u0440\u0435\u043a\u043e\u0440\u0434.",
    modeDescriptionRelax: "\u0421\u043f\u043e\u043a\u043e\u0439\u043d\u044b\u0439 \u0438 \u0431\u043e\u043b\u0435\u0435 \u043c\u0435\u0434\u043b\u0435\u043d\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c \u0434\u043b\u044f \u043a\u043e\u043c\u0444\u043e\u0440\u0442\u043d\u043e\u0439 \u0438\u0433\u0440\u044b. \u0424\u0438\u0433\u0443\u0440\u044b \u043f\u0430\u0434\u0430\u044e\u0442 \u043c\u0435\u0434\u043b\u0435\u043d\u043d\u0435\u0435, \u0443\u0440\u043e\u0432\u043d\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 \u043c\u044f\u0433\u0447\u0435, \u0430 \u0443 \u0438\u0433\u0440\u043e\u043a\u0430 \u0431\u043e\u043b\u044c\u0448\u0435 \u0432\u0440\u0435\u043c\u0435\u043d\u0438 \u043d\u0430 \u0440\u0430\u0437\u043c\u044b\u0448\u043b\u0435\u043d\u0438\u044f.",
    modeDescriptionSpeed: "\u0411\u043e\u043b\u0435\u0435 \u0431\u044b\u0441\u0442\u0440\u044b\u0439 \u0440\u0435\u0436\u0438\u043c, \u0433\u0434\u0435 \u0444\u0438\u0433\u0443\u0440\u044b \u043f\u0430\u0434\u0430\u044e\u0442 \u0431\u044b\u0441\u0442\u0440\u043e, \u0430 \u0441\u043b\u043e\u0436\u043d\u043e\u0441\u0442\u044c \u0440\u0430\u0441\u0442\u0451\u0442 \u0440\u0430\u043d\u044c\u0448\u0435. \u0425\u043e\u0440\u043e\u0448\u043e \u043f\u043e\u0434\u0445\u043e\u0434\u0438\u0442 \u0438\u0433\u0440\u043e\u043a\u0430\u043c, \u043a\u043e\u0442\u043e\u0440\u044b\u043c \u043d\u0443\u0436\u0435\u043d \u0431\u044b\u0441\u0442\u0440\u044b\u0439 \u0432\u044b\u0437\u043e\u0432.",
    modeDescriptionSurvival: "\u0411\u043e\u043b\u0435\u0435 \u0441\u043b\u043e\u0436\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c, \u0433\u0434\u0435 \u0441\u043d\u0438\u0437\u0443 \u043c\u043e\u0433\u0443\u0442 \u043f\u043e\u044f\u0432\u043b\u044f\u0442\u044c\u0441\u044f \u043c\u0443\u0441\u043e\u0440\u043d\u044b\u0435 \u043b\u0438\u043d\u0438\u0438. \u0418\u0433\u0440\u043e\u043a \u0434\u043e\u043b\u0436\u0435\u043d \u043f\u0440\u043e\u0434\u0435\u0440\u0436\u0430\u0442\u044c\u0441\u044f \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0434\u043e\u043b\u044c\u0448\u0435.",
    modeDescriptionChallenge: "\u0420\u0435\u0436\u0438\u043c \u0441 \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u044b\u043c\u0438 \u0446\u0435\u043b\u044f\u043c\u0438: \u043e\u0447\u0438\u0441\u0442\u0438\u0442\u044c \u0437\u0430\u0434\u0430\u043d\u043d\u043e\u0435 \u0447\u0438\u0441\u043b\u043e \u043b\u0438\u043d\u0438\u0439, \u043d\u0430\u0431\u0440\u0430\u0442\u044c \u043d\u0443\u0436\u043d\u044b\u0439 \u0441\u0447\u0451\u0442, \u0441\u0434\u0435\u043b\u0430\u0442\u044c \u043a\u043e\u043c\u0431\u043e \u0438\u043b\u0438 \u043f\u0440\u043e\u0434\u0435\u0440\u0436\u0430\u0442\u044c\u0441\u044f \u043e\u043f\u0440\u0435\u0434\u0435\u043b\u0451\u043d\u043d\u043e\u0435 \u0432\u0440\u0435\u043c\u044f.",
    modeDescriptionTimeAttack: "\u0420\u0435\u0436\u0438\u043c \u043d\u0430 \u0432\u0440\u0435\u043c\u044f, \u0433\u0434\u0435 \u0443 \u0438\u0433\u0440\u043e\u043a\u0430 \u0435\u0441\u0442\u044c 3 \u0438\u043b\u0438 5 \u043c\u0438\u043d\u0443\u0442, \u0447\u0442\u043e\u0431\u044b \u043d\u0430\u0431\u0440\u0430\u0442\u044c \u043a\u0430\u043a \u043c\u043e\u0436\u043d\u043e \u0431\u043e\u043b\u044c\u0448\u0435 \u043e\u0447\u043a\u043e\u0432.",
    modeDescriptionHardcore: "\u0421\u043b\u043e\u0436\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c \u0434\u043b\u044f \u043e\u043f\u044b\u0442\u043d\u044b\u0445 \u0438\u0433\u0440\u043e\u043a\u043e\u0432. \u0411\u043e\u043b\u0435\u0435 \u0432\u044b\u0441\u043e\u043a\u0430\u044f \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c, \u043c\u0435\u043d\u044c\u0448\u0435 \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u043e\u043a \u0438 \u0431\u043e\u043b\u044c\u0448\u0435 \u0434\u0430\u0432\u043b\u0435\u043d\u0438\u044f."
  },
  en: {
    startGame: "Start Game",
    continueGame: "Continue Game",
    modes: "Modes",
    settings: "Settings",
    soundCategory: "Sound",
    gameCategory: "Game",
    languagesCategory: "Languages",
    controlsCategory: "Controls",
    aboutGame: "About Game",
    exit: "Exit",
    selectedMode: "Selected Mode",
    classicMode: "Classic Mode",
    relaxMode: "Relax Mode",
    speedMode: "Speed Mode",
    survivalMode: "Survival Mode",
    challengeMode: "Challenge Mode",
    timeAttackMode: "Time Attack",
    hardcoreMode: "Hardcore Mode",
    active: "Active",
    selected: "Selected",
    available: "Available",
    comingSoon: "Coming Soon",
    soundEffects: "Sound Effects",
    music: "Music",
    musicVolume: "Music Volume",
    menuMusic: "Menu Music",
    menuMusicHint: "Main menu, settings, pause",
    gameplayMusicSetting: "Gameplay Music",
    gameplayMusicHint: "During active gameplay",
    chooseMusic: "Choose Music",
    musicSelection: "Choose Music",
    musicSelectionHint: "Menu music and gameplay music",
    chooseMenuMusic: "Choose Menu Music",
    chooseGameplayMusic: "Choose Gameplay Music",
    musicPickerHint: "You can change the selection before pressing Save.",
    open: "Open",
    save: "Save",
    cancel: "Cancel",
    effectsVolume: "Effects Volume",
    masterVolume: "Master Volume",
    ghostPiece: "Ghost Piece",
    showGrid: "Show Grid",
    language: "Language",
    controls: "Controls",
    back: "Back",
    close: "Close",
    pause: "Pause",
    resume: "Resume",
    restart: "Restart",
    mainMenu: "Main Menu",
    gameOver: "Game Over",
    getReady: "Get Ready",
    go: "GO!",
    noSavedGame: "No saved game.",
    score: "Score",
    lines: "Lines",
    level: "Level",
    highScore: "High Score",
    next: "Next",
    hold: "Hold",
    bonuses: "Bonuses",
    bonusReady: "No bonuses",
    moveLeft: "Move Left",
    moveRight: "Move Right",
    softDrop: "Soft Drop",
    hardDrop: "Hard Drop",
    rotate: "Rotate",
    pauseBack: "Pause / Back",
    modeSelect: "Mode Select",
    options: "Options",
    keyboard: "Keyboard",
    exitHelp: "You can close the browser tab to exit.",
    classicModeSelected: "Classic Mode selected.",
    relaxModeSelected: "Relax Mode selected.",
    relaxSaves: "Lives",
    relaxSaveUsed: "Save used",
    relaxSavesUsed: "Saves used",
    holdHint: "C - hold piece\nonce per drop",
    gameplayHint: "Arrows move and rotate. Space drops. P pauses.",
    howToPlayTitle: "How to Play",
    howToPlayText: "Clear horizontal lines. The more lines you clear, the higher your level becomes. Higher levels make pieces fall faster.",
    bestCombo: "Best Combo",
    tetrisCount: "Tetris",
    perfectClearCount: "Perfect Clear",
    piecesPlaced: "Pieces Placed",
    playTime: "Play Time",
    pausedDetails: "The falling piece is stopped.",
    newHighScore: "New High Score!",
    empty: "Empty",
    on: "ON",
    off: "OFF",
    modeDescriptionClassic: "Classic falling-block gameplay. Clear lines, earn points, increase your level and try to beat your high score.",
    modeDescriptionRelax: "A calm and slower mode for comfortable play. Pieces fall more slowly, levels increase gently, and the player has more time to think.",
    modeDescriptionSpeed: "A faster mode where pieces fall quickly and the difficulty increases sooner. Good for players who want a fast challenge.",
    modeDescriptionSurvival: "A harder mode where garbage lines can appear from the bottom. The player must survive as long as possible.",
    modeDescriptionChallenge: "A mode with specific goals, such as clearing a number of lines, reaching a target score, making combos or surviving for a set time.",
    modeDescriptionTimeAttack: "A timed mode where the player has 3 or 5 minutes to score as many points as possible.",
    modeDescriptionHardcore: "A difficult mode for experienced players. Faster speed, fewer assists, and more pressure."
  },
  fr: {
    startGame: "Commencer",
    continueGame: "Continuer",
    modes: "Modes",
    settings: "Parametres",
    soundCategory: "Son",
    gameCategory: "Jeu",
    languagesCategory: "Langues",
    controlsCategory: "Commandes",
    aboutGame: "A propos du jeu",
    exit: "Quitter",
    selectedMode: "Mode selectionne",
    classicMode: "Mode classique",
    relaxMode: "Mode detente",
    speedMode: "Mode vitesse",
    survivalMode: "Mode survie",
    challengeMode: "Mode defi",
    timeAttackMode: "Contre-la-montre",
    hardcoreMode: "Mode hardcore",
    active: "Actif",
    selected: "Selectionne",
    available: "Disponible",
    comingSoon: "Bientot disponible",
    soundEffects: "Effets sonores",
    music: "Musique",
    musicVolume: "Volume musique",
    menuMusic: "Musique du menu",
    menuMusicHint: "Menu principal, modes, parametres",
    gameplayMusicSetting: "Musique du jeu",
    gameplayMusicHint: "Pendant la partie",
    chooseMusic: "Choisir la musique",
    musicSelection: "Choisir la musique",
    musicSelectionHint: "Musique du menu et musique du jeu",
    chooseMenuMusic: "Choisir la musique du menu",
    chooseGameplayMusic: "Choisir la musique du jeu",
    musicPickerHint: "Vous pouvez modifier la selection avant d'appuyer sur Enregistrer.",
    open: "Ouvrir",
    save: "Enregistrer",
    cancel: "Annuler",
    effectsVolume: "Volume effets",
    masterVolume: "Volume general",
    ghostPiece: "Ombre de la piece",
    showGrid: "Afficher la grille",
    language: "Langue",
    controls: "Commandes",
    back: "Retour",
    close: "Fermer",
    pause: "Pause",
    resume: "Reprendre",
    restart: "Recommencer",
    mainMenu: "Menu principal",
    gameOver: "Fin de partie",
    getReady: "Prepare-toi",
    go: "GO !",
    noSavedGame: "Aucune partie sauvegardee.",
    score: "Score",
    lines: "Lignes",
    level: "Niveau",
    highScore: "Meilleur score",
    next: "Suivantes",
    hold: "Reserve",
    bonuses: "Bonus",
    bonusReady: "Aucun bonus",
    moveLeft: "Deplacer a gauche",
    moveRight: "Deplacer a droite",
    softDrop: "Descente rapide",
    hardDrop: "Chute instantanee",
    rotate: "Rotation",
    pauseBack: "Pause / Retour",
    modeSelect: "Choix du mode",
    options: "Options",
    keyboard: "Clavier",
    exitHelp: "Vous pouvez fermer l'onglet du navigateur pour quitter.",
    classicModeSelected: "Mode classique selectionne.",
    relaxModeSelected: "Mode detente selectionne.",
    relaxSaves: "Vies",
    relaxSaveUsed: "Sauvetage utilise",
    relaxSavesUsed: "Sauvetages utilises",
    holdHint: "C - garder la piece\n1 fois par chute",
    gameplayHint: "Les fleches deplacent et tournent. Space fait tomber. P met en pause.",
    howToPlayTitle: "Comment jouer",
    howToPlayText: "Completez des lignes horizontales. Plus vous effacez de lignes, plus le niveau augmente. Les niveaux eleves accelerent la chute des pieces.",
    bestCombo: "Meilleur combo",
    tetrisCount: "Tetris",
    perfectClearCount: "Perfect Clear",
    piecesPlaced: "Pieces posees",
    playTime: "Temps de jeu",
    pausedDetails: "La piece en chute est arretee.",
    newHighScore: "Nouveau meilleur score !",
    empty: "Vide",
    on: "ON",
    off: "OFF",
    modeDescriptionClassic: "Jeu classique de blocs qui tombent. Effacez des lignes, gagnez des points, augmentez votre niveau et essayez de battre votre meilleur score.",
    modeDescriptionRelax: "Un mode calme et plus lent pour jouer confortablement. Les pieces tombent plus doucement, les niveaux progressent en douceur et le joueur a plus de temps pour reflechir.",
    modeDescriptionSpeed: "Un mode plus rapide ou les pieces tombent vite et ou la difficulte augmente plus tot. Ideal pour les joueurs qui veulent un defi rapide.",
    modeDescriptionSurvival: "Un mode plus difficile ou des lignes de penalite peuvent apparaitre par le bas. Le joueur doit survivre le plus longtemps possible.",
    modeDescriptionChallenge: "Un mode avec des objectifs precis, comme effacer un nombre de lignes, atteindre un score cible, faire des combos ou survivre pendant une duree donnee.",
    modeDescriptionTimeAttack: "Un mode chronometre ou le joueur dispose de 3 ou 5 minutes pour marquer le plus de points possible.",
    modeDescriptionHardcore: "Un mode difficile pour les joueurs experimentes. Vitesse plus elevee, moins d'aides et plus de pression."
  }
};

const LANGUAGE_LABELS = {
  ru: "\u0420\u0443\u0441\u0441\u043a\u0438\u0439",
  en: "English",
  fr: "Fran\u00e7ais"
};

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const nextCanvas = document.getElementById("nextCanvas");
const nextCtx = nextCanvas.getContext("2d");
const holdCanvas = document.getElementById("holdCanvas");
const holdCtx = holdCanvas.getContext("2d");

const screens = {
  mainMenu: document.getElementById("mainMenuScreen"),
  modeSelect: document.getElementById("modesScreen"),
  settings: document.getElementById("settingsScreen"),
  controls: document.getElementById("controlsScreen"),
  game: document.getElementById("gameScreen")
};

const ui = {
  selectedModeLabel: document.getElementById("selectedModeLabel"),
  selectedModeValue: document.getElementById("selectedModeValue"),
  menuHighScore: document.querySelector("#mainMenuScreen .menu-high-score-readout"),
  menuMessage: document.getElementById("menuMessage"),
  gameModeLabel: document.getElementById("gameModeLabel"),
  score: document.getElementById("score"),
  lines: document.getElementById("lines"),
  level: document.getElementById("level"),
  highScore: document.getElementById("highScore"),
  relaxSaveIndicator: document.getElementById("relaxSaveIndicator"),
  relaxLivesHearts: document.getElementById("relaxLivesHearts"),
  relaxLivesCount: document.getElementById("relaxLivesCount"),
  bonusList: document.getElementById("bonusList"),
  overlay: document.getElementById("gameOverlay"),
  overlayTitle: document.getElementById("overlayTitle"),
  overlayDetails: document.getElementById("overlayDetails"),
  overlayActions: document.getElementById("overlayActions"),
  soundValue: document.getElementById("soundValue"),
  musicValue: document.getElementById("musicValue"),
  musicVolume: document.getElementById("musicVolume"),
  musicVolumeValue: document.getElementById("musicVolumeValue"),
  musicPickerSettingsLabel: document.getElementById("musicPickerSettingsLabel"),
  musicPickerSettingsHint: document.getElementById("musicPickerSettingsHint"),
  musicPickerButtonText: document.getElementById("musicPickerButtonText"),
  effectsVolume: document.getElementById("effectsVolume"),
  effectsVolumeValue: document.getElementById("effectsVolumeValue"),
  masterVolume: document.getElementById("masterVolume"),
  masterVolumeValue: document.getElementById("masterVolumeValue"),
  musicVolumeRow: document.getElementById("musicVolumeRow"),
  effectsVolumeRow: document.getElementById("effectsVolumeRow"),
  ghostValue: document.getElementById("ghostValue"),
  gridValue: document.getElementById("gridValue"),
  languageOptions: document.querySelectorAll("[data-language]"),
  continueGameButton: document.getElementById("continueGameButton"),
  musicPickerOverlay: document.getElementById("musicPickerOverlay"),
  musicPickerTitle: document.getElementById("musicPickerTitle"),
  menuMusicPickerList: document.getElementById("menuMusicPickerList"),
  gameplayMusicPickerList: document.getElementById("gameplayMusicPickerList"),
  musicPickerMenuTitle: document.getElementById("musicPickerMenuTitle"),
  musicPickerGameplayTitle: document.getElementById("musicPickerGameplayTitle"),
  musicPickerHint: document.getElementById("musicPickerHint")
};

const buttons = {
  startGame: document.getElementById("startGameButton"),
  continueGame: document.getElementById("continueGameButton"),
  modes: document.getElementById("modesButton"),
  settings: document.getElementById("settingsButton"),
  exit: document.getElementById("exitButton"),
  modesBack: document.getElementById("modesBackButton"),
  classicMode: document.getElementById("classicModeButton"),
  relaxMode: document.getElementById("relaxModeButton"),
  settingsBack: document.getElementById("settingsBackButton"),
  soundToggle: document.getElementById("soundToggle"),
  musicToggle: document.getElementById("musicToggle"),
  musicPicker: document.getElementById("musicPickerButton"),
  ghostToggle: document.getElementById("ghostToggle"),
  gridToggle: document.getElementById("gridToggle"),
  controls: document.getElementById("controlsButton"),
  controlsBack: document.getElementById("controlsBackButton"),
  musicPickerCancel: document.getElementById("musicPickerCancelButton"),
  musicPickerSave: document.getElementById("musicPickerSaveButton"),
  pause: document.getElementById("pauseButton"),
  restart: document.getElementById("restartButton")
};

const COLORS = {
  I: "#22d3ee",
  O: "#facc15",
  T: "#a855f7",
  S: "#22c55e",
  Z: "#fb365d",
  J: "#3b82f6",
  L: "#fb923c"
};

const BLOCK_PALETTES = {
  I: { main: "#22d3ee", light: "#a5f3fc", dark: "#0891b2", glow: "rgba(34, 211, 238, 0.65)" },
  O: { main: "#facc15", light: "#fef08a", dark: "#ca8a04", glow: "rgba(250, 204, 21, 0.6)" },
  T: { main: "#a855f7", light: "#e9d5ff", dark: "#7e22ce", glow: "rgba(168, 85, 247, 0.65)" },
  S: { main: "#22c55e", light: "#bbf7d0", dark: "#15803d", glow: "rgba(34, 197, 94, 0.6)" },
  Z: { main: "#fb365d", light: "#fecdd3", dark: "#be123c", glow: "rgba(251, 54, 93, 0.6)" },
  J: { main: "#3b82f6", light: "#bfdbfe", dark: "#1d4ed8", glow: "rgba(59, 130, 246, 0.65)" },
  L: { main: "#fb923c", light: "#fed7aa", dark: "#c2410c", glow: "rgba(251, 146, 60, 0.65)" }
};

const RELAX_GLASS_COLORS = {
  I: { main: "#2dd4bf", light: "#99f6e4", dark: "#0f766e", glow: "rgba(45, 212, 191, 0.65)" },
  O: { main: "#34d399", light: "#bbf7d0", dark: "#15803d", glow: "rgba(52, 211, 153, 0.62)" },
  T: { main: "#67e8f9", light: "#cffafe", dark: "#0891b2", glow: "rgba(103, 232, 249, 0.62)" },
  S: { main: "#22c55e", light: "#bbf7d0", dark: "#166534", glow: "rgba(34, 197, 94, 0.58)" },
  Z: { main: "#14b8a6", light: "#ccfbf1", dark: "#0f766e", glow: "rgba(20, 184, 166, 0.6)" },
  J: { main: "#38bdf8", light: "#bae6fd", dark: "#0369a1", glow: "rgba(56, 189, 248, 0.62)" },
  L: { main: "#84cc16", light: "#d9f99d", dark: "#4d7c0f", glow: "rgba(132, 204, 22, 0.58)" }
};

const COLOR_TO_PIECE_TYPE = {
  "#22d3ee": "I",
  "#00d8ff": "I",
  "#facc15": "O",
  "#ffd93d": "O",
  "#a855f7": "T",
  "#b56dff": "T",
  "#22c55e": "S",
  "#52d273": "S",
  "#fb365d": "Z",
  "#ff5f6d": "Z",
  "#3b82f6": "J",
  "#4d8dff": "J",
  "#fb923c": "L",
  "#ff9f43": "L"
};

// Each matrix describes the visible cells of one classic tetromino.
const TETROMINOES = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
  ],
  O: [
    [1, 1],
    [1, 1]
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0]
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0]
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0]
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0]
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0]
  ]
};

const LINE_POINTS = [0, 100, 300, 500, 800];
const COMBO_BONUS_POINTS = 50;
const BACK_TO_BACK_BONUS_POINTS = 200;
const PERFECT_CLEAR_BONUS_POINTS = 3000;
const BONUS_MESSAGE_DURATION = 2200;
const BONUS_MESSAGE_FADE_IN = 140;
const BONUS_MESSAGE_FADE_OUT = 280;
const MAX_BONUS_MESSAGES = 3;
const PIECE_TYPES = Object.keys(TETROMINOES);
const GAME_MODES = {
  classic: { id: "classic", available: true, titleKey: "classicMode", themeClass: "theme-classic" },
  relax: { id: "relax", available: true, titleKey: "relaxMode", themeClass: "theme-relax" },
  speed: { id: "speed", available: false, titleKey: "speedMode", themeClass: "theme-speed" },
  survival: { id: "survival", available: false, titleKey: "survivalMode", themeClass: "theme-survival" },
  challenge: { id: "challenge", available: false, titleKey: "challengeMode", themeClass: "theme-challenge" },
  time: { id: "time", available: false, titleKey: "timeAttackMode", themeClass: "theme-time" },
  hardcore: { id: "hardcore", available: false, titleKey: "hardcoreMode", themeClass: "theme-hardcore" }
};
const ACTIVE_MODES = Object.keys(GAME_MODES).filter((modeId) => GAME_MODES[modeId].available);
const MODE_THEME_CLASSES = Object.values(GAME_MODES).map((mode) => mode.themeClass);
const RELAX_MAX_SAVES = 3;
const LINE_CLEAR_TIMING = {
  highlight: 90,
  cracks: 90,
  crumble: 140,
  collapse: 170,
  dust: 230
};
const LINE_CLEAR_DURATION = LINE_CLEAR_TIMING.highlight +
  LINE_CLEAR_TIMING.cracks +
  LINE_CLEAR_TIMING.crumble +
  LINE_CLEAR_TIMING.collapse;

function normalizeMode(modeName) {
  const aliases = {
    "Classic Mode": "classic",
    "Relax Mode": "relax",
    classic: "classic",
    relax: "relax"
  };
  const normalized = aliases[modeName] || String(modeName || "").toLowerCase();
  return ACTIVE_MODES.includes(normalized) ? normalized : "classic";
}

function getLineBreakEffectSettings(mode = selectedMode) {
  if (normalizeMode(mode) === "relax") {
    return {
      colors: ["#2dd4bf", "#34d399", "#99f6e4"],
      glow: "rgba(45, 212, 191, 0.65)",
      particleCountPerBlock: 5,
      particleLife: 420,
      particleSpeed: 1.4,
      flashAlpha: 0.35,
      shakeIntensity: 2.5,
      shakeDuration: 130,
      dustColor: "rgba(153, 246, 228, 1)"
    };
  }

  return {
    colors: ["#67e8f9", "#38bdf8", "#2563eb"],
    glow: "rgba(103, 232, 249, 0.75)",
    particleCountPerBlock: 7,
    particleLife: 360,
    particleSpeed: 2,
    flashAlpha: 0.55,
    shakeIntensity: 4,
    shakeDuration: 150,
    dustColor: "rgba(190, 225, 245, 1)"
  };
}

function getDropTrailSettings(mode = selectedMode) {
  if (normalizeMode(mode) === "relax") {
    return {
      colors: ["rgba(153, 246, 228, 0)", "rgba(153, 246, 228, 0.16)", "rgba(45, 212, 191, 0.22)", "rgba(15, 118, 110, 0)"],
      alpha: 0.55,
      duration: 190
    };
  }

  return {
    colors: ["rgba(103, 232, 249, 0)", "rgba(103, 232, 249, 0.2)", "rgba(56, 189, 248, 0.28)", "rgba(37, 99, 235, 0)"],
    alpha: 0.65,
    duration: 160
  };
}

function applyModeTheme(modeId) {
  const requestedModeId = String(modeId || "").toLowerCase();
  const themeModeId = GAME_MODES[requestedModeId]
    ? requestedModeId
    : normalizeMode(modeId);
  const mode = GAME_MODES[themeModeId] || GAME_MODES.classic;
  document.body.classList.remove(...MODE_THEME_CLASSES);
  document.body.classList.add(mode.themeClass);
  document.body.dataset.gameMode = mode.id;
}

function applyActiveModeTheme() {
  document.body.classList.remove("mode-preview-active");
  applyModeTheme(selectedMode);
}

function applyModePreviewTheme(modeId) {
  previewMode = GAME_MODES[modeId] ? modeId : null;
  applyModeTheme(previewMode || selectedMode);
  document.body.classList.toggle("mode-preview-active", Boolean(previewMode));
}

function clearModePreviewTheme() {
  previewMode = null;
  applyActiveModeTheme();
}

let gameState = GAME_STATES.mainMenu;
let selectedMode = normalizeMode(localStorage.getItem(STORAGE_KEYS.selectedMode));
let previewMode = null;
let settings = loadSettings();
let currentLanguage = loadLanguage();
settings.language = currentLanguage;
let settingsOpenedFrom = "mainMenu";
let board = createBoard();
let currentPiece = null;
let nextQueue = [];
let holdPieceType = null;
let canHold = true;
let bag = [];
let score = 0;
let lines = 0;
let level = 1;
resetRecordForFreshStart();
let modeBestScores = loadModeBestScores();
let highScore = loadHighScore(selectedMode);
let comboStreak = 0;
let backToBackTetris = false;
let bestCombo = 0;
let tetrisCount = 0;
let perfectClearCount = 0;
let piecesPlaced = 0;
let hardDropCount = 0;
let comboX2Count = 0;
let playTimeMs = 0;
let playTimerStartedAt = null;
let bonusMessages = [];
let audioState = {
  musicPlaying: false,
  musicVolume: 0,
  effectsVolume: 0,
  lastSound: null
};
let dropCounter = 0;
let lastTime = 0;
let animationFrameId = null;
let countdownTimerId = null;
let countdownStepIndex = 0;
let countdownSteps = [];
let isResumeCountdownActive = false;
let resumeCountdownTimeouts = [];
let resumeCountdownToken = 0;
let lineClearAnimation = null;
let dustParticles = [];
let hardDropTrail = null;
let screenShake = { active: false, intensity: 0, startedAt: 0, duration: 0 };
let relaxSavesRemaining = selectedMode === "relax" ? RELAX_MAX_SAVES : 0;
let relaxSavesUsed = 0;
let relaxLifeRecoveryActive = false;
let isGameResultSaved = false;
let lastGameXpGain = 0;
let lastGameCoinsGain = 0;
let lastGameTaskRewardXp = 0;
let lastGameCompletedTasksCount = 0;
let lastGameTotalTasksCount = 6;
let lastNewlyCompletedTasks = [];
let lastGameProfileBefore = null;
let lastGameProfileAfter = null;
let taskToastTimeoutIds = [];

const PROFILE_TEXTS = {
  ru: {
    level: "Уровень", profileTitle: "ПРОФИЛЬ ИГРОКА", playerName: "Имя игрока",
    editName: "Изменить", newName: "Новое имя", saveName: "Сохранить имя", cancel: "Отмена",
    statistics: "СТАТИСТИКА", dailyTasks: "ЕЖЕДНЕВНЫЕ ЗАДАНИЯ", today: "Сегодня",
    save: "Сохранить", close: "Закрыть", xpLeft: "Осталось {value} XP",
    games: "Сыграно игр", bestScore: "Лучший счёт", totalScore: "Всего очков",
    totalLines: "Всего линий", bestCombo: "Лучшее комбо", maxLevel: "Макс. уровень",
    pieces: "Фигур поставлено", reward: "Награда", claim: "Получить",
    claimed: "Получено", levelUp: "НОВЫЙ УРОВЕНЬ", xpGained: "Получено XP",
    tasksCompleted: "Задания выполнено", taskCompleted: "ЗАДАНИЕ ВЫПОЛНЕНО",
    dailyTasksButton: "Задания", dailyTasksTooltip: "Открыть ежедневные задания",
    dailyTasksModal: "ЗАДАНИЯ НА СЕГОДНЯ", dailyTasksSubtitle: "Выполняй задания и получай опыт!",
    easyTasks: "ЛЁГКИЕ", mediumTasks: "СРЕДНИЕ", hardTasks: "ТЯЖЁЛЫЕ",
    gameMode: "Режим", matchStats: "СТАТИСТИКА", rewards: "НАГРАДЫ",
    profileProgress: "ПРОГРЕСС ПРОФИЛЯ", coinsGained: "Монеты за матч",
    taskReward: "Награда за задания", playerLevel: "Уровень игрока", xpProgress: "Опыт",
    tetris: "Tetris", largeClears: "Крупные очистки"
  },
  en: {
    level: "Level", profileTitle: "PLAYER PROFILE", playerName: "Player name",
    editName: "Edit", newName: "New name", saveName: "Save name", cancel: "Cancel",
    statistics: "STATISTICS", dailyTasks: "DAILY TASKS", today: "Today",
    save: "Save", close: "Close", xpLeft: "{value} XP remaining",
    games: "Games played", bestScore: "Best score", totalScore: "Total score",
    totalLines: "Total lines", bestCombo: "Best combo", maxLevel: "Max level",
    pieces: "Pieces placed", reward: "Reward", claim: "Claim",
    claimed: "Claimed", levelUp: "LEVEL UP", xpGained: "XP gained",
    tasksCompleted: "Tasks completed", taskCompleted: "TASK COMPLETED",
    dailyTasksButton: "Tasks", dailyTasksTooltip: "Open daily tasks",
    dailyTasksModal: "TODAY'S TASKS", dailyTasksSubtitle: "Complete tasks and earn XP!",
    easyTasks: "EASY", mediumTasks: "MEDIUM", hardTasks: "HARD",
    gameMode: "Mode", matchStats: "STATISTICS", rewards: "REWARDS",
    profileProgress: "PROFILE PROGRESS", coinsGained: "Match coins",
    taskReward: "Task reward", playerLevel: "Player level", xpProgress: "XP",
    tetris: "Tetris", largeClears: "Large clears"
  },
  fr: {
    level: "Niveau", profileTitle: "PROFIL DU JOUEUR", playerName: "Nom du joueur",
    editName: "Modifier", newName: "Nouveau nom", saveName: "Enregistrer le nom", cancel: "Annuler",
    statistics: "STATISTIQUES", dailyTasks: "DÉFIS QUOTIDIENS", today: "Aujourd'hui",
    save: "Enregistrer", close: "Fermer", xpLeft: "Encore {value} XP",
    games: "Parties jouées", bestScore: "Meilleur score", totalScore: "Score total",
    totalLines: "Lignes totales", bestCombo: "Meilleur combo", maxLevel: "Niveau max.",
    pieces: "Pièces placées", reward: "Récompense", claim: "Obtenir",
    claimed: "Obtenu", levelUp: "NIVEAU SUPÉRIEUR", xpGained: "XP gagnée",
    tasksCompleted: "Défis terminés", taskCompleted: "DÉFI TERMINÉ",
    dailyTasksButton: "Défis", dailyTasksTooltip: "Ouvrir les défis quotidiens",
    dailyTasksModal: "DÉFIS DU JOUR", dailyTasksSubtitle: "Terminez les défis et gagnez de l'XP !",
    easyTasks: "FACILES", mediumTasks: "MOYENS", hardTasks: "DIFFICILES",
    gameMode: "Mode", matchStats: "STATISTIQUES", rewards: "RÉCOMPENSES",
    profileProgress: "PROGRESSION DU PROFIL", coinsGained: "Pièces du match",
    taskReward: "Récompense des défis", playerLevel: "Niveau du joueur", xpProgress: "XP",
    tetris: "Tetris", largeClears: "Grandes éliminations"
  }
};

const DAILY_TASK_CATEGORIES = ["easy", "medium", "hard"];
const DAILY_TASK_CATEGORY_TEXT = {
  easy: "easyTasks",
  medium: "mediumTasks",
  hard: "hardTasks"
};

const DAILY_TASK_POOL = {
  easy: [
    { id: "easy_games_3", metric: "games", goal: 3, rewardXp: 10, title: { ru: "Сыграть 3 игры за день", en: "Play 3 games today" } },
    { id: "easy_score_1000", metric: "bestScore", goal: 1000, rewardXp: 10, title: { ru: "Набрать 1000 очков за игру", en: "Score 1000 points in one game" } },
    { id: "easy_lines_5", metric: "totalLines", goal: 5, rewardXp: 12, title: { ru: "Очистить 5 линий за день", en: "Clear 5 lines today" } },
    { id: "easy_pieces_30", metric: "totalPieces", goal: 30, rewardXp: 10, title: { ru: "Поставить 30 фигур за день", en: "Place 30 pieces today" } },
    { id: "easy_hard_drops_15", metric: "hardDrops", goal: 15, rewardXp: 10, title: { ru: "Использовать быстрый сброс 15 раз", en: "Use hard drop 15 times" } },
    { id: "easy_survive_180", metric: "maxSurvivalSeconds", goal: 180, rewardXp: 15, title: { ru: "Продержаться 3 минуты", en: "Survive for 3 minutes" } },
    { id: "easy_combo_2", metric: "bestCombo", goal: 2, rewardXp: 15, title: { ru: "Сделать combo x2", en: "Make a x2 combo" } },
    { id: "easy_lines_single_3", metric: "bestLines", goal: 3, rewardXp: 15, title: { ru: "Очистить 3 линии за одну игру", en: "Clear 3 lines in one game" } },
    { id: "easy_level_3", metric: "maxLevel", goal: 3, rewardXp: 18, title: { ru: "Достичь 3 уровня в игре", en: "Reach level 3 in a game" } },
    { id: "easy_games_streak_2", metric: "games", goal: 2, rewardXp: 20, title: { ru: "Сыграть 2 игры подряд", en: "Play 2 games in a row" } }
  ],
  medium: [
    { id: "medium_games_7", metric: "games", goal: 7, rewardXp: 40, title: { ru: "Сыграть 7 игр за день", en: "Play 7 games today" } },
    { id: "medium_score_2000", metric: "bestScore", goal: 2000, rewardXp: 40, title: { ru: "Набрать 2000 очков за игру", en: "Score 2000 points in one game" } },
    { id: "medium_total_score_8000", metric: "totalScore", goal: 8000, rewardXp: 45, title: { ru: "Набрать 8000 очков суммарно за день", en: "Score 8000 total points today" } },
    { id: "medium_lines_12", metric: "totalLines", goal: 12, rewardXp: 45, title: { ru: "Очистить 12 линий за день", en: "Clear 12 lines today" } },
    { id: "medium_lines_single_8", metric: "bestLines", goal: 8, rewardXp: 50, title: { ru: "Очистить 8 линий за одну игру", en: "Clear 8 lines in one game" } },
    { id: "medium_pieces_100", metric: "totalPieces", goal: 100, rewardXp: 45, title: { ru: "Поставить 100 фигур за день", en: "Place 100 pieces today" } },
    { id: "medium_combo_3", metric: "bestCombo", goal: 3, rewardXp: 50, title: { ru: "Сделать combo x3", en: "Make a x3 combo" } },
    { id: "medium_combo_2_three", metric: "comboX2Count", goal: 3, rewardXp: 55, title: { ru: "Сделать combo x2 3 раза за день", en: "Make a x2 combo 3 times today" } },
    { id: "medium_level_5", metric: "maxLevel", goal: 5, rewardXp: 55, title: { ru: "Достичь 5 уровня в игре", en: "Reach level 5 in a game" } },
    { id: "medium_survive_300", metric: "maxSurvivalSeconds", goal: 300, rewardXp: 60, title: { ru: "Продержаться 5 минут", en: "Survive for 5 minutes" } }
  ],
  hard: [
    { id: "hard_games_15", metric: "games", goal: 15, rewardXp: 100, title: { ru: "Сыграть 15 игр за день", en: "Play 15 games today" } },
    { id: "hard_score_5000", metric: "bestScore", goal: 5000, rewardXp: 110, title: { ru: "Набрать 5000 очков за игру", en: "Score 5000 points in one game" } },
    { id: "hard_total_score_30000", metric: "totalScore", goal: 30000, rewardXp: 120, title: { ru: "Набрать 30 000 очков суммарно за день", en: "Score 30,000 total points today" } },
    { id: "hard_lines_30", metric: "totalLines", goal: 30, rewardXp: 120, title: { ru: "Очистить 30 линий за день", en: "Clear 30 lines today" } },
    { id: "hard_lines_single_15", metric: "bestLines", goal: 15, rewardXp: 130, title: { ru: "Очистить 15 линий за одну игру", en: "Clear 15 lines in one game" } },
    { id: "hard_pieces_300", metric: "totalPieces", goal: 300, rewardXp: 120, title: { ru: "Поставить 300 фигур за день", en: "Place 300 pieces today" } },
    { id: "hard_combo_5", metric: "bestCombo", goal: 5, rewardXp: 130, title: { ru: "Сделать combo x5", en: "Make a x5 combo" } },
    { id: "hard_tetris_1", metric: "tetrises", goal: 1, rewardXp: 140, title: { ru: "Сделать 1 Tetris", en: "Make 1 Tetris" } },
    { id: "hard_level_8", metric: "maxLevel", goal: 8, rewardXp: 150, title: { ru: "Достичь 8 уровня в игре", en: "Reach level 8 in a game" } },
    { id: "hard_beat_record", metric: "beatRecord", goal: 1, rewardXp: 200, title: { ru: "Побить свой рекорд", en: "Beat your high score" } }
  ]
};

function getProfileText(key, replacements = {}) {
  const dictionary = PROFILE_TEXTS[currentLanguage] || PROFILE_TEXTS.ru;
  let value = dictionary[key] || PROFILE_TEXTS.ru[key] || key;
  Object.entries(replacements).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, String(replacement));
  });
  return value;
}

function getProfileDateKey() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function profileNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.floor(number)) : fallback;
}

function getXpToNextLevel(playerLevel) {
  return Math.max(1, profileNumber(playerLevel, 1)) * 500;
}

function normalizeProfileBestScores(source) {
  const scores = source && typeof source === "object" ? source : {};
  return {
    classic: profileNumber(scores.classic),
    relax: profileNumber(scores.relax)
  };
}

function normalizeModeStats(source) {
  const stats = source && typeof source === "object" ? source : {};
  const normalizeEntry = (entry) => {
    const value = entry && typeof entry === "object" ? entry : {};
    return {
      games: profileNumber(value.games),
      bestScore: profileNumber(value.bestScore),
      totalScore: profileNumber(value.totalScore),
      totalLines: profileNumber(value.totalLines)
    };
  };

  return {
    classic: normalizeEntry(stats.classic),
    relax: normalizeEntry(stats.relax)
  };
}

function createEmptyDailyProgress() {
  return {
    games: 0,
    bestScore: 0,
    totalScore: 0,
    totalLines: 0,
    bestLines: 0,
    totalPieces: 0,
    hardDrops: 0,
    maxSurvivalSeconds: 0,
    bestCombo: 0,
    comboX2Count: 0,
    maxLevel: 0,
    tetrises: 0,
    beatRecord: 0
  };
}

function normalizeDailyProgress(value) {
  const progress = createEmptyDailyProgress();
  if (!value || typeof value !== "object") return progress;
  Object.keys(progress).forEach((key) => {
    progress[key] = profileNumber(value[key]);
  });
  return progress;
}

function getDailyTaskDefinition(taskId) {
  for (const category of DAILY_TASK_CATEGORIES) {
    const definition = DAILY_TASK_POOL[category].find((task) => task.id === taskId);
    if (definition) return { ...definition, category };
  }
  return null;
}

function dailyTaskHash(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createDailyTaskSelection(dateKey) {
  return DAILY_TASK_CATEGORIES.flatMap((category) => {
    return DAILY_TASK_POOL[category]
      .slice()
      .sort((left, right) => dailyTaskHash(`${dateKey}:${left.id}`) - dailyTaskHash(`${dateKey}:${right.id}`))
      .slice(0, 2)
      .map((task) => ({
        id: task.id,
        category,
        goal: task.goal,
        rewardXp: task.rewardXp,
        claimed: false
      }));
  });
}

const PlayerProfile = {
  name: "PLAYER",
  level: 1,
  xp: 0,
  gamesPlayed: 0,
  bestScore: 0,
  totalScore: 0,
  totalLines: 0,
  bestCombo: 0,
  maxGameLevel: 1,
  totalPiecesPlaced: 0,
  coins: 0,
  bestScores: { classic: 0, relax: 0 },
  modeStats: {
    classic: { games: 0, bestScore: 0, totalScore: 0, totalLines: 0 },
    relax: { games: 0, bestScore: 0, totalScore: 0, totalLines: 0 }
  },
  dailyTasksDate: "",
  dailyTasks: [],
  dailyProgress: createEmptyDailyProgress(),

  get xpToNextLevel() {
    return getXpToNextLevel(this.level);
  },

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.playerProfile) || "null");
      if (saved && typeof saved === "object") {
        this.name = typeof saved.name === "string" && saved.name.trim() ? saved.name.trim().slice(0, 16) : "PLAYER";
        this.level = Math.max(1, profileNumber(saved.level, 1));
        this.xp = profileNumber(saved.xp);
        this.gamesPlayed = profileNumber(saved.gamesPlayed);
        this.bestScore = profileNumber(saved.bestScore);
        this.totalScore = profileNumber(saved.totalScore);
        this.totalLines = profileNumber(saved.totalLines);
        this.bestCombo = profileNumber(saved.bestCombo);
        this.maxGameLevel = Math.max(1, profileNumber(saved.maxGameLevel, 1));
        this.totalPiecesPlaced = profileNumber(saved.totalPiecesPlaced);
        this.coins = profileNumber(saved.coins);
        this.bestScores = normalizeProfileBestScores(saved.bestScores);
        this.modeStats = normalizeModeStats(saved.modeStats);
        this.dailyTasksDate = typeof saved.dailyTasksDate === "string" ? saved.dailyTasksDate : "";
        this.dailyTasks = Array.isArray(saved.dailyTasks) ? saved.dailyTasks.map((task) => {
          const definition = getDailyTaskDefinition(String(task.id || ""));
          if (!definition) return null;
          return {
            id: definition.id,
            category: definition.category,
            goal: definition.goal,
            rewardXp: definition.rewardXp,
            claimed: task.claimed === true
          };
        }).filter(Boolean) : [];
        this.dailyProgress = normalizeDailyProgress(saved.dailyProgress);
      }
    } catch (error) {
      this.dailyTasks = [];
      this.dailyProgress = createEmptyDailyProgress();
    }

    this.bestScores.classic = Math.max(this.bestScores.classic, modeBestScores.classic);
    this.bestScores.relax = Math.max(this.bestScores.relax, modeBestScores.relax);
    this.bestScore = Math.max(this.bestScore, this.bestScores.classic, this.bestScores.relax, highScore);
    this.normalizeXp();
    this.ensureDailyTasks();
    this.save();
    this.updateUI();
  },

  normalizeXp() {
    while (this.xp >= this.xpToNextLevel) {
      this.xp -= this.xpToNextLevel;
      this.level += 1;
    }
  },

  save() {
    const data = {
      name: this.name,
      level: this.level,
      xp: this.xp,
      gamesPlayed: this.gamesPlayed,
      bestScore: this.bestScore,
      totalScore: this.totalScore,
      totalLines: this.totalLines,
      bestCombo: this.bestCombo,
      maxGameLevel: this.maxGameLevel,
      totalPiecesPlaced: this.totalPiecesPlaced,
      coins: this.coins,
      bestScores: this.bestScores,
      modeStats: this.modeStats,
      dailyTasksDate: this.dailyTasksDate,
      dailyTasks: this.dailyTasks,
      dailyProgress: this.dailyProgress
    };
    localStorage.setItem(STORAGE_KEYS.playerProfile, JSON.stringify(data));
  },

  ensureDailyTasks() {
    const today = getProfileDateKey();
    const hasValidSelection = this.dailyTasks.length === 6 &&
      this.dailyTasks.every((task) => {
        const definition = getDailyTaskDefinition(task.id);
        return Boolean(definition && task.category === definition.category);
      });
    if (this.dailyTasksDate === today && hasValidSelection) {
      return;
    }

    this.dailyTasksDate = today;
    this.dailyTasks = createDailyTaskSelection(today);
    this.dailyProgress = createEmptyDailyProgress();
    this.save();
  },

  addXp(amount) {
    this.xp += profileNumber(amount);
    let levelChanged = false;
    while (this.xp >= this.xpToNextLevel) {
      this.xp -= this.xpToNextLevel;
      this.level += 1;
      levelChanged = true;
    }
    this.save();
    this.updateUI();
    if (levelChanged) {
      showLevelUpMessage(this.level);
    }
  },

  addGameResult(result) {
    this.ensureDailyTasks();
    const resultMode = normalizeMode(result.mode);
    const resultScore = profileNumber(result.score);
    const resultLines = profileNumber(result.lines);
    const resultLevel = Math.max(1, profileNumber(result.level, 1));
    const resultCombo = profileNumber(result.bestCombo);
    const resultTetrises = profileNumber(result.tetrisCount);
    const resultPieces = profileNumber(result.piecesPlaced);
    const resultHardDrops = profileNumber(result.hardDrops);
    const resultComboX2Count = profileNumber(result.comboX2Count);
    const resultSurvivalSeconds = Math.floor(profileNumber(result.playTimeMs) / 1000);
    const resultBeatRecord = result.beatRecord === true ? 1 : 0;

    this.gamesPlayed += 1;
    this.bestScore = Math.max(this.bestScore, resultScore);
    this.totalScore += resultScore;
    this.totalLines += resultLines;
    this.bestCombo = Math.max(this.bestCombo, resultCombo);
    this.maxGameLevel = Math.max(this.maxGameLevel, resultLevel);
    this.totalPiecesPlaced += resultPieces;
    const modeStats = this.modeStats[resultMode];
    modeStats.games += 1;
    modeStats.bestScore = Math.max(modeStats.bestScore, resultScore);
    modeStats.totalScore += resultScore;
    modeStats.totalLines += resultLines;
    this.bestScores[resultMode] = Math.max(this.bestScores[resultMode], resultScore);

    this.dailyProgress.games += 1;
    this.dailyProgress.bestScore = Math.max(this.dailyProgress.bestScore, resultScore);
    this.dailyProgress.totalScore += resultScore;
    this.dailyProgress.totalLines += resultLines;
    this.dailyProgress.bestLines = Math.max(this.dailyProgress.bestLines, resultLines);
    this.dailyProgress.totalPieces += resultPieces;
    this.dailyProgress.hardDrops += resultHardDrops;
    this.dailyProgress.maxSurvivalSeconds = Math.max(this.dailyProgress.maxSurvivalSeconds, resultSurvivalSeconds);
    this.dailyProgress.bestCombo = Math.max(this.dailyProgress.bestCombo, resultCombo);
    this.dailyProgress.comboX2Count += resultComboX2Count;
    this.dailyProgress.maxLevel = Math.max(this.dailyProgress.maxLevel, resultLevel);
    this.dailyProgress.tetrises += resultTetrises;
    this.dailyProgress.beatRecord = Math.max(this.dailyProgress.beatRecord, resultBeatRecord);

    const rewardMultiplier = resultMode === "relax" ? 0.8 : 1;
    const baseXpGain = Math.max(5,
      Math.floor(resultScore / 100) +
      resultLines * 3 +
      resultTetrises * 25 +
      resultCombo * 5 +
      resultLevel * 5 +
      Math.floor(resultPieces / 20)
    );
    const baseCoinsGain = Math.max(5,
      Math.floor(resultScore / 500) +
      resultLines * 2 +
      resultTetrises * 10 +
      Math.floor(resultPieces / 25)
    );
    const xpGain = Math.max(1, Math.floor(baseXpGain * rewardMultiplier));
    const coinsGain = Math.max(1, Math.floor(baseCoinsGain * rewardMultiplier));
    this.coins += coinsGain;

    this.save();
    this.addXp(xpGain);
    return { xpGain, coinsGain };
  },

  getTaskProgress(task) {
    this.ensureDailyTasks();
    const definition = getDailyTaskDefinition(task.id);
    if (!definition) return 0;
    return Math.min(definition.goal, profileNumber(this.dailyProgress[definition.metric]));
  },

  claimDailyTask(taskId) {
    this.ensureDailyTasks();
    const task = this.dailyTasks.find((item) => item.id === taskId);
    if (!task || task.claimed || this.getTaskProgress(task) < task.goal) {
      return;
    }
    task.claimed = true;
    this.addXp(task.rewardXp);
    renderDailyTasks();
  },

  updateUI() {
    this.ensureDailyTasks();
    const needed = this.xpToNextLevel;
    const percent = Math.min(100, (this.xp / needed) * 100);
    const left = Math.max(0, needed - this.xp);
    const setValue = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    };
    const setProgress = (id) => {
      const element = document.getElementById(id);
      if (element) element.style.width = `${percent}%`;
    };

    setValue("playerDisplayName", this.name);
    setValue("profilePlayerNameText", this.name);
    setValue("playerLevelValue", this.level);
    setValue("playerXpMiniText", `${this.xp} / ${needed} XP`);
    setValue("profileLevelValue", this.level);
    setValue("profileXpValue", `${this.xp} / ${needed} XP`);
    setValue("profileXpNeededText", getProfileText("xpLeft", { value: left }));
    setValue("profileGamesPlayed", this.gamesPlayed);
    setValue("profileBestScore", this.bestScore);
    setValue("profileTotalScore", this.totalScore);
    setValue("profileTotalLines", this.totalLines);
    setValue("profileBestCombo", `x${this.bestCombo}`);
    setValue("profileMaxGameLevel", this.maxGameLevel);
    setValue("profilePiecesPlaced", this.totalPiecesPlaced);
    setValue("dailyTasksDate", `${getProfileText("today")}: ${this.dailyTasksDate}`);
    const completedTasks = this.dailyTasks.filter((task) => this.getTaskProgress(task) >= task.goal).length;
    const hasClaimableTasks = this.dailyTasks.some((task) => !task.claimed && this.getTaskProgress(task) >= task.goal);
    setValue("dailyTasksButtonBadge", `${completedTasks}/6`);
    setValue("dailyTasksModalSummary", `${completedTasks} / 6`);
    document.getElementById("dailyTasksButton")?.classList.toggle("has-claimable-tasks", hasClaimableTasks);
    setProgress("playerXpProgressBar");
    setProgress("profileXpProgressBar");
    renderDailyTasks();
  }
};

function getDailyTaskTitle(taskId) {
  const definition = getDailyTaskDefinition(taskId);
  if (!definition) return taskId;
  return definition.title[currentLanguage] || definition.title.en || definition.title.ru;
}

function getCompletedDailyTasks() {
  PlayerProfile.ensureDailyTasks();
  return PlayerProfile.dailyTasks.filter((task) => PlayerProfile.getTaskProgress(task) >= task.goal);
}

function getNewlyCompletedTasks(beforeTasks, afterTasks) {
  const completedBefore = new Set(beforeTasks.map((task) => task.id));
  return afterTasks.filter((task) => !completedBefore.has(task.id));
}

function clearTaskCompletedToasts() {
  taskToastTimeoutIds.forEach((timeoutId) => clearTimeout(timeoutId));
  taskToastTimeoutIds = [];
  document.getElementById("taskCompletedToastRegion")?.replaceChildren();
}

function showTaskCompletedToast(task) {
  const region = document.getElementById("taskCompletedToastRegion");
  if (!region || !task) return;

  region.replaceChildren();
  const toast = document.createElement("div");
  toast.className = "task-completed-toast";
  toast.innerHTML =
    `<div class="task-completed-toast-title">${getProfileText("taskCompleted")}</div>` +
    `<div class="task-completed-toast-name"></div>` +
    `<div class="task-completed-toast-reward">${getProfileText("reward")}: +${task.rewardXp} XP</div>`;
  toast.querySelector(".task-completed-toast-name").textContent = getDailyTaskTitle(task.id);
  region.appendChild(toast);

  const removeTimeout = setTimeout(() => toast.remove(), 3550);
  taskToastTimeoutIds.push(removeTimeout);
}

function showTaskCompletedToasts(tasks) {
  clearTaskCompletedToasts();
  tasks.forEach((task, index) => {
    const timeoutId = setTimeout(() => showTaskCompletedToast(task), index * 3800 + 450);
    taskToastTimeoutIds.push(timeoutId);
  });
}

function renderDailyTasksInto(list) {
  if (!list) return;
  list.replaceChildren();

  DAILY_TASK_CATEGORIES.forEach((category) => {
    const categoryTasks = PlayerProfile.dailyTasks.filter((task) => task.category === category);
    if (categoryTasks.length === 0) return;

    const section = document.createElement("section");
    section.className = `daily-task-category daily-task-category-${category}`;
    const heading = document.createElement("h3");
    heading.className = "daily-task-category-title";
    heading.textContent = `${getProfileText(DAILY_TASK_CATEGORY_TEXT[category])} — ${categoryTasks.length}`;
    section.appendChild(heading);

    categoryTasks.forEach((task) => {
      const taskProgress = PlayerProfile.getTaskProgress(task);
      const completed = taskProgress >= task.goal;
      const card = document.createElement("div");
      card.className = `daily-task-card${completed ? " completed" : ""}${task.claimed ? " claimed" : ""}`;

      const info = document.createElement("div");
      info.className = "daily-task-info";
      const title = document.createElement("strong");
      title.className = "daily-task-title";
      title.textContent = getDailyTaskTitle(task.id);
      const progress = document.createElement("span");
      progress.className = "daily-task-progress";
      progress.textContent = `${taskProgress} / ${task.goal}`;
      const progressTrack = document.createElement("span");
      progressTrack.className = "daily-task-progress-track";
      const progressBar = document.createElement("span");
      progressBar.style.width = `${Math.min(100, (taskProgress / task.goal) * 100)}%`;
      progressTrack.appendChild(progressBar);
      const reward = document.createElement("span");
      reward.className = "daily-task-reward";
      reward.textContent = `${getProfileText("reward")}: +${task.rewardXp} XP`;
      info.append(title, progress, progressTrack, reward);

      const claim = document.createElement("button");
      claim.type = "button";
      claim.className = "daily-task-button";
      claim.disabled = task.claimed || !completed;
      claim.textContent = task.claimed ? getProfileText("claimed") : completed ? `${getProfileText("claim")} +${task.rewardXp} XP` : `+${task.rewardXp} XP`;
      claim.addEventListener("click", () => PlayerProfile.claimDailyTask(task.id));
      card.append(info, claim);
      section.appendChild(card);
    });

    list.appendChild(section);
  });
}

function renderDailyTasks() {
  renderDailyTasksInto(document.getElementById("dailyTasksModalList"));
}

function updateProfileTexts() {
  const values = {
    playerProfileTitle: "profileTitle", playerNameLabel: "playerName",
    editPlayerNameButton: "editName", newPlayerNameLabel: "newName",
    savePlayerNameButton: "saveName", cancelPlayerNameButton: "cancel",
    profileStatisticsTitle: "statistics", dailyTasksTitle: "dailyTasks",
    closePlayerProfileButton: "close",
    dailyTasksButtonText: "dailyTasksButton", dailyTasksButtonTooltip: "dailyTasksTooltip",
    dailyTasksModalTitle: "dailyTasksModal", dailyTasksModalSubtitle: "dailyTasksSubtitle",
    profileGamesLabel: "games", profileBestScoreLabel: "bestScore",
    profileTotalScoreLabel: "totalScore", profileTotalLinesLabel: "totalLines",
    profileBestComboLabel: "bestCombo", profileMaxLevelLabel: "maxLevel",
    profilePiecesLabel: "pieces", levelUpToastLabel: "levelUp"
  };
  Object.entries(values).forEach(([id, key]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = getProfileText(key);
  });
  document.querySelectorAll("[data-profile-text='level']").forEach((element) => {
    element.textContent = getProfileText("level");
  });
  const dailyButton = document.getElementById("dailyTasksButton");
  if (dailyButton) dailyButton.setAttribute("aria-label", getProfileText("dailyTasksModal"));
  const dailyClose = document.getElementById("closeDailyTasksX");
  if (dailyClose) dailyClose.setAttribute("aria-label", getProfileText("close"));
  PlayerProfile.updateUI();
}

function isDailyTasksOpen() {
  const overlay = document.getElementById("dailyTasksOverlay");
  return Boolean(overlay && !overlay.classList.contains("hidden"));
}

function openDailyTasksModal() {
  const overlay = document.getElementById("dailyTasksOverlay");
  if (!overlay) return;
  PlayerProfile.updateUI();
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  SfxManager.play?.("select");
}

function closeDailyTasksModal() {
  const overlay = document.getElementById("dailyTasksOverlay");
  if (!overlay) return;
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
}

function isPlayerProfileOpen() {
  const overlay = document.getElementById("playerProfileOverlay");
  return Boolean(overlay && !overlay.classList.contains("hidden"));
}

function openPlayerProfile() {
  const overlay = document.getElementById("playerProfileOverlay");
  if (!overlay) return;
  hidePlayerNameEdit();
  updateProfileTexts();
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
}

function closePlayerProfile() {
  const overlay = document.getElementById("playerProfileOverlay");
  if (!overlay) return;
  hidePlayerNameEdit();
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
}

function showPlayerNameEdit() {
  const view = document.getElementById("playerNameView");
  const edit = document.getElementById("playerNameEdit");
  const input = document.getElementById("playerNameInput");
  view?.classList.add("hidden");
  edit?.classList.remove("hidden");
  if (input) {
    input.value = PlayerProfile.name || "PLAYER";
    input.focus();
    input.select();
  }
}

function hidePlayerNameEdit() {
  document.getElementById("playerNameView")?.classList.remove("hidden");
  document.getElementById("playerNameEdit")?.classList.add("hidden");
}

function savePlayerNameOnly() {
  const input = document.getElementById("playerNameInput");
  const value = input?.value.trim().replace(/\s+/g, " ").slice(0, 16) || "PLAYER";
  PlayerProfile.name = value;
  PlayerProfile.save();
  PlayerProfile.updateUI();
  hidePlayerNameEdit();
  SfxManager.play?.("select");
}

function cancelPlayerNameEdit() {
  hidePlayerNameEdit();
  SfxManager.play?.("select");
}

function showLevelUpMessage(newLevel) {
  const toast = document.getElementById("levelUpToast");
  const value = document.getElementById("levelUpToastValue");
  if (!toast || !value) return;
  value.textContent = newLevel;
  toast.classList.remove("hidden", "is-visible");
  void toast.offsetWidth;
  toast.classList.add("is-visible");
  window.clearTimeout(showLevelUpMessage.timeoutId);
  showLevelUpMessage.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.classList.add("hidden"), 250);
  }, 1800);
}

let playerProfileEventsBound = false;
function bindPlayerProfile() {
  if (playerProfileEventsBound) return;
  playerProfileEventsBound = true;
  const overlay = document.getElementById("playerProfileOverlay");
  document.getElementById("playerProfileButton")?.addEventListener("click", openPlayerProfile);
  document.getElementById("closePlayerProfileX")?.addEventListener("click", closePlayerProfile);
  document.getElementById("closePlayerProfileButton")?.addEventListener("click", closePlayerProfile);
  document.getElementById("editPlayerNameButton")?.addEventListener("click", () => {
    SfxManager.play?.("select");
    showPlayerNameEdit();
  });
  document.getElementById("savePlayerNameButton")?.addEventListener("click", savePlayerNameOnly);
  document.getElementById("cancelPlayerNameButton")?.addEventListener("click", cancelPlayerNameEdit);
  document.getElementById("playerNameInput")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.stopPropagation();
      savePlayerNameOnly();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      cancelPlayerNameEdit();
    }
  });
  overlay?.addEventListener("click", (event) => {
    if (event.target === overlay) closePlayerProfile();
  });
  const dailyOverlay = document.getElementById("dailyTasksOverlay");
  document.getElementById("dailyTasksButton")?.addEventListener("click", openDailyTasksModal);
  document.getElementById("closeDailyTasksX")?.addEventListener("click", closeDailyTasksModal);
  dailyOverlay?.addEventListener("click", (event) => {
    if (event.target === dailyOverlay) closeDailyTasksModal();
  });
}
let newHighScoreReached = false;
let menuMessageKey = "";
let heldKeys = {
  left: false,
  right: false,
  down: false
};
let heldKeyTimers = {
  left: 0,
  right: 0,
  down: 0
};
let currentMusicPickerTarget = null;
let pendingMenuTrackId = null;
let pendingGameplayTrackId = null;

const AudioManager = {
  menuMusic: null,
  gameplayMusic: null,
  menuTrackIndex: 0,
  gameplayTrackIndex: 0,
  isInitialized: false,
  isUnlocked: false,
  desiredTrack: "menu",
  selectedMenuTrackId: DEFAULT_MENU_TRACK_ID,
  selectedGameplayTrackId: DEFAULT_GAMEPLAY_TRACK_ID,
  fadeIntervals: {
    menu: null,
    gameplay: null
  },

  init() {
    if (this.isInitialized || typeof Audio === "undefined") {
      return;
    }

    const savedMenuTrackId = localStorage.getItem(STORAGE_KEYS.selectedMenuTrack) || DEFAULT_MENU_TRACK_ID;
    const savedGameplayTrackId = localStorage.getItem(STORAGE_KEYS.selectedGameplayTrack);
    let legacyGameplayTrackId = null;

    try {
      const savedPlaylist = JSON.parse(localStorage.getItem(STORAGE_KEYS.selectedGameplayPlaylist) || "[]");
      if (Array.isArray(savedPlaylist) && savedPlaylist.length > 0) {
        legacyGameplayTrackId = savedPlaylist[0];
      }
    } catch (error) {
      legacyGameplayTrackId = null;
    }

    this.selectedMenuTrackId = this.getTrack(savedMenuTrackId).id;
    this.selectedGameplayTrackId = this.getGameplayTrack(
      savedGameplayTrackId || legacyGameplayTrackId || DEFAULT_GAMEPLAY_TRACK_ID
    ).id;

    this.menuTrackIndex = this.getPlaylistIndex("menu", this.selectedMenuTrackId);
    this.gameplayTrackIndex = this.getPlaylistIndex("gameplay", this.selectedGameplayTrackId);
    this.menuMusic = this.createPlaylistTrack("menu", this.selectedMenuTrackId);
    this.gameplayMusic = null;
    this.isInitialized = true;
    this.persistSelectedTracks();
    this.updateMusicSettingsUI();
    this.unlockAudioOnFirstInteraction();
  },

  getTrack(trackId) {
    return MUSIC_TRACKS.find((track) => track.id === trackId) || MUSIC_TRACKS[0];
  },

  getGameplayTrack(trackId) {
    return this.getTrack(trackId);
  },

  getCurrentGameplayTrackId() {
    return this.selectedGameplayTrackId || DEFAULT_GAMEPLAY_TRACK_ID;
  },

  getPlaylistTracks(kind) {
    return kind === "menu" ? MENU_TRACKS : GAMEPLAY_TRACKS;
  },

  getPlaylistIndex(kind, trackId) {
    const tracks = this.getPlaylistTracks(kind);
    const index = tracks.findIndex((track) => track.id === trackId);
    return index >= 0 ? index : 0;
  },

  createTrack(src, shouldLoop = false) {
    const audio = new Audio(src);
    audio.loop = shouldLoop;
    audio.preload = "auto";
    audio.volume = 0;
    return audio;
  },

  createTrackFromId(trackId, shouldLoop = false, tracks = MUSIC_TRACKS) {
    const track = (tracks || MUSIC_TRACKS).find((item) => item.id === trackId) || tracks[0] || MUSIC_TRACKS[0];
    const audio = this.createTrack(track.src, shouldLoop);
    audio._trackId = track.id;
    return audio;
  },

  createPlaylistTrack(kind, trackId) {
    const tracks = this.getPlaylistTracks(kind);
    const audio = this.createTrackFromId(trackId, false, tracks);

    audio.addEventListener("ended", () => {
      this.playNextPlaylistTrack(kind, audio);
    });

    return audio;
  },

  playNextPlaylistTrack(kind, endedAudio) {
    const audioKey = kind === "menu" ? "menuMusic" : "gameplayMusic";
    const indexKey = kind === "menu" ? "menuTrackIndex" : "gameplayTrackIndex";

    if (this[audioKey] !== endedAudio || this.desiredTrack !== kind) {
      return;
    }

    const tracks = this.getPlaylistTracks(kind);
    if (!tracks.length || !this.isUnlocked || this.getMusicScale() <= 0) {
      return;
    }

    this[indexKey] = (this.getPlaylistIndex(kind, endedAudio._trackId) + 1) % tracks.length;
    const nextAudio = this.createPlaylistTrack(kind, tracks[this[indexKey]].id);
    this[audioKey] = nextAudio;
    this.safePlay(nextAudio);
    this.fadeAudio(kind, nextAudio, this.getTrackTargetVolume(kind), 500);
  },

  persistSelectedTracks() {
    localStorage.setItem(STORAGE_KEYS.selectedMenuTrack, this.selectedMenuTrackId);
    localStorage.setItem(STORAGE_KEYS.selectedGameplayTrack, this.getCurrentGameplayTrackId());
    localStorage.removeItem(STORAGE_KEYS.selectedGameplayPlaylist);
  },

  unlockAudioOnFirstInteraction() {
    const unlock = () => {
      if (this.isUnlocked) {
        return;
      }

      this.isUnlocked = true;
      this.applyDesiredTrack({ restart: this.desiredTrack === "menu", duration: 0 });

      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };

    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.addEventListener("touchstart", unlock);
  },

  getMusicScale() {
    if (!settings.music) {
      return 0;
    }

    return clamp((settings.masterVolume / 100) * (settings.musicVolume / 100), 0, 1);
  },

  getTrackTargetVolume(track) {
    if (track === "menu") {
      const trackId = this.menuMusic?._trackId || this.selectedMenuTrackId;
      return this.getMusicScale() * this.getTrack(trackId).baseVolume;
    }

    const trackId = this.gameplayMusic?._trackId || this.getCurrentGameplayTrackId();
    return this.getMusicScale() * this.getGameplayTrack(trackId).baseVolume;
  },

  setGameplayPlaylist(trackIds) {
    const nextTrackId = Array.isArray(trackIds) ? trackIds[0] : trackIds;
    this.changeGameplayTrack(nextTrackId || DEFAULT_GAMEPLAY_TRACK_ID);
  },

  switchToMenuMusic(options = {}) {
    this.desiredTrack = "menu";
    this.applyDesiredTrack({
      restart: Boolean(options.restart),
      duration: options.duration
    });
  },

  switchToGameplayMusic(options = {}) {
    this.desiredTrack = "gameplay";
    this.applyDesiredTrack({
      restart: options.restart !== false,
      duration: options.duration
    });
  },

  startGameplayPlaylist(options = {}) {
    this.switchToGameplayMusic({
      restart: options.restart !== false,
      duration: options.duration
    });
  },

  pauseAllMusicForPause(duration = 500) {
    this.desiredTrack = "silent";
    this.stopAll(duration);
  },

  resumeGameplayMusicAfterPause() {
    if (!settings.music) {
      return;
    }

    this.desiredTrack = "gameplay";
    this.applyDesiredTrack({ restart: false, duration: 900 });
  },

  pauseGameplayAndShowMenuMusic() {
    this.switchToMenuMusic({ restart: false, duration: 1000 });
  },

  resumeGameplayMusic() {
    this.switchToGameplayMusic({ restart: false, duration: 1100 });
  },

  stopGameplayPlaylistAndReturnToMenu(duration = 1000) {
    this.switchToMenuMusic({ restart: false, duration });
  },

  syncWithSettings(smooth = false) {
    if (!this.isInitialized) {
      return;
    }

    if (this.getMusicScale() <= 0) {
      this.stopAll(smooth ? 500 : 0);
      return;
    }

    if (this.desiredTrack === "silent") {
      this.stopAll(smooth ? 500 : 0);
      return;
    }

    this.applyDesiredTrack({ restart: false, duration: smooth ? 500 : 0 });
  },

  applyDesiredTrack(options = {}) {
    if (!this.isInitialized) {
      return;
    }

    if (this.getMusicScale() <= 0) {
      this.stopAll(options.duration || 0);
      return;
    }

    if (this.desiredTrack === "silent") {
      this.stopAll(options.duration || 0);
      return;
    }

    if (!this.isUnlocked) {
      return;
    }

    if (this.desiredTrack === "gameplay") {
      this.fadeToGameplay(options);
    } else {
      this.fadeToMenu(options);
    }
  },

  fadeToMenu(options = {}) {
    const duration = options.duration ?? 1300;

    if (!this.menuMusic || (options.restart && this.menuMusic._trackId !== this.selectedMenuTrackId)) {
      this.menuTrackIndex = this.getPlaylistIndex("menu", this.selectedMenuTrackId);
      this.menuMusic = this.createPlaylistTrack("menu", this.selectedMenuTrackId);
    }

    if (options.restart) {
      this.resetTrack(this.menuMusic);
    }

    this.safePlay(this.menuMusic);

    if (this.gameplayMusic) {
      this.fadeAudio("gameplay", this.gameplayMusic, 0, Math.min(duration, 900), () => {
        if (this.desiredTrack !== "gameplay" && this.gameplayMusic) {
          this.pauseTrack(this.gameplayMusic);
        }
      });
    }

    this.fadeAudio("menu", this.menuMusic, this.getTrackTargetVolume("menu"), duration);
  },

  fadeToGameplay(options = {}) {
    const duration = options.duration ?? 1500;
    const trackId = this.getCurrentGameplayTrackId();
    const previousMusic = this.gameplayMusic;
    const shouldCreateNewTrack = options.restart ||
      !this.gameplayMusic ||
      this.gameplayMusic._trackId !== trackId;

    if (shouldCreateNewTrack) {
      this.gameplayTrackIndex = this.getPlaylistIndex("gameplay", trackId);
      this.gameplayMusic = this.createPlaylistTrack("gameplay", trackId);
    }

    if (options.restart) {
      this.resetTrack(this.gameplayMusic);
    }

    this.safePlay(this.gameplayMusic);
    this.fadeAudio("gameplay", this.gameplayMusic, this.getTrackTargetVolume("gameplay"), Math.max(duration, 350));

    if (previousMusic && previousMusic !== this.gameplayMusic) {
      this.fadeDetachedAudio(previousMusic, 0, Math.min(duration, 700), () => {
        this.pauseTrack(previousMusic);
        this.resetTrack(previousMusic);
      });
    }

    this.fadeAudio("menu", this.menuMusic, 0, Math.min(duration, 900), () => {
      if (this.desiredTrack !== "menu") {
        this.pauseTrack(this.menuMusic);
      }
    });
  },

  stopAll(duration = 0) {
    this.fadeAudio("menu", this.menuMusic, 0, duration, () => this.pauseTrack(this.menuMusic));

    if (this.gameplayMusic) {
      this.fadeAudio("gameplay", this.gameplayMusic, 0, duration, () => this.pauseTrack(this.gameplayMusic));
    }
  },

  changeMenuTrack(trackId) {
    const track = this.getTrack(trackId);
    if (!track) {
      return;
    }

    const previousMusic = this.menuMusic;
    this.selectedMenuTrackId = track.id;
    this.persistSelectedTracks();
    this.menuTrackIndex = this.getPlaylistIndex("menu", track.id);
    this.menuMusic = this.createPlaylistTrack("menu", track.id);

    const shouldCrossfade = this.desiredTrack === "menu" &&
      previousMusic &&
      !previousMusic.paused &&
      this.isUnlocked &&
      this.getMusicScale() > 0;

    if (shouldCrossfade) {
      this.safePlay(this.menuMusic);
      this.fadeDetachedAudio(previousMusic, 0, 700, () => {
        this.pauseTrack(previousMusic);
        this.resetTrack(previousMusic);
      });
      this.fadeAudio("menu", this.menuMusic, this.getTrackTargetVolume("menu"), 1100);
    } else {
      if (previousMusic) {
        this.pauseTrack(previousMusic);
        this.resetTrack(previousMusic);
      }

      if (this.desiredTrack === "menu" && this.isUnlocked && this.getMusicScale() > 0) {
        this.safePlay(this.menuMusic);
        this.fadeAudio("menu", this.menuMusic, this.getTrackTargetVolume("menu"), 350);
      }
    }

    this.updateMusicSettingsUI();
  },

  changeGameplayTrack(trackId) {
    const track = this.getGameplayTrack(trackId);
    if (!track) {
      return;
    }

    const previousMusic = this.gameplayMusic;
    this.selectedGameplayTrackId = track.id;
    this.persistSelectedTracks();

    if (this.desiredTrack === "gameplay" && this.isUnlocked && this.getMusicScale() > 0) {
      this.gameplayTrackIndex = this.getPlaylistIndex("gameplay", track.id);
      this.gameplayMusic = this.createPlaylistTrack("gameplay", track.id);
      this.safePlay(this.gameplayMusic);
      this.fadeAudio("gameplay", this.gameplayMusic, this.getTrackTargetVolume("gameplay"), 1100);

      if (previousMusic && previousMusic !== this.gameplayMusic) {
        this.fadeDetachedAudio(previousMusic, 0, 700, () => {
          this.pauseTrack(previousMusic);
          this.resetTrack(previousMusic);
        });
      }
    } else {
      if (previousMusic) {
        this.pauseTrack(previousMusic);
        this.resetTrack(previousMusic);
      }

      this.gameplayMusic = null;
    }

    this.updateMusicSettingsUI();
  },

  updateMusicSettingsUI() {
    if (ui.musicPickerButtonText) {
      ui.musicPickerButtonText.textContent = getText("open");
    }
  },

  safePlay(audio) {
    if (!audio || !this.isUnlocked || this.getMusicScale() <= 0) {
      return;
    }

    const playPromise = audio.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  },

  pauseTrack(audio) {
    if (audio) {
      audio.pause();
    }
  },

  resetTrack(audio) {
    if (!audio) {
      return;
    }

    try {
      audio.currentTime = 0;
    } catch (error) {
      // Some browsers delay seeking until media metadata is ready.
    }
  },

  fadeDetachedAudio(audio, targetVolume, duration = 0, onComplete) {
    if (!audio) {
      return;
    }

    if (audio._fadeInterval) {
      window.clearInterval(audio._fadeInterval);
      audio._fadeInterval = null;
    }

    const safeTarget = clamp(targetVolume, 0, 1);

    if (duration <= 0) {
      audio.volume = safeTarget;
      if (onComplete) {
        onComplete();
      }
      return;
    }

    const startVolume = audio.volume;
    const volumeDelta = safeTarget - startVolume;
    const startedAt = performance.now();

    audio._fadeInterval = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const progress = clamp(elapsed / duration, 0, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      audio.volume = clamp(startVolume + volumeDelta * easedProgress, 0, 1);

      if (progress >= 1) {
        audio.volume = safeTarget;
        window.clearInterval(audio._fadeInterval);
        audio._fadeInterval = null;

        if (onComplete) {
          onComplete();
        }
      }
    }, 16);
  },

  fadeAudio(track, audio, targetVolume, duration = 0, onComplete) {
    if (!audio) {
      return;
    }

    if (this.fadeIntervals[track]) {
      window.clearInterval(this.fadeIntervals[track]);
      this.fadeIntervals[track] = null;
    }

    const safeTarget = clamp(targetVolume, 0, 1);

    if (duration <= 0) {
      audio.volume = safeTarget;
      if (onComplete) {
        onComplete();
      }
      return;
    }

    const startVolume = audio.volume;
    const volumeDelta = safeTarget - startVolume;
    const startedAt = performance.now();

    this.fadeIntervals[track] = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const progress = clamp(elapsed / duration, 0, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      audio.volume = clamp(startVolume + volumeDelta * easedProgress, 0, 1);

      if (progress >= 1) {
        audio.volume = safeTarget;
        window.clearInterval(this.fadeIntervals[track]);
        this.fadeIntervals[track] = null;

        if (onComplete) {
          onComplete();
        }
      }
    }, 16);
  }
};

const SfxManager = {
  sounds: {},
  isInitialized: false,
  isEventsBound: false,

  init() {
    if (this.isInitialized || typeof Audio === "undefined") {
      return;
    }

    this.loadSound("hover", SFX_SOURCES.hover, 0.55);
    this.loadSound("select", SFX_SOURCES.select, 0.88);
    this.loadSound("error", SFX_SOURCES.error, 0.75);
    this.loadSound("blockTouch", "assets/audio/sfx/block-touch.mp3", 0.55);
    this.loadSound("lineBreak", "assets/audio/sfx/line-break.mp3", 0.65);
    this.isInitialized = true;
    this.bindInterfaceEvents();
  },

  loadSound(name, src, baseVolume = 0.5) {
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = clamp(baseVolume * this.getVolumeScale(), 0, 1);
    this.sounds[name] = { audio, baseVolume };
  },

  getVolumeScale() {
    if (!settings.soundEffects) {
      return 0;
    }

    return clamp((settings.masterVolume / 100) * (settings.effectsVolume / 100), 0, 1);
  },

  syncWithSettings() {
    const volumeScale = this.getVolumeScale();

    Object.values(this.sounds).forEach((sound) => {
      if (sound.audio) {
        sound.audio.volume = clamp(sound.baseVolume * volumeScale, 0, 1);
      }
    });
  },

  play(name) {
    const soundName = SFX_ALIASES[name] || name;
    const sound = this.sounds[soundName];
    const volumeScale = this.getVolumeScale();

    if (!sound || !sound.audio || volumeScale <= 0) {
      return;
    }

    const audio = sound.audio.cloneNode(true);
    audio.volume = clamp(sound.baseVolume * volumeScale, 0, 1);
    audio.currentTime = 0;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  },

  bindInterfaceEvents() {
    if (this.isEventsBound) {
      return;
    }

    this.isEventsBound = true;

    document.addEventListener("pointerenter", (event) => {
      const element = this.getInteractiveElement(event.target);

      if (!element || this.isDisabled(element)) {
        return;
      }

      if (event.relatedTarget && element.contains(event.relatedTarget)) {
        return;
      }

      this.play("hover");
    }, true);

    document.addEventListener("click", (event) => {
      const element = this.getInteractiveElement(event.target);

      if (!element) {
        return;
      }

      if (this.isLocked(element)) {
        this.play("error");
        this.playModeErrorAnimation(element);
        return;
      }

      if (this.isDisabled(element)) {
        return;
      }

      this.play("select");
    }, true);
  },

  getInteractiveElement(target) {
    if (!target || typeof target.closest !== "function") {
      return null;
    }

    return target.closest("button, .mode-card, [role='button']");
  },

  isDisabled(element) {
    return Boolean(element.disabled) || element.getAttribute("aria-disabled") === "true";
  },

  isLocked(element) {
    return element.classList.contains("locked") ||
      element.classList.contains("disabled") ||
      element.dataset.available === "false";
  },

  playModeErrorAnimation(element) {
    if (!element.classList.contains("mode-card")) {
      return;
    }

    element.classList.remove("mode-error", "mode-error-shake");
    void element.offsetWidth;
    element.classList.add("mode-error", "mode-error-shake");

    window.setTimeout(() => {
      element.classList.remove("mode-error", "mode-error-shake");
    }, 900);
  }
};

function initGame() {
  applyActiveModeTheme();
  AudioManager.init();
  SfxManager.init();
  PlayerProfile.load();
  bindPlayerProfile();
  initMenuStars();
  bindEvents();
  updateStats();
  renderBonusPanel();
  updateSettingsUI();
  updateMenuUI();
  updateTexts();
  updateModeCards();
  updateAudioSettings();
  showScreen(GAME_STATES.mainMenu);
  AudioManager.switchToMenuMusic({ restart: true });
  drawUI();
  animationFrameId = requestAnimationFrame(update);
}

function bindEvents() {
  buttons.startGame.addEventListener("click", startGame);
  buttons.continueGame.addEventListener("click", continueGame);
  buttons.modes.addEventListener("click", openModes);
  buttons.settings.addEventListener("click", () => openSettings("mainMenu"));
  buttons.exit.addEventListener("click", showExitMessage);
  buttons.modesBack.addEventListener("click", goToMainMenu);
  buttons.settingsBack.addEventListener("click", closeSettings);
  buttons.controls.addEventListener("click", openControls);
  buttons.controlsBack.addEventListener("click", () => openSettings(settingsOpenedFrom));
  buttons.pause.addEventListener("click", pauseGame);
  if (buttons.restart) {
    buttons.restart.addEventListener("click", restartGame);
  }

  buttons.soundToggle.addEventListener("click", () => toggleSetting("soundEffects"));
  buttons.musicToggle.addEventListener("click", () => toggleSetting("music"));
  buttons.musicPicker.addEventListener("click", () => {
    openMusicPicker();
  });
  buttons.musicPickerCancel.addEventListener("click", () => {
    cancelMusicPickerSelection();
  });
  buttons.musicPickerSave.addEventListener("click", () => {
    saveMusicPickerSelection();
  });
  ui.musicVolume.addEventListener("input", (event) => updateVolumeSetting("musicVolume", event.target.value));
  ui.effectsVolume.addEventListener("input", (event) => updateVolumeSetting("effectsVolume", event.target.value));
  ui.masterVolume.addEventListener("input", (event) => updateVolumeSetting("masterVolume", event.target.value));
  buttons.ghostToggle.addEventListener("click", () => toggleSetting("ghostPiece"));
  buttons.gridToggle.addEventListener("click", () => toggleSetting("showGrid"));
  ui.languageOptions.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  const modeCards = document.querySelectorAll(".mode-card");
  const transientModeCardClasses = [
    "is-expanded",
    "is-hovered",
    "expanded",
    "open",
    "show-description",
    "description-visible"
  ];
  const clearModeCardTransientState = (cards = modeCards) => {
    cards.forEach((item) => item.classList.remove(...transientModeCardClasses));
  };

  clearModeCardTransientState();
  modeCards.forEach((card) => {
    const modeId = card.dataset.mode;

    card.addEventListener("pointerenter", () => applyModePreviewTheme(modeId));
    card.addEventListener("pointerleave", () => {
      card.classList.remove(...transientModeCardClasses);
      clearModePreviewTheme();
    });
    card.addEventListener("focusin", () => applyModePreviewTheme(modeId));
    card.addEventListener("focusout", () => {
      card.classList.remove(...transientModeCardClasses);
      clearModePreviewTheme();
    });
    card.addEventListener("click", () => {
      const mode = GAME_MODES[modeId];
      clearModeCardTransientState();

      if (!mode || !mode.available) {
        clearModePreviewTheme();
        return;
      }

      selectMode(modeId);
    });
  });

  document.addEventListener("keydown", handleKeyDown);
  document.addEventListener("keyup", handleKeyUp);
  ui.musicPickerOverlay.addEventListener("click", (event) => {
    if (event.target === ui.musicPickerOverlay) {
      closeMusicPicker();
    }
  });
  window.addEventListener("beforeunload", () => {
    if (currentPiece && gameState !== GAME_STATES.gameOver) {
      saveGame();
    }
  });
}

function showScreen(state) {
  if (state !== GAME_STATES.countdown && isResumeCountdownActive) {
    clearResumeCountdown();
  }

  if (state !== GAME_STATES.settings) {
    closeMusicPicker();
  }

  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));

  let activeScreen = screens.game;

  if (state === GAME_STATES.mainMenu) {
    screens.mainMenu.classList.remove("hidden");
    activeScreen = screens.mainMenu;
  } else if (state === GAME_STATES.modeSelect) {
    screens.modeSelect.classList.remove("hidden");
    activeScreen = screens.modeSelect;
  } else if (state === GAME_STATES.settings) {
    screens.settings.classList.remove("hidden");
    activeScreen = screens.settings;
  } else if (state === GAME_STATES.controls) {
    screens.controls.classList.remove("hidden");
    activeScreen = screens.controls;
  } else {
    screens.game.classList.remove("hidden");
  }

  if (state === GAME_STATES.modeSelect || state === GAME_STATES.settings || state === GAME_STATES.controls) {
    requestAnimationFrame(() => resetScreenScroll(activeScreen));
  }
}

function resetScreenScroll(screenElement) {
  if (!screenElement) {
    return;
  }

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  screenElement.scrollTop = 0;

  const scrollContainers = screenElement.querySelectorAll(
    ".screen-card, .modes-card, .settings-card, .controls-card, .mode-list, .settings-list, .controls-list, .settings-content, .screen-content, .scroll-content"
  );

  scrollContainers.forEach((container) => {
    container.scrollTop = 0;
  });
}

function startGame() {
  applyActiveModeTheme();
  closePlayerProfile();
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  stopCountdown();
  clearSavedGame();
  resetGameData();
  createNextQueue();
  spawnPiece();
  gameState = GAME_STATES.playing;
  startPlayTimer();
  showScreen(GAME_STATES.playing);
  hideOverlay();
  resetTiming();
  updateMenuUI();
  AudioManager.startGameplayPlaylist({ restart: true, duration: 1500 });
  drawUI();
  lastTime = performance.now();
  animationFrameId = requestAnimationFrame(update);
}

function initMenuStars() {
  const layer = document.getElementById("menuStarsLayer");
  if (!layer || layer.childElementCount > 0) return;

  const fragment = document.createDocumentFragment();
  let seed = 14927;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let index = 0; index < 60; index += 1) {
    const star = document.createElement("span");
    const size = index % 20 === 0 ? 3 : 1 + random() * 1.6;
    const opacity = 0.28 + random() * 0.52;
    star.className = `star${index % 20 === 0 ? " star-bright" : ""}`;
    star.style.setProperty("--star-x", `${(random() * 100).toFixed(2)}%`);
    star.style.setProperty("--star-y", `${(random() * 100).toFixed(2)}%`);
    star.style.setProperty("--star-size", `${size.toFixed(2)}px`);
    star.style.setProperty("--star-opacity", opacity.toFixed(2));
    star.style.setProperty("--star-opacity-low", (opacity * 0.55).toFixed(2));
    star.style.setProperty("--star-duration", `${(3.2 + random() * 4.8).toFixed(2)}s`);
    star.style.setProperty("--star-delay", `${(-random() * 8).toFixed(2)}s`);
    star.style.setProperty("--star-drift", `${(2 + random() * 5).toFixed(2)}px`);
    fragment.appendChild(star);
  }

  layer.appendChild(fragment);
}

function restartGame() {
  startGame();
}

function resetGameData() {
  clearTaskCompletedToasts();
  board = createBoard();
  currentPiece = null;
  nextQueue = [];
  holdPieceType = null;
  canHold = true;
  bag = [];
  score = 0;
  lines = 0;
  level = 1;
  dropCounter = 0;
  lineClearAnimation = null;
  dustParticles = [];
  hardDropTrail = null;
  screenShake = { active: false, intensity: 0, startedAt: 0, duration: 0 };
  relaxSavesRemaining = selectedMode === "relax" ? RELAX_MAX_SAVES : 0;
  relaxSavesUsed = 0;
  relaxLifeRecoveryActive = false;
  bonusMessages = [];
  comboStreak = 0;
  backToBackTetris = false;
  bestCombo = 0;
  tetrisCount = 0;
  perfectClearCount = 0;
  piecesPlaced = 0;
  hardDropCount = 0;
  comboX2Count = 0;
  playTimeMs = 0;
  playTimerStartedAt = null;
  newHighScoreReached = false;
  isGameResultSaved = false;
  lastGameXpGain = 0;
  lastGameCoinsGain = 0;
  lastGameTaskRewardXp = 0;
  lastGameCompletedTasksCount = 0;
  lastGameTotalTasksCount = PlayerProfile.dailyTasks.length || 6;
  lastNewlyCompletedTasks = [];
  lastGameProfileBefore = null;
  lastGameProfileAfter = null;
  clearHeldKeys();
  updateStats();
  renderBonusPanel();
  drawHoldPiece();
}

function pauseGame() {
  if (gameState !== GAME_STATES.playing && gameState !== GAME_STATES.countdown) {
    return;
  }

  stopCountdown();
  stopPlayTimer();
  gameState = GAME_STATES.paused;
  clearHeldKeys();
  saveGame();
  AudioManager.pauseAllMusicForPause();
  showScreen(GAME_STATES.paused);
  renderPauseOverlay();
  drawUI();
}

function resumeGame() {
  if (gameState !== GAME_STATES.paused) {
    return;
  }

  startCountdown(() => {
    gameState = GAME_STATES.playing;
    AudioManager.resumeGameplayMusicAfterPause();
    startPlayTimer();
    hideOverlay();
    resetTiming();
    saveGame();
  });
}

function startCountdown(callback) {
  if (isResumeCountdownActive) {
    return;
  }

  clearResumeCountdown();
  isResumeCountdownActive = true;
  const currentToken = ++resumeCountdownToken;
  AudioManager.pauseAllMusicForPause();

  gameState = GAME_STATES.countdown;
  clearHeldKeys();
  showScreen(GAME_STATES.countdown);
  countdownSteps = ["5", "4", "3", "2", "1"];
  countdownStepIndex = 0;

  countdownSteps.forEach((step, index) => {
    const timeoutId = window.setTimeout(() => {
      if (currentToken !== resumeCountdownToken || !isResumeCountdownActive) {
        return;
      }

      countdownStepIndex = index;
      renderCountdownOverlay(step);
    }, index * 1000);

    resumeCountdownTimeouts.push(timeoutId);
  });

  const finishTimeoutId = window.setTimeout(() => {
    if (currentToken !== resumeCountdownToken || !isResumeCountdownActive) {
      return;
    }

    finishResumeCountdown(callback);
  }, countdownSteps.length * 1000);

  resumeCountdownTimeouts.push(finishTimeoutId);
}

function stopCountdown() {
  clearResumeCountdown();
}

function clearResumeCountdown() {
  const shouldHideCountdownOverlay = isResumeCountdownActive ||
    resumeCountdownTimeouts.length > 0 ||
    ui.overlay.dataset.state === "countdown";

  resumeCountdownToken += 1;
  isResumeCountdownActive = false;

  if (countdownTimerId) {
    window.clearInterval(countdownTimerId);
    countdownTimerId = null;
  }

  resumeCountdownTimeouts.forEach((timeoutId) => {
    window.clearTimeout(timeoutId);
  });
  resumeCountdownTimeouts = [];
  countdownSteps = [];
  countdownStepIndex = 0;

  if (shouldHideCountdownOverlay) {
    ui.overlay.classList.add("hidden");
    ui.overlay.classList.remove("is-go");
    ui.overlay.removeAttribute("data-state");
    ui.overlayTitle.textContent = "";
    ui.overlayDetails.innerHTML = "";
    ui.overlayActions.innerHTML = "";
  }
}

function finishResumeCountdown(callback) {
  if (!isResumeCountdownActive) {
    return;
  }

  isResumeCountdownActive = false;
  resumeCountdownTimeouts.forEach((timeoutId) => {
    window.clearTimeout(timeoutId);
  });
  resumeCountdownTimeouts = [];
  countdownSteps = [];
  countdownStepIndex = 0;

  hideOverlay();

  if (typeof callback === "function") {
    callback();
  }
}

function continueGame() {
  if (!hasSavedGame()) {
    showMenuMessage("noSavedGame");
    updateMenuUI();
    return;
  }

  if (!loadGame()) {
    showMenuMessage("noSavedGame");
    updateMenuUI();
    return;
  }

  startCountdown(() => {
    gameState = GAME_STATES.playing;
    AudioManager.resumeGameplayMusicAfterPause();
    startPlayTimer();
    hideOverlay();
    resetTiming();
    saveGame();
  });
}

function goToMainMenu() {
  if (gameState === GAME_STATES.lineClearing && lineClearAnimation) {
    finishLineClearAnimation();
  } else if (currentPiece && gameState !== GAME_STATES.gameOver) {
    saveGame();
  }

  stopCountdown();
  stopPlayTimer();
  gameState = GAME_STATES.mainMenu;
  clearModePreviewTheme();
  clearHeldKeys();
  hideOverlay();
  updateMenuUI();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.mainMenu);
}

function openModes() {
  gameState = GAME_STATES.modeSelect;
  clearModePreviewTheme();
  updateModeCards();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.modeSelect);
}

function openSettings(fromScreen = "mainMenu") {
  settingsOpenedFrom = typeof fromScreen === "string" ? fromScreen : "mainMenu";
  stopCountdown();
  clearHeldKeys();
  gameState = GAME_STATES.settings;
  hideOverlay();
  updateSettingsUI();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.settings);
}

function closeSettings() {
  saveSettings();
  updateAudioSettings();

  if (settingsOpenedFrom === "paused") {
    gameState = GAME_STATES.paused;
    clearHeldKeys();
    AudioManager.pauseAllMusicForPause();
    showScreen(GAME_STATES.paused);
    renderPauseOverlay();
    drawUI();
    return;
  }

  settingsOpenedFrom = "mainMenu";
  goToMainMenu();
}

function openControls() {
  gameState = GAME_STATES.controls;
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.controls);
}

function selectMode(mode) {
  const modeId = normalizeMode(mode);
  const modeConfig = GAME_MODES[modeId];
  if (!modeConfig || !modeConfig.available) {
    return;
  }

  selectedMode = modeId;
  highScore = loadHighScore(selectedMode);
  localStorage.setItem(STORAGE_KEYS.selectedMode, selectedMode);
  applyActiveModeTheme();
  updateModeCards();
  showMenuMessage(selectedMode === "relax" ? "relaxModeSelected" : "classicModeSelected");
  updateMenuUI();
  goToMainMenu();
}

function updateModeCards() {
  document.querySelectorAll("#modesScreen .mode-card").forEach((card) => {
    const mode = GAME_MODES[card.dataset.mode];
    const isSelected = Boolean(mode && mode.id === selectedMode);
    const isAvailable = Boolean(mode && mode.available);
    const status = card.querySelector(".mode-status");

    card.dataset.available = String(isAvailable);
    card.classList.toggle("active", isSelected);
    card.classList.toggle("is-selected", isSelected);
    card.classList.toggle("locked", !isAvailable);
    card.setAttribute("aria-pressed", String(isSelected));

    if (status) {
      status.textContent = getText(isSelected ? "selected" : isAvailable ? "available" : "comingSoon");
      status.classList.toggle("active-status", isSelected);
      status.classList.toggle("available-status", isAvailable && !isSelected);
      status.classList.toggle("locked-status", !isAvailable);
    }
  });
}

function showExitMessage() {
  showMenuMessage("exitHelp");
}

function showMenuMessage(messageKey) {
  menuMessageKey = messageKey;
  ui.menuMessage.textContent = getText(messageKey);
}

function toggleSetting(name) {
  if (name === "music") {
    if (settings.music) {
      settings.lastMusicVolume = settings.musicVolume > 0 ? settings.musicVolume : getRestoredVolume(settings.lastMusicVolume, 50);
      settings.music = false;
    } else {
      settings.music = true;
      settings.musicVolume = getRestoredVolume(settings.lastMusicVolume, 50);
    }
  } else if (name === "soundEffects") {
    if (settings.soundEffects) {
      settings.lastEffectsVolume = settings.effectsVolume > 0 ? settings.effectsVolume : getRestoredVolume(settings.lastEffectsVolume, 59);
      settings.soundEffects = false;
    } else {
      settings.soundEffects = true;
      settings.effectsVolume = getRestoredVolume(settings.lastEffectsVolume, 59);
    }
  } else {
    settings[name] = !settings[name];
  }

  saveSettings();
  updateAudioSettings(true);
  updateSettingsUI();
  drawUI();
}

function updateVolumeSetting(name, value) {
  const volume = getVolumeValue(value, DEFAULT_SETTINGS[name]);
  settings[name] = volume;

  if (name === "musicVolume" && volume > 0) {
    settings.lastMusicVolume = volume;
  } else if (name === "effectsVolume" && volume > 0) {
    settings.lastEffectsVolume = volume;
  } else if (name === "masterVolume") {
    settings.lastMasterVolume = volume > 0 ? volume : settings.lastMasterVolume;
  }

  saveSettings();
  updateAudioSettings();
  updateSettingsUI();
}

function saveSettings() {
  settings = normalizeSettings(settings);
  settings.language = currentLanguage;
  localStorage.setItem(STORAGE_KEYS.language, currentLanguage);
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings));
    return normalizeSettings(Object.assign({}, DEFAULT_SETTINGS, saved || {}));
  } catch (error) {
    return normalizeSettings(Object.assign({}, DEFAULT_SETTINGS));
  }
}

function normalizeSettings(sourceSettings) {
  const normalized = Object.assign({}, DEFAULT_SETTINGS, sourceSettings || {});
  normalized.masterVolume = getVolumeValue(normalized.masterVolume, DEFAULT_SETTINGS.masterVolume);
  normalized.lastMasterVolume = getRestoredVolume(normalized.lastMasterVolume, normalized.masterVolume || DEFAULT_SETTINGS.lastMasterVolume);
  normalized.musicVolume = getVolumeValue(normalized.musicVolume, DEFAULT_SETTINGS.musicVolume);
  normalized.lastMusicVolume = getRestoredVolume(normalized.lastMusicVolume, normalized.musicVolume || DEFAULT_SETTINGS.lastMusicVolume);
  normalized.effectsVolume = getVolumeValue(normalized.effectsVolume, DEFAULT_SETTINGS.effectsVolume);
  normalized.lastEffectsVolume = getRestoredVolume(normalized.lastEffectsVolume, normalized.effectsVolume || DEFAULT_SETTINGS.lastEffectsVolume);
  normalized.startLevel = Math.max(1, Math.floor(Number(normalized.startLevel) || DEFAULT_SETTINGS.startLevel));
  normalized.music = normalized.music !== false;
  normalized.soundEffects = normalized.soundEffects !== false;
  normalized.ghostPiece = normalized.ghostPiece !== false;
  normalized.showGrid = normalized.showGrid !== false;

  if (normalized.music && normalized.musicVolume === 0 && normalized.lastMusicVolume > 0) {
    normalized.musicVolume = normalized.lastMusicVolume;
  }

  if (normalized.soundEffects && normalized.effectsVolume === 0 && normalized.lastEffectsVolume > 0) {
    normalized.effectsVolume = normalized.lastEffectsVolume;
  }

  return normalized;
}

function getRestoredVolume(value, fallback) {
  const volume = getVolumeValue(value, fallback);
  return volume > 0 ? volume : fallback;
}

function getVolumeValue(value, fallback) {
  const numberValue = Number(value);
  const safeValue = Number.isFinite(numberValue) ? numberValue : fallback;
  return Math.round(clamp(safeValue, 0, 100));
}

function updateSettingsUI() {
  settings = normalizeSettings(settings);
  const displayedMusicVolume = settings.music ? settings.musicVolume : 0;
  const displayedEffectsVolume = settings.soundEffects ? settings.effectsVolume : 0;

  updateToggleValue(ui.soundValue, settings.soundEffects);
  updateToggleValue(ui.musicValue, settings.music);
  ui.musicVolume.value = displayedMusicVolume;
  ui.musicVolume.disabled = !settings.music;
  ui.musicVolumeValue.textContent = displayedMusicVolume + "%";
  ui.musicVolumeRow.classList.toggle("is-muted", !settings.music);
  ui.effectsVolume.value = displayedEffectsVolume;
  ui.effectsVolume.disabled = !settings.soundEffects;
  ui.effectsVolumeValue.textContent = displayedEffectsVolume + "%";
  ui.effectsVolumeRow.classList.toggle("is-muted", !settings.soundEffects);
  ui.masterVolume.value = settings.masterVolume;
  ui.masterVolumeValue.textContent = settings.masterVolume + "%";
  updateToggleValue(ui.ghostValue, settings.ghostPiece);
  updateToggleValue(ui.gridValue, settings.showGrid);
  updateLanguageOptions();
  AudioManager.updateMusicSettingsUI();
}

function openMusicPicker() {
  if (
    !ui.musicPickerOverlay ||
    !ui.musicPickerTitle ||
    !ui.menuMusicPickerList ||
    !ui.gameplayMusicPickerList ||
    !buttons.musicPickerCancel ||
    !buttons.musicPickerSave
  ) {
    return;
  }

  currentMusicPickerTarget = "all";
  pendingMenuTrackId = AudioManager.selectedMenuTrackId;
  pendingGameplayTrackId = AudioManager.selectedGameplayTrackId;

  renderMusicPicker();
  ui.musicPickerOverlay.classList.add("active");
  ui.musicPickerOverlay.setAttribute("aria-hidden", "false");
}

function selectPendingMenuTrack(trackId) {
  pendingMenuTrackId = trackId;
  renderMusicPicker();
}

function selectPendingGameplayTrack(trackId) {
  pendingGameplayTrackId = trackId;
  renderMusicPicker();
}

function renderMusicPicker() {
  if (
    !ui.musicPickerTitle ||
    !ui.menuMusicPickerList ||
    !ui.gameplayMusicPickerList ||
    !ui.musicPickerMenuTitle ||
    !ui.musicPickerGameplayTitle ||
    !ui.musicPickerHint
  ) {
    return;
  }

  ui.musicPickerTitle.textContent = getText("chooseMusic");
  ui.musicPickerMenuTitle.textContent = getText("menuMusic");
  ui.musicPickerGameplayTitle.textContent = getText("gameplayMusicSetting");
  ui.musicPickerHint.textContent = getText("musicPickerHint");
  buttons.musicPickerCancel.textContent = getText("cancel");
  buttons.musicPickerSave.textContent = getText("save");

  ui.menuMusicPickerList.innerHTML = MUSIC_TRACKS.map((track) => {
    const isSelected = track.id === pendingMenuTrackId;
    return "<button class=\"music-track-option" + (isSelected ? " is-selected" : "") + "\" type=\"button\" data-track-id=\"" + track.id + "\">" +
      "<span class=\"music-track-name\">" + track.name + "</span>" +
      "<span class=\"music-track-check\" aria-hidden=\"true\">" + (isSelected ? "&#10003;" : "") + "</span>" +
    "</button>";
  }).join("");

  ui.gameplayMusicPickerList.innerHTML = MUSIC_TRACKS.map((track) => {
    const isSelected = track.id === pendingGameplayTrackId;
    return "<button class=\"music-track-option" + (isSelected ? " is-selected" : "") + "\" type=\"button\" data-track-id=\"" + track.id + "\">" +
      "<span class=\"music-track-name\">" + track.name + "</span>" +
      "<span class=\"music-track-check\" aria-hidden=\"true\">" + (isSelected ? "&#10003;" : "") + "</span>" +
    "</button>";
  }).join("");

  ui.menuMusicPickerList.querySelectorAll(".music-track-option").forEach((option) => {
    option.addEventListener("click", () => {
      selectPendingMenuTrack(option.dataset.trackId);
    });
  });

  ui.gameplayMusicPickerList.querySelectorAll(".music-track-option").forEach((option) => {
    option.addEventListener("click", () => {
      selectPendingGameplayTrack(option.dataset.trackId);
    });
  });
}

function saveMusicPickerSelection() {
  if (!pendingMenuTrackId) {
    pendingMenuTrackId = DEFAULT_MENU_TRACK_ID;
  }

  if (!pendingGameplayTrackId) {
    pendingGameplayTrackId = DEFAULT_GAMEPLAY_TRACK_ID;
  }

  AudioManager.changeMenuTrack(pendingMenuTrackId);
  AudioManager.changeGameplayTrack(pendingGameplayTrackId);
  closeMusicPicker();
}

function cancelMusicPickerSelection() {
  pendingMenuTrackId = null;
  pendingGameplayTrackId = null;
  closeMusicPicker();
}

function closeMusicPicker() {
  currentMusicPickerTarget = null;
  pendingMenuTrackId = null;
  pendingGameplayTrackId = null;

  if (!ui.musicPickerOverlay) {
    return;
  }

  ui.musicPickerOverlay.classList.remove("active");
  ui.musicPickerOverlay.setAttribute("aria-hidden", "true");

  if (ui.menuMusicPickerList) {
    ui.menuMusicPickerList.innerHTML = "";
  }

  if (ui.gameplayMusicPickerList) {
    ui.gameplayMusicPickerList.innerHTML = "";
  }
}
function updateToggleValue(element, isOn) {
  if (!element) {
    return;
  }

  element.textContent = isOn ? getText("on") : getText("off");
  element.classList.add("settings-toggle");
  element.classList.toggle("is-on", isOn);
  element.classList.toggle("is-off", !isOn);
  element.dataset.state = isOn ? "on" : "off";

  const row = element.closest(".toggle-row");
  if (row) {
    row.classList.toggle("is-on", isOn);
    row.classList.toggle("is-off", !isOn);
    row.setAttribute("aria-pressed", String(isOn));
  }
}

function updateLanguageOptions() {
  ui.languageOptions.forEach((button) => {
    const isActive = button.dataset.language === currentLanguage;
    button.classList.toggle("active", isActive);
    button.classList.toggle("is-selected", isActive);
    button.setAttribute("aria-pressed", String(isActive));

    const check = button.querySelector(".language-check");
    if (check) {
      check.textContent = isActive ? "\u2713" : "";
    }
  });
}

function updateAudioSettings(smooth = false) {
  const finalMusicVolume = settings.music ? (settings.masterVolume / 100) * (settings.musicVolume / 100) : 0;
  const finalEffectsVolume = settings.soundEffects ? (settings.masterVolume / 100) * (settings.effectsVolume / 100) : 0;

  setMusicVolume(finalMusicVolume, smooth);
  setEffectsVolume(finalEffectsVolume, smooth);
  AudioManager.syncWithSettings(smooth);
  SfxManager.syncWithSettings();

  if (settings.music && finalMusicVolume > 0) {
    playMusic();
  } else {
    stopMusic();
  }
}

function playSound(name) {
  if (!settings.soundEffects) {
    return;
  }

  const volume = (settings.masterVolume / 100) * (settings.effectsVolume / 100);
  if (volume <= 0) {
    return;
  }

  audioState.lastSound = { name, volume };
  SfxManager.play(name);
}

function playMusic() {
  audioState.musicPlaying = true;
}

function stopMusic() {
  audioState.musicPlaying = false;
}

function setMusicVolume(value, smooth = false) {
  audioState.musicTargetVolume = value;
  audioState.musicVolume = value;
  audioState.musicFadeMs = smooth ? 250 : 0;
}

function setEffectsVolume(value, smooth = false) {
  audioState.effectsTargetVolume = value;
  audioState.effectsVolume = value;
  audioState.effectsFadeMs = smooth ? 250 : 0;
}

function updateMenuUI() {
  if (ui.selectedModeLabel && ui.selectedModeValue) {
    ui.selectedModeLabel.firstChild.nodeValue = getText("selectedMode") + ": ";
    ui.selectedModeValue.textContent = getSelectedModeText();
  } else if (ui.selectedModeLabel) {
    ui.selectedModeLabel.textContent = getText("selectedMode") + ": " + getSelectedModeText();
  }

  const inlineHighScoreLine = document.querySelector("#mainMenuScreen .high-score-line");
  if (inlineHighScoreLine && inlineHighScoreLine.firstChild) {
    inlineHighScoreLine.firstChild.nodeValue = getText("highScore") + ": ";
  }
  if (ui.menuHighScore) {
    ui.menuHighScore.textContent = highScore;
    if (ui.menuHighScore.parentElement && ui.menuHighScore.parentElement.firstChild) {
      ui.menuHighScore.parentElement.firstChild.nodeValue = getText("highScore") + ": ";
    }
  }
  document.querySelectorAll(".menu-high-score-readout").forEach((element) => {
    element.textContent = highScore;
  });
  if (ui.gameModeLabel) {
    ui.gameModeLabel.textContent = getSelectedModeText();
  }
  if (ui.continueGameButton) {
    ui.continueGameButton.disabled = !hasSavedGame();
  }
}

function setLanguage(language) {
  if (!translations[language]) {
    return;
  }

  currentLanguage = language;
  settings.language = language;
  saveSettings();
  updateTexts();
  updateSettingsUI();
  updateMenuUI();
  drawUI();

  if (currentPiece && gameState !== GAME_STATES.gameOver) {
    saveGame();
  }
}

function loadLanguage() {
  if (localStorage.getItem(STORAGE_KEYS.languageReset) !== "1") {
    localStorage.setItem(STORAGE_KEYS.languageReset, "1");
    localStorage.setItem(STORAGE_KEYS.language, DEFAULT_SETTINGS.language);
    return DEFAULT_SETTINGS.language;
  }

  const savedLanguage = localStorage.getItem(STORAGE_KEYS.language);
  if (translations[savedLanguage]) {
    return savedLanguage;
  }

  try {
    const savedSettings = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings));
    if (savedSettings && translations[savedSettings.language]) {
      return savedSettings.language;
    }
  } catch (error) {
    // Fall back to the default language below.
  }

  return "ru";
}

function getText(key) {
  const languagePack = translations[currentLanguage] || translations.ru;
  return languagePack[key] || translations.en[key] || key;
}

function getSelectedModeText() {
  const mode = GAME_MODES[normalizeMode(selectedMode)] || GAME_MODES.classic;
  return getText(mode.titleKey);
}

function setMenuButtonText(button, text) {
  if (!button) {
    return;
  }

  const label = button.querySelector(".menu-button-label") ||
    button.querySelector(".settings-label") ||
    button.querySelector(".topbar-button-label") ||
    button.querySelector(".pause-button-text");
  if (label) {
    label.textContent = text;
    return;
  }

  button.textContent = text;
}

function setHudLabelText(selector, text) {
  const label = document.querySelector(selector);
  if (!label) {
    return;
  }

  const labelText = label.querySelector(".label-text");
  if (labelText) {
    labelText.textContent = text;
    return;
  }

  label.textContent = text;
}

function setText(selector, text) {
  const element = document.querySelector(selector);
  if (element) {
    element.textContent = text;
  }
}

function setIdText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}

function updateTexts() {
  document.documentElement.lang = currentLanguage;

  setMenuButtonText(buttons.startGame, getText("startGame"));
  setMenuButtonText(buttons.continueGame, getText("continueGame"));
  setMenuButtonText(buttons.modes, getText("modes"));
  setMenuButtonText(buttons.settings, getText("settings"));
  setMenuButtonText(buttons.exit, getText("exit"));
  setMenuButtonText(buttons.modesBack, getText("back"));
  setMenuButtonText(buttons.settingsBack, getText("back"));
  setMenuButtonText(buttons.controlsBack, getText("back"));
  setMenuButtonText(buttons.controls, getText("controls"));
  setMenuButtonText(buttons.pause, getText("pause"));
  setMenuButtonText(buttons.restart, getText("restart"));

  setText("#modesScreen h2", getText("modeSelect"));
  setText("#settingsScreen h2", getText("settings"));
  setText("#controlsScreen h2", getText("controls"));
  setText("#gameScreen .eyebrow .eyebrow-text", getText("selectedMode"));

  setText("#soundToggle .settings-label", getText("soundEffects"));
  setText("#musicToggle .settings-label", getText("music"));
  setIdText("musicVolumeLabel", getText("musicVolume"));
  if (ui.musicPickerSettingsLabel) {
    ui.musicPickerSettingsLabel.textContent = getText("musicSelection");
  }
  if (ui.musicPickerSettingsHint) {
    ui.musicPickerSettingsHint.textContent = getText("musicSelectionHint");
  }
  if (ui.musicPickerButtonText) {
    ui.musicPickerButtonText.textContent = getText("open");
  }
  setIdText("effectsVolumeLabel", getText("effectsVolume"));
  setIdText("masterVolumeLabel", getText("masterVolume"));
  setMenuButtonText(buttons.musicPickerCancel, getText("cancel"));
  setMenuButtonText(buttons.musicPickerSave, getText("save"));
  setText("#ghostToggle .settings-label", getText("ghostPiece"));
  setText("#gridToggle .settings-label", getText("showGrid"));

  if (ui.musicPickerOverlay.classList.contains("active") && currentMusicPickerTarget) {
    ui.musicPickerTitle.textContent = getText("chooseMusic");
    if (ui.musicPickerMenuTitle) {
      ui.musicPickerMenuTitle.textContent = getText("menuMusic");
    }
    if (ui.musicPickerGameplayTitle) {
      ui.musicPickerGameplayTitle.textContent = getText("gameplayMusicSetting");
    }
    if (ui.musicPickerHint) {
      ui.musicPickerHint.textContent = getText("musicPickerHint");
    }
  }

  const cards = document.querySelectorAll(".mode-card");
  const modeData = [
    ["classicMode", "modeDescriptionClassic"],
    ["relaxMode", "modeDescriptionRelax"],
    ["speedMode", "modeDescriptionSpeed", "comingSoon"],
    ["survivalMode", "modeDescriptionSurvival", "comingSoon"],
    ["challengeMode", "modeDescriptionChallenge", "comingSoon"],
    ["timeAttackMode", "modeDescriptionTimeAttack", "comingSoon"],
    ["hardcoreMode", "modeDescriptionHardcore", "comingSoon"]
  ];
  cards.forEach((card, index) => {
    const data = modeData[index];
    if (!data) {
      return;
    }
    const title = card.querySelector(".mode-title");
    const description = card.querySelector(".mode-description");
    const status = card.querySelector(".mode-status");
    if (title) {
      title.textContent = getText(data[0]);
    }
    if (description) {
      description.textContent = getText(data[1]);
    }
  });
  updateModeCards();

  const controlLabels = ["moveLeft", "moveRight", "softDrop", "rotate", "hardDrop", "hold", "pause", "pauseBack"];
  document.querySelectorAll(".controls-list li span").forEach((label, index) => {
    label.textContent = getText(controlLabels[index]);
  });

  setHudLabelText(".hold-panel .label", getText("hold"));
  setText(".hold-panel .keys", getText("holdHint"));
  setHudLabelText(".bonus-panel .label", getText("bonuses"));
  const statLabels = document.querySelectorAll(".info-panel .stat .label");
  const statLabelKeys = ["score", "lines", "level", "highScore"];
  statLabels.forEach((label, index) => {
    const labelText = label.querySelector(".label-text");
    if (labelText) {
      labelText.textContent = getText(statLabelKeys[index]);
    } else {
      label.textContent = getText(statLabelKeys[index]);
    }
  });
  setHudLabelText(".next-box .label", getText("next"));
  const gameplayHint = document.querySelector(".info-panel .keys");
  if (gameplayHint) {
    gameplayHint.textContent = getText("gameplayHint");
  }
  setIdText("howToPlayTitle", getText("howToPlayTitle"));
  setIdText("howToPlayText", getText("howToPlayText"));

  setIdText("settingsCategorySound", getText("soundCategory"));
  setIdText("settingsCategoryGame", getText("gameCategory"));
  setIdText("settingsCategoryLanguages", getText("languagesCategory"));
  setIdText("settingsCategoryControls", getText("controlsCategory"));
  ui.languageOptions.forEach((button) => {
    const label = button.querySelector(".settings-label");
    if (label) {
      label.textContent = LANGUAGE_LABELS[button.dataset.language];
    }
  });

  if (menuMessageKey) {
    ui.menuMessage.textContent = getText(menuMessageKey);
  }

  updateProfileTexts();
  renderBonusPanel();
  updateSettingsUI();
  updateMenuUI();

  if (!ui.overlay.classList.contains("hidden")) {
    if (gameState === GAME_STATES.paused) {
      renderPauseOverlay();
    } else if (gameState === GAME_STATES.countdown) {
      renderCountdownOverlay(countdownSteps[countdownStepIndex] || "5");
    } else if (gameState === GAME_STATES.gameOver) {
      renderGameOverOverlay();
    }
  }
}

function createBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

function cloneMatrix(matrix) {
  return matrix.map((row) => row.slice());
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

function takePieceType() {
  if (bag.length === 0) {
    bag = shuffle([...PIECE_TYPES]);
  }
  return bag.pop();
}

function createPiece(type) {
  const matrix = cloneMatrix(TETROMINOES[type]);
  return {
    type,
    matrix,
    color: COLORS[type],
    x: Math.floor((COLS - matrix[0].length) / 2),
    y: 0
  };
}

function restorePiece(savedPiece) {
  if (!savedPiece || !COLORS[savedPiece.type]) {
    return null;
  }

  return {
    type: savedPiece.type,
    matrix: cloneMatrix(savedPiece.matrix || TETROMINOES[savedPiece.type]),
    color: COLORS[savedPiece.type],
    x: savedPiece.x,
    y: savedPiece.y
  };
}

function createNextQueue() {
  nextQueue = [];
  while (nextQueue.length < NEXT_QUEUE_SIZE) {
    nextQueue.push(takePieceType());
  }
  drawNextQueue();
}

function spawnPiece() {
  while (nextQueue.length < NEXT_QUEUE_SIZE) {
    nextQueue.push(takePieceType());
  }

  const nextType = nextQueue.shift();
  nextQueue.push(takePieceType());
  currentPiece = createPiece(nextType);
  canHold = true;
  drawNextQueue();

  if (checkCollision(currentPiece, 0, 0)) {
    if (tryUseRelaxSave()) {
      return;
    }
    gameOver();
  }
}

function tryUseRelaxSave() {
  if (
    selectedMode !== "relax" ||
    relaxSavesRemaining <= 0 ||
    relaxLifeRecoveryActive ||
    lineClearAnimation
  ) {
    return false;
  }

  relaxSavesRemaining -= 1;
  relaxSavesUsed += 1;
  relaxLifeRecoveryActive = true;
  addBonusMessages([createBonusMessage(getText("relaxSaveUsed"), 0, "levelUp")]);
  updateRelaxSaveIndicator();
  startLineClearEffect([0, 1, 2, 3], { kind: "relaxLife", awardRewards: false });
  return true;
}

function checkCollision(piece, offsetX = 0, offsetY = 0, matrix = piece.matrix) {
  for (let y = 0; y < matrix.length; y += 1) {
    for (let x = 0; x < matrix[y].length; x += 1) {
      if (!matrix[y][x]) {
        continue;
      }

      const boardX = piece.x + x + offsetX;
      const boardY = piece.y + y + offsetY;

      if (boardX < 0 || boardX >= COLS || boardY >= ROWS) {
        return true;
      }

      if (boardY >= 0 && board[boardY][boardX]) {
        return true;
      }
    }
  }

  return false;
}

function movePiece(dx, dy) {
  if (!currentPiece || checkCollision(currentPiece, dx, dy)) {
    return false;
  }

  currentPiece.x += dx;
  currentPiece.y += dy;
  return true;
}

function rotateMatrix(matrix) {
  const size = matrix.length;
  const rotated = Array.from({ length: size }, () => Array(size).fill(0));

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      rotated[x][size - 1 - y] = matrix[y][x];
    }
  }

  return rotated;
}

function rotatePiece() {
  if (!currentPiece) {
    return;
  }

  const rotated = rotateMatrix(currentPiece.matrix);
  const wallKickOffsets = [0, -1, 1, -2, 2];

  for (const offset of wallKickOffsets) {
    if (!checkCollision(currentPiece, offset, 0, rotated)) {
      currentPiece.matrix = rotated;
      currentPiece.x += offset;
      drawUI();
      return;
    }
  }
}

function hardDrop() {
  if (!currentPiece) {
    return;
  }

  const trailPiece = {
    type: currentPiece.type,
    matrix: cloneMatrix(currentPiece.matrix),
    x: currentPiece.x,
    y: currentPiece.y
  };
  let distance = 0;
  hardDropCount += 1;
  while (movePiece(0, 1)) {
    distance += 1;
  }

  score += distance * 2;
  if (distance > 0) {
    createHardDropTrail(trailPiece, currentPiece.y);
  }
  updateScore();
  lockPiece();
}

function createHardDropTrail(piece, endY) {
  const cells = [];
  piece.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (cell) {
        cells.push({ x: piece.x + x, startY: piece.y + y, endY: endY + y });
      }
    });
  });

  const settings = getDropTrailSettings();
  hardDropTrail = {
    elapsed: 0,
    duration: settings.duration,
    settings,
    cells
  };
}

function updateHardDropTrail(deltaTime) {
  if (!hardDropTrail) {
    return;
  }
  hardDropTrail.elapsed += deltaTime;
  if (hardDropTrail.elapsed >= hardDropTrail.duration) {
    hardDropTrail = null;
  }
}

function softDrop() {
  if (!currentPiece) {
    return;
  }

  if (movePiece(0, 1)) {
    score += 1;
    updateScore();
  } else {
    lockPiece();
  }

  dropCounter = 0;
}

function dropPiece() {
  if (!currentPiece) {
    return;
  }

  if (!movePiece(0, 1)) {
    lockPiece();
  }

  dropCounter = 0;
}

function lockPiece() {
  if (!currentPiece) {
    return;
  }

  currentPiece.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) {
        return;
      }

      const boardX = currentPiece.x + x;
      const boardY = currentPiece.y + y;

      if (boardY >= 0) {
        board[boardY][boardX] = currentPiece.color;
      }
    });
  });

  piecesPlaced += 1;
  playSound("blockTouch");

  const completedLines = findCompleteLines();

  if (completedLines.length > 0) {
    startLineClearEffect(completedLines);
    return;
  }

  comboStreak = 0;
  spawnPiece();

  if (gameState === GAME_STATES.playing) {
    saveGame();
  }
}

function findCompleteLines() {
  const completedRows = [];

  for (let y = ROWS - 1; y >= 0; y -= 1) {
    if (board[y].every(Boolean)) {
      completedRows.push(y);
    }
  }

  return completedRows.sort((a, b) => a - b);
}

function startLineClearEffect(clearedRows, options = {}) {
  const preBoard = cloneBoard(board);
  const effectSettings = getLineBreakEffectSettings();

  if (clearedRows.length > 0) {
    playSound("lineBreak");
  }

  lineClearAnimation = {
    elapsed: 0,
    clearedRows,
    kind: options.kind || "lineClear",
    awardRewards: options.awardRewards !== false,
    preBoard,
    postBoard: buildClearedBoard(preBoard, clearedRows),
    fallingCells: createFallingCells(preBoard, clearedRows),
    fragments: createLineFragments(preBoard, clearedRows, effectSettings),
    effectSettings
  };
  triggerScreenShake(effectSettings);

  currentPiece = null;
  gameState = GAME_STATES.lineClearing;
  dropCounter = 0;
  clearHeldKeys();
}

function updateLineClearAnimation(deltaTime) {
  if (!lineClearAnimation) {
    return;
  }

  lineClearAnimation.elapsed += deltaTime;

  if (lineClearAnimation.elapsed >= LINE_CLEAR_DURATION) {
    finishLineClearAnimation();
  }
}

function finishLineClearAnimation() {
  if (!lineClearAnimation) {
    return;
  }

  const animation = lineClearAnimation;
  const cleared = animation.clearedRows.length;
  const isRelaxLifeRecovery = animation.kind === "relaxLife";

  board = cloneBoard(animation.postBoard);
  lineClearAnimation = null;
  dustParticles = createDustParticles(animation);

  if (cleared > 0 && animation.awardRewards) {
    applyLineClearRewards(cleared);
  }

  gameState = GAME_STATES.playing;
  if (isRelaxLifeRecovery) {
    relaxLifeRecoveryActive = false;
  }
  spawnPiece();

  if (gameState === GAME_STATES.playing) {
    saveGame();
  }
}

function cloneBoard(sourceBoard) {
  return sourceBoard.map((row) => row.slice());
}

function buildClearedBoard(sourceBoard, clearedRows) {
  const clearedSet = new Set(clearedRows);
  const remainingRows = sourceBoard
    .filter((row, y) => !clearedSet.has(y))
    .map((row) => row.slice());

  while (remainingRows.length < ROWS) {
    remainingRows.unshift(Array(COLS).fill(null));
  }

  return remainingRows;
}

function createFallingCells(sourceBoard, clearedRows) {
  const clearedSet = new Set(clearedRows);
  const cells = [];

  sourceBoard.forEach((row, y) => {
    if (clearedSet.has(y)) {
      return;
    }

    const dropDistance = clearedRows.filter((clearedY) => clearedY > y).length;
    if (dropDistance === 0) {
      return;
    }

    row.forEach((color, x) => {
      if (color) {
        cells.push({ x, y, color, dropDistance });
      }
    });
  });

  return cells;
}

function createLineFragments(sourceBoard, clearedRows, settings) {
  const fragments = [];

  clearedRows.forEach((rowY) => {
    sourceBoard[rowY].forEach((color, x) => {
      if (!color) {
        return;
      }

      for (let index = 0; index < settings.particleCountPerBlock; index += 1) {
        fragments.push({
          x: x * BLOCK_SIZE + 4 + Math.random() * (BLOCK_SIZE - 8),
          y: rowY * BLOCK_SIZE + 4 + Math.random() * (BLOCK_SIZE - 8),
          size: 2.5 + Math.random() * 4,
          color: settings.colors[index % settings.colors.length] || color,
          vx: (Math.random() - 0.5) * settings.particleSpeed * 2.2,
          vy: (0.35 + Math.random() * 0.85) * settings.particleSpeed,
          gravity: 0.045 + Math.random() * 0.035,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - 0.5) * 0.12,
          life: settings.particleLife * (0.78 + Math.random() * 0.22),
          alpha: 0.58 + Math.random() * 0.28
        });
      }
    });
  });

  return fragments;
}

function createDustParticles(animation) {
  const particles = [];

  animation.clearedRows.forEach((rowY) => {
    for (let index = 0; index < 16; index += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: rowY * BLOCK_SIZE + BLOCK_SIZE - 5 + Math.random() * 8,
        radius: 1.1 + Math.random() * 2.2,
        driftX: (Math.random() - 0.5) * 16,
        fallDistance: 3 + Math.random() * 8,
        alpha: 0.18 + Math.random() * 0.12,
        color: animation.effectSettings.dustColor,
        elapsed: 0,
        duration: LINE_CLEAR_TIMING.dust * (0.75 + Math.random() * 0.4)
      });
    }
  });

  return particles;
}

function updateDustParticles(deltaTime) {
  if (dustParticles.length === 0) {
    return;
  }

  dustParticles.forEach((particle) => {
    particle.elapsed += deltaTime;
  });
  dustParticles = dustParticles.filter((particle) => particle.elapsed < particle.duration);
}

function applyLineClearRewards(cleared) {
  const rewardMessages = [];
  const lineScore = LINE_POINTS[cleared] * level;
  let bonusScore = 0;

  comboStreak += 1;
  bestCombo = Math.max(bestCombo, comboStreak);
  lines += cleared;
  score += lineScore;

  if (cleared === 1) {
    rewardMessages.push(createBonusMessage("LINE CLEAR", lineScore, "line"));
  } else if (cleared === 2) {
    rewardMessages.push(createBonusMessage("DOUBLE", lineScore, "double"));
  } else if (cleared === 3) {
    rewardMessages.push(createBonusMessage("TRIPLE", lineScore, "triple"));
  } else if (cleared === 4) {
    tetrisCount += 1;
    rewardMessages.push(createBonusMessage("TETRIS!", lineScore, "tetris"));

    if (backToBackTetris) {
      const backToBackScore = BACK_TO_BACK_BONUS_POINTS * level;
      bonusScore += backToBackScore;
      rewardMessages.push(createBonusMessage("BACK-TO-BACK!", backToBackScore, "backToBack"));
    }

    backToBackTetris = true;
  }

  if (cleared > 0 && cleared < 4) {
    backToBackTetris = false;
  }

  if (comboStreak >= 2) {
    if (comboStreak === 2) {
      comboX2Count += 1;
    }
    const comboScore = comboStreak * COMBO_BONUS_POINTS * level;
    bonusScore += comboScore;
    rewardMessages.push(createBonusMessage("COMBO", comboScore, "combo", comboStreak));
  }

  if (isPerfectClear()) {
    perfectClearCount += 1;
    const perfectClearScore = PERFECT_CLEAR_BONUS_POINTS * level;
    bonusScore += perfectClearScore;
    rewardMessages.push(createBonusMessage("PERFECT CLEAR!", perfectClearScore, "perfectClear"));
  }

  score += bonusScore;
  updateLevel();

  updateScore();

  addBonusMessages(rewardMessages);
}

function createBonusMessage(title, points = 0, type = null, combo = 0) {
  const visualType = type || getBonusTypeFromTitle(title);
  const comboValue = combo || getComboLevelFromTitle(title);
  const visual = getBonusVisualStyle(visualType, comboValue);

  return {
    title,
    points,
    type: visualType,
    combo: comboValue,
    comboText: visualType === "combo" && comboValue > 0 ? "x" + comboValue : "",
    className: visual.className,
    color: visual.color,
    glow: visual.glow,
    age: 0,
    duration: BONUS_MESSAGE_DURATION
  };
}

function addBonusMessages(messages) {
  if (messages.length === 0) {
    return;
  }

  bonusMessages = messages
    .map(normalizeBonusMessage)
    .sort((a, b) => getBonusMessagePriority(b) - getBonusMessagePriority(a))
    .slice(0, MAX_BONUS_MESSAGES);
  renderBonusPanel();
}

function normalizeBonusMessage(message) {
  const type = message.type || getBonusTypeFromTitle(message.title);
  const combo = message.combo || getComboLevelFromTitle(message.title);
  const visual = getBonusVisualStyle(type, combo);

  return {
    title: type === "combo" ? "COMBO" : message.title,
    points: message.points || 0,
    type,
    combo,
    comboText: message.comboText || (type === "combo" && combo > 0 ? "x" + combo : ""),
    className: message.className || visual.className,
    color: message.color || visual.color,
    glow: message.glow || visual.glow,
    age: 0,
    duration: message.duration || BONUS_MESSAGE_DURATION
  };
}

function getBonusMessagePriority(message) {
  const priorities = {
    perfectClear: 100,
    tetris: 90,
    combo: 80,
    backToBack: 70,
    triple: 55,
    double: 45,
    line: 35
  };

  return priorities[message.type] || 0;
}

function updateBonusMessages(deltaTime) {
  if (bonusMessages.length === 0) {
    return;
  }

  const previousCount = bonusMessages.length;
  bonusMessages.forEach((message) => {
    message.age += deltaTime;
  });
  bonusMessages = bonusMessages.filter((message) => message.age < message.duration);

  if (bonusMessages.length !== previousCount || bonusMessages.length === 0) {
    renderBonusPanel();
    return;
  }

  updateRenderedBonusMessages();
}

function renderBonusPanel() {
  if (!ui.bonusList) {
    return;
  }

  ui.bonusList.innerHTML = "";

  if (bonusMessages.length === 0) {
    const empty = document.createElement("div");
    empty.className = "bonus-empty";
    empty.textContent = getText("bonusReady");
    ui.bonusList.appendChild(empty);
    return;
  }

  bonusMessages.slice(0, MAX_BONUS_MESSAGES).forEach((message) => {
    const item = document.createElement("div");
    const classNames = ["bonus-message", message.className];
    if (message.type === "combo") {
      classNames.push("combo-message");
    }

    item.className = classNames.filter(Boolean).join(" ");
    item.style.setProperty("--bonus-color", message.color || "#67e8f9");
    item.style.setProperty("--bonus-glow", message.glow || "rgba(103, 232, 249, 0.75)");
    item.style.setProperty("--combo-color", message.color || "#67e8f9");
    item.style.setProperty("--combo-glow", message.glow || "rgba(103, 232, 249, 0.75)");
    applyBonusMessageState(item, message);

    const title = document.createElement("span");
    title.className = "bonus-title";
    title.textContent = message.type === "combo" ? "COMBO" : message.title;

    if (message.type === "combo") {
      const comboNumber = document.createElement("span");
      comboNumber.className = "combo-number";
      comboNumber.textContent = message.comboText || "x" + (message.combo || 2);
      title.appendChild(comboNumber);
    }

    item.appendChild(title);

    const points = document.createElement("span");
    points.className = "bonus-points";
    points.textContent = message.points > 0 ? "+" + message.points : "";
    item.appendChild(points);

    ui.bonusList.appendChild(item);
  });
}

function updateRenderedBonusMessages() {
  if (!ui.bonusList) {
    return;
  }

  ui.bonusList.querySelectorAll(".bonus-message").forEach((item, index) => {
    const message = bonusMessages[index];
    if (message) {
      applyBonusMessageState(item, message);
    }
  });
}

function applyBonusMessageState(item, message) {
  const fadeOutStart = message.duration - BONUS_MESSAGE_FADE_OUT;

  if (message.age <= fadeOutStart) {
    item.style.opacity = "";
    item.style.transform = "";
    return;
  }

  const opacity = getBonusMessageOpacity(message);
  item.style.opacity = opacity.toFixed(3);
  item.style.transform = "translateY(" + ((1 - opacity) * 5).toFixed(1) + "px)";
}

function getBonusMessageClass(message) {
  if (message.className) {
    return message.className;
  }

  const title = message.title.toUpperCase();

  if (title.startsWith("COMBO X")) {
    const comboLevel = Number(title.replace(/[^0-9]/g, "")) || 2;

    if (comboLevel >= 8) {
      return "bonus-combo-legendary";
    }

    if (comboLevel >= 6) {
      return "bonus-combo-6";
    }

    if (comboLevel >= 5) {
      return "bonus-combo-5";
    }

    if (comboLevel >= 4) {
      return "bonus-combo-4";
    }

    if (comboLevel >= 3) {
      return "bonus-combo-3";
    }

    return "bonus-combo-2";
  }

  if (title === "DOUBLE") {
    return "bonus-double";
  }

  if (title === "TRIPLE") {
    return "bonus-triple";
  }

  if (title === "TETRIS!") {
    return "bonus-tetris";
  }

  if (title === "BACK-TO-BACK!") {
    return "bonus-back-to-back";
  }

  if (title === "PERFECT CLEAR!") {
    return "bonus-perfect-clear";
  }

  return "bonus-line-clear";
}

function getBonusTypeFromTitle(title) {
  const upperTitle = String(title || "").toUpperCase();

  if (upperTitle.startsWith("COMBO")) {
    return "combo";
  }

  if (upperTitle === "DOUBLE") {
    return "double";
  }

  if (upperTitle === "TRIPLE") {
    return "triple";
  }

  if (upperTitle === "TETRIS!") {
    return "tetris";
  }

  if (upperTitle === "BACK-TO-BACK!") {
    return "backToBack";
  }

  if (upperTitle === "PERFECT CLEAR!") {
    return "perfectClear";
  }

  return "line";
}

function getComboLevelFromTitle(title) {
  const combo = Number(String(title || "").replace(/[^0-9]/g, ""));
  return Number.isFinite(combo) && combo > 0 ? combo : 0;
}

function getBonusVisualStyle(type, combo = 0) {
  if (type === "combo") {
    return getComboVisualStyle(combo);
  }

  const styles = {
    line: {
      className: "bonus-line",
      color: "#67e8f9",
      glow: "rgba(103, 232, 249, 0.65)"
    },
    double: {
      className: "bonus-double",
      color: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.65)"
    },
    triple: {
      className: "bonus-triple",
      color: "#22c55e",
      glow: "rgba(34, 197, 94, 0.65)"
    },
    tetris: {
      className: "bonus-tetris",
      color: "#facc15",
      glow: "rgba(250, 204, 21, 0.75)"
    },
    backToBack: {
      className: "bonus-back-to-back",
      color: "#a855f7",
      glow: "rgba(168, 85, 247, 0.75)"
    },
    perfectClear: {
      className: "bonus-perfect-clear",
      color: "#ff4fd8",
      glow: "rgba(255, 79, 216, 0.8)"
    }
  };

  return styles[type] || styles.line;
}

function getComboVisualStyle(combo) {
  if (combo >= 8) {
    return {
      className: "combo-legendary",
      color: "#ff4fd8",
      glow: "rgba(255, 79, 216, 0.85)"
    };
  }

  if (combo >= 6) {
    return {
      className: "combo-epic",
      color: "#a855f7",
      glow: "rgba(168, 85, 247, 0.8)"
    };
  }

  if (combo >= 5) {
    return {
      className: "combo-orange",
      color: "#fb923c",
      glow: "rgba(251, 146, 60, 0.8)"
    };
  }

  if (combo >= 4) {
    return {
      className: "combo-gold",
      color: "#facc15",
      glow: "rgba(250, 204, 21, 0.8)"
    };
  }

  if (combo >= 3) {
    return {
      className: "combo-green",
      color: "#22c55e",
      glow: "rgba(34, 197, 94, 0.75)"
    };
  }

  return {
    className: "combo-cyan",
    color: "#67e8f9",
    glow: "rgba(103, 232, 249, 0.75)"
  };
}

function getBonusMessageOpacity(message) {
  if (message.age < BONUS_MESSAGE_FADE_IN) {
    return clamp(message.age / BONUS_MESSAGE_FADE_IN, 0, 1);
  }

  const fadeOutStart = message.duration - BONUS_MESSAGE_FADE_OUT;
  if (message.age > fadeOutStart) {
    return clamp((message.duration - message.age) / BONUS_MESSAGE_FADE_OUT, 0, 1);
  }

  return 1;
}

function isPerfectClear() {
  return board.every((row) => row.every((cell) => !cell));
}

function updateScore() {
  updateHighScore();
  updateStats();
}

function updateLevel() {
  const linesPerLevel = selectedMode === "relax" ? 20 : 10;
  level = Math.floor(lines / linesPerLevel) + 1;
}

function updateHighScore() {
  if (score > highScore) {
    highScore = score;
    modeBestScores[selectedMode] = highScore;
    saveModeBestScores();
    if (selectedMode === "classic") {
      localStorage.setItem(STORAGE_KEYS.highScore, String(highScore));
    }
  }
}

function loadModeBestScores() {
  let savedScores = {};
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.bestScores) || "null");
    savedScores = parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    savedScores = {};
  }

  const legacyClassicScore = profileNumber(localStorage.getItem(STORAGE_KEYS.highScore));
  const scores = {
    classic: Math.max(profileNumber(savedScores.classic), legacyClassicScore),
    relax: profileNumber(savedScores.relax)
  };
  localStorage.setItem(STORAGE_KEYS.bestScores, JSON.stringify(scores));
  return scores;
}

function saveModeBestScores() {
  localStorage.setItem(STORAGE_KEYS.bestScores, JSON.stringify({
    classic: profileNumber(modeBestScores.classic),
    relax: profileNumber(modeBestScores.relax)
  }));
}

function loadHighScore(mode = selectedMode) {
  const modeId = normalizeMode(mode);
  return profileNumber(modeBestScores && modeBestScores[modeId]);
}

function resetRecordForFreshStart() {
  if (localStorage.getItem(STORAGE_KEYS.recordReset) === "done") {
    return;
  }

  localStorage.setItem(STORAGE_KEYS.highScore, "0");
  localStorage.setItem(STORAGE_KEYS.bestScores, JSON.stringify({ classic: 0, relax: 0 }));

  try {
    const savedProfile = JSON.parse(localStorage.getItem(STORAGE_KEYS.playerProfile) || "null");
    if (savedProfile && typeof savedProfile === "object") {
      savedProfile.bestScore = 0;
      savedProfile.bestScores = { classic: 0, relax: 0 };
      localStorage.setItem(STORAGE_KEYS.playerProfile, JSON.stringify(savedProfile));
    }
  } catch (error) {
    localStorage.removeItem(STORAGE_KEYS.playerProfile);
  }

  try {
    const savedGame = JSON.parse(localStorage.getItem(STORAGE_KEYS.savedGame) || "null");
    if (savedGame && typeof savedGame === "object") {
      savedGame.highScore = 0;
      localStorage.setItem(STORAGE_KEYS.savedGame, JSON.stringify(savedGame));
    }
  } catch (error) {
    localStorage.removeItem(STORAGE_KEYS.savedGame);
  }

  localStorage.setItem(STORAGE_KEYS.recordReset, "done");
}

function updateStats() {
  ui.score.textContent = score;
  ui.lines.textContent = lines;
  ui.level.textContent = level;
  ui.highScore.textContent = highScore;
  const inlineHighScoreLine = document.querySelector("#mainMenuScreen .high-score-line");
  if (inlineHighScoreLine && inlineHighScoreLine.firstChild) {
    inlineHighScoreLine.firstChild.nodeValue = getText("highScore") + ": ";
  }
  if (ui.menuHighScore) {
    ui.menuHighScore.textContent = highScore;
  }
  document.querySelectorAll(".menu-high-score-readout").forEach((element) => {
    element.textContent = highScore;
  });
  updateRelaxSaveIndicator();
}

function updateRelaxLivesUI(lives, maxLives = RELAX_MAX_SAVES) {
  if (!ui.relaxLivesHearts || !ui.relaxLivesCount) {
    return;
  }

  const safeMaxLives = Math.max(0, Math.floor(maxLives));
  const safeLives = clamp(Math.floor(lives), 0, safeMaxLives);
  const hearts = document.createDocumentFragment();

  for (let index = 0; index < safeMaxLives; index += 1) {
    const heart = document.createElement("span");
    heart.className = "relax-heart " + (index < safeLives ? "active" : "empty");
    heart.textContent = "\u2665";
    hearts.appendChild(heart);
  }

  ui.relaxLivesHearts.replaceChildren(hearts);
  ui.relaxLivesCount.textContent = safeLives + " / " + safeMaxLives;
}

function updateRelaxSaveIndicator() {
  if (!ui.relaxSaveIndicator) {
    return;
  }

  const isRelax = selectedMode === "relax";
  ui.relaxSaveIndicator.classList.toggle("hidden", !isRelax);

  const label = ui.relaxSaveIndicator.querySelector(".relax-save-label");
  if (label) {
    label.textContent = getText("relaxSaves");
  }

  updateRelaxLivesUI(relaxSavesRemaining, RELAX_MAX_SAVES);
}

function getDropInterval() {
  if (selectedMode === "relax") {
    return Math.max(160, 1250 - (level - 1) * 45);
  }
  return Math.max(90, 1000 - (level - 1) * 85);
}

function holdPiece() {
  if (!currentPiece || !canHold) {
    return;
  }

  const currentType = currentPiece.type;

  if (!holdPieceType) {
    holdPieceType = currentType;
    spawnPiece();
  } else {
    currentPiece = createPiece(holdPieceType);
    holdPieceType = currentType;

    if (checkCollision(currentPiece, 0, 0)) {
      if (tryUseRelaxSave()) {
        canHold = false;
        drawHoldPiece();
        drawUI();
        return;
      }
      gameOver();
    }
  }

  canHold = false;
  drawHoldPiece();
  drawUI();
}

function getGhostPiece() {
  if (!currentPiece) {
    return null;
  }

  const ghost = {
    type: currentPiece.type,
    matrix: currentPiece.matrix,
    color: currentPiece.color,
    x: currentPiece.x,
    y: currentPiece.y
  };

  while (!checkCollision(ghost, 0, 1)) {
    ghost.y += 1;
  }

  return ghost;
}

function drawUI() {
  drawBoard();
  drawNextQueue();
  drawHoldPiece();
}

function drawBoard() {
  ctx.fillStyle = "#0b0e15";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const shake = getScreenShakeOffset();
  ctx.save();
  ctx.translate(shake.x, shake.y);

  if (settings.showGrid) {
    drawGrid();
  }

  drawHardDropTrail();

  if (lineClearAnimation) {
    drawLineClearAnimation();
  } else {
    drawBoardCells(board);
    drawGhostPiece();

    if (currentPiece) {
      drawPiece(currentPiece);
    }
  }

  drawDustParticles();
  ctx.restore();
}

function drawHardDropTrail() {
  if (!hardDropTrail) {
    return;
  }

  const progress = clamp(hardDropTrail.elapsed / hardDropTrail.duration, 0, 1);
  const alpha = hardDropTrail.settings.alpha * Math.pow(1 - progress, 1.8);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "screen";

  hardDropTrail.cells.forEach((cell) => {
    const x = cell.x * BLOCK_SIZE + BLOCK_SIZE * 0.28;
    const y = Math.max(0, cell.startY * BLOCK_SIZE + BLOCK_SIZE * 0.45);
    const bottom = Math.min(canvas.height, (cell.endY + 1) * BLOCK_SIZE - BLOCK_SIZE * 0.22);
    const height = Math.max(BLOCK_SIZE * 0.4, bottom - y);
    const gradient = ctx.createLinearGradient(x, y, x, y + height);
    hardDropTrail.settings.colors.forEach((color, index) => {
      gradient.addColorStop(index / (hardDropTrail.settings.colors.length - 1), color);
    });
    ctx.fillStyle = gradient;
    ctx.shadowColor = selectedMode === "relax" ? "rgba(45, 212, 191, 0.45)" : "rgba(56, 189, 248, 0.5)";
    ctx.shadowBlur = 8;
    ctx.fillRect(x, y, BLOCK_SIZE * 0.44, height);
  });
  ctx.restore();
}

function triggerScreenShake(settings) {
  screenShake = {
    active: true,
    intensity: settings.shakeIntensity,
    startedAt: performance.now(),
    duration: settings.shakeDuration
  };
}

function getScreenShakeOffset() {
  if (!screenShake.active) {
    return { x: 0, y: 0 };
  }

  const elapsed = performance.now() - screenShake.startedAt;
  if (elapsed >= screenShake.duration) {
    screenShake.active = false;
    return { x: 0, y: 0 };
  }

  const strength = screenShake.intensity * (1 - elapsed / screenShake.duration);
  return {
    x: (Math.random() - 0.5) * strength * 2,
    y: (Math.random() - 0.5) * strength * 2
  };
}

function drawBoardCells(sourceBoard) {
  sourceBoard.forEach((row, y) => {
    row.forEach((color, x) => {
      if (color) {
        drawBlock(ctx, x, y, BLOCK_SIZE, color, 1);
      }
    });
  });
}

function drawLineClearAnimation() {
  const animation = lineClearAnimation;
  const clearSet = new Set(animation.clearedRows);
  const movingCells = new Set(animation.fallingCells.map((cell) => getCellKey(cell.x, cell.y)));
  const collapseStart = LINE_CLEAR_TIMING.highlight + LINE_CLEAR_TIMING.cracks + LINE_CLEAR_TIMING.crumble;
  const collapseProgress = clamp((animation.elapsed - collapseStart) / LINE_CLEAR_TIMING.collapse, 0, 1);
  const easedCollapse = easeInOutCubic(collapseProgress);
  const crumbleStart = LINE_CLEAR_TIMING.highlight + LINE_CLEAR_TIMING.cracks;
  const clearedBlockAlpha = 1 - clamp((animation.elapsed - crumbleStart) / LINE_CLEAR_TIMING.crumble, 0, 1);

  animation.preBoard.forEach((row, y) => {
    row.forEach((color, x) => {
      if (!color) {
        return;
      }

      if (clearSet.has(y)) {
        if (clearedBlockAlpha > 0) {
          drawBlock(ctx, x, y, BLOCK_SIZE, color, clearedBlockAlpha);
        }
        return;
      }

      if (collapseProgress > 0 && movingCells.has(getCellKey(x, y))) {
        return;
      }

      drawBlock(ctx, x, y, BLOCK_SIZE, color, 1);
    });
  });

  if (collapseProgress > 0) {
    animation.fallingCells.forEach((cell) => {
      const py = (cell.y + easedCollapse * cell.dropDistance) * BLOCK_SIZE;
      drawBlockPixels(ctx, cell.x * BLOCK_SIZE, py, BLOCK_SIZE, cell.color, 1);
    });
  }

  drawLineClearHighlight(animation);
  drawLineCracks(animation);
  drawLineFragments(animation);
}

function getCellKey(x, y) {
  return x + "," + y;
}

function drawLineClearHighlight(animation) {
  const fadeStart = LINE_CLEAR_TIMING.highlight;
  const fadeDuration = LINE_CLEAR_TIMING.cracks + LINE_CLEAR_TIMING.crumble;
  const fadeProgress = clamp((animation.elapsed - fadeStart) / fadeDuration, 0, 1);
  const pulse = Math.sin(clamp(animation.elapsed / LINE_CLEAR_TIMING.highlight, 0, 1) * Math.PI);
  const alpha = animation.effectSettings.flashAlpha * (0.45 + pulse * 0.55) * (1 - fadeProgress);

  if (alpha <= 0) {
    return;
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = animation.effectSettings.glow;
  ctx.shadowColor = animation.effectSettings.glow;
  ctx.shadowBlur = 12;
  animation.clearedRows.forEach((rowY) => {
    if (animation.kind !== "relaxLife") {
      ctx.fillRect(1, rowY * BLOCK_SIZE + 1, canvas.width - 2, BLOCK_SIZE - 2);
      return;
    }

    animation.preBoard[rowY].forEach((color, x) => {
      if (color) {
        ctx.fillRect(x * BLOCK_SIZE + 1, rowY * BLOCK_SIZE + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);
      }
    });
  });
  ctx.restore();
}

function drawLineCracks(animation) {
  const crackProgress = clamp((animation.elapsed - LINE_CLEAR_TIMING.highlight) / LINE_CLEAR_TIMING.cracks, 0, 1);
  const collapseStart = LINE_CLEAR_TIMING.highlight + LINE_CLEAR_TIMING.cracks + LINE_CLEAR_TIMING.crumble;

  if (crackProgress <= 0 || animation.elapsed >= collapseStart) {
    return;
  }

  animation.clearedRows.forEach((rowY) => {
    for (let x = 0; x < COLS; x += 1) {
      if (!animation.preBoard[rowY][x]) {
        continue;
      }
      drawBlockCracks(x, rowY, crackProgress, x + rowY);
    }
  });
}

function drawBlockCracks(x, y, progress, variant) {
  const px = x * BLOCK_SIZE;
  const py = y * BLOCK_SIZE;
  const offset = variant % 2 === 0 ? 0 : 3;

  ctx.save();
  ctx.globalAlpha = 0.45 * progress;
  ctx.strokeStyle = "rgba(6, 10, 18, 0.72)";
  ctx.lineWidth = 1;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(px + 8 + offset, py + 6);
  ctx.lineTo(px + 13, py + 12 + offset);
  ctx.lineTo(px + 11 + offset, py + 20);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(px + 20 - offset, py + 8);
  ctx.lineTo(px + 16, py + 15);
  ctx.lineTo(px + 22 - offset, py + 23);
  ctx.stroke();

  ctx.restore();
}

function drawLineFragments(animation) {
  const start = LINE_CLEAR_TIMING.highlight + LINE_CLEAR_TIMING.cracks;
  const particleElapsed = Math.max(0, animation.elapsed - start);

  if (particleElapsed <= 0) {
    return;
  }

  ctx.save();
  animation.fragments.forEach((fragment) => {
    const progress = clamp(particleElapsed / fragment.life, 0, 1);
    if (progress >= 1) {
      return;
    }
    const travel = particleElapsed * 0.06;
    const alpha = fragment.alpha * Math.pow(1 - progress, 1.4);
    const x = fragment.x + fragment.vx * travel;
    const y = fragment.y + fragment.vy * travel + fragment.gravity * travel * travel;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(fragment.rotation + fragment.rotationSpeed * travel);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fragment.color;
    ctx.shadowColor = animation.effectSettings.glow;
    ctx.shadowBlur = 4;
    ctx.fillRect(-fragment.size / 2, -fragment.size / 2, fragment.size, fragment.size * 0.72);
    ctx.restore();
  });
  ctx.restore();
}

function drawDustParticles() {
  if (dustParticles.length === 0) {
    return;
  }

  ctx.save();
  dustParticles.forEach((particle) => {
    const progress = clamp(particle.elapsed / particle.duration, 0, 1);
    const easedProgress = easeOutCubic(progress);
    const alpha = particle.alpha * (1 - progress);
    const radius = particle.radius * (1 - progress * 0.35);

    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color || "rgba(190, 205, 220, 1)";
    ctx.beginPath();
    ctx.arc(
      particle.x + particle.driftX * easedProgress,
      particle.y + particle.fallDistance * easedProgress,
      radius,
      0,
      Math.PI * 2
    );
    ctx.fill();
  });
  ctx.restore();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - clamp(value, 0, 1), 3);
}

function easeInOutCubic(value) {
  const progress = clamp(value, 0, 1);
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function drawGrid() {
  ctx.strokeStyle = "#242a3a";
  ctx.lineWidth = 1;

  for (let x = 0; x <= COLS; x += 1) {
    ctx.beginPath();
    ctx.moveTo(x * BLOCK_SIZE, 0);
    ctx.lineTo(x * BLOCK_SIZE, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y <= ROWS; y += 1) {
    ctx.beginPath();
    ctx.moveTo(0, y * BLOCK_SIZE);
    ctx.lineTo(canvas.width, y * BLOCK_SIZE);
    ctx.stroke();
  }
}

function drawPiece(piece) {
  piece.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) {
        return;
      }

      const boardY = piece.y + y;
      if (boardY >= 0) {
        drawBlock(ctx, piece.x + x, boardY, BLOCK_SIZE, piece.color, 1, "active");
      }
    });
  });
}

function drawGhostPiece() {
  if (!settings.ghostPiece || !currentPiece || gameState === GAME_STATES.gameOver) {
    return;
  }

  const ghost = getGhostPiece();
  if (!ghost || ghost.y === currentPiece.y) {
    return;
  }

  ghost.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) {
        return;
      }

      const boardY = ghost.y + y;
      if (boardY >= 0) {
        drawBlock(ctx, ghost.x + x, boardY, BLOCK_SIZE, ghost.color, 0.28, "ghost");
      }
    });
  });
}

function drawBlock(context, x, y, size, color, alpha = 1, variant = "settled") {
  drawBlockPixels(context, x * size, y * size, size, color, alpha, { variant });
}

function drawBlockPixels(context, px, py, size, color, alpha = 1, options = {}) {
  const variant = options.variant || "settled";
  const palette = selectedMode === "relax" ? getRelaxGlassPalette(color) : getBlockPalette(color);

  if (variant === "ghost") {
    drawGhostBlockPixels(context, px, py, size, palette, alpha);
    return;
  }

  if (selectedMode === "relax") {
    drawRelaxGlassBlockPixels(context, px, py, size, palette, alpha, variant);
    return;
  }

  const isActive = variant === "active";
  const isPreview = variant === "preview";
  const padding = Math.max(1.5, Math.round(size * 0.07));
  const blockX = px + padding;
  const blockY = py + padding;
  const blockSize = size - padding * 2;
  const radius = Math.max(3, Math.round(size * 0.13));
  const inset = Math.max(2, Math.round(size * 0.11));
  const glowBlur = isActive ? size * 0.38 : isPreview ? size * 0.18 : size * 0.22;
  const bodyAlpha = isActive ? alpha : isPreview ? alpha * 0.9 : alpha * 0.82;

  context.save();
  context.globalAlpha = alpha;
  context.shadowColor = palette.glow;
  context.shadowBlur = glowBlur;
  context.fillStyle = palette.main;
  drawRoundedRect(context, blockX, blockY, blockSize, blockSize, radius);
  context.fill();
  context.restore();

  context.save();
  context.globalAlpha = bodyAlpha;

  const bodyGradient = context.createLinearGradient(blockX, blockY, blockX, blockY + blockSize);
  bodyGradient.addColorStop(0, palette.light);
  bodyGradient.addColorStop(0.18, palette.main);
  bodyGradient.addColorStop(0.72, palette.main);
  bodyGradient.addColorStop(1, palette.dark);

  drawRoundedRect(context, blockX, blockY, blockSize, blockSize, radius);
  context.fillStyle = bodyGradient;
  context.fill();

  context.save();
  drawRoundedRect(context, blockX, blockY, blockSize, blockSize, radius);
  context.clip();

  const glassGradient = context.createLinearGradient(blockX, blockY, blockX + blockSize, blockY + blockSize);
  glassGradient.addColorStop(0, "rgba(255, 255, 255, " + (isActive ? "0.34" : "0.22") + ")");
  glassGradient.addColorStop(0.42, "rgba(255, 255, 255, 0.04)");
  glassGradient.addColorStop(1, "rgba(2, 6, 23, 0.18)");
  context.fillStyle = glassGradient;
  context.fillRect(blockX, blockY, blockSize, blockSize);

  context.strokeStyle = "rgba(255, 255, 255, " + (isActive ? "0.44" : "0.28") + ")";
  context.lineWidth = Math.max(1, size * 0.035);
  context.beginPath();
  context.moveTo(blockX + inset, blockY + inset);
  context.lineTo(blockX + blockSize - inset, blockY + inset);
  context.lineTo(blockX + blockSize - inset, blockY + blockSize - inset);
  context.lineTo(blockX + inset, blockY + blockSize - inset);
  context.closePath();
  context.stroke();

  context.strokeStyle = "rgba(255, 255, 255, " + (isActive ? "0.5" : "0.34") + ")";
  context.lineWidth = Math.max(1, size * 0.045);
  context.beginPath();
  context.moveTo(blockX + radius * 0.65, blockY + 1.5);
  context.lineTo(blockX + blockSize - radius * 0.65, blockY + 1.5);
  context.stroke();

  context.strokeStyle = palette.dark;
  context.globalAlpha = bodyAlpha * 0.7;
  context.beginPath();
  context.moveTo(blockX + blockSize - 1.5, blockY + radius * 0.7);
  context.lineTo(blockX + blockSize - 1.5, blockY + blockSize - radius * 0.55);
  context.lineTo(blockX + radius * 0.6, blockY + blockSize - 1.5);
  context.stroke();

  context.globalAlpha = bodyAlpha * (isActive ? 0.42 : 0.28);
  context.strokeStyle = "rgba(255, 255, 255, 1)";
  context.lineWidth = Math.max(1, size * 0.045);
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(blockX + blockSize * 0.22, blockY + blockSize * 0.2);
  context.lineTo(blockX + blockSize * 0.55, blockY + blockSize * 0.38);
  context.stroke();

  context.restore();

  context.globalAlpha = bodyAlpha;
  context.strokeStyle = palette.light;
  context.lineWidth = Math.max(1, size * 0.045);
  drawRoundedRect(context, blockX + 0.5, blockY + 0.5, blockSize - 1, blockSize - 1, radius);
  context.stroke();

  context.restore();
}

function drawRelaxGlassBlockPixels(context, px, py, size, palette, alpha, variant) {
  const active = variant === "active";
  const preview = variant === "preview";
  const padding = Math.max(1.5, size * 0.065);
  const x = px + padding;
  const y = py + padding;
  const blockSize = size - padding * 2;
  const radius = Math.max(3, size * 0.12);

  context.save();
  context.globalAlpha = alpha * (preview ? 0.82 : 0.68);
  context.shadowColor = palette.glow;
  context.shadowBlur = active ? size * 0.34 : size * 0.2;

  const body = context.createLinearGradient(x, y, x + blockSize, y + blockSize);
  body.addColorStop(0, palette.light);
  body.addColorStop(0.22, palette.main);
  body.addColorStop(0.68, palette.dark);
  body.addColorStop(1, palette.main);
  drawRoundedRect(context, x, y, blockSize, blockSize, radius);
  context.fillStyle = body;
  context.fill();

  context.save();
  drawRoundedRect(context, x, y, blockSize, blockSize, radius);
  context.clip();
  context.globalAlpha = alpha * (active ? 0.34 : 0.24);
  context.fillStyle = "rgba(255, 255, 255, 1)";
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + blockSize * 0.78, y);
  context.lineTo(x, y + blockSize * 0.78);
  context.closePath();
  context.fill();

  context.globalAlpha = alpha * 0.16;
  context.fillStyle = "rgba(2, 44, 47, 1)";
  context.beginPath();
  context.moveTo(x + blockSize, y + blockSize * 0.18);
  context.lineTo(x + blockSize, y + blockSize);
  context.lineTo(x + blockSize * 0.18, y + blockSize);
  context.closePath();
  context.fill();
  context.restore();

  context.globalAlpha = alpha * (active ? 0.9 : 0.74);
  context.lineWidth = Math.max(1, size * 0.05);
  context.strokeStyle = palette.light;
  drawRoundedRect(context, x + 0.5, y + 0.5, blockSize - 1, blockSize - 1, radius);
  context.stroke();

  context.globalAlpha = alpha * 0.42;
  context.lineWidth = Math.max(1, size * 0.025);
  context.strokeStyle = "rgba(255, 255, 255, 0.92)";
  drawRoundedRect(context, x + size * 0.12, y + size * 0.12, blockSize - size * 0.24, blockSize - size * 0.24, radius * 0.55);
  context.stroke();
  context.restore();
}

function drawGhostBlockPixels(context, px, py, size, palette, alpha) {
  const padding = Math.max(2, Math.round(size * 0.1));
  const blockX = px + padding;
  const blockY = py + padding;
  const blockSize = size - padding * 2;
  const radius = Math.max(3, Math.round(size * 0.13));

  context.save();
  context.globalAlpha = alpha;
  context.shadowColor = palette.glow;
  context.shadowBlur = size * 0.22;
  context.lineWidth = Math.max(1.5, size * 0.06);
  context.strokeStyle = palette.light;
  drawRoundedRect(context, blockX, blockY, blockSize, blockSize, radius);
  context.stroke();

  context.globalAlpha = alpha * 0.22;
  context.fillStyle = palette.main;
  drawRoundedRect(context, blockX + 1, blockY + 1, blockSize - 2, blockSize - 2, Math.max(2, radius - 1));
  context.fill();
  context.restore();
}

function drawRoundedRect(context, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);

  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  context.lineTo(x + width, y + height - safeRadius);
  context.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  context.lineTo(x + safeRadius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  context.lineTo(x, y + safeRadius);
  context.quadraticCurveTo(x, y, x + safeRadius, y);
  context.closePath();
}

function getBlockPalette(colorOrType) {
  if (BLOCK_PALETTES[colorOrType]) {
    return BLOCK_PALETTES[colorOrType];
  }

  const type = COLOR_TO_PIECE_TYPE[String(colorOrType || "").toLowerCase()];
  if (type && BLOCK_PALETTES[type]) {
    return BLOCK_PALETTES[type];
  }

  return {
    main: colorOrType || "#67e8f9",
    light: "#e0faff",
    dark: colorOrType || "#0891b2",
    glow: "rgba(103, 232, 249, 0.55)"
  };
}

function drawMiniPiece(context, type, originX, originY, size) {
  if (!type || !TETROMINOES[type]) {
    return;
  }

  const matrix = TETROMINOES[type];
  const pieceWidth = matrix[0].length;
  const pieceHeight = matrix.length;
  const offsetX = originX + Math.floor((4 - pieceWidth) / 2) * size;
  const offsetY = originY + Math.floor((4 - pieceHeight) / 2) * size;

  matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) {
        return;
      }

      const px = offsetX + x * size;
      const py = offsetY + y * size;
      drawBlockPixels(context, px, py, size, type, 0.9, { variant: "preview" });
    });
  });
}

function drawNextQueue() {
  nextCtx.fillStyle = "#101522";
  nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height);

  const previewSize = NEXT_BLOCK_SIZE * 4;
  const originX = Math.floor((nextCanvas.width - previewSize) / 2);
  const slotHeight = Math.floor(nextCanvas.height / NEXT_QUEUE_SIZE);

  nextQueue.slice(0, NEXT_QUEUE_SIZE).forEach((type, index) => {
    const originY = index * slotHeight + Math.floor((slotHeight - previewSize) / 2);
    drawMiniPiece(nextCtx, type, originX, originY, NEXT_BLOCK_SIZE);

    nextCtx.fillStyle = "#9da9c2";
    nextCtx.font = "13px system-ui, -apple-system, Segoe UI, sans-serif";
    nextCtx.textAlign = "left";
    nextCtx.fillText(String(index + 1), 12, originY + 20);
  });
}

function drawHoldPiece() {
  holdCtx.fillStyle = "#101522";
  holdCtx.fillRect(0, 0, holdCanvas.width, holdCanvas.height);

  if (holdPieceType) {
    const previewSize = MINI_BLOCK_SIZE * 4;
    const origin = Math.floor((holdCanvas.width - previewSize) / 2);
    drawMiniPiece(holdCtx, holdPieceType, origin, origin, MINI_BLOCK_SIZE);
    return;
  }

  holdCtx.fillStyle = "#566178";
  holdCtx.font = "15px system-ui, -apple-system, Segoe UI, sans-serif";
  holdCtx.textAlign = "center";
  holdCtx.fillText(getText("empty"), holdCanvas.width / 2, holdCanvas.height / 2 + 5);
}

function renderPauseOverlay() {
  ui.overlay.dataset.state = "paused";
  ui.overlay.classList.remove("is-go");
  ui.overlayTitle.textContent = getText("pause").toUpperCase();
  ui.overlayDetails.innerHTML = "<p>" + getText("pausedDetails") + "</p>";
  ui.overlayActions.innerHTML = "";
  ui.overlayActions.appendChild(createOverlayButton(getText("resume"), resumeGame, { variant: "primary", icon: "icon-continue" }));
  ui.overlayActions.appendChild(createOverlayButton(getText("restart"), restartGame, { icon: "icon-restart" }));
  ui.overlayActions.appendChild(createOverlayButton(getText("settings"), () => openSettings("paused"), { icon: "icon-settings" }));
  ui.overlayActions.appendChild(createOverlayButton(getText("mainMenu"), goToMainMenu, { icon: "icon-modes" }));
  ui.overlay.classList.remove("hidden");
}

function renderCountdownOverlay(value) {
  ui.overlay.dataset.state = "countdown";
  ui.overlay.classList.remove("is-go");
  ui.overlayTitle.textContent = getText("getReady");
  ui.overlayDetails.innerHTML = "<p><strong>" + value + "</strong></p>";
  ui.overlayActions.innerHTML = "";
  ui.overlay.classList.remove("hidden");
  drawUI();
}

function renderGameOverOverlay() {
  ui.overlay.dataset.state = "game-over";
  ui.overlay.classList.remove("is-go");
  ui.overlayTitle.textContent = getText("gameOver").toUpperCase();
  ui.overlayDetails.innerHTML = getGameOverDetails();
  ui.overlayActions.innerHTML = "";
  ui.overlayActions.appendChild(createOverlayButton(getText("restart"), restartGame, { variant: "primary", icon: "icon-restart" }));
  ui.overlayActions.appendChild(createOverlayButton(getText("mainMenu"), goToMainMenu, { icon: "icon-modes" }));
  ui.overlay.classList.remove("hidden");
}

function getGameOverDetails() {
  const recordLine = newHighScoreReached ? "<p class='new-record'>" + getText("newHighScore") + "</p>" : "";
  const before = lastGameProfileBefore || getPlayerProfileSnapshot();
  const after = lastGameProfileAfter || getPlayerProfileSnapshot();
  const beforeXp = before.xp + " / " + before.xpToNextLevel;
  const afterXp = after.xp + " / " + after.xpToNextLevel;
  const playerLevel = before.level === after.level
    ? String(after.level)
    : before.level + " <b aria-hidden='true'>→</b> " + after.level;
  const taskRewardLine = lastGameTaskRewardXp > 0
    ? "<p class='game-over-task-reward'><span>" + getProfileText("taskReward") + "</span><strong>+" + lastGameTaskRewardXp + " XP</strong></p>"
    : "";
  const relaxSaveLine = selectedMode === "relax"
    ? "<p><span>" + getText("relaxSavesUsed") + "</span><strong>" + relaxSavesUsed + " / " + RELAX_MAX_SAVES + "</strong></p>"
    : "";

  return "<div class='game-over-report'>" +
    recordLine +
    "<p class='game-over-mode'><span>" + getProfileText("gameMode") + "</span><strong>" + getSelectedModeText() + "</strong></p>" +
    "<section class='game-over-section'><h3>" + getProfileText("matchStats") + "</h3><div class='game-over-list'>" +
      "<p><span>" + getText("score") + "</span><strong>" + score + "</strong></p>" +
      "<p><span>" + getText("lines") + "</span><strong>" + lines + "</strong></p>" +
      "<p><span>" + getText("level") + "</span><strong>" + level + "</strong></p>" +
      "<p><span>" + getText("piecesPlaced") + "</span><strong>" + piecesPlaced + "</strong></p>" +
      "<p><span>" + getText("playTime") + "</span><strong>" + formatPlayTime(getCurrentPlayTimeMs()) + "</strong></p>" +
      "<p><span>" + getText("bestCombo") + "</span><strong>x" + bestCombo + "</strong></p>" +
      "<p><span>" + getProfileText("tetris") + "</span><strong>" + tetrisCount + "</strong></p>" +
      "<p><span>" + getProfileText("largeClears") + "</span><strong>" + perfectClearCount + "</strong></p>" +
      relaxSaveLine +
    "</div></section>" +
    "<section class='game-over-section game-over-rewards'><h3>" + getProfileText("rewards") + "</h3><div class='game-over-list'>" +
      "<p class='game-over-xp'><span>" + getProfileText("xpGained") + "</span><strong>+" + lastGameXpGain + " XP</strong></p>" +
      "<p class='game-over-coins'><span>" + getProfileText("coinsGained") + "</span><strong>+" + lastGameCoinsGain + "</strong></p>" +
      "<p class='game-over-tasks'><span>" + getProfileText("tasksCompleted") + "</span><strong>" + lastGameCompletedTasksCount + " / " + lastGameTotalTasksCount + "</strong></p>" +
      taskRewardLine +
    "</div></section>" +
    "<section class='game-over-section game-over-profile-progress'><h3>" + getProfileText("profileProgress") + "</h3><div class='game-over-list'>" +
      "<p><span>" + getProfileText("playerLevel") + "</span><strong>" + playerLevel + "</strong></p>" +
      "<p><span>" + getProfileText("xpProgress") + "</span><strong>" + beforeXp + " <b aria-hidden='true'>→</b> " + afterXp + "</strong></p>" +
    "</div></section>" +
  "</div>";
}

function getRelaxGlassPalette(colorOrType) {
  if (RELAX_GLASS_COLORS[colorOrType]) {
    return RELAX_GLASS_COLORS[colorOrType];
  }
  const type = COLOR_TO_PIECE_TYPE[String(colorOrType || "").toLowerCase()];
  return RELAX_GLASS_COLORS[type] || RELAX_GLASS_COLORS.I;
}

function getPlayerProfileSnapshot() {
  return {
    level: PlayerProfile.level,
    xp: PlayerProfile.xp,
    xpToNextLevel: PlayerProfile.xpToNextLevel
  };
}

function createOverlayButton(label, onClick, options = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "pause-button overlay-action-button" + (options.variant ? " pause-button-" + options.variant : "");

  const icon = document.createElement("span");
  icon.className = "pause-button-icon";
  icon.setAttribute("aria-hidden", "true");
  const image = document.createElement("img");
  image.src = OVERLAY_ICON_SOURCES[options.icon] || OVERLAY_ICON_SOURCES["icon-continue"];
  image.alt = "";
  icon.appendChild(image);

  const text = document.createElement("span");
  text.className = "pause-button-text";
  text.textContent = label;

  const arrow = document.createElement("span");
  arrow.className = "pause-button-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.innerHTML = "&rsaquo;";

  button.append(icon, text, arrow);
  button.addEventListener("click", onClick);
  return button;
}

function hideOverlay() {
  ui.overlay.classList.add("hidden");
  ui.overlay.classList.remove("is-go");
  ui.overlay.removeAttribute("data-state");
  ui.overlayActions.innerHTML = "";
}

function gameOver() {
  if (gameState === GAME_STATES.gameOver) {
    return;
  }

  applyActiveModeTheme();
  clearResumeCountdown();
  stopPlayTimer();
  newHighScoreReached = score > highScore;
  playSound("game-over");
  updateHighScore();
  if (!isGameResultSaved) {
    const completedTasksBefore = getCompletedDailyTasks();
    lastGameProfileBefore = getPlayerProfileSnapshot();
    const matchRewards = PlayerProfile.addGameResult({
      mode: selectedMode,
      score,
      lines,
      level,
      bestCombo,
      tetrisCount,
      piecesPlaced,
      hardDrops: hardDropCount,
      comboX2Count,
      playTimeMs: getCurrentPlayTimeMs(),
      beatRecord: newHighScoreReached
    });
    lastGameXpGain = matchRewards.xpGain;
    lastGameCoinsGain = matchRewards.coinsGain;
    lastGameProfileAfter = getPlayerProfileSnapshot();
    const completedTasksAfter = getCompletedDailyTasks();
    lastNewlyCompletedTasks = getNewlyCompletedTasks(completedTasksBefore, completedTasksAfter);
    lastGameTaskRewardXp = lastNewlyCompletedTasks.reduce((total, task) => total + profileNumber(task.rewardXp), 0);
    lastGameCompletedTasksCount = completedTasksAfter.length;
    lastGameTotalTasksCount = PlayerProfile.dailyTasks.length || 6;
    isGameResultSaved = true;
  }
  updateStats();
  updateRelaxSaveIndicator();
  clearSavedGame();
  gameState = GAME_STATES.gameOver;
  clearHeldKeys();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.gameOver);
  renderGameOverOverlay();
  showTaskCompletedToasts(lastNewlyCompletedTasks);
  updateMenuUI();
}

function saveGame() {
  if (!currentPiece || gameState === GAME_STATES.gameOver) {
    return;
  }

  const savedGame = {
    board,
    currentPiece: {
      type: currentPiece.type,
      matrix: currentPiece.matrix,
      x: currentPiece.x,
      y: currentPiece.y
    },
    nextQueue,
    holdPieceType,
    canHold,
    score,
    lines,
    level,
    comboStreak,
    backToBackTetris,
    bestCombo,
    tetrisCount,
    perfectClearCount,
    piecesPlaced,
    hardDropCount,
    comboX2Count,
    playTimeMs: getCurrentPlayTimeMs(),
    selectedMode,
    relaxSavesRemaining,
    relaxSavesUsed,
    settings,
    highScore,
    bag
  };

  localStorage.setItem(STORAGE_KEYS.savedGame, JSON.stringify(savedGame));
  localStorage.setItem(STORAGE_KEYS.selectedMode, selectedMode);
  saveSettings();
  updateMenuUI();
}

function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.savedGame));
    if (!saved || !saved.currentPiece || !Array.isArray(saved.board)) {
      return false;
    }

    board = saved.board;
    currentPiece = restorePiece(saved.currentPiece);
    nextQueue = Array.isArray(saved.nextQueue) ? saved.nextQueue.slice(0, NEXT_QUEUE_SIZE) : [];
    while (nextQueue.length < NEXT_QUEUE_SIZE) {
      nextQueue.push(takePieceType());
    }
    holdPieceType = saved.holdPieceType || null;
    canHold = saved.canHold !== false;
    score = Number(saved.score) || 0;
    lines = Number(saved.lines) || 0;
    level = Number(saved.level) || 1;
    comboStreak = Number(saved.comboStreak) || 0;
    backToBackTetris = saved.backToBackTetris === true;
    bestCombo = Number(saved.bestCombo) || 0;
    tetrisCount = Number(saved.tetrisCount) || 0;
    perfectClearCount = Number(saved.perfectClearCount) || 0;
    piecesPlaced = Number(saved.piecesPlaced) || 0;
    hardDropCount = Number(saved.hardDropCount) || 0;
    comboX2Count = Number(saved.comboX2Count) || 0;
    playTimeMs = Number(saved.playTimeMs) || 0;
    playTimerStartedAt = null;
    bonusMessages = [];
    clearTaskCompletedToasts();
    isGameResultSaved = false;
    lastGameXpGain = 0;
    lastGameCoinsGain = 0;
    lastGameTaskRewardXp = 0;
    lastGameCompletedTasksCount = 0;
    lastGameTotalTasksCount = PlayerProfile.dailyTasks.length || 6;
    lastNewlyCompletedTasks = [];
    lastGameProfileBefore = null;
    lastGameProfileAfter = null;
    selectedMode = normalizeMode(saved.selectedMode);
    relaxSavesRemaining = selectedMode === "relax"
      ? clamp(profileNumber(saved.relaxSavesRemaining, RELAX_MAX_SAVES), 0, RELAX_MAX_SAVES)
      : 0;
    relaxSavesUsed = selectedMode === "relax"
      ? clamp(profileNumber(saved.relaxSavesUsed), 0, RELAX_MAX_SAVES)
      : 0;
    hardDropTrail = null;
    screenShake = { active: false, intensity: 0, startedAt: 0, duration: 0 };
    applyActiveModeTheme();
    settings = normalizeSettings(Object.assign({}, DEFAULT_SETTINGS, saved.settings || settings));
    settings.language = currentLanguage;
    localStorage.setItem(STORAGE_KEYS.language, currentLanguage);
    highScore = loadHighScore(selectedMode);
    bag = Array.isArray(saved.bag) ? saved.bag : [];

    if (!currentPiece) {
      return false;
    }

    updateStats();
    updateRelaxSaveIndicator();
    renderBonusPanel();
    updateSettingsUI();
    updateMenuUI();
    showScreen(GAME_STATES.countdown);
    drawUI();
    return true;
  } catch (error) {
    clearSavedGame();
    return false;
  }
}

function startPlayTimer() {
  if (!playTimerStartedAt) {
    playTimerStartedAt = Date.now();
  }
}

function stopPlayTimer() {
  if (!playTimerStartedAt) {
    return;
  }

  playTimeMs += Date.now() - playTimerStartedAt;
  playTimerStartedAt = null;
}

function getCurrentPlayTimeMs() {
  if (!playTimerStartedAt) {
    return playTimeMs;
  }

  return playTimeMs + Date.now() - playTimerStartedAt;
}

function formatPlayTime(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes + ":" + String(seconds).padStart(2, "0");
}

function hasSavedGame() {
  return Boolean(localStorage.getItem(STORAGE_KEYS.savedGame));
}

function clearSavedGame() {
  localStorage.removeItem(STORAGE_KEYS.savedGame);
  updateMenuUI();
}

function resetTiming() {
  dropCounter = 0;
  lastTime = performance.now();
}

function update(time = 0) {
  const frameTime = Number.isFinite(time) && time > 0 ? time : performance.now();
  const deltaTime = lastTime ? Math.min(Math.max(frameTime - lastTime, 0), 100) : 16.67;
  lastTime = frameTime;

  updateDustParticles(deltaTime);
  updateHardDropTrail(deltaTime);
  updateBonusMessages(deltaTime);

  if (gameState === GAME_STATES.playing) {
    processHeldKeys(deltaTime);
    dropCounter += deltaTime;

    if (dropCounter > getDropInterval()) {
      dropPiece();
    }
  } else if (gameState === GAME_STATES.lineClearing) {
    updateLineClearAnimation(deltaTime);
  }

  drawUI();
  animationFrameId = requestAnimationFrame(update);
}

function processHeldKeys(deltaTime) {
  if (heldKeys.left && !heldKeys.right) {
    heldKeyTimers.left += deltaTime;
    if (heldKeyTimers.left > 115) {
      movePiece(-1, 0);
      heldKeyTimers.left = 0;
    }
  }

  if (heldKeys.right && !heldKeys.left) {
    heldKeyTimers.right += deltaTime;
    if (heldKeyTimers.right > 115) {
      movePiece(1, 0);
      heldKeyTimers.right = 0;
    }
  }

  if (heldKeys.down) {
    heldKeyTimers.down += deltaTime;
    if (heldKeyTimers.down > 55) {
      softDrop();
      heldKeyTimers.down = 0;
    }
  }
}

function handleKeyDown(event) {
  if (isDailyTasksOpen()) {
    if (event.code === "Escape") {
      event.preventDefault();
      closeDailyTasksModal();
    }
    return;
  }

  if (isPlayerProfileOpen()) {
    if (event.code === "Escape") {
      event.preventDefault();
      closePlayerProfile();
    }
    return;
  }

  const handledKeys = ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Space", "KeyC", "KeyP", "Escape", "KeyR"];
  if (handledKeys.includes(event.code)) {
    event.preventDefault();
  }

  if (gameState === GAME_STATES.playing) {
    handlePlayingKeyDown(event);
    return;
  }

  if (gameState === GAME_STATES.countdown) {
    if (event.code === "KeyP" || event.code === "Escape") {
      pauseGame();
    }
    return;
  }

  if (gameState === GAME_STATES.modeSelect && event.code === "Escape") {
    goToMainMenu();
    return;
  }

  if (gameState === GAME_STATES.settings && event.code === "Escape") {
    if (ui.musicPickerOverlay.classList.contains("active")) {
      closeMusicPicker();
      return;
    }

    closeSettings();
    return;
  }

  if (gameState === GAME_STATES.controls && event.code === "Escape") {
    openSettings(settingsOpenedFrom);
    return;
  }

  if ((gameState === GAME_STATES.paused || gameState === GAME_STATES.gameOver) && event.code === "KeyR") {
    restartGame();
  }
}

function handlePlayingKeyDown(event) {
  if (event.code === "ArrowLeft") {
    if (!event.repeat) {
      heldKeys.left = true;
      heldKeyTimers.left = 0;
      movePiece(-1, 0);
    }
  } else if (event.code === "ArrowRight") {
    if (!event.repeat) {
      heldKeys.right = true;
      heldKeyTimers.right = 0;
      movePiece(1, 0);
    }
  } else if (event.code === "ArrowDown") {
    if (!event.repeat) {
      heldKeys.down = true;
      heldKeyTimers.down = 0;
      softDrop();
    }
  } else if (event.code === "ArrowUp" && !event.repeat) {
    rotatePiece();
  } else if (event.code === "Space" && !event.repeat) {
    hardDrop();
  } else if (event.code === "KeyC" && !event.repeat) {
    holdPiece();
  } else if (event.code === "KeyP" || event.code === "Escape") {
    pauseGame();
  }
}

function handleKeyUp(event) {
  if (event.code === "ArrowLeft") {
    heldKeys.left = false;
    heldKeyTimers.left = 0;
  } else if (event.code === "ArrowRight") {
    heldKeys.right = false;
    heldKeyTimers.right = 0;
  } else if (event.code === "ArrowDown") {
    heldKeys.down = false;
    heldKeyTimers.down = 0;
  }
}

function clearHeldKeys() {
  heldKeys.left = false;
  heldKeys.right = false;
  heldKeys.down = false;
  heldKeyTimers.left = 0;
  heldKeyTimers.right = 0;
  heldKeyTimers.down = 0;
}

initGame();
