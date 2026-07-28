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
  selectedMode: "voxelStackSelectedMode",
  language: "voxelStackLanguage",
  languageReset: "voxelStackLanguageReset20260712",
  selectedMenuTrack: "selectedMenuTrack",
  selectedGameplayTrack: "selectedGameplayTrack",
  selectedGameplayPlaylist: "selectedGameplayPlaylist"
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
const ACTIVE_MODES = ["Classic Mode"];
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
  return ACTIVE_MODES.includes(modeName) ? modeName : "Classic Mode";
}

let gameState = GAME_STATES.mainMenu;
let selectedMode = normalizeMode(localStorage.getItem(STORAGE_KEYS.selectedMode));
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
let highScore = loadHighScore();
let comboStreak = 0;
let backToBackTetris = false;
let bestCombo = 0;
let tetrisCount = 0;
let perfectClearCount = 0;
let piecesPlaced = 0;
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

    this.menuMusic = this.createTrackFromId(this.selectedMenuTrackId, true, MUSIC_TRACKS);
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

  createTrack(src, shouldLoop = true) {
    const audio = new Audio(src);
    audio.loop = shouldLoop;
    audio.preload = "auto";
    audio.volume = 0;
    return audio;
  },

  createTrackFromId(trackId, shouldLoop = true, tracks = MUSIC_TRACKS) {
    const track = (tracks || MUSIC_TRACKS).find((item) => item.id === trackId) || tracks[0] || MUSIC_TRACKS[0];
    const audio = this.createTrack(track.src, shouldLoop);
    audio._trackId = track.id;
    return audio;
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
      return this.getMusicScale() * this.getTrack(this.selectedMenuTrackId).baseVolume;
    }

    return this.getMusicScale() * this.getGameplayTrack(this.getCurrentGameplayTrackId()).baseVolume;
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

    if (!this.menuMusic || this.menuMusic._trackId !== this.selectedMenuTrackId) {
      this.menuMusic = this.createTrackFromId(this.selectedMenuTrackId, true, MUSIC_TRACKS);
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
      this.gameplayMusic = this.createTrackFromId(trackId, true, MUSIC_TRACKS);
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
    this.menuMusic = this.createTrackFromId(track.id, true, MUSIC_TRACKS);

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
      this.gameplayMusic = this.createTrackFromId(track.id, true, MUSIC_TRACKS);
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
    this.loadSound("lineClear", "assets/audio/sfx/line-clear.mp3", 0.65);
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

    element.classList.remove("mode-error-shake");
    void element.offsetWidth;
    element.classList.add("mode-error-shake");

    window.setTimeout(() => {
      element.classList.remove("mode-error-shake");
    }, 360);
  }
};

function initGame() {
  AudioManager.init();
  SfxManager.init();
  bindEvents();
  updateStats();
  renderBonusPanel();
  updateSettingsUI();
  updateMenuUI();
  updateTexts();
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
  buttons.classicMode.addEventListener("click", () => selectMode("Classic Mode"));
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
  modeCards.forEach((card) => {
    card.addEventListener("click", () => {
      modeCards.forEach((item) => item.classList.remove("is-expanded"));
      card.classList.add("is-expanded");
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

function restartGame() {
  startGame();
}

function resetGameData() {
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
  bonusMessages = [];
  comboStreak = 0;
  backToBackTetris = false;
  bestCombo = 0;
  tetrisCount = 0;
  perfectClearCount = 0;
  piecesPlaced = 0;
  playTimeMs = 0;
  playTimerStartedAt = null;
  newHighScoreReached = false;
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
  clearHeldKeys();
  hideOverlay();
  updateMenuUI();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.mainMenu);
}

function openModes() {
  gameState = GAME_STATES.modeSelect;
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.modeSelect);

  const modeList = ui.modeSelect?.querySelector(".mode-list");
  if (modeList) {
    modeList.scrollTop = 0;
  }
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
  selectedMode = mode;
  localStorage.setItem(STORAGE_KEYS.selectedMode, selectedMode);
  showMenuMessage("classicModeSelected");
  updateMenuUI();
  goToMainMenu();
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
  return selectedMode === "Classic Mode" ? getText("classicMode") : selectedMode;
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
    ["classicMode", "modeDescriptionClassic", "active"],
    ["relaxMode", "modeDescriptionRelax", "comingSoon"],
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
    if (status) {
      status.textContent = getText(data[2]);
    }
  });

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
    gameOver();
  }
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

  let distance = 0;
  while (movePiece(0, 1)) {
    distance += 1;
  }

  score += distance * 2;
  updateScore();
  lockPiece();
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

function startLineClearEffect(clearedRows) {
  const preBoard = cloneBoard(board);

  lineClearAnimation = {
    elapsed: 0,
    clearedRows,
    preBoard,
    postBoard: buildClearedBoard(preBoard, clearedRows),
    fallingCells: createFallingCells(preBoard, clearedRows),
    fragments: createLineFragments(preBoard, clearedRows)
  };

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

  board = cloneBoard(animation.postBoard);
  lineClearAnimation = null;
  dustParticles = createDustParticles(animation);

  if (cleared > 0) {
    applyLineClearRewards(cleared);
  }

  gameState = GAME_STATES.playing;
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

function createLineFragments(sourceBoard, clearedRows) {
  const fragments = [];

  clearedRows.forEach((rowY) => {
    sourceBoard[rowY].forEach((color, x) => {
      if (!color) {
        return;
      }

      for (let index = 0; index < 4; index += 1) {
        fragments.push({
          x: x * BLOCK_SIZE + 5 + (index % 2) * 11 + Math.random() * 5,
          y: rowY * BLOCK_SIZE + 5 + Math.floor(index / 2) * 11 + Math.random() * 5,
          size: 3 + Math.random() * 4,
          color,
          driftX: (Math.random() - 0.5) * 14,
          fallDistance: 10 + Math.random() * 22,
          alpha: 0.55 + Math.random() * 0.25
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
  playSound("lineClear");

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
  level = Math.floor(lines / 10) + 1;
}

function updateHighScore() {
  if (score > highScore) {
    highScore = score;
    localStorage.setItem(STORAGE_KEYS.highScore, String(highScore));
  }
}

function loadHighScore() {
  const saved = Number(localStorage.getItem(STORAGE_KEYS.highScore));
  return Number.isFinite(saved) && saved > 0 ? saved : 0;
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
}

function getDropInterval() {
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

  if (settings.showGrid) {
    drawGrid();
  }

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
  const alpha = (0.16 + pulse * 0.14) * (1 - fadeProgress);

  if (alpha <= 0) {
    return;
  }

  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, " + alpha + ")";
  animation.clearedRows.forEach((rowY) => {
    ctx.fillRect(1, rowY * BLOCK_SIZE + 1, canvas.width - 2, BLOCK_SIZE - 2);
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
  const duration = LINE_CLEAR_TIMING.crumble + LINE_CLEAR_TIMING.collapse * 0.45;
  const progress = clamp((animation.elapsed - start) / duration, 0, 1);

  if (progress <= 0 || progress >= 1) {
    return;
  }

  const easedProgress = easeOutCubic(progress);

  ctx.save();
  animation.fragments.forEach((fragment) => {
    const alpha = fragment.alpha * (1 - progress);
    const x = fragment.x + fragment.driftX * easedProgress;
    const y = fragment.y + fragment.fallDistance * easedProgress;

    ctx.globalAlpha = alpha;
    ctx.fillStyle = fragment.color;
    ctx.fillRect(x, y, fragment.size, fragment.size);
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
    ctx.fillStyle = "rgba(190, 205, 220, 1)";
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
  const palette = getBlockPalette(color);

  if (variant === "ghost") {
    drawGhostBlockPixels(context, px, py, size, palette, alpha);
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
  return "<div class='game-over-stats'>" +
    recordLine +
    "<p><span>" + getText("score") + "</span><strong>" + score + "</strong></p>" +
    "<p><span>" + getText("highScore") + "</span><strong>" + highScore + "</strong></p>" +
    "<p><span>" + getText("lines") + "</span><strong>" + lines + "</strong></p>" +
    "<p><span>" + getText("level") + "</span><strong>" + level + "</strong></p>" +
    "<p><span>" + getText("bestCombo") + "</span><strong>x" + bestCombo + "</strong></p>" +
    "<p><span>" + getText("tetrisCount") + "</span><strong>" + tetrisCount + "</strong></p>" +
    "<p><span>" + getText("perfectClearCount") + "</span><strong>" + perfectClearCount + "</strong></p>" +
    "<p><span>" + getText("piecesPlaced") + "</span><strong>" + piecesPlaced + "</strong></p>" +
    "<p><span>" + getText("playTime") + "</span><strong>" + formatPlayTime(getCurrentPlayTimeMs()) + "</strong></p>" +
    "</div>";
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

  clearResumeCountdown();
  stopPlayTimer();
  newHighScoreReached = score > highScore;
  playSound("game-over");
  updateHighScore();
  updateStats();
  clearSavedGame();
  gameState = GAME_STATES.gameOver;
  clearHeldKeys();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.gameOver);
  renderGameOverOverlay();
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
    playTimeMs: getCurrentPlayTimeMs(),
    selectedMode,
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
    playTimeMs = Number(saved.playTimeMs) || 0;
    playTimerStartedAt = null;
    bonusMessages = [];
    selectedMode = normalizeMode(saved.selectedMode);
    settings = normalizeSettings(Object.assign({}, DEFAULT_SETTINGS, saved.settings || settings));
    settings.language = currentLanguage;
    localStorage.setItem(STORAGE_KEYS.language, currentLanguage);
    highScore = Math.max(loadHighScore(), Number(saved.highScore) || 0);
    bag = Array.isArray(saved.bag) ? saved.bag : [];

    if (!currentPiece) {
      return false;
    }

    updateStats();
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
