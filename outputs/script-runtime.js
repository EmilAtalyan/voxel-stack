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
    id: "voxel-stack",
    name: "Voxel Stack",
    src: "assets/audio/music/voxel-stack.mp3",
    baseVolume: 0.72
  },
  {
    id: "block-stack-pulse",
    name: "Block Stack Pulse",
    src: "assets/audio/music/block-stack-pulse.mp3",
    baseVolume: 0.82,
    gain: 1.15
  },
  {
    id: "menu-background",
    name: "Menu Background",
    src: "assets/audio/music/menu-background.mp3",
    baseVolume: 0.42
  },
  {
    id: "the-mountain",
    name: "The Mountain",
    src: "assets/audio/music/the-mountain.mp3",
    baseVolume: 0.68
  }
];

const REMOVED_MUSIC_TRACK_IDS = new Set([
  "cyberpunk-gameplay",
  "cyberpunk_gameplay",
  "berry-groovy",
  "berry_groovy"
]);
const DEFAULT_MENU_TRACK_ID = "voxel-stack";
const DEFAULT_GAMEPLAY_TRACK_ID = "block-stack-pulse";
const MENU_TRACKS = MUSIC_TRACKS.filter((track) => track.id !== "block-stack-pulse");
const GAMEPLAY_TRACKS = MUSIC_TRACKS.filter((track) => track.id !== "voxel-stack");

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
  online: "online",
  playing: "playing",
  lineClearing: "lineClearing",
  towerIntro: "towerIntro",
  towerComplete: "towerComplete",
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
  opponentSounds: true,
  effectsVolume: 85,
  lastEffectsVolume: 85,
  ghostPiece: true,
  showGrid: true,
  startLevel: 1
};

const translations = {
  uk: {
    onlineDuel: "Онлайн-дуель", createRoom: "Створити кімнату", joinRoom: "Підключитися", roomCode: "Код кімнати",
    serverConnected: "Сервер підключено", matchRunning: "Матч триває", duelFinished: "Дуель завершена", you: "ТИ", bot: "БОТ", friend: "ДРУГ",
    startGame: "Почати гру", continueGame: "Продовжити гру", modes: "Режими", settings: "Налаштування",
    soundCategory: "Звук", gameCategory: "Гра", languagesCategory: "Мови", controlsCategory: "Керування",
    aboutGame: "Про гру", exit: "Вийти", selectedMode: "Вибраний режим",
    classicMode: "Класичний режим", relaxMode: "Режим відпочинку", speedMode: "Швидкісний режим",
    survivalMode: "Режим виживання", challengeMode: "Режим випробувань", timeAttackMode: "Гра на час", hardcoreMode: "Хардкорний режим",
    active: "Активний", selected: "Вибрано", available: "Доступно", comingSoon: "Скоро",
    soundEffects: "Звукові ефекти", opponentSounds: "Звуки суперника", music: "Музика", musicVolume: "Гучність музики",
    menuMusic: "Музика меню", menuMusicHint: "Головне меню, режими, налаштування", gameplayMusicSetting: "Музика гри",
    gameplayMusicHint: "Під час активної гри", chooseMusic: "Вибір музики", musicSelection: "Вибір музики",
    musicSelectionHint: "Музика меню та музика гри", chooseMenuMusic: "Вибір музики меню", chooseGameplayMusic: "Вибір музики гри",
    musicPickerHint: "Виберіть треки та натисніть «Зберегти».", open: "Відкрити", save: "Зберегти", cancel: "Скасувати",
    effectsVolume: "Гучність ефектів", masterVolume: "Загальна гучність", ghostPiece: "Тінь фігури", showGrid: "Показати сітку",
    language: "Мова", controls: "Керування", back: "Назад", close: "Закрити", pause: "Пауза", resume: "Продовжити",
    restart: "Почати заново", mainMenu: "Головне меню", gameOver: "Гру закінчено", getReady: "Приготуйся", go: "Вперед!",
    noSavedGame: "Немає збереженої гри.", score: "Рахунок", lines: "Лінії", level: "Рівень", highScore: "Рекорд",
    next: "Наступні", hold: "Запас", bonuses: "Бонуси", bonusReady: "Немає бонусів", empty: "Порожньо",
    moveLeft: "Рух ліворуч", moveRight: "Рух праворуч", softDrop: "М'яке падіння", hardDrop: "Миттєве падіння",
    rotate: "Поворот", pauseBack: "Пауза / Назад", modeSelect: "Вибір режиму", options: "Параметри", keyboard: "Клавіатура",
    exitHelp: "Щоб вийти, закрийте вкладку браузера.", classicModeSelected: "Вибрано класичний режим.", relaxModeSelected: "Вибрано режим відпочинку.",
    relaxSaves: "Життя", relaxSaveUsed: "Порятунок використано", relaxSavesUsed: "Використано порятунків",
    holdHint: "C — зберегти фігуру один раз за падіння", gameplayHint: "Стрілки рухають і обертають. Space скидає. P вмикає паузу.",
    howToPlayTitle: "Як грати", howToPlayText: "Збирайте горизонтальні лінії. Очищення ліній підвищує рівень і швидкість падіння фігур.",
    bestCombo: "Найкраще комбо", tetrisCount: "Tetris", perfectClearCount: "Повне очищення", piecesPlaced: "Поставлено фігур",
    playTime: "Час гри", pausedDetails: "Падіння фігури зупинено.", newHighScore: "Новий рекорд!", on: "УВІМК", off: "ВИМК",
    modeDescriptionClassic: "Очищайте лінії, набирайте очки, підвищуйте рівень і побийте рекорд.",
    modeDescriptionRelax: "Спокійна гра: повільніші фігури й більше часу на роздуми.",
    modeDescriptionSpeed: "Швидке падіння фігур і стрімке зростання складності.",
    modeDescriptionSurvival: "Виживайте якомога довше, коли знизу з'являються додаткові лінії.",
    modeDescriptionChallenge: "Виконуйте цілі: очищайте лінії, набирайте очки та створюйте комбо.",
    modeDescriptionTimeAttack: "Наберіть якомога більше очок за обмежений час.",
    modeDescriptionHardcore: "Висока швидкість і менше підказок для досвідчених гравців."
  },
  ru: {
    onlineDuel: "Онлайн-дуэль", createRoom: "Создать комнату", joinRoom: "Подключиться", roomCode: "Код комнаты",
    serverConnected: "Сервер подключён", matchRunning: "Матч идёт", duelFinished: "Дуэль окончена", you: "ТЫ", bot: "БОТ", friend: "ДРУГ",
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
    opponentSounds: "\u0417\u0432\u0443\u043a\u0438 \u0441\u043e\u043f\u0435\u0440\u043d\u0438\u043a\u0430",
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
    opponentSounds: "Opponent Sounds",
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
    opponentSounds: "Sons de l'adversaire",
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
  uk: "Українська",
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
  online: document.getElementById("onlineScreen"),
  game: document.getElementById("gameScreen")
};

const ui = {
  selectedModeLabel: document.getElementById("selectedModeLabel"),
  selectedModeValue: document.getElementById("selectedModeValue"),
  selectedModeIcon: document.getElementById("selectedModeIcon"),
  selectedModeEyebrow: document.getElementById("selectedModeEyebrow"),
  selectedModeRecordLabel: document.getElementById("selectedModeRecordLabel"),
  selectedModeDescription: document.getElementById("selectedModeDescription"),
  menuHighScore: document.querySelector("#mainMenuScreen .menu-high-score-readout"),
  menuMessage: document.getElementById("menuMessage"),
  gameModeLabel: document.getElementById("gameModeLabel"),
  score: document.getElementById("score"),
  lines: document.getElementById("lines"),
  level: document.getElementById("level"),
  highScore: document.getElementById("highScore"),
  towerLevelHeader: document.getElementById("towerLevelHeader"),
  towerLevelValue: document.getElementById("towerLevelValue"),
  towerProgressText: document.getElementById("towerProgressText"),
  towerLevelOverlay: document.getElementById("towerLevelOverlay"),
  towerOverlayTitle: document.getElementById("towerOverlayTitle"),
  towerOverlaySubtitle: document.getElementById("towerOverlaySubtitle"),
  towerCompleteReward: document.getElementById("towerCompleteReward"),
  towerResumeOverlay: document.getElementById("towerResumeOverlay"),
  towerResumeProgress: document.getElementById("towerResumeProgress"),
  relaxSaveIndicator: document.getElementById("relaxSaveIndicator"),
  relaxLivesHearts: document.getElementById("relaxLivesHearts"),
  relaxLivesCount: document.getElementById("relaxLivesCount"),
  mobileRelaxSaveIndicator: document.getElementById("mobileRelaxSaveIndicator"),
  mobileRelaxLivesHearts: document.getElementById("mobileRelaxLivesHearts"),
  mobileRelaxLivesCount: document.getElementById("mobileRelaxLivesCount"),
  bonusList: document.getElementById("bonusList"),
  overlay: document.getElementById("gameOverlay"),
  overlayTitle: document.getElementById("overlayTitle"),
  overlayDetails: document.getElementById("overlayDetails"),
  overlayActions: document.getElementById("overlayActions"),
  soundValue: document.getElementById("soundValue"),
  opponentSoundsValue: document.getElementById("opponentSoundsValue"),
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
  shop: document.getElementById("shopButton"),
  settings: document.getElementById("settingsButton"),
  exit: document.getElementById("exitButton"),
  modesBack: document.getElementById("modesBackButton"),
  classicMode: document.getElementById("classicModeButton"),
  relaxMode: document.getElementById("relaxModeButton"),
  settingsBack: document.getElementById("settingsBackButton"),
  soundToggle: document.getElementById("soundToggle"),
  opponentSoundsToggle: document.getElementById("opponentSoundsToggle"),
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

const BLOCK_SPRITES = {
  classic_neon: "assets/images/blocks/classic-neon.png",
  glass: "assets/images/blocks/glass-block.png",
  gold: "assets/images/blocks/gold-block.png",
  tower: "assets/images/blocks/tower-block.png",
  crystal: "assets/images/blocks/crystal-block.png",
  fire: "assets/images/blocks/fire-block.png"
};

const BLOCK_SPRITE_GLOWS = {
  classic_neon: "rgba(34, 211, 238, 0.48)",
  glass: "rgba(153, 246, 228, 0.38)",
  gold: "rgba(250, 204, 21, 0.48)",
  tower: "rgba(245, 158, 11, 0.42)",
  crystal: "rgba(129, 140, 248, 0.48)",
  fire: "rgba(249, 115, 22, 0.5)"
};

const DEFAULT_MODE_BLOCK_SKINS = {
  classic: "classic_glass",
  relax: "relax_green_glass",
  tower: "tower_gold_glass",
  speed: "classic_glass",
  survival: "classic_glass",
  challenge: "classic_glass",
  hardcore: "classic_glass"
};

const BLOCK_SKIN_MODE_LABELS = {
  classic: "Классический",
  relax: "Отдых",
  tower: "Башня"
};

const BLOCK_SKIN_SPRITE_IDS = {
  classic_glass: null,
  relax_green_glass: null,
  tower_gold_glass: null,
  block_skin_gold: "gold",
  block_skin_glass: "glass",
  block_skin_crystal: "crystal",
  block_skin_fire: "fire",
  amber_glass: "glass"
};

const loadedBlockSprites = Object.create(null);
const failedBlockSprites = new Set();

function loadBlockSprites() {
  Object.entries(BLOCK_SPRITES).forEach(([skinId, src]) => {
    if (loadedBlockSprites[skinId] || failedBlockSprites.has(skinId)) return;
    const image = new Image();
    image.onload = () => {
      loadedBlockSprites[skinId] = image;
    };
    image.onerror = () => {
      failedBlockSprites.add(skinId);
      console.warn("Block sprite not loaded:", skinId, src);
    };
    image.src = src;
  });
}

function getSpriteSkinForShopItem(itemId) {
  if (Object.prototype.hasOwnProperty.call(BLOCK_SKIN_SPRITE_IDS, itemId)) {
    return BLOCK_SKIN_SPRITE_IDS[itemId];
  }
  return SHOP_ITEMS.find(candidate => candidate.id === itemId && candidate.type === "blockSkin")?.value || null;
}

function getBlockSkinForMode(modeId = selectedMode) {
  const mode = normalizeMode(modeId);
  return PlayerProfile.modeBlockSkinSelections?.[mode] || DEFAULT_MODE_BLOCK_SKINS[mode] || "classic_glass";
}

function getActiveBlockSkin(mode = selectedMode) {
  return getSpriteSkinForShopItem(getBlockSkinForMode(mode));
}

function drawSpriteBlock(context, x, y, size, skinId, options = {}) {
  const image = skinId ? loadedBlockSprites[skinId] : null;
  if (!image) return false;

  const gap = Math.max(1, size * 0.04);
  const blockX = x + gap;
  const blockY = y + gap;
  const blockSize = size - gap * 2;
  context.save();
  if (options.alpha !== undefined) context.globalAlpha = options.alpha;
  if (options.glow) {
    context.shadowColor = options.glowColor || "rgba(255, 255, 255, 0.25)";
    context.shadowBlur = size * 0.18;
  }
  context.drawImage(image, blockX, blockY, blockSize, blockSize);
  context.restore();
  return true;
}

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
const BONUS_EVENT_TYPES = {
  lineClear: { label: "LINE CLEAR", color: "#35d6ff", glow: "rgba(53, 214, 255, 0.45)", className: "bonus-line-clear" },
  doubleLine: { label: "DOUBLE CLEAR", color: "#35d6b0", glow: "rgba(53, 214, 176, 0.45)", className: "bonus-double-line" },
  tripleLine: { label: "TRIPLE CLEAR", color: "#a86bff", glow: "rgba(168, 107, 255, 0.48)", className: "bonus-triple-line" },
  tetris: { label: "TETRIS!", color: "#facc15", glow: "rgba(250, 204, 21, 0.55)", className: "bonus-tetris" },
  comboSmall: { label: "COMBO", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.42)", className: "bonus-combo-small" },
  comboMedium: { label: "COMBO", color: "#a86bff", glow: "rgba(168, 107, 255, 0.50)", className: "bonus-combo-medium" },
  comboBig: { label: "MEGA COMBO", color: "#ff4d9d", glow: "rgba(255, 77, 157, 0.55)", className: "bonus-combo-big" },
  comboLegendary: { label: "LEGEND COMBO", color: "#facc15", glow: "rgba(250, 204, 21, 0.65)", className: "bonus-combo-legendary" },
  perfectClear: { label: "PERFECT CLEAR", color: "#ffffff", glow: "rgba(255, 255, 255, 0.65)", className: "bonus-perfect-clear" },
  levelUp: { label: "LEVEL UP", color: "#22c55e", glow: "rgba(34, 197, 94, 0.50)", className: "bonus-level-up" },
  newRecord: { label: "NEW RECORD", color: "#fb923c", glow: "rgba(251, 146, 60, 0.55)", className: "bonus-new-record" },
  backToBack: { label: "BACK-TO-BACK!", color: "#c084fc", glow: "rgba(192, 132, 252, 0.50)", className: "bonus-back-to-back" }
};
const PIECE_TYPES = Object.keys(TETROMINOES);
Object.assign(translations.ru, { towerMode: "Режим Башня", modeDescriptionTower: "Очисти стартовую башню и освободи поле.", towerModeSelected: "Режим Башня выбран." });
Object.assign(translations.uk, { towerMode: "Режим Вежа", modeDescriptionTower: "Очисти стартову вежу та звільни поле.", towerModeSelected: "Режим Вежа вибрано." });
Object.assign(translations.en, { towerMode: "Tower Mode", modeDescriptionTower: "Clear the starting tower and reclaim the board.", towerModeSelected: "Tower Mode selected." });
Object.assign(translations.fr, { towerMode: "Mode Tour", modeDescriptionTower: "Dégagez la tour de départ et libérez le terrain.", towerModeSelected: "Mode Tour sélectionné." });
const GAME_MODES = {
  classic: { id: "classic", available: true, titleKey: "classicMode", themeClass: "theme-classic" },
  relax: { id: "relax", available: true, titleKey: "relaxMode", themeClass: "theme-relax" },
  tower: { id: "tower", available: true, titleKey: "towerMode", themeClass: "theme-tower" },
  speed: { id: "speed", available: false, titleKey: "speedMode", themeClass: "theme-speed" },
  challenge: { id: "challenge", available: false, titleKey: "challengeMode", themeClass: "theme-challenge" },
  time: { id: "time", available: false, titleKey: "timeAttackMode", themeClass: "theme-time" },
  hardcore: { id: "hardcore", available: false, titleKey: "hardcoreMode", themeClass: "theme-hardcore" }
};

const MENU_MODE_PRESENTATION = {
  classic: {
    icon: "assets/images/icons/modes/classic.png",
    description: {
      ru: "Стандартная игра • рекорды • скорость",
      uk: "Стандартна гра • рекорди • швидкість",
      en: "Classic play • records • speed",
      fr: "Jeu classique • records • vitesse"
    }
  },
  relax: {
    icon: "assets/images/icons/modes/relax.png",
    description: {
      ru: "Мягкая скорость • 3 жизни",
      uk: "М'яка швидкість • 3 життя",
      en: "Gentle speed • 3 lives",
      fr: "Vitesse douce • 3 vies"
    }
  },
  tower: {
    icon: "assets/images/icons/modes/survival.png",
    description: {
      ru: "Уровни • башня • прогресс",
      uk: "Рівні • вежа • прогрес",
      en: "Levels • tower • progress",
      fr: "Niveaux • tour • progression"
    }
  },
  hardcore: {
    icon: "assets/images/icons/modes/hardcore.png",
    description: {
      ru: "Высокая скорость • минимум помощи",
      uk: "Висока швидкість • мінімум допомоги",
      en: "High speed • minimal assistance",
      fr: "Haute vitesse • aide minimale"
    }
  }
};

function getMenuModePresentation(modeId = selectedMode) {
  return MENU_MODE_PRESENTATION[normalizeMode(modeId)] || MENU_MODE_PRESENTATION.classic;
}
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
    survival: "tower",
    survival_mode: "tower",
    "Classic Mode": "classic",
    "Relax Mode": "relax",
    classic: "classic",
    relax: "relax"
  };
  const normalized = aliases[modeName] || String(modeName || "").toLowerCase();
  return ACTIVE_MODES.includes(normalized) ? normalized : "classic";
}

function getLineBreakEffectSettings(mode = selectedMode) {
  const normalizedMode = normalizeMode(mode);
  if (normalizedMode === "relax") {
    return {
      colors: ["#2dd4bf", "#34d399", "#99f6e4"],
      glow: "rgba(45, 212, 191, 0.65)",
      particleCountPerBlock: 5,
      particleLife: 420,
      particleSpeed: 1.4,
      flashAlpha: 0.3,
      shakeIntensity: 1.8,
      shakeDuration: 130,
      dustColor: "rgba(153, 246, 228, 1)"
    };
  }

  if (normalizedMode === "tower") {
    return {
      colors: ["#fde68a", "#fbbf24", "#d97706", "#78350f"],
      glow: "rgba(245, 158, 11, 0.72)",
      particleCountPerBlock: 7,
      particleLife: 440,
      particleSpeed: 1.75,
      flashAlpha: 0.46,
      shakeIntensity: 4.8,
      shakeDuration: 175,
      dustColor: "rgba(217, 119, 6, 0.9)"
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
  const normalizedMode = normalizeMode(mode);
  if (normalizedMode === "relax") {
    return {
      colors: ["rgba(153, 246, 228, 0)", "rgba(153, 246, 228, 0.16)", "rgba(45, 212, 191, 0.22)", "rgba(15, 118, 110, 0)"],
      glow: "rgba(45, 212, 191, 0.34)",
      alpha: 0.5,
      duration: 200,
      widthFactor: 0.4,
      composite: "screen"
    };
  }


  if (normalizedMode === "tower") {
    return {
      colors: ["rgba(253, 230, 138, 0)", "rgba(251, 191, 36, 0.24)", "rgba(217, 119, 6, 0.38)", "rgba(120, 53, 15, 0)"],
      glow: "rgba(245, 158, 11, 0.46)",
      alpha: 0.72,
      duration: 220,
      widthFactor: 0.5,
      composite: "source-over"
    };
  }

  return {
    colors: ["rgba(103, 232, 249, 0)", "rgba(103, 232, 249, 0.2)", "rgba(56, 189, 248, 0.28)", "rgba(37, 99, 235, 0)"],
    glow: "rgba(56, 189, 248, 0.5)",
    alpha: 0.65,
    duration: 160,
    widthFactor: 0.44,
    composite: "screen"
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
if (["survival", "survival_mode"].includes(localStorage.getItem(STORAGE_KEYS.selectedMode))) {
  localStorage.setItem(STORAGE_KEYS.selectedMode, selectedMode);
}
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
let lastGameAchievements = [];
let lastGameProfileBefore = null;
let lastGameProfileAfter = null;
let taskToastTimeoutIds = [];
let achievementToastTimeoutIds = [];
let profileFrameToastTimeoutIds = [];
let gameOverRewardAnimationToken = 0;
let currentTowerLevel = 1;
let currentTowerLevelLines = 0;
let towerLevelTargetLines = 3;
let towerLevelCompleted = false;
let towerTransitionInProgress = false;
let towerTransitionTimeoutId = null;
let isTowerIntroPlaying = false;
let towerIntroFinishing = false;
let towerIntroBlocks = [];
let towerIntroElapsed = 0;
let requestedTowerStartLevel = null;

const PROFILE_TEXTS = {
  uk: {
    level: "Рівень", profileTitle: "ПРОФІЛЬ ГРАВЦЯ", playerName: "Ім'я гравця", editName: "Змінити", newName: "Нове ім'я",
    saveName: "Зберегти ім'я", cancel: "Скасувати", statistics: "СТАТИСТИКА", dailyTasks: "ЩОДЕННІ ЗАВДАННЯ", today: "Сьогодні",
    save: "Зберегти", close: "Закрити", xpLeft: "Залишилось {value} XP", games: "Зіграно ігор", bestScore: "Найкращий рахунок",
    totalScore: "Усього очок", totalLines: "Усього ліній", bestCombo: "Найкраще комбо", maxLevel: "Макс. рівень", pieces: "Поставлено фігур",
    reward: "Нагорода", claim: "Отримати", claimed: "Отримано", levelUp: "НОВИЙ РІВЕНЬ", xpGained: "Отримано XP",
    tasksCompleted: "Виконано завдань", taskCompleted: "ЗАВДАННЯ ВИКОНАНО", dailyTasksButton: "Завдання", dailyTasksTooltip: "Відкрити щоденні завдання",
    dailyTasksModal: "ЗАВДАННЯ НА СЬОГОДНІ", dailyTasksSubtitle: "Виконуй завдання та отримуй досвід!",
    easyTasks: "ЛЕГКІ", mediumTasks: "СЕРЕДНІ", hardTasks: "ВАЖКІ", gameMode: "Режим", matchStats: "СТАТИСТИКА", rewards: "НАГОРОДИ",
    profileProgress: "ПРОГРЕС ПРОФІЛЮ", coinsGained: "Монети за матч", taskReward: "Нагорода за завдання", playerLevel: "Рівень гравця",
    xpProgress: "Досвід", tetris: "Tetris", largeClears: "Великі очищення"
  },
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
    relax: profileNumber(scores.relax),
    tower: profileNumber(scores.tower ?? scores.survival)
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
    relax: normalizeEntry(stats.relax),
    tower: normalizeEntry(stats.tower || stats.survival)
  };
}

function normalizeTowerProgress(source) {
  const progress = source && typeof source === "object" ? source : {};
  const lastCompletedLevel = Math.max(0, Math.floor(profileNumber(progress.lastCompletedLevel)));
  return {
    lastCompletedLevel,
    maxUnlockedLevel: Math.max(1, lastCompletedLevel + 1, Math.floor(profileNumber(progress.maxUnlockedLevel, 1))),
    bestLevel: Math.max(1, lastCompletedLevel, Math.floor(profileNumber(progress.bestLevel, 1))),
    totalCompleted: Math.max(0, Math.floor(profileNumber(progress.totalCompleted)))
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

const PLAYER_RANKS = [
  { level: 1, title: "Новичок" },
  { level: 3, title: "Игрок" },
  { level: 6, title: "Мастер блоков" },
  { level: 11, title: "Башенный инженер" },
  { level: 21, title: "Кибер-чемпион" },
  { level: 35, title: "Легенда Voxel" }
];

const PROFILE_FRAMES = [
  { id: "frame_level_1", title: "Базовая", unlockLevel: 1, asset: "assets/images/profile-frames/frame-level-1.png", rarity: "common", description: "Первые шаги" },
  { id: "frame_level_10", title: "Бронзовая", unlockLevel: 10, asset: "assets/images/profile-frames/frame-level-10.png", rarity: "rare", description: "Новый этап" },
  { id: "frame_level_20", title: "Серебряная", unlockLevel: 20, asset: "assets/images/profile-frames/frame-level-20.png", rarity: "rare", description: "Холодный металлический стиль" },
  { id: "frame_level_30", title: "Золотая", unlockLevel: 30, asset: "assets/images/profile-frames/frame-level-30.png", rarity: "epic", description: "Золотой прогресс" },
  { id: "frame_level_40", title: "Изумрудная", unlockLevel: 40, asset: "assets/images/profile-frames/frame-level-40.png", rarity: "epic", description: "Элитный зелёный стиль" },
  { id: "frame_level_50", title: "Кристальная", unlockLevel: 50, asset: "assets/images/profile-frames/frame-level-50.png", rarity: "epic", description: "Кристальная мощь" },
  { id: "frame_level_60", title: "Аметистовая", unlockLevel: 60, asset: "assets/images/profile-frames/frame-level-60.png", rarity: "legendary", description: "Фиолетовая энергия" },
  { id: "frame_level_70", title: "Огненная", unlockLevel: 70, asset: "assets/images/profile-frames/frame-level-70.png", rarity: "legendary", description: "Огненный стиль" },
  { id: "frame_level_80", title: "Космическая", unlockLevel: 80, asset: "assets/images/profile-frames/frame-level-80.png", rarity: "legendary", description: "Космический статус" },
  { id: "frame_level_90", title: "Королевская", unlockLevel: 90, asset: "assets/images/profile-frames/frame-level-90.png", rarity: "mythic", description: "Королевский уровень" },
  { id: "frame_level_100", title: "Легендарная", unlockLevel: 100, asset: "assets/images/profile-frames/frame-level-100.png", rarity: "mythic", description: "Легенда Voxel Stack" }
];

const PROFILE_FRAME_RARITY_LABELS = {
  common: "Обычная",
  rare: "Редкая",
  epic: "Эпическая",
  legendary: "Легендарная",
  mythic: "Мифическая"
};

const COIN_REWARD_STEPS = [
  { step: 1, amount: 100, delayMs: 0 },
  { step: 2, amount: 200, delayMs: 3 * 60 * 60 * 1000 },
  { step: 3, amount: 400, delayMs: 5 * 60 * 60 * 1000 },
  { step: 4, amount: 550, delayMs: 6 * 60 * 60 * 1000 }
];

const MODE_START_DESCRIPTIONS = {
  classic: {
    ru: "Собирай линии, ускоряйся и установи новый рекорд.",
    uk: "Збирай лінії, прискорюйся та встанови новий рекорд.",
    en: "Clear lines, speed up and set a new high score.",
    fr: "Complétez des lignes, accélérez et battez le record."
  },
  relax: {
    ru: "Спокойный темп, три жизни и больше времени на решение.",
    uk: "Спокійний темп, три життя та більше часу на рішення.",
    en: "A calm pace, three lives and more time to plan.",
    fr: "Un rythme calme, trois vies et plus de temps pour réfléchir."
  },
  tower: {
    ru: "Разбери золотую башню и освободи игровое поле.",
    uk: "Розбери золоту вежу та звільни ігрове поле.",
    en: "Clear the golden tower and reclaim the board.",
    fr: "Démontez la tour dorée et libérez le plateau."
  }
};

function getModeStartDescription(mode = selectedMode) {
  const descriptions = MODE_START_DESCRIPTIONS[normalizeMode(mode)] || MODE_START_DESCRIPTIONS.classic;
  return descriptions[currentLanguage] || descriptions.ru;
}

const ACHIEVEMENT_DEFINITIONS = [
  { id: "first_line", icon: "▰", title: "Первая линия", description: "Очистить первую линию", condition: profile => profile.totalLines >= 1 },
  { id: "combo_x5", icon: "×5", title: "Цепная реакция", description: "Сделать combo x5", condition: profile => profile.bestCombo >= 5 },
  { id: "first_tetris", icon: "4", title: "Первый Tetris", description: "Очистить четыре линии сразу", condition: profile => profile.totalTetrises >= 1 },
  { id: "tower_level_5", icon: "▲", title: "Башенный инженер", description: "Пройти 5 уровней Башни", condition: profile => profile.towerProgress.lastCompletedLevel >= 5 },
  { id: "coins_1000", icon: "●", title: "Золотой запас", description: "Накопить 1000 монет", condition: profile => profile.coins >= 1000 },
  { id: "beat_record", icon: "★", title: "Новый рекорд", description: "Побить свой лучший результат", condition: (profile, context) => context.beatRecord === true }
];

const COLLECTION_CATEGORIES = {
  skins: { title: "Скины", defaults: ["classic"], labels: { classic: "Классические блоки", amber_glass: "Янтарное стекло", block_skin_gold: "Золотые блоки", block_skin_glass: "Стеклянные блоки", block_skin_crystal: "Кристальные блоки", block_skin_fire: "Огненные блоки" } },
  frames: { title: "Рамки", defaults: ["neon"], labels: { neon: "Неоновая рамка", royal_gold: "Королевское золото" } },
  avatars: { title: "Аватары", defaults: ["voxel"], labels: { voxel: "Voxel Player", tower_engineer: "Инженер Башни" } },
  effects: { title: "Эффекты", defaults: ["standard"], labels: { standard: "Стандартные эффекты", tetris_burst: "Tetris-вспышка" } },
  backgrounds: { title: "Фоны", defaults: ["voxel_city"], labels: { voxel_city: "Voxel City", neon_night: "Неоновая ночь" } }
};

const SHOP_ITEMS = [
  { id: "block_skin_gold", category: "skins", type: "blockSkin", value: "gold", title: "Золотые блоки", description: "Красивый золотой стиль блоков.", icon: "◆", cost: 300, price: 300 },
  { id: "block_skin_glass", category: "skins", type: "blockSkin", value: "glass", title: "Стеклянные блоки", description: "Прозрачные glass-блоки.", icon: "◇", cost: 450, price: 450 },
  { id: "block_skin_crystal", category: "skins", type: "blockSkin", value: "crystal", title: "Кристальные блоки", description: "Холодные кристальные блоки.", icon: "✧", cost: 600, price: 600 },
  { id: "block_skin_fire", category: "skins", type: "blockSkin", value: "fire", title: "Огненные блоки", description: "Яркие огненные блоки.", icon: "✦", cost: 800, price: 800 },
  { id: "royal_gold", category: "frames", title: "Королевское золото", description: "Золотая рамка игрового профиля", icon: "▣", cost: 180 },
  { id: "tower_engineer", category: "avatars", title: "Инженер Башни", description: "Аватар мастера башенных уровней", icon: "▲", cost: 220 },
  { id: "tetris_burst", category: "effects", title: "Tetris-вспышка", description: "Яркий эффект для четырёх линий", icon: "✦", cost: 250 },
  { id: "neon_night", category: "backgrounds", title: "Неоновая ночь", description: "Тёмный фон с неоновым свечением", icon: "●", cost: 300 }
];

function getPlayerRank(playerLevel) {
  const safeLevel = Math.max(1, profileNumber(playerLevel, 1));
  return PLAYER_RANKS.reduce((rank, candidate) => safeLevel >= candidate.level ? candidate : rank, PLAYER_RANKS[0]);
}

function normalizeAchievements(source) {
  const saved = source && typeof source === "object" ? source : {};
  return ACHIEVEMENT_DEFINITIONS.reduce((result, achievement) => {
    if (saved[achievement.id]) {
      result[achievement.id] = profileNumber(saved[achievement.id], Date.now());
    }
    return result;
  }, {});
}

function normalizeCollection(source) {
  const saved = source && typeof source === "object" ? source : {};
  return Object.entries(COLLECTION_CATEGORIES).reduce((collection, [category, definition]) => {
    const values = Array.isArray(saved[category]) ? saved[category] : [];
    collection[category] = Array.from(new Set([
      ...definition.defaults,
      ...values.filter(value => typeof value === "string" && value.trim()).map(value => value.trim().slice(0, 40))
    ]));
    return collection;
  }, {});
}

function normalizeEquipped(source, collection) {
  const saved = source && typeof source === "object" ? source : {};
  return Object.entries(COLLECTION_CATEGORIES).reduce((equipped, [category, definition]) => {
    const owned = collection[category] || definition.defaults;
    equipped[category] = owned.includes(saved[category]) ? saved[category] : owned[0];
    return equipped;
  }, {});
}

function normalizeModeBlockSkinSelections(source, collection) {
  const saved = source && typeof source === "object" ? source : {};
  return ["classic", "relax", "tower"].reduce((selections, mode) => {
    const skinId = typeof saved[mode] === "string" ? saved[mode] : "";
    const isOwned = (collection.skins || []).includes(skinId);
    if (skinId && (isOwned || skinId === DEFAULT_MODE_BLOCK_SKINS[mode])) {
      selections[mode] = skinId;
    }
    return selections;
  }, {});
}

function normalizeUnlockedProfileFrameIds(source, playerLevel = 1) {
  const levelIds = PROFILE_FRAMES
    .filter(frame => Math.max(1, profileNumber(playerLevel, 1)) >= frame.unlockLevel)
    .map(frame => frame.id);
  return levelIds;
}

function normalizeSelectedProfileFrameId(frameId, unlockedFrameIds) {
  const unlocked = new Set(Array.isArray(unlockedFrameIds) ? unlockedFrameIds : ["frame_level_1"]);
  return PROFILE_FRAMES.some(frame => frame.id === frameId) && unlocked.has(frameId)
    ? frameId
    : "frame_level_1";
}

function getUnlockedProfileFrames(playerLevel = PlayerProfile.level) {
  const unlockedIds = new Set(normalizeUnlockedProfileFrameIds(PlayerProfile.unlockedProfileFrameIds, playerLevel));
  return PROFILE_FRAMES.filter(frame => unlockedIds.has(frame.id));
}

function getSelectedProfileFrame() {
  return getUnlockedProfileFrames().find(frame => frame.id === PlayerProfile.selectedProfileFrameId) || PROFILE_FRAMES[0];
}

function selectProfileFrame(frameId) {
  const frame = PROFILE_FRAMES.find(candidate => candidate.id === frameId);
  const unlocked = getUnlockedProfileFrames().some(candidate => candidate.id === frameId);
  if (!frame || !unlocked) return false;
  PlayerProfile.selectedProfileFrameId = frame.id;
  PlayerProfile.save();
  PlayerProfile.updateUI();
  SfxManager.play?.("select");
  return true;
}

function normalizeCoinReward(source) {
  const saved = source && typeof source === "object" ? source : {};
  const stepIndex = profileNumber(saved.stepIndex);
  return {
    stepIndex: stepIndex < COIN_REWARD_STEPS.length ? stepIndex : 0,
    nextAvailableAt: profileNumber(saved.nextAvailableAt),
    lastClaimedAt: profileNumber(saved.lastClaimedAt)
  };
}

function getCurrentCoinReward(profile = PlayerProfile) {
  return COIN_REWARD_STEPS[profile.coinReward?.stepIndex || 0] || COIN_REWARD_STEPS[0];
}

function isCoinRewardAvailable(profile = PlayerProfile, now = Date.now()) {
  return !profile.coinReward?.nextAvailableAt || now >= profile.coinReward.nextAvailableAt;
}

function getCoinRewardTimeLeft(profile = PlayerProfile, now = Date.now()) {
  return Math.max(0, (profile.coinReward?.nextAvailableAt || 0) - now);
}

function formatCoinRewardTimer(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getShopItemIdForSpriteSkin(skinId) {
  return SHOP_ITEMS.find(item => item.type === "blockSkin" && item.value === skinId)?.id || null;
}

function getAchievementUnlocks(profile, context = {}) {
  return ACHIEVEMENT_DEFINITIONS.filter(achievement => {
    return !profile.achievements[achievement.id] && achievement.condition(profile, context);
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
  totalTetrises: 0,
  coins: 0,
  coinReward: normalizeCoinReward(),
  achievements: {},
  collection: normalizeCollection(),
  equipped: normalizeEquipped({}, normalizeCollection()),
  modeBlockSkinSelections: {},
  unlockedProfileFrameIds: ["frame_level_1"],
  selectedProfileFrameId: "frame_level_1",
  bestScores: { classic: 0, relax: 0, tower: 0 },
  modeStats: {
    classic: { games: 0, bestScore: 0, totalScore: 0, totalLines: 0 },
    relax: { games: 0, bestScore: 0, totalScore: 0, totalLines: 0 },
    tower: { games: 0, bestScore: 0, totalScore: 0, totalLines: 0 }
  },
  towerProgress: { lastCompletedLevel: 0, maxUnlockedLevel: 1, bestLevel: 1, totalCompleted: 0 },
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
        this.totalTetrises = profileNumber(saved.totalTetrises);
        this.coins = profileNumber(saved.coins);
        this.coinReward = normalizeCoinReward(saved.coinReward);
        this.achievements = normalizeAchievements(saved.achievements);
        this.collection = normalizeCollection(saved.collection || saved.ownedCollection);
        if (this.collection.skins.includes("amber_glass") && !this.collection.skins.includes("block_skin_glass")) {
          this.collection.skins.push("block_skin_glass");
        }
        const savedEquipped = { ...(saved.equipped || {}) };
        if (savedEquipped.skins === "amber_glass") savedEquipped.skins = "block_skin_glass";
        if (!savedEquipped.skins && saved.selectedCosmetics?.blockSkin) {
          savedEquipped.skins = getShopItemIdForSpriteSkin(saved.selectedCosmetics.blockSkin) || savedEquipped.skins;
        }
        this.equipped = normalizeEquipped(savedEquipped, this.collection);
        const selectionSource = { ...(saved.modeBlockSkinSelections || {}) };
        if (!saved.modeBlockSkinSelections && savedEquipped.skins && savedEquipped.skins !== "classic") {
          selectionSource.classic = savedEquipped.skins;
        }
        this.modeBlockSkinSelections = normalizeModeBlockSkinSelections(selectionSource, this.collection);
        this.unlockedProfileFrameIds = Array.isArray(saved.unlockedProfileFrameIds)
          ? saved.unlockedProfileFrameIds
          : ["frame_level_1"];
        this.selectedProfileFrameId = typeof saved.selectedProfileFrameId === "string"
          ? saved.selectedProfileFrameId
          : (typeof saved.selectedProfileFrame === "string" ? saved.selectedProfileFrame : "frame_level_1");
        this.bestScores = normalizeProfileBestScores(saved.bestScores);
        this.modeStats = normalizeModeStats(saved.modeStats);
        this.towerProgress = normalizeTowerProgress(saved.towerProgress);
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
    this.unlockedProfileFrameIds = normalizeUnlockedProfileFrameIds(this.unlockedProfileFrameIds, this.level);
    this.selectedProfileFrameId = normalizeSelectedProfileFrameId(this.selectedProfileFrameId, this.unlockedProfileFrameIds);
    this.ensureDailyTasks();
    this.evaluateAchievements();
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
      totalTetrises: this.totalTetrises,
      coins: this.coins,
      coinReward: this.coinReward,
      achievements: this.achievements,
      collection: this.collection,
      equipped: this.equipped,
      modeBlockSkinSelections: this.modeBlockSkinSelections,
      unlockedProfileFrameIds: this.unlockedProfileFrameIds,
      selectedProfileFrameId: this.selectedProfileFrameId,
      selectedCosmetics: { blockSkin: getActiveBlockSkin("classic") },
      bestScores: this.bestScores,
      modeStats: this.modeStats,
      towerProgress: this.towerProgress,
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
    const previousLevel = this.level;
    const previouslyUnlocked = new Set(this.unlockedProfileFrameIds);
    this.xp += profileNumber(amount);
    let levelChanged = false;
    while (this.xp >= this.xpToNextLevel) {
      this.xp -= this.xpToNextLevel;
      this.level += 1;
      levelChanged = true;
    }
    const newlyUnlockedFrames = PROFILE_FRAMES.filter(frame => (
      frame.unlockLevel > previousLevel &&
      frame.unlockLevel <= this.level &&
      !previouslyUnlocked.has(frame.id)
    ));
    this.unlockedProfileFrameIds = normalizeUnlockedProfileFrameIds([
      ...this.unlockedProfileFrameIds,
      ...newlyUnlockedFrames.map(frame => frame.id)
    ], this.level);
    this.save();
    this.updateUI();
    if (levelChanged) {
      showLevelUpMessage(this.level);
    }
    showProfileFrameUnlockToasts(newlyUnlockedFrames);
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
    this.totalTetrises += resultTetrises;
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
    const unlockedAchievements = this.evaluateAchievements({ beatRecord: resultBeatRecord === 1 });
    this.save();
    this.updateUI();
    showAchievementToasts(unlockedAchievements);
    return { xpGain, coinsGain, unlockedAchievements };
  },

  evaluateAchievements(context = {}) {
    const unlocked = getAchievementUnlocks(this, context);
    const unlockedAt = Date.now();
    unlocked.forEach((achievement, index) => {
      this.achievements[achievement.id] = unlockedAt + index;
    });
    return unlocked;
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

  buyOrSelectShopItem(itemId) {
    const item = SHOP_ITEMS.find(candidate => candidate.id === itemId);
    if (!item) return { status: "missing" };
    const owned = this.collection[item.category] || [];
    if (!owned.includes(item.id)) {
      if (this.coins < item.cost) return { status: "insufficient", item };
      this.coins -= item.cost;
      owned.push(item.id);
      this.collection[item.category] = owned;
      this.save();
      this.updateUI();
      return { status: "purchased", item };
    }
    if (item.type === "blockSkin") {
      return { status: "owned", item };
    }
    this.equipped[item.category] = item.id;
    this.save();
    this.updateUI();
    return { status: "selected", item };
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
    setValue("coinsValue", this.coins);
    setValue("shopCoinsValue", this.coins);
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
    setValue("profileRankValue", getPlayerRank(this.level).title);
    setValue("dailyTasksDate", `${getProfileText("today")}: ${this.dailyTasksDate}`);
    const completedTasks = this.dailyTasks.filter((task) => this.getTaskProgress(task) >= task.goal).length;
    const hasClaimableTasks = this.dailyTasks.some((task) => !task.claimed && this.getTaskProgress(task) >= task.goal);
    setValue("dailyTasksButtonBadge", `${completedTasks}/6`);
    setValue("dailyTasksModalSummary", `${completedTasks} / 6`);
    document.getElementById("dailyTasksButton")?.classList.toggle("has-claimable-tasks", hasClaimableTasks);
    setProgress("playerXpProgressBar");
    setProgress("profileXpProgressBar");
    renderDailyTasks();
    renderAchievements();
    renderProfileFrames();
    updateProfileFrameImages();
    renderCollection();
    renderShop();
    updateCoinRewardButton();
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

function clearAchievementToasts() {
  achievementToastTimeoutIds.forEach(timeoutId => clearTimeout(timeoutId));
  achievementToastTimeoutIds = [];
  document.getElementById("achievementToastRegion")?.replaceChildren();
}

function showAchievementToast(achievement) {
  const region = document.getElementById("achievementToastRegion");
  if (!region || !achievement) return;
  region.replaceChildren();
  const toast = document.createElement("div");
  toast.className = "achievement-toast";
  const icon = document.createElement("span");
  icon.className = "achievement-toast-icon";
  icon.textContent = achievement.icon;
  const copy = document.createElement("span");
  copy.className = "achievement-toast-copy";
  const label = document.createElement("small");
  label.textContent = "ДОСТИЖЕНИЕ ОТКРЫТО";
  const title = document.createElement("strong");
  title.textContent = achievement.title;
  copy.append(label, title);
  toast.append(icon, copy);
  region.appendChild(toast);
  achievementToastTimeoutIds.push(window.setTimeout(() => toast.remove(), 3900));
}

function showAchievementToasts(achievements) {
  if (!Array.isArray(achievements) || achievements.length === 0) return;
  clearAchievementToasts();
  achievements.forEach((achievement, index) => {
    achievementToastTimeoutIds.push(window.setTimeout(() => showAchievementToast(achievement), index * 4200 + 300));
  });
}

function clearProfileFrameToasts() {
  profileFrameToastTimeoutIds.forEach(timeoutId => clearTimeout(timeoutId));
  profileFrameToastTimeoutIds = [];
  document.getElementById("profileFrameToastRegion")?.replaceChildren();
}

function showProfileFrameUnlockToast(frame) {
  const region = document.getElementById("profileFrameToastRegion");
  if (!region || !frame) return;
  region.replaceChildren();

  const toast = document.createElement("div");
  toast.className = `profile-frame-toast rarity-${frame.rarity}`;
  const preview = document.createElement("span");
  preview.className = "profile-frame-toast-preview";
  const image = document.createElement("img");
  setProfileFrameImage(image, frame);
  preview.appendChild(image);
  const copy = document.createElement("span");
  copy.className = "profile-frame-toast-copy";
  const label = document.createElement("small");
  label.textContent = "ОТКРЫТА НОВАЯ РАМКА";
  const title = document.createElement("strong");
  title.textContent = frame.title;
  copy.append(label, title);
  toast.append(preview, copy);
  region.appendChild(toast);
  profileFrameToastTimeoutIds.push(window.setTimeout(() => toast.remove(), 4100));
}

function showProfileFrameUnlockToasts(frames) {
  if (!Array.isArray(frames) || frames.length === 0) return;
  clearProfileFrameToasts();
  frames.forEach((frame, index) => {
    profileFrameToastTimeoutIds.push(window.setTimeout(() => showProfileFrameUnlockToast(frame), index * 4400 + 2100));
  });
}

function setProfileFrameImage(image, frame) {
  if (!image) return;
  image.onerror = () => {
    image.onerror = null;
    image.src = PROFILE_FRAMES[0].asset;
  };
  if (image.dataset.frameId !== frame.id) image.src = frame.asset;
  image.dataset.frameId = frame.id;
  image.alt = frame.title;
}

function updateProfileFrameImages() {
  const selectedFrame = getSelectedProfileFrame();
  document.querySelectorAll("[data-profile-frame-image]").forEach(image => {
    setProfileFrameImage(image, selectedFrame);
  });
}

function renderProfileFrames() {
  const list = document.getElementById("profileFramesList");
  const summary = document.getElementById("profileFramesSummary");
  if (!list) return;
  list.replaceChildren();
  const unlockedIds = new Set(getUnlockedProfileFrames().map(frame => frame.id));
  if (summary) summary.textContent = `${unlockedIds.size} / ${PROFILE_FRAMES.length}`;

  PROFILE_FRAMES.forEach(frame => {
    const unlocked = unlockedIds.has(frame.id);
    const selected = getSelectedProfileFrame().id === frame.id;
    const card = document.createElement("article");
    card.className = `profile-frame-card rarity-${frame.rarity}${unlocked ? " is-unlocked" : " is-locked"}${selected ? " is-selected" : ""}`;

    const preview = document.createElement("div");
    preview.className = "profile-frame-card-preview";
    const avatar = document.createElement("img");
    avatar.className = "profile-frame-card-avatar";
    avatar.src = document.querySelector(".profile-avatar-image")?.src || "";
    avatar.alt = "";
    const frameImage = document.createElement("img");
    frameImage.className = "profile-frame-card-image";
    setProfileFrameImage(frameImage, frame);
    preview.append(avatar, frameImage);

    const copy = document.createElement("div");
    copy.className = "profile-frame-card-copy";
    const title = document.createElement("strong");
    title.textContent = frame.title;
    const details = document.createElement("span");
    details.textContent = `Уровень ${frame.unlockLevel} · ${PROFILE_FRAME_RARITY_LABELS[frame.rarity]}`;
    const description = document.createElement("span");
    description.textContent = frame.description || "";
    copy.append(title, details, description);

    const action = document.createElement("button");
    action.type = "button";
    action.className = "profile-frame-action";
    if (!unlocked) {
      action.textContent = `Откроется на уровне ${frame.unlockLevel}`;
      action.disabled = true;
    } else if (selected) {
      action.textContent = "Выбрано";
      action.disabled = true;
    } else {
      action.textContent = "Выбрать";
      action.addEventListener("click", () => selectProfileFrame(frame.id));
    }

    if (!unlocked) {
      const lock = document.createElement("span");
      lock.className = "profile-frame-lock";
      lock.textContent = "🔒";
      lock.setAttribute("aria-hidden", "true");
      preview.appendChild(lock);
    }
    card.append(preview, copy, action);
    list.appendChild(card);
  });
}

function renderAchievements() {
  const list = document.getElementById("profileAchievementsList");
  const summary = document.getElementById("profileAchievementsSummary");
  if (!list) return;
  list.replaceChildren();
  const unlockedCount = ACHIEVEMENT_DEFINITIONS.filter(item => PlayerProfile.achievements[item.id]).length;
  if (summary) summary.textContent = unlockedCount + " / " + ACHIEVEMENT_DEFINITIONS.length;

  ACHIEVEMENT_DEFINITIONS.forEach(achievement => {
    const unlocked = Boolean(PlayerProfile.achievements[achievement.id]);
    const card = document.createElement("article");
    card.className = "achievement-card" + (unlocked ? " unlocked" : " locked");
    const icon = document.createElement("span");
    icon.className = "achievement-icon";
    icon.textContent = unlocked ? achievement.icon : "?";
    const copy = document.createElement("span");
    copy.className = "achievement-copy";
    const title = document.createElement("strong");
    title.textContent = achievement.title;
    const description = document.createElement("small");
    description.textContent = achievement.description;
    copy.append(title, description);
    card.append(icon, copy);
    list.appendChild(card);
  });
}

function renderCollection() {
  const list = document.getElementById("profileCollectionList");
  if (!list) return;
  list.replaceChildren();
  Object.entries(COLLECTION_CATEGORIES).forEach(([category, definition]) => {
    const card = document.createElement("article");
    card.className = "collection-card";
    const title = document.createElement("strong");
    title.textContent = definition.title;
    const items = document.createElement("span");
    const owned = PlayerProfile.collection[category] || [];
    items.textContent = owned.map(item => {
      const label = definition.labels[item] || item;
      if (category === "skins") {
        const assignedModes = Object.entries(PlayerProfile.modeBlockSkinSelections)
          .filter(([, skinId]) => skinId === item)
          .map(([mode]) => BLOCK_SKIN_MODE_LABELS[mode]);
        return assignedModes.length ? `${label} (${assignedModes.join(", ")})` : label;
      }
      return PlayerProfile.equipped[category] === item ? `${label} (выбрано)` : label;
    }).join(" · ") || "Нет предметов";
    const count = document.createElement("small");
    count.textContent = "Получено: " + owned.length;
    card.append(title, items, count);
    list.appendChild(card);
  });
}

function setShopMessage(message, isError = false) {
  const element = document.getElementById("shopMessage");
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

let activeShopBlockMode = "classic";

function isOwnedBlockSkin(skinId) {
  return SHOP_ITEMS.some(item => item.id === skinId && item.type === "blockSkin") &&
    (PlayerProfile.collection.skins || []).includes(skinId);
}

function setBlockSkinForMode(modeId, skinId) {
  const mode = normalizeMode(modeId);
  if (!Object.prototype.hasOwnProperty.call(BLOCK_SKIN_MODE_LABELS, mode) || !isOwnedBlockSkin(skinId)) {
    return false;
  }
  PlayerProfile.modeBlockSkinSelections[mode] = skinId;
  PlayerProfile.save();
  PlayerProfile.updateUI();
  return true;
}

function resetBlockSkinForMode(modeId) {
  const mode = normalizeMode(modeId);
  if (!Object.prototype.hasOwnProperty.call(BLOCK_SKIN_MODE_LABELS, mode)) return false;
  delete PlayerProfile.modeBlockSkinSelections[mode];
  PlayerProfile.save();
  PlayerProfile.updateUI();
  return true;
}

function getBlockSkinLabel(skinId) {
  const defaultLabels = {
    classic_glass: "Классические стеклянные",
    relax_green_glass: "Зелёное стекло",
    tower_gold_glass: "Золотая башня"
  };
  return defaultLabels[skinId] || SHOP_ITEMS.find(item => item.id === skinId)?.title || skinId;
}

function createModeSkinPreview(skinId, title, mode) {
  const spriteId = getSpriteSkinForShopItem(skinId);
  if (spriteId && BLOCK_SPRITES[spriteId]) {
    const image = document.createElement("img");
    image.className = "mode-skin-preview";
    image.src = BLOCK_SPRITES[spriteId];
    image.alt = "";
    return image;
  }
  const preview = document.createElement("span");
  preview.className = `mode-skin-preview mode-skin-default-preview is-${mode}`;
  preview.setAttribute("aria-label", title);
  return preview;
}

function renderModeSkinManager() {
  const selector = document.getElementById("shopModeSelector");
  const skinsList = document.getElementById("shopOwnedSkinsList");
  const currentValue = document.getElementById("modeSkinCurrentValue");
  if (!selector || !skinsList || !currentValue) return;

  selector.replaceChildren();
  Object.entries(BLOCK_SKIN_MODE_LABELS).forEach(([mode, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "shop-mode-button" + (mode === activeShopBlockMode ? " is-active" : "");
    button.textContent = label;
    button.setAttribute("aria-pressed", mode === activeShopBlockMode ? "true" : "false");
    button.addEventListener("click", () => {
      activeShopBlockMode = mode;
      renderModeSkinManager();
    });
    selector.appendChild(button);
  });

  const selectedSkinId = getBlockSkinForMode(activeShopBlockMode);
  const defaultSkinId = DEFAULT_MODE_BLOCK_SKINS[activeShopBlockMode];
  currentValue.textContent = getBlockSkinLabel(selectedSkinId);
  skinsList.replaceChildren();

  const options = [
    { id: defaultSkinId, title: getBlockSkinLabel(defaultSkinId), description: "Встроенный стиль режима", isDefault: true },
    ...SHOP_ITEMS.filter(item => item.type === "blockSkin" && isOwnedBlockSkin(item.id))
  ];
  options.forEach(option => {
    const selected = selectedSkinId === option.id;
    const card = document.createElement("article");
    card.className = "mode-skin-option" + (selected ? " is-selected" : "");
    const preview = createModeSkinPreview(option.id, option.title, activeShopBlockMode);
    const copy = document.createElement("span");
    copy.className = "mode-skin-option-copy";
    const title = document.createElement("strong");
    title.textContent = option.title;
    const description = document.createElement("small");
    description.textContent = option.description;
    copy.append(title, description);
    const action = document.createElement("button");
    action.type = "button";
    action.className = "mode-skin-option-action";
    action.disabled = selected;
    action.textContent = selected ? "Используется" : option.isDefault ? "По умолчанию" : "Выбрать";
    action.addEventListener("click", () => {
      const changed = option.isDefault
        ? resetBlockSkinForMode(activeShopBlockMode)
        : setBlockSkinForMode(activeShopBlockMode, option.id);
      if (!changed) return;
      setShopMessage(`${option.title} выбран для режима «${BLOCK_SKIN_MODE_LABELS[activeShopBlockMode]}».`);
      SfxManager.play?.("select");
    });
    card.append(preview, copy, action);
    skinsList.appendChild(card);
  });
}

function renderShop() {
  const list = document.getElementById("shopItemsList");
  if (!list) return;
  renderModeSkinManager();
  list.replaceChildren();
  SHOP_ITEMS.forEach(item => {
    const owned = (PlayerProfile.collection[item.category] || []).includes(item.id);
    const selected = item.type === "blockSkin"
      ? Object.values(PlayerProfile.modeBlockSkinSelections).includes(item.id)
      : PlayerProfile.equipped[item.category] === item.id;
    const card = document.createElement("article");
    card.className = `shop-item${item.type === "blockSkin" ? " is-block-skin" : ""}${selected ? " is-selected" : ""}`;
    let icon;
    if (item.type === "blockSkin" && BLOCK_SPRITES[item.value]) {
      icon = document.createElement("img");
      icon.className = "shop-block-preview";
      icon.src = BLOCK_SPRITES[item.value];
      icon.alt = item.title;
      icon.addEventListener("error", () => {
        const fallbackIcon = document.createElement("span");
        fallbackIcon.className = "shop-item-icon";
        fallbackIcon.textContent = item.icon;
        icon.replaceWith(fallbackIcon);
      }, { once: true });
    } else {
      icon = document.createElement("span");
      icon.className = "shop-item-icon";
      icon.textContent = item.icon;
    }
    const copy = document.createElement("span");
    copy.className = "shop-item-copy";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const description = document.createElement("small");
    description.textContent = item.description;
    copy.append(title, description);
    const action = document.createElement("button");
    action.type = "button";
    action.className = "shop-item-action";
    action.disabled = item.type === "blockSkin" ? owned : selected;
    action.textContent = item.type === "blockSkin"
      ? owned ? "Куплено" : `Купить · ${item.cost}`
      : selected ? "Выбрано" : owned ? "Выбрать" : `Купить · ${item.cost}`;
    action.addEventListener("click", () => {
      const result = PlayerProfile.buyOrSelectShopItem(item.id);
      if (result.status === "insufficient") {
        setShopMessage(`Недостаточно монет для «${item.title}».`, true);
        return;
      }
      setShopMessage(result.status === "purchased"
        ? item.type === "blockSkin"
          ? `Куплено: ${item.title}. Выберите для него режим выше.`
          : `Куплено: ${item.title}. Теперь предмет можно выбрать.`
        : `Выбрано: ${item.title}.`);
      SfxManager.play?.("select");
    });
    card.append(icon, copy, action);
    list.appendChild(card);
  });
}

function setDialogVisibility(id, visible) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.toggle("hidden", !visible);
  overlay.setAttribute("aria-hidden", visible ? "false" : "true");
}

function isShopOpen() {
  return !document.getElementById("shopOverlay")?.classList.contains("hidden");
}

function openShop() {
  const currentMode = normalizeMode(selectedMode);
  activeShopBlockMode = BLOCK_SKIN_MODE_LABELS[currentMode] ? currentMode : "classic";
  PlayerProfile.updateUI();
  setShopMessage("Покупай предметы за монеты, заработанные в игре.");
  setDialogVisibility("shopOverlay", true);
  document.getElementById("closeShopX")?.focus();
}

function closeShop() {
  setDialogVisibility("shopOverlay", false);
  buttons.shop?.focus();
}

function isCoinRewardModalOpen() {
  return document.getElementById("coinRewardModal")?.classList.contains("active") === true;
}

function updateCoinRewardButton() {
  const button = document.getElementById("coinsRewardButton");
  const coinsValue = document.getElementById("coinsValue");
  const action = document.getElementById("coinsRewardAction");
  if (!button || !coinsValue || !action) return;

  const currentStep = getCurrentCoinReward(PlayerProfile);
  const available = isCoinRewardAvailable(PlayerProfile);
  coinsValue.textContent = Number(PlayerProfile.coins || 0).toLocaleString("ru-RU");
  button.classList.remove("reward-ready", "reward-cooldown");
  if (available) {
    button.classList.add("reward-ready");
    if (!button.classList.contains("reward-claimed")) action.textContent = `+${currentStep.amount}`;
    button.title = `Получить ${currentStep.amount} монет`;
    button.setAttribute("aria-label", `Получить ${currentStep.amount} бесплатных монет`);
  } else {
    button.classList.add("reward-cooldown");
    if (!button.classList.contains("reward-claimed")) action.textContent = formatCoinRewardTimer(getCoinRewardTimeLeft(PlayerProfile));
    button.title = "Награда будет доступна позже";
    button.setAttribute("aria-label", `Следующая награда через ${formatCoinRewardTimer(getCoinRewardTimeLeft(PlayerProfile))}`);
  }
  if (isCoinRewardModalOpen()) renderCoinRewardModal();
}

function renderCoinRewardModal() {
  const stepsContainer = document.getElementById("coinRewardSteps");
  const claimButton = document.getElementById("coinRewardClaimButton");
  if (!stepsContainer || !claimButton) return;

  const currentIndex = PlayerProfile.coinReward.stepIndex;
  const available = isCoinRewardAvailable(PlayerProfile);
  const timeLeft = getCoinRewardTimeLeft(PlayerProfile);
  stepsContainer.replaceChildren();
  COIN_REWARD_STEPS.forEach((step, index) => {
    const row = document.createElement("div");
    row.className = `coin-reward-step${index === currentIndex ? " active" : ""}${index < currentIndex ? " is-complete" : ""}`;
    const stepLabel = document.createElement("span");
    stepLabel.textContent = `Шаг ${step.step}`;
    const amount = document.createElement("strong");
    amount.textContent = `● +${step.amount}`;
    const status = document.createElement("em");
    status.textContent = index < currentIndex
      ? "Получено"
      : index === currentIndex
        ? available ? "Можно получить" : `Через ${formatCoinRewardTimer(timeLeft)}`
        : "Откроется позже";
    row.append(stepLabel, amount, status);
    stepsContainer.appendChild(row);
  });

  const currentStep = getCurrentCoinReward(PlayerProfile);
  claimButton.disabled = !available;
  claimButton.textContent = available
    ? `Получить +${currentStep.amount} монет`
    : `Ждите ${formatCoinRewardTimer(timeLeft)}`;
}

function openCoinRewardModal() {
  const modal = document.getElementById("coinRewardModal");
  if (!modal) return;
  renderCoinRewardModal();
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("coinRewardCloseButton")?.focus();
}

function closeCoinRewardModal() {
  const modal = document.getElementById("coinRewardModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("coinsRewardButton")?.focus();
}

function showCoinRewardClaimedModal(amount) {
  const toast = document.getElementById("coinRewardToast");
  const value = document.getElementById("coinRewardToastAmount");
  if (!toast || !value) return;
  value.textContent = `+${amount} монет`;
  toast.classList.add("is-visible");
  window.clearTimeout(showCoinRewardClaimedModal.timeoutId);
  showCoinRewardClaimedModal.timeoutId = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function claimCoinReward() {
  if (!isCoinRewardAvailable(PlayerProfile)) {
    openCoinRewardModal();
    return false;
  }

  const currentStep = getCurrentCoinReward(PlayerProfile);
  const now = Date.now();
  const nextStepIndex = (PlayerProfile.coinReward.stepIndex + 1) % COIN_REWARD_STEPS.length;
  const nextStep = COIN_REWARD_STEPS[nextStepIndex];
  PlayerProfile.coins += currentStep.amount;
  PlayerProfile.coinReward = {
    stepIndex: nextStepIndex,
    lastClaimedAt: now,
    nextAvailableAt: now + nextStep.delayMs
  };
  const unlockedAchievements = PlayerProfile.evaluateAchievements();
  PlayerProfile.save();
  PlayerProfile.updateUI();
  showAchievementToasts(unlockedAchievements);
  showCoinRewardClaimedModal(currentStep.amount);

  const button = document.getElementById("coinsRewardButton");
  const action = document.getElementById("coinsRewardAction");
  button?.classList.add("reward-claimed");
  if (action) action.textContent = "✓";
  window.clearTimeout(claimCoinReward.claimedTimeoutId);
  claimCoinReward.claimedTimeoutId = window.setTimeout(() => {
    button?.classList.remove("reward-claimed");
    updateCoinRewardButton();
  }, 1200);
  SfxManager.play?.("select");
  return true;
}

let coinRewardTimerInterval = null;
function startCoinRewardTimer() {
  window.clearInterval(coinRewardTimerInterval);
  coinRewardTimerInterval = window.setInterval(updateCoinRewardButton, 1000);
}

let shopEventsBound = false;
function bindShop() {
  if (shopEventsBound) return;
  shopEventsBound = true;
  const shopOverlay = document.getElementById("shopOverlay");
  const rewardModal = document.getElementById("coinRewardModal");
  buttons.shop?.addEventListener("click", openShop);
  document.getElementById("closeShopX")?.addEventListener("click", closeShop);
  document.getElementById("closeShopButton")?.addEventListener("click", closeShop);
  document.getElementById("coinsRewardButton")?.addEventListener("click", () => {
    if (isCoinRewardAvailable(PlayerProfile)) claimCoinReward();
    else openCoinRewardModal();
  });
  document.getElementById("coinRewardCloseButton")?.addEventListener("click", closeCoinRewardModal);
  document.getElementById("coinRewardClaimButton")?.addEventListener("click", () => {
    if (claimCoinReward()) closeCoinRewardModal();
  });
  shopOverlay?.addEventListener("click", event => {
    if (event.target === shopOverlay) closeShop();
  });
  rewardModal?.addEventListener("click", event => {
    if (event.target === rewardModal) closeCoinRewardModal();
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
let newRecordBonusShown = false;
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

    const storedMenuTrackId = localStorage.getItem(STORAGE_KEYS.selectedMenuTrack);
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

    const savedMenuTrackId = !storedMenuTrackId || REMOVED_MUSIC_TRACK_IDS.has(storedMenuTrackId)
      ? DEFAULT_MENU_TRACK_ID
      : storedMenuTrackId;
    const gameplayTrackId = savedGameplayTrackId || legacyGameplayTrackId;

    this.selectedMenuTrackId = this.getMenuTrack(savedMenuTrackId).id;
    this.selectedGameplayTrackId = this.getGameplayTrack(
      !gameplayTrackId || REMOVED_MUSIC_TRACK_IDS.has(gameplayTrackId)
        ? DEFAULT_GAMEPLAY_TRACK_ID
        : gameplayTrackId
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

  getMenuTrack(trackId) {
    return MENU_TRACKS.find((track) => track.id === trackId) || this.getTrack(DEFAULT_MENU_TRACK_ID);
  },

  getGameplayTrack(trackId) {
    return GAMEPLAY_TRACKS.find((track) => track.id === trackId) || this.getTrack(DEFAULT_GAMEPLAY_TRACK_ID);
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
      const selectedTrack = this.getMenuTrack(trackId);
      return Math.min(1, this.getMusicScale() * selectedTrack.baseVolume * (selectedTrack.gain || 1));
    }

    const trackId = this.gameplayMusic?._trackId || this.getCurrentGameplayTrackId();
    const selectedTrack = this.getGameplayTrack(trackId);
    return Math.min(1, this.getMusicScale() * selectedTrack.baseVolume * (selectedTrack.gain || 1));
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
    const track = this.getMenuTrack(trackId);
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

  play(name, volumeMultiplier = 1) {
    const soundName = SFX_ALIASES[name] || name;
    const sound = this.sounds[soundName];
    const volumeScale = this.getVolumeScale();

    if (!sound || !sound.audio || volumeScale <= 0) {
      return;
    }

    const audio = sound.audio.cloneNode(true);
    audio.volume = clamp(sound.baseVolume * volumeScale * volumeMultiplier, 0, 1);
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
  loadBlockSprites();
  AudioManager.init();
  SfxManager.init();
  PlayerProfile.load();
  bindPlayerProfile();
  bindShop();
  startCoinRewardTimer();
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
  document.getElementById("towerContinueButton")?.addEventListener("click", () => chooseTowerStartLevel(PlayerProfile.towerProgress.maxUnlockedLevel));
  document.getElementById("towerRestartProgressButton")?.addEventListener("click", () => chooseTowerStartLevel(1));
  document.getElementById("towerResumeBackButton")?.addEventListener("click", closeTowerResumeDialog);
  if (buttons.restart) {
    buttons.restart.addEventListener("click", restartGame);
  }

  buttons.soundToggle.addEventListener("click", () => toggleSetting("soundEffects"));
  buttons.opponentSoundsToggle?.addEventListener("click", () => toggleSetting("opponentSounds"));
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
    const canPersistCurrentMatch = [
      GAME_STATES.playing,
      GAME_STATES.lineClearing,
      GAME_STATES.paused,
      GAME_STATES.countdown
    ].includes(gameState);
    if (currentPiece && canPersistCurrentMatch) {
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
  } else if (state === GAME_STATES.online) {
    screens.online.classList.remove("hidden");
    activeScreen = screens.online;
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
  if (
    selectedMode === "tower" &&
    requestedTowerStartLevel === null &&
    PlayerProfile.towerProgress.lastCompletedLevel > 0 &&
    !window.VoxelOnline?.isMatchActive?.()
  ) {
    showTowerResumeDialog();
    return;
  }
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
  showScreen(GAME_STATES.playing);
  hideOverlay();
  resetTiming();
  updateMenuUI();
  AudioManager.startGameplayPlaylist({ restart: true, duration: 1500 });
  drawUI();
  lastTime = performance.now();
  animationFrameId = requestAnimationFrame(update);
  if (selectedMode === "tower") {
    const startLevel = requestedTowerStartLevel || 1;
    requestedTowerStartLevel = null;
    startModeIntro(() => startTowerLevel(startLevel));
    return;
  }
  spawnPiece();
  startModeIntro(() => {
    gameState = GAME_STATES.playing;
    startPlayTimer();
    resetTiming();
    saveGame();
  });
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
  clearAchievementToasts();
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
  currentTowerLevel = 1;
  currentTowerLevelLines = 0;
  towerLevelTargetLines = 3;
  towerLevelCompleted = false;
  clearTowerTransition();
  isTowerIntroPlaying = false;
  towerIntroFinishing = false;
  towerIntroBlocks = [];
  towerIntroElapsed = 0;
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
  newRecordBonusShown = false;
  isGameResultSaved = false;
  lastGameXpGain = 0;
  lastGameCoinsGain = 0;
  lastGameTaskRewardXp = 0;
  lastGameCompletedTasksCount = 0;
  lastGameTotalTasksCount = PlayerProfile.dailyTasks.length || 6;
  lastNewlyCompletedTasks = [];
  lastGameAchievements = [];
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
  if (gameState === GAME_STATES.countdown && ui.overlay.dataset.state === "mode-start") {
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
  clearTowerTransition();
  gameState = GAME_STATES.mainMenu;
  clearModePreviewTheme();
  clearHeldKeys();
  hideOverlay();
  ui.towerLevelHeader?.classList.add("hidden");
  ui.towerLevelOverlay?.classList.add("hidden");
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
  requestedTowerStartLevel = null;
  highScore = loadHighScore(selectedMode);
  localStorage.setItem(STORAGE_KEYS.selectedMode, selectedMode);
  applyActiveModeTheme();
  updateModeCards();
  clearMenuMessage();
  updateMenuUI();
  goToMainMenu();
}

function startModeIntro(callback) {
  if (isResumeCountdownActive) return;
  clearResumeCountdown();
  isResumeCountdownActive = true;
  const currentToken = ++resumeCountdownToken;
  gameState = GAME_STATES.countdown;
  clearHeldKeys();
  showScreen(GAME_STATES.countdown);
  countdownSteps = ["3", "2", "1"];
  countdownStepIndex = 0;

  countdownSteps.forEach((step, index) => {
    resumeCountdownTimeouts.push(window.setTimeout(() => {
      if (currentToken !== resumeCountdownToken || !isResumeCountdownActive) return;
      countdownStepIndex = index;
      renderModeStartOverlay(step);
    }, index * 720));
  });

  resumeCountdownTimeouts.push(window.setTimeout(() => {
    if (currentToken !== resumeCountdownToken || !isResumeCountdownActive) return;
    finishResumeCountdown(callback);
  }, countdownSteps.length * 720));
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

function clearMenuMessage() {
  menuMessageKey = "";
  ui.menuMessage.textContent = "";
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
  normalized.opponentSounds = normalized.opponentSounds !== false;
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
  updateToggleValue(ui.opponentSoundsValue, settings.opponentSounds);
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

  ui.menuMusicPickerList.innerHTML = MENU_TRACKS.map((track) => {
    const isSelected = track.id === pendingMenuTrackId;
    return "<button class=\"music-track-option" + (isSelected ? " is-selected" : "") + "\" type=\"button\" data-track-id=\"" + track.id + "\">" +
      "<span class=\"music-track-name\">" + track.name + "</span>" +
      "<span class=\"music-track-check\" aria-hidden=\"true\">" + (isSelected ? "&#10003;" : "") + "</span>" +
    "</button>";
  }).join("");

  ui.gameplayMusicPickerList.innerHTML = GAMEPLAY_TRACKS.map((track) => {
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

function playSound(name, options = {}) {
  if (!settings.soundEffects) {
    return;
  }

  const volumeScale = typeof options === "number" ? options : Number(options.volume ?? 1);
  const volume = (settings.masterVolume / 100) * (settings.effectsVolume / 100) * clamp(volumeScale, 0, 1);
  if (volume <= 0) {
    return;
  }

  audioState.lastSound = { name, volume };
  SfxManager.play(name, clamp(volumeScale, 0, 1));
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
  const menuMode = getMenuModePresentation();
  if (ui.selectedModeValue) ui.selectedModeValue.textContent = getSelectedModeText();
  if (ui.selectedModeEyebrow) ui.selectedModeEyebrow.textContent = getText("selectedMode");
  if (ui.selectedModeRecordLabel) ui.selectedModeRecordLabel.textContent = getText("highScore");
  if (ui.selectedModeDescription) {
    ui.selectedModeDescription.textContent = menuMode.description[currentLanguage] || menuMode.description.ru;
  }
  if (ui.selectedModeIcon) ui.selectedModeIcon.src = menuMode.icon;
  if (ui.selectedModeLabel) ui.selectedModeLabel.dataset.mode = normalizeMode(selectedMode);

  if (ui.menuHighScore) {
    ui.menuHighScore.textContent = highScore;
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
  return languagePack[key] || translations.ru[key] || translations.en[key] || key;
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
  setText("#onlineButton .menu-button-label", getText("onlineDuel"));
  setText("#onlineScreen h2", getText("onlineDuel"));
  setText(".online-topbar-center > strong", getText("onlineDuel"));
  setIdText("createOnlineRoomButton", getText("createRoom"));
  setIdText("joinOnlineRoomButton", getText("joinRoom"));
  setIdText("onlineExitMatchButton", getText("exit"));
  setIdText("onlineResultTitle", getText("duelFinished"));
  setIdText("onlineBackButton", getText("back"));
  setText("#onlineLocalPlayerHeader > span:first-child > b", getText("you"));
  setHudLabelText(".online-local-next-panel .label", getText("next"));
  document.querySelectorAll(".online-player-header").forEach(header => {
    header.querySelectorAll("small").forEach((label, i) => label.textContent = getText(["score", "lines", "level"][i]));
  });
  document.querySelectorAll(".online-opponent-tools .online-preview-title").forEach((label, i) => {
    label.textContent = getText(["hold", "next", "bonuses"][i]);
  });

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
  setText("#opponentSoundsToggle .settings-label", getText("opponentSounds"));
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
    ["towerMode", "modeDescriptionTower"],
    ["speedMode", "modeDescriptionSpeed", "comingSoon"],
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

function getTowerLevelConfig(level) {
  const safeLevel = Math.max(1, Math.floor(Number(level) || 1));
  const earlyRows = 3 + safeLevel;
  const laterRows = 8 + Math.floor((safeLevel - 5) / 2);
  return {
    rows: Math.min(safeLevel <= 5 ? earlyRows : laterRows, 12),
    fillChance: Math.min(0.42 + safeLevel * 0.025, 0.76),
    gaps: Math.max(14 - Math.floor(safeLevel / 2), 5),
    targetLines: Math.min(2 + safeLevel, 14),
    fallAnimationSpeed: Math.max(32, 90 - safeLevel * 3),
    gameSpeedMultiplier: Math.min(1 + safeLevel * 0.025, 1.40)
  };
}

const TOWER_BLOCK_VARIANTS = ["gold", "amber", "bronze", "darkGold", "blackGold"];

const TOWER_BLOCK_PALETTES = {
  gold: { light: "#fff4a3", main: "#f6c945", mid: "#c58a14", dark: "#5c3a08", edge: "#ffe37a", glow: "rgba(246, 201, 69, 0.62)" },
  amber: { light: "#ffd97a", main: "#e8a51c", mid: "#a9630b", dark: "#452706", edge: "#ffc857", glow: "rgba(232, 165, 28, 0.55)" },
  bronze: { light: "#e5b979", main: "#b87832", mid: "#78451e", dark: "#302016", edge: "#d39b55", glow: "rgba(184, 120, 50, 0.46)" },
  darkGold: { light: "#c8a64d", main: "#8f6b18", mid: "#59400e", dark: "#201b10", edge: "#b99535", glow: "rgba(143, 107, 24, 0.42)" },
  blackGold: { light: "#8f7a3a", main: "#3a3422", mid: "#201e18", dark: "#090b0f", edge: "#9f8337", glow: "rgba(159, 131, 55, 0.32)" }
};

function getRandomTowerBlockVariant(random = Math.random) {
  return TOWER_BLOCK_VARIANTS[Math.floor(random() * TOWER_BLOCK_VARIANTS.length)];
}

function createTowerBlock(random = Math.random) {
  return {
    type: "tower",
    material: "gold_black",
    variant: getRandomTowerBlockVariant(random)
  };
}

function normalizeTowerBlock(block, random = Math.random) {
  if (block && typeof block === "object" && block.type === "tower") {
    return {
      type: "tower",
      material: "gold_black",
      variant: TOWER_BLOCK_VARIANTS.includes(block.variant)
        ? block.variant
        : "darkGold"
    };
  }
  return createTowerBlock(random);
}

function generateTowerBoardForLevel(level, random = Math.random) {
  const towerBoard = createBoard();
  const config = getTowerLevelConfig(level);
  const startY = ROWS - config.rows;

  for (let y = startY; y < ROWS; y += 1) {
    const relativeY = y - startY;
    let chance = config.fillChance;
    if (relativeY < 2) chance -= 0.08;
    if (relativeY >= config.rows - 2) chance += 0.07;

    for (let x = 0; x < COLS; x += 1) {
      if (random() < chance) {
        towerBoard[y][x] = createTowerBlock(random);
      }
    }

    const minimumOpenCells = level <= 3 ? 3 : 2;
    let openCells = towerBoard[y].filter((cell) => !cell).length;
    while (openCells < minimumOpenCells) {
      const x = Math.floor(random() * COLS);
      if (towerBoard[y][x]) {
        towerBoard[y][x] = null;
        openCells += 1;
      }
    }
  }

  let emptyCells = towerBoard.slice(startY).flat().filter((cell) => !cell).length;
  while (emptyCells < config.gaps) {
    const y = startY + Math.floor(random() * config.rows);
    const x = Math.floor(random() * COLS);
    if (towerBoard[y][x]) {
      towerBoard[y][x] = null;
      emptyCells += 1;
    }
  }

  for (let y = 0; y < Math.min(4, ROWS); y += 1) {
    towerBoard[y].fill(null);
  }
  return towerBoard;
}

function generateTowerStartBoard(target, height = 4, random = Math.random) {
  const generated = generateTowerBoardForLevel(Math.max(1, height - 3), random);
  generated.forEach((row, y) => { target[y] = row.slice(); });
  return target;
}

function updateTowerLevelUI() {
  const visible = selectedMode === "tower" && !window.VoxelOnline?.isMatchActive?.();
  ui.towerLevelHeader?.classList.toggle("hidden", !visible);
  if (!visible) return;
  if (ui.towerLevelValue) ui.towerLevelValue.textContent = "УРОВЕНЬ " + currentTowerLevel;
  if (ui.towerProgressText) ui.towerProgressText.textContent = currentTowerLevelLines + " / " + towerLevelTargetLines;
}

function showTowerLevelOverlay(level) {
  if (!ui.towerLevelOverlay) return;
  ui.towerLevelOverlay.classList.remove("hidden", "fade-out", "is-complete");
  ui.towerCompleteReward?.classList.add("hidden");
  if (ui.towerOverlayTitle) ui.towerOverlayTitle.textContent = "УРОВЕНЬ " + level;
  if (ui.towerOverlaySubtitle) ui.towerOverlaySubtitle.textContent = "Башня формируется...";
}

function hideTowerLevelOverlay() {
  if (!ui.towerLevelOverlay) return;
  ui.towerLevelOverlay.classList.add("fade-out");
  window.setTimeout(() => {
    ui.towerLevelOverlay.classList.add("hidden");
    ui.towerLevelOverlay.classList.remove("fade-out", "is-complete");
  }, 350);
}

function startTowerLevel(level) {
  const safeLevel = Math.max(1, Math.floor(Number(level) || 1));
  clearTowerTransitionTimeout();
  stopPlayTimer();
  clearHeldKeys();
  currentTowerLevel = safeLevel;
  currentTowerLevelLines = 0;
  towerLevelTargetLines = getTowerLevelConfig(safeLevel).targetLines;
  towerLevelCompleted = false;
  towerTransitionInProgress = true;
  isTowerIntroPlaying = true;
  towerIntroFinishing = false;
  towerIntroElapsed = 0;
  board = createBoard();
  currentPiece = null;
  holdPieceType = null;
  canHold = true;
  level = safeLevel;
  gameState = GAME_STATES.towerIntro;
  updateTowerLevelUI();
  updateStats();
  drawHoldPiece();
  showTowerLevelOverlay(safeLevel);

  const config = getTowerLevelConfig(safeLevel);
  const targetBoard = generateTowerBoardForLevel(safeLevel);
  towerIntroBlocks = [];
  targetBoard.forEach((row, y) => row.forEach((color, x) => {
    if (!color) return;
    towerIntroBlocks.push({
      x,
      targetY: y,
      startY: -2 - Math.random() * 7,
      currentY: -2,
      color,
      delay: Math.random() * 360,
      duration: config.fallAnimationSpeed * (5.2 + Math.random() * 1.3),
      settled: false
    });
  }));
  towerIntroBlocks.sort((left, right) => right.targetY - left.targetY);
  drawUI();
}

function updateTowerIntro(deltaTime) {
  if (!isTowerIntroPlaying || towerIntroFinishing) return;
  towerIntroElapsed += deltaTime;
  let finished = true;
  towerIntroBlocks.forEach((item) => {
    if (item.settled) return;
    const activeTime = towerIntroElapsed - item.delay;
    if (activeTime < 0) {
      finished = false;
      return;
    }
    const progress = clamp(activeTime / item.duration, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    item.currentY = item.startY + (item.targetY - item.startY) * eased;
    if (progress < 1) {
      finished = false;
      return;
    }
    item.settled = true;
    item.currentY = item.targetY;
    board[item.targetY][item.x] = normalizeTowerBlock(item.color);
  });
  if (finished) finishTowerIntro();
}

function finishTowerIntro() {
  if (towerIntroFinishing) return;
  towerIntroFinishing = true;
  hideTowerLevelOverlay();
  window.setTimeout(() => {
    towerIntroBlocks = [];
    isTowerIntroPlaying = false;
    towerIntroFinishing = false;
    towerTransitionInProgress = false;
    gameState = GAME_STATES.playing;
    spawnPiece();
    if (gameState === GAME_STATES.playing) {
      startPlayTimer();
      resetTiming();
      saveGame();
    }
  }, 350);
}

function drawTowerIntroBlocks(renderContext = ctx) {
  if (!isTowerIntroPlaying) return;
  towerIntroBlocks.forEach((item) => {
    if (item.settled || towerIntroElapsed < item.delay) return;
    const block = normalizeTowerBlock(item.color);
    drawBlockPixels(renderContext, item.x * BLOCK_SIZE, item.currentY * BLOCK_SIZE, BLOCK_SIZE, block, 1, {
      variant: "settled",
      mode: "tower",
      towerVariant: block.variant
    });
  });
}

function updateTowerProgress(cleared) {
  if (selectedMode !== "tower" || isTowerIntroPlaying || towerLevelCompleted) return;
  currentTowerLevelLines += cleared;
  updateTowerLevelUI();
  if (currentTowerLevelLines >= towerLevelTargetLines) completeTowerLevel();
}

function completeTowerLevel() {
  if (towerLevelCompleted || towerTransitionInProgress) return;
  towerLevelCompleted = true;
  towerTransitionInProgress = true;
  stopPlayTimer();
  clearHeldKeys();
  currentPiece = null;
  gameState = GAME_STATES.towerComplete;
  const completedLevel = currentTowerLevel;
  const xpReward = 50;
  const coinReward = 10;
  PlayerProfile.towerProgress.lastCompletedLevel = Math.max(PlayerProfile.towerProgress.lastCompletedLevel, completedLevel);
  PlayerProfile.towerProgress.maxUnlockedLevel = Math.max(PlayerProfile.towerProgress.maxUnlockedLevel, completedLevel + 1);
  PlayerProfile.towerProgress.bestLevel = Math.max(PlayerProfile.towerProgress.bestLevel, completedLevel);
  PlayerProfile.towerProgress.totalCompleted += 1;
  PlayerProfile.coins += coinReward;
  const unlockedAchievements = PlayerProfile.evaluateAchievements?.() || [];
  PlayerProfile.save();
  PlayerProfile.addXp(xpReward);
  if (typeof showAchievementToasts === "function") {
    showAchievementToasts(unlockedAchievements);
  }
  clearSavedGame();

  ui.towerLevelOverlay?.classList.remove("hidden", "fade-out");
  ui.towerLevelOverlay?.classList.add("is-complete");
  if (ui.towerOverlayTitle) ui.towerOverlayTitle.textContent = "УРОВЕНЬ ПРОЙДЕН";
  if (ui.towerOverlaySubtitle) ui.towerOverlaySubtitle.textContent = "Башня разобрана · Уровень " + completedLevel + " завершён";
  if (ui.towerCompleteReward) {
    ui.towerCompleteReward.innerHTML = "Награда:<br><strong>+" + xpReward + " XP</strong><br><strong>+" + coinReward + " монет</strong><small>Переход на следующий уровень...</small>";
    ui.towerCompleteReward.classList.remove("hidden");
  }
  towerTransitionTimeoutId = window.setTimeout(() => {
    towerTransitionTimeoutId = null;
    if (selectedMode !== "tower" || gameState !== GAME_STATES.towerComplete) return;
    startTowerLevel(completedLevel + 1);
  }, 1600);
}

function clearTowerTransitionTimeout() {
  if (towerTransitionTimeoutId !== null) {
    window.clearTimeout(towerTransitionTimeoutId);
    towerTransitionTimeoutId = null;
  }
}

function clearTowerTransition() {
  clearTowerTransitionTimeout();
  towerTransitionInProgress = false;
}

function showTowerResumeDialog() {
  if (!ui.towerResumeOverlay) return;
  const progress = PlayerProfile.towerProgress;
  if (ui.towerResumeProgress) {
    ui.towerResumeProgress.textContent = "Пройдено уровней: " + progress.lastCompletedLevel;
  }
  const continueButton = document.getElementById("towerContinueButton");
  if (continueButton) continueButton.textContent = "Продолжить с уровня " + progress.maxUnlockedLevel;
  ui.towerResumeOverlay.classList.remove("hidden");
  ui.towerResumeOverlay.setAttribute("aria-hidden", "false");
}

function closeTowerResumeDialog() {
  ui.towerResumeOverlay?.classList.add("hidden");
  ui.towerResumeOverlay?.setAttribute("aria-hidden", "true");
}

function chooseTowerStartLevel(levelToStart) {
  requestedTowerStartLevel = Math.max(1, Math.floor(Number(levelToStart) || 1));
  closeTowerResumeDialog();
  startGame();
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
  return assignTowerVariantsToPiece({
    type,
    matrix,
    color: COLORS[type],
    x: Math.floor((COLS - matrix[0].length) / 2),
    y: 0
  });
}

function assignTowerVariantsToPiece(piece) {
  if (!piece || selectedMode !== "tower") return piece;
  piece.towerVariants = piece.matrix.map((row) => row.map((cell) => (
    cell ? getRandomTowerBlockVariant() : null
  )));
  return piece;
}

function getStableTowerPreviewVariant(pieceType, row, column) {
  const text = String(pieceType || "tower") + "-" + row + "-" + column;
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
  }
  return TOWER_BLOCK_VARIANTS[hash % TOWER_BLOCK_VARIANTS.length];
}

function getTowerVariantForPieceBlock(piece, row, column) {
  return piece?.towerVariants?.[row]?.[column]
    || getStableTowerPreviewVariant(piece?.type, row, column);
}

function restorePiece(savedPiece) {
  if (!savedPiece || !COLORS[savedPiece.type]) {
    return null;
  }

  const piece = {
    type: savedPiece.type,
    matrix: cloneMatrix(savedPiece.matrix || TETROMINOES[savedPiece.type]),
    color: COLORS[savedPiece.type],
    x: savedPiece.x,
    y: savedPiece.y,
    towerVariants: Array.isArray(savedPiece.towerVariants)
      ? savedPiece.towerVariants.map((row) => Array.isArray(row) ? row.slice() : [])
      : null
  };
  return piece.towerVariants || selectedMode !== "tower" ? piece : assignTowerVariantsToPiece(piece);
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
      if (Array.isArray(currentPiece.towerVariants)) {
        currentPiece.towerVariants = rotateMatrix(currentPiece.towerVariants);
      }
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

function createHardDropTrail(piece, endY, gameInstance = null) {
  const cells = [];
  piece.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (cell) {
        cells.push({ x: piece.x + x, startY: piece.y + y, endY: endY + y });
      }
    });
  });

  const settings = getDropTrailSettings(gameInstance?.mode || selectedMode);
  const trail = {
    elapsed: 0,
    startedAt: performance.now(),
    duration: settings.duration,
    settings,
    cells
  };
  if (gameInstance) {
    gameInstance.hardDropTrail = trail;
    return trail;
  }
  hardDropTrail = trail;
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
        board[boardY][boardX] = selectedMode === "tower"
          ? {
              type: "tower",
              material: "gold_black",
              variant: getTowerVariantForPieceBlock(currentPiece, y, x)
            }
          : currentPiece.color;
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

  if (selectedMode === "tower" && towerLevelCompleted) {
    return;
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
  const previousLevel = level;
  let beatRecord = false;
  let bonusScore = 0;

  comboStreak += 1;
  bestCombo = Math.max(bestCombo, comboStreak);
  lines += cleared;
  score += lineScore;

  rewardMessages.push(createBonusMessage(null, lineScore, getLineClearBonusType(cleared)));

  if (cleared === 4) {
    tetrisCount += 1;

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
    rewardMessages.push(createBonusMessage(null, comboScore, getComboBonusType(comboStreak), comboStreak));
  }

  if (isPerfectClear()) {
    perfectClearCount += 1;
    const perfectClearScore = PERFECT_CLEAR_BONUS_POINTS * level;
    bonusScore += perfectClearScore;
    rewardMessages.push(createBonusMessage(null, perfectClearScore, "perfectClear"));
  }

  score += bonusScore;
  beatRecord = score > highScore;
  updateLevel();

  if (level > previousLevel) {
    rewardMessages.push(createBonusMessage(null, 0, "levelUp", 0, "LEVEL " + level));
  }

  if (beatRecord && !newRecordBonusShown) {
    newRecordBonusShown = true;
    newHighScoreReached = true;
    rewardMessages.push(createBonusMessage(null, 0, "newRecord", 0, "BEST SCORE"));
  }

  updateScore();
  updateTowerProgress(cleared);

  addBonusMessages(rewardMessages);
}

function getLineClearBonusType(linesCleared) {
  if (linesCleared >= 4) return "tetris";
  if (linesCleared === 3) return "tripleLine";
  if (linesCleared === 2) return "doubleLine";
  return "lineClear";
}

function getComboBonusType(comboCount) {
  if (comboCount >= 8) return "comboLegendary";
  if (comboCount >= 5) return "comboBig";
  if (comboCount >= 3) return "comboMedium";
  return "comboSmall";
}

function isComboBonusType(type) {
  return type === "combo" || String(type || "").startsWith("combo");
}

function createBonusMessage(title, points = 0, type = null, combo = 0, valueText = "") {
  const visualType = type || getBonusTypeFromTitle(title);
  const comboValue = combo || getComboLevelFromTitle(title);
  const visual = getBonusVisualStyle(visualType, comboValue);

  return {
    title: title || visual.label,
    points,
    type: visualType,
    combo: comboValue,
    comboText: isComboBonusType(visualType) && comboValue > 0 ? "x" + comboValue : "",
    valueText,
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

  const incoming = messages
    .map(normalizeBonusMessage)
    .sort((a, b) => getBonusMessagePriority(b) - getBonusMessagePriority(a));
  bonusMessages = incoming.concat(bonusMessages).slice(0, MAX_BONUS_MESSAGES);
  renderBonusPanel();
}

function normalizeBonusMessage(message) {
  const type = message.type || getBonusTypeFromTitle(message.title);
  const combo = message.combo || getComboLevelFromTitle(message.title);
  const visual = getBonusVisualStyle(type, combo);

  return {
    title: message.title || visual.label,
    points: message.points || 0,
    type,
    combo,
    comboText: message.comboText || (isComboBonusType(type) && combo > 0 ? "x" + combo : ""),
    valueText: message.valueText || "",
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
    comboLegendary: 98,
    newRecord: 96,
    tetris: 90,
    comboBig: 88,
    comboMedium: 78,
    levelUp: 76,
    comboSmall: 68,
    combo: 68,
    backToBack: 70,
    tripleLine: 55,
    triple: 55,
    doubleLine: 45,
    double: 45,
    lineClear: 35,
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
    if (isComboBonusType(message.type)) {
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
    title.textContent = message.title;

    if (isComboBonusType(message.type)) {
      const comboNumber = document.createElement("span");
      comboNumber.className = "combo-number";
      comboNumber.textContent = message.comboText || "x" + (message.combo || 2);
      title.appendChild(comboNumber);
    }

    item.appendChild(title);

    const points = document.createElement("span");
    points.className = "bonus-points";
    points.textContent = message.valueText || (message.points > 0 ? "+" + message.points : "");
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
    return BONUS_EVENT_TYPES[getComboBonusType(combo)];
  }
  const aliases = { line: "lineClear", double: "doubleLine", triple: "tripleLine" };
  return BONUS_EVENT_TYPES[aliases[type] || type] || BONUS_EVENT_TYPES.lineClear;
}

function getComboVisualStyle(combo) {
  return BONUS_EVENT_TYPES[getComboBonusType(combo)];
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
  if (selectedMode === "tower") {
    level = currentTowerLevel;
    return;
  }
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
    if (!newRecordBonusShown && score > 0 && (gameState === GAME_STATES.playing || gameState === GAME_STATES.lineClearing)) {
      newRecordBonusShown = true;
      newHighScoreReached = true;
      addBonusMessages([createBonusMessage(null, 0, "newRecord", 0, "BEST SCORE")]);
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
    relax: profileNumber(savedScores.relax),
    tower: profileNumber(savedScores.tower ?? savedScores.survival)
  };
  localStorage.setItem(STORAGE_KEYS.bestScores, JSON.stringify(scores));
  return scores;
}

function saveModeBestScores() {
  localStorage.setItem(STORAGE_KEYS.bestScores, JSON.stringify({
    classic: profileNumber(modeBestScores.classic),
    relax: profileNumber(modeBestScores.relax),
    tower: profileNumber(modeBestScores.tower)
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
  updateTowerLevelUI();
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
  if (ui.mobileRelaxLivesHearts && ui.mobileRelaxLivesCount) {
    ui.mobileRelaxLivesHearts.replaceChildren(
      ...Array.from(ui.relaxLivesHearts.children, heart => heart.cloneNode(true))
    );
    ui.mobileRelaxLivesCount.textContent = ui.relaxLivesCount.textContent;
  }
  const duelHearts = document.getElementById("playerRelaxLivesHearts");
  const duelCount = document.getElementById("playerRelaxLivesCount");
  if (duelHearts && duelCount) {
    duelHearts.replaceChildren(...Array.from(ui.relaxLivesHearts.children, heart => heart.cloneNode(true)));
    duelCount.textContent = ui.relaxLivesCount.textContent;
  }
  document.querySelectorAll(".online-lives-title").forEach(label => {
    label.textContent = getText("relaxSaves");
  });
}

function updateRelaxSaveIndicator() {
  if (!ui.relaxSaveIndicator) {
    return;
  }

  const isRelax = selectedMode === "relax";
  ui.relaxSaveIndicator.classList.toggle("hidden", !isRelax);
  if (ui.mobileRelaxSaveIndicator) {
    ui.mobileRelaxSaveIndicator.classList.toggle("hidden", !isRelax);
    ui.mobileRelaxSaveIndicator.setAttribute("aria-label", getText("relaxSaves"));
  }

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
  if (selectedMode === "tower") {
    return Math.max(180, 1000 / getTowerLevelConfig(currentTowerLevel).gameSpeedMultiplier);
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

function drawBoard(gameInstance = null) {
  if (gameInstance) {
    drawGameInstance(gameInstance);
    return;
  }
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
    drawTowerIntroBlocks(ctx);
    drawGhostPiece();

    if (currentPiece) {
      drawPiece(currentPiece);
    }
  }

  drawDustParticles();
  ctx.restore();
}

function drawGameInstance(gameInstance) {
  const renderContext = gameInstance.ctx;
  const renderCanvas = gameInstance.canvas;
  if (!renderContext || !renderCanvas) {
    return;
  }

  const cellSize = renderCanvas.width / COLS;
  const now = performance.now();
  const shake = getGameInstanceShakeOffset(gameInstance, now);
  renderContext.clearRect(0, 0, renderCanvas.width, renderCanvas.height);
  renderContext.fillStyle = selectedMode === "relax" ? "#061817" : "#0b0e15";
  renderContext.fillRect(0, 0, renderCanvas.width, renderCanvas.height);
  renderContext.save();
  renderContext.translate(shake.x, shake.y);

  if (settings.showGrid) {
    drawGrid(renderContext, renderCanvas.width, renderCanvas.height, cellSize);
  }

  drawInstanceHardDropTrail(gameInstance, now, cellSize);
  const lineEffect = gameInstance.lineClearEffect;
  if (lineEffect && now - lineEffect.startedAt < lineEffect.duration) {
    drawInstanceLineClearEffect(gameInstance, lineEffect, now, cellSize);
  } else {
    gameInstance.lineClearEffect = null;
    drawBoardCells(gameInstance.board || [], renderContext, cellSize, gameInstance.mode || selectedMode);
  }

  if (!gameInstance.isGameOver && gameInstance.currentPiece) {
    drawGhostPiece(gameInstance);
    drawPiece(gameInstance.currentPiece, renderContext, cellSize, "active", gameInstance.mode || selectedMode);
  }

  drawInstanceLandingEffect(gameInstance, now, cellSize);
  drawInstanceParticles(gameInstance, now);
  renderContext.restore();
}

function drawInstanceHardDropTrail(gameInstance, now, cellSize) {
  const trail = gameInstance.hardDropTrail;
  if (!trail) {
    return;
  }
  const elapsed = now - trail.startedAt;
  if (elapsed >= trail.duration) {
    gameInstance.hardDropTrail = null;
    return;
  }
  const progress = clamp(elapsed / trail.duration, 0, 1);
  const alpha = trail.settings.alpha * Math.pow(1 - progress, 1.8);
  const renderContext = gameInstance.ctx;
  renderContext.save();
  renderContext.globalAlpha = alpha;
  renderContext.globalCompositeOperation = trail.settings.composite || "screen";
  trail.cells.forEach((cell) => {
    const x = cell.x * cellSize + cellSize * 0.28;
    const y = Math.max(0, cell.startY * cellSize + cellSize * 0.45);
    const bottom = Math.min(gameInstance.canvas.height, (cell.endY + 1) * cellSize - cellSize * 0.22);
    const height = Math.max(cellSize * 0.4, bottom - y);
    const gradient = renderContext.createLinearGradient(x, y, x, y + height);
    trail.settings.colors.forEach((color, index) => {
      gradient.addColorStop(index / Math.max(1, trail.settings.colors.length - 1), color);
    });
    renderContext.fillStyle = gradient;
    renderContext.shadowColor = trail.settings.glow;
    renderContext.shadowBlur = 8;
    renderContext.fillRect(x, y, cellSize * trail.settings.widthFactor, height);
  });
  renderContext.restore();
}

function createPieceLandingEffect(gameInstance, piece) {
  if (!gameInstance || !piece) {
    return;
  }
  const cells = [];
  piece.matrix.forEach((row, y) => row.forEach((filled, x) => {
    if (filled && piece.y + y >= 0) {
      cells.push({ x: piece.x + x, y: piece.y + y });
    }
  }));
  gameInstance.landingEffect = {
    cells,
    startedAt: performance.now(),
    duration: 190
  };
  gameInstance.shake = {
    startedAt: performance.now(),
    duration: 120,
    intensity: selectedMode === "relax" ? 1.6 : 2.5
  };
}

function createInstanceLineClearEffect(gameInstance, preBoard, postBoard, clearedRows) {
  if (!gameInstance || !clearedRows.length) {
    return;
  }
  const startedAt = performance.now();
  const effectSettings = getLineBreakEffectSettings(gameInstance.mode || selectedMode);
  const cellSize = gameInstance.canvas.width / COLS;
  const particles = [];
  clearedRows.forEach((rowY) => {
    for (let index = 0; index < 34; index += 1) {
      particles.push({
        x: Math.random() * gameInstance.canvas.width,
        y: rowY * cellSize + Math.random() * cellSize,
        vx: (Math.random() - 0.5) * 90,
        vy: -20 - Math.random() * 70,
        size: 1.5 + Math.random() * 3.5,
        color: effectSettings.colors[index % effectSettings.colors.length],
        startedAt,
        duration: 360 + Math.random() * 180
      });
    }
  });
  gameInstance.lineClearEffect = {
    preBoard: preBoard.map((row) => row.slice()),
    postBoard: postBoard.map((row) => row.slice()),
    clearedRows: clearedRows.slice(),
    startedAt,
    duration: LINE_CLEAR_DURATION,
    effectSettings
  };
  gameInstance.particles.push(...particles);
  gameInstance.shake = {
    startedAt,
    duration: effectSettings.shakeDuration,
    intensity: effectSettings.shakeIntensity * 0.72
  };
}

function drawInstanceLineClearEffect(gameInstance, effect, now, cellSize) {
  const renderContext = gameInstance.ctx;
  const elapsed = now - effect.startedAt;
  const progress = clamp(elapsed / effect.duration, 0, 1);
  const source = progress < 0.62 ? effect.preBoard : effect.postBoard;
  drawBoardCells(source, renderContext, cellSize, gameInstance.mode || selectedMode);
  const pulse = Math.sin(clamp(elapsed / 210, 0, 1) * Math.PI);
  if (pulse > 0) {
    renderContext.save();
    renderContext.globalAlpha = effect.effectSettings.flashAlpha * pulse;
    renderContext.fillStyle = effect.effectSettings.glow;
    renderContext.shadowColor = effect.effectSettings.glow;
    renderContext.shadowBlur = 12;
    effect.clearedRows.forEach((rowY) => {
      renderContext.fillRect(1, rowY * cellSize + 1, gameInstance.canvas.width - 2, cellSize - 2);
    });
    renderContext.restore();
  }
}

function drawInstanceLandingEffect(gameInstance, now, cellSize) {
  const effect = gameInstance.landingEffect;
  if (!effect) {
    return;
  }
  const progress = (now - effect.startedAt) / effect.duration;
  if (progress >= 1) {
    gameInstance.landingEffect = null;
    return;
  }
  const renderContext = gameInstance.ctx;
  renderContext.save();
  renderContext.globalAlpha = (1 - progress) * 0.62;
  renderContext.strokeStyle = selectedMode === "relax" ? "#99f6e4" : "#e0faff";
  renderContext.lineWidth = Math.max(1, cellSize * 0.055);
  effect.cells.forEach((cell) => {
    const inset = progress * cellSize * 0.22;
    renderContext.strokeRect(cell.x * cellSize + inset, cell.y * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);
  });
  renderContext.restore();
}

function drawInstanceParticles(gameInstance, now) {
  const renderContext = gameInstance.ctx;
  gameInstance.particles = (gameInstance.particles || []).filter((particle) => now - particle.startedAt < particle.duration);
  renderContext.save();
  gameInstance.particles.forEach((particle) => {
    const elapsed = (now - particle.startedAt) / 1000;
    const progress = clamp((now - particle.startedAt) / particle.duration, 0, 1);
    renderContext.globalAlpha = (1 - progress) * 0.8;
    renderContext.fillStyle = particle.color;
    renderContext.shadowColor = particle.color;
    renderContext.shadowBlur = 4;
    renderContext.fillRect(
      particle.x + particle.vx * elapsed,
      particle.y + particle.vy * elapsed + 110 * elapsed * elapsed,
      particle.size,
      particle.size
    );
  });
  renderContext.restore();
}

function getGameInstanceShakeOffset(gameInstance, now) {
  const shake = gameInstance.shake;
  if (!shake) {
    return { x: 0, y: 0 };
  }
  const progress = (now - shake.startedAt) / shake.duration;
  if (progress >= 1) {
    gameInstance.shake = null;
    return { x: 0, y: 0 };
  }
  const strength = shake.intensity * (1 - progress);
  return {
    x: (Math.random() - 0.5) * strength * 2,
    y: (Math.random() - 0.5) * strength * 2
  };
}

function drawHardDropTrail() {
  if (!hardDropTrail) {
    return;
  }

  const progress = clamp(hardDropTrail.elapsed / hardDropTrail.duration, 0, 1);
  const alpha = hardDropTrail.settings.alpha * Math.pow(1 - progress, 1.8);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = hardDropTrail.settings.composite || "screen";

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
    ctx.shadowColor = hardDropTrail.settings.glow;
    ctx.shadowBlur = 8;
    ctx.fillRect(x, y, BLOCK_SIZE * hardDropTrail.settings.widthFactor, height);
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

function drawBoardCells(sourceBoard, renderContext = ctx, cellSize = BLOCK_SIZE, mode = selectedMode) {
  sourceBoard.forEach((row, y) => {
    row.forEach((color, x) => {
      if (color) {
        drawBlock(renderContext, x, y, cellSize, color, 1, "settled", mode, getStableTowerPreviewVariant(color?.type || color, y, x));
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

function drawGrid(renderContext = ctx, width = canvas.width, height = canvas.height, cellSize = BLOCK_SIZE) {
  renderContext.strokeStyle = selectedMode === "relax" ? "rgba(94, 234, 212, 0.16)" : "#242a3a";
  renderContext.lineWidth = 1;

  for (let x = 0; x <= COLS; x += 1) {
    renderContext.beginPath();
    renderContext.moveTo(x * cellSize, 0);
    renderContext.lineTo(x * cellSize, height);
    renderContext.stroke();
  }

  for (let y = 0; y <= ROWS; y += 1) {
    renderContext.beginPath();
    renderContext.moveTo(0, y * cellSize);
    renderContext.lineTo(width, y * cellSize);
    renderContext.stroke();
  }
}

function drawPiece(piece, renderContext = ctx, cellSize = BLOCK_SIZE, variant = "active", mode = selectedMode) {
  piece.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) {
        return;
      }

      const boardY = piece.y + y;
      if (boardY >= 0) {
        drawBlock(renderContext, piece.x + x, boardY, cellSize, piece.color, 1, variant, mode, getTowerVariantForPieceBlock(piece, y, x));
      }
    });
  });
}

function drawGhostPiece(gameInstance = null) {
  const piece = gameInstance ? gameInstance.currentPiece : currentPiece;
  const isOver = gameInstance ? gameInstance.isGameOver : gameState === GAME_STATES.gameOver;
  if (!settings.ghostPiece || !piece || isOver) {
    return;
  }

  const ghost = gameInstance ? getGameInstanceGhostPiece(gameInstance) : getGhostPiece();
  if (!ghost || ghost.y === piece.y) {
    return;
  }

  const renderContext = gameInstance ? gameInstance.ctx : ctx;
  const cellSize = gameInstance ? gameInstance.canvas.width / COLS : BLOCK_SIZE;
  const mode = gameInstance?.mode || selectedMode;

  ghost.matrix.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (!cell) {
        return;
      }

      const boardY = ghost.y + y;
      if (boardY >= 0) {
        drawBlock(renderContext, ghost.x + x, boardY, cellSize, ghost.color, 0.28, "ghost", mode, getTowerVariantForPieceBlock(piece, y, x));
      }
    });
  });
}

function getGameInstanceGhostPiece(gameInstance) {
  const piece = gameInstance.currentPiece;
  if (!piece) {
    return null;
  }
  const ghost = {
    matrix: piece.matrix.map((row) => row.slice()),
    color: piece.color,
    type: piece.type,
    towerVariants: Array.isArray(piece.towerVariants) ? piece.towerVariants.map((row) => row.slice()) : null,
    x: piece.x,
    y: piece.y
  };
  while (!checkGameInstanceCollision(gameInstance.board, ghost, 0, 1)) {
    ghost.y += 1;
  }
  return ghost;
}

function checkGameInstanceCollision(instanceBoard, piece, offsetX, offsetY) {
  for (let y = 0; y < piece.matrix.length; y += 1) {
    for (let x = 0; x < piece.matrix[y].length; x += 1) {
      if (!piece.matrix[y][x]) {
        continue;
      }
      const boardX = piece.x + x + offsetX;
      const boardY = piece.y + y + offsetY;
      if (boardX < 0 || boardX >= COLS || boardY >= ROWS) {
        return true;
      }
      if (boardY >= 0 && instanceBoard[boardY]?.[boardX]) {
        return true;
      }
    }
  }
  return false;
}

function drawBlock(context, x, y, size, color, alpha = 1, variant = "settled", mode = selectedMode, towerVariant = null) {
  drawBlockPixels(context, x * size, y * size, size, color, alpha, { variant, mode, towerVariant });
}

function drawBlockPixels(context, px, py, size, color, alpha = 1, options = {}) {
  const variant = options.variant || "settled";
  const mode = options.mode || selectedMode;
  const spriteSkin = getActiveBlockSkin(mode);
  const spriteAlpha = variant === "ghost" ? Math.min(alpha, 0.28) : variant === "active" ? alpha : variant === "preview" ? alpha * 0.96 : alpha * 0.9;
  if (drawSpriteBlock(context, px, py, size, spriteSkin, {
    alpha: spriteAlpha,
    glow: variant === "active" || variant === "preview",
    glowColor: BLOCK_SPRITE_GLOWS[spriteSkin]
  })) {
    return;
  }
  if (mode === "tower" || (color && typeof color === "object" && color.type === "tower")) {
    const towerVariant = color?.variant || options.towerVariant || "gold";
    drawTowerBlockPixels(context, px, py, size, towerVariant, alpha, variant);
    return;
  }
  const palette = mode === "relax" ? getRelaxGlassPalette(color) : getBlockPalette(color);

  if (variant === "ghost") {
    drawGhostBlockPixels(context, px, py, size, palette, alpha);
    return;
  }

  if (mode === "relax") {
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

function drawTowerYellowBlackBlock(context, x, y, size, towerVariant = "gold", alpha = 1, renderVariant = "settled") {
  drawTowerBlockPixels(context, x, y, size, towerVariant, alpha, renderVariant);
}

function drawTowerBlockPixels(context, x, y, size, towerVariant = "gold", alpha = 1, renderVariant = "settled") {
  const palette = TOWER_BLOCK_PALETTES[towerVariant] || TOWER_BLOCK_PALETTES.gold;
  const gap = Math.max(1, size * 0.05);
  const radius = Math.max(3, size * 0.1);
  const bx = x + gap;
  const by = y + gap;
  const bs = size - gap * 2;
  const isActive = renderVariant === "active";
  const isPreview = renderVariant === "preview";
  const isGhost = renderVariant === "ghost";

  if (isGhost) {
    context.save();
    context.globalAlpha = Math.min(alpha, 0.24);
    context.strokeStyle = palette.edge;
    context.lineWidth = Math.max(1.4, size * 0.055);
    context.setLineDash([Math.max(3, size * 0.18), Math.max(2, size * 0.1)]);
    drawRoundedRect(context, bx, by, bs, bs, radius);
    context.stroke();
    context.globalAlpha = Math.min(alpha * 0.16, 0.045);
    context.fillStyle = palette.main;
    context.fill();
    context.restore();
    return;
  }

  // Keep the material color stable when a piece locks. Settled blocks are
  // distinguished mostly by their softer glow, not by a large opacity jump.
  const visualAlpha = alpha * (isActive ? 1 : isPreview ? 0.94 : 0.91);
  const glowStrength = isActive ? 0.34 : isPreview ? 0.16 : 0.1;

  context.save();
  context.globalAlpha = visualAlpha;
  context.shadowColor = palette.glow;
  context.shadowBlur = size * glowStrength;
  const base = context.createLinearGradient(bx, by, bx, by + bs);
  base.addColorStop(0, palette.light);
  base.addColorStop(0.2, palette.main);
  base.addColorStop(0.58, palette.mid);
  base.addColorStop(1, palette.dark);
  drawRoundedRect(context, bx, by, bs, bs, radius);
  context.fillStyle = base;
  context.fill();
  context.shadowBlur = 0;

  context.save();
  drawRoundedRect(context, bx, by, bs, bs, radius);
  context.clip();
  const diagonal = context.createLinearGradient(bx, by, bx + bs, by + bs);
  diagonal.addColorStop(0, "rgba(255,255,255,0.32)");
  diagonal.addColorStop(0.38, isActive ? "rgba(255,226,103,0.28)" : "rgba(255,226,103,0.14)");
  diagonal.addColorStop(1, "rgba(255,226,103,0)");
  context.fillStyle = diagonal;
  context.beginPath();
  context.moveTo(bx, by);
  context.lineTo(bx + bs, by);
  context.lineTo(bx + bs * 0.58, by + bs);
  context.lineTo(bx, by + bs);
  context.closePath();
  context.fill();

  const lowerMetal = context.createLinearGradient(bx, by + bs * 0.48, bx, by + bs);
  lowerMetal.addColorStop(0, "rgba(0,0,0,0)");
  lowerMetal.addColorStop(0.55, "rgba(0,0,0,0.34)");
  lowerMetal.addColorStop(1, "rgba(0,0,0,0.64)");
  context.fillStyle = lowerMetal;
  context.fillRect(bx, by + bs * 0.45, bs, bs * 0.55);
  context.restore();

  const highlight = context.createLinearGradient(bx, by, bx, by + bs * 0.35);
  highlight.addColorStop(0, isActive ? "rgba(255,255,255,0.52)" : "rgba(255,255,255,0.24)");
  highlight.addColorStop(1, "rgba(255,255,255,0)");
  drawRoundedRect(context, bx + size * 0.1, by + size * 0.08, bs - size * 0.2, bs * 0.2, radius * 0.55);
  context.fillStyle = highlight;
  context.fill();

  drawRoundedRect(context, bx, by, bs, bs, radius);
  context.lineWidth = Math.max(1, size * 0.045);
  context.strokeStyle = palette.edge;
  context.stroke();
  drawRoundedRect(context, bx + size * 0.08, by + size * 0.08, bs - size * 0.16, bs - size * 0.16, radius * 0.55);
  context.lineWidth = Math.max(1, size * 0.018);
  context.strokeStyle = "rgba(255,247,173,0.25)";
  context.stroke();
  context.restore();
}

function drawTowerBlockVariantDetails(context, bx, by, bs, size, variant) {
  const lineWidth = Math.max(1, size * 0.025);
  context.save();
  context.lineCap = "round";

  if (variant === "stripe") {
    context.strokeStyle = "rgba(5,6,10,0.55)";
    context.lineWidth = Math.max(1, size * 0.055);
    for (let index = 0; index < 3; index += 1) {
      const sx = bx + bs * (0.38 + index * 0.15);
      context.beginPath();
      context.moveTo(sx, by + bs * 0.62);
      context.lineTo(sx + bs * 0.16, by + bs * 0.38);
      context.stroke();
    }
  } else if (variant === "panel") {
    context.strokeStyle = "rgba(255,230,80,0.42)";
    context.lineWidth = lineWidth;
    context.beginPath();
    context.moveTo(bx + bs * 0.18, by + bs * 0.7);
    context.lineTo(bx + bs * 0.55, by + bs * 0.7);
    context.lineTo(bx + bs * 0.78, by + bs * 0.52);
    context.stroke();
    context.fillStyle = "rgba(255,230,80,0.65)";
    drawRoundedRect(context, bx + bs * 0.18, by + bs * 0.46, bs * 0.18, bs * 0.04, 2);
    context.fill();
  } else if (variant === "frame") {
    context.strokeStyle = "rgba(5,6,10,0.52)";
    context.lineWidth = Math.max(1, size * 0.04);
    drawRoundedRect(context, bx + bs * 0.16, by + bs * 0.16, bs * 0.68, bs * 0.68, Math.max(2, size * 0.06));
    context.stroke();
  } else if (variant === "diagonal") {
    context.beginPath();
    context.moveTo(bx + bs * 0.12, by + bs * 0.88);
    context.lineTo(bx + bs * 0.88, by + bs * 0.12);
    context.strokeStyle = "rgba(255,247,173,0.35)";
    context.lineWidth = lineWidth;
    context.stroke();
  } else if (variant === "grid") {
    context.strokeStyle = "rgba(255,230,80,0.2)";
    context.lineWidth = 1;
    for (let index = 1; index < 4; index += 1) {
      const gx = bx + bs * index / 4;
      const gy = by + bs * index / 4;
      context.beginPath();
      context.moveTo(gx, by + bs * 0.1);
      context.lineTo(gx, by + bs * 0.9);
      context.moveTo(bx + bs * 0.1, gy);
      context.lineTo(bx + bs * 0.9, gy);
      context.stroke();
    }
  } else if (variant === "core") {
    const core = context.createLinearGradient(bx, by + bs * 0.25, bx, by + bs * 0.72);
    core.addColorStop(0, "#fff7ad");
    core.addColorStop(1, "#facc15");
    context.shadowColor = "rgba(255,230,80,0.8)";
    context.shadowBlur = size * 0.15;
    context.fillStyle = core;
    drawRoundedRect(context, bx + bs * 0.7, by + bs * 0.28, bs * 0.12, bs * 0.42, Math.max(2, size * 0.04));
    context.fill();
  } else if (variant === "corner") {
    context.strokeStyle = "rgba(255,247,173,0.34)";
    context.lineWidth = lineWidth;
    context.beginPath();
    context.moveTo(bx + bs * 0.16, by + bs * 0.36);
    context.lineTo(bx + bs * 0.16, by + bs * 0.16);
    context.lineTo(bx + bs * 0.36, by + bs * 0.16);
    context.moveTo(bx + bs * 0.64, by + bs * 0.84);
    context.lineTo(bx + bs * 0.84, by + bs * 0.84);
    context.lineTo(bx + bs * 0.84, by + bs * 0.64);
    context.stroke();
  }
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
      drawBlockPixels(context, px, py, size, type, 0.9, {
        variant: "preview",
        mode: selectedMode,
        towerVariant: getStableTowerPreviewVariant(type, y, x)
      });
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

function renderModeStartOverlay(value) {
  ui.overlay.dataset.state = "mode-start";
  ui.overlay.classList.remove("is-go");
  ui.overlayTitle.textContent = getSelectedModeText().toUpperCase();
  ui.overlayDetails.innerHTML =
    "<p class='mode-start-description'>" + getModeStartDescription() + "</p>" +
    "<p class='mode-start-count'><strong>" + value + "</strong></p>";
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
  if (selectedMode === "tower") {
    ui.overlayActions.appendChild(createOverlayButton("Начать с предыдущего уровня", restartFromLastCompletedTowerLevel, { variant: "primary", icon: "icon-restart" }));
  } else {
    ui.overlayActions.appendChild(createOverlayButton(getText("restart"), restartGame, { variant: "primary", icon: "icon-restart" }));
  }
  ui.overlayActions.appendChild(createOverlayButton(getText("mainMenu"), goToMainMenu, { icon: "icon-modes" }));
  ui.overlay.classList.remove("hidden");
  animateGameOverRewards();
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
  const towerProgressLine = selectedMode === "tower"
    ? "<p><span>Достигнут уровень</span><strong>" + currentTowerLevel + "</strong></p>" +
      "<p><span>Последний пройденный</span><strong>" + PlayerProfile.towerProgress.lastCompletedLevel + "</strong></p>"
    : "";
  const achievementsSection = lastGameAchievements.length > 0
    ? "<section class='game-over-section game-over-achievements'><h3>НОВЫЕ ДОСТИЖЕНИЯ</h3><div class='game-over-achievement-list'>" +
      lastGameAchievements.map(achievement =>
        "<p><span class='game-over-achievement-icon'>" + achievement.icon + "</span><strong>" + achievement.title + "</strong></p>"
      ).join("") +
      "</div></section>"
    : "";

  return "<div class='game-over-report'>" +
    recordLine +
    "<p class='game-over-mode'><span>" + getProfileText("gameMode") + "</span><strong>" + getSelectedModeText() + "</strong></p>" +
    "<section class='game-over-section'><h3>" + getProfileText("matchStats") + "</h3><div class='game-over-list'>" +
      "<p><span>" + getText("score") + "</span><strong>" + score + "</strong></p>" +
      "<p><span>" + getText("lines") + "</span><strong>" + lines + "</strong></p>" +
      "<p><span>" + getText("level") + "</span><strong>" + level + "</strong></p>" +
      towerProgressLine +
      "<p><span>" + getText("piecesPlaced") + "</span><strong>" + piecesPlaced + "</strong></p>" +
      "<p><span>" + getText("playTime") + "</span><strong>" + formatPlayTime(getCurrentPlayTimeMs()) + "</strong></p>" +
      "<p><span>" + getText("bestCombo") + "</span><strong>x" + bestCombo + "</strong></p>" +
      "<p><span>" + getProfileText("tetris") + "</span><strong>" + tetrisCount + "</strong></p>" +
      "<p><span>" + getProfileText("largeClears") + "</span><strong>" + perfectClearCount + "</strong></p>" +
      relaxSaveLine +
    "</div></section>" +
    "<section class='game-over-section game-over-rewards'><h3>" + getProfileText("rewards") + "</h3><div class='game-over-list'>" +
      "<p class='game-over-xp'><span>" + getProfileText("xpGained") + "</span><strong class='game-over-reward-count' data-target='" + lastGameXpGain + "' data-prefix='+' data-suffix=' XP'>+" + lastGameXpGain + " XP</strong></p>" +
      "<p class='game-over-coins'><span>" + getProfileText("coinsGained") + "</span><strong class='game-over-reward-count' data-target='" + lastGameCoinsGain + "' data-prefix='+' data-suffix=''>+" + lastGameCoinsGain + "</strong></p>" +
      "<p class='game-over-tasks'><span>" + getProfileText("tasksCompleted") + "</span><strong>" + lastGameCompletedTasksCount + " / " + lastGameTotalTasksCount + "</strong></p>" +
      taskRewardLine +
    "</div></section>" +
    "<section class='game-over-section game-over-profile-progress'><h3>" + getProfileText("profileProgress") + "</h3><div class='game-over-list'>" +
      "<p><span>" + getProfileText("playerLevel") + "</span><strong>" + playerLevel + "</strong></p>" +
      "<p><span>Ранг</span><strong>" + getPlayerRank(after.level).title + "</strong></p>" +
      "<p><span>" + getProfileText("xpProgress") + "</span><strong>" + beforeXp + " <b aria-hidden='true'>→</b> " + afterXp + "</strong></p>" +
    "</div></section>" + achievementsSection +
  "</div>";
}

function animateGameOverRewards() {
  const token = ++gameOverRewardAnimationToken;
  const values = ui.overlayDetails.querySelectorAll(".game-over-reward-count");
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;

  values.forEach((element, index) => {
    const target = Math.max(0, Number(element.dataset.target) || 0);
    const prefix = element.dataset.prefix || "";
    const suffix = element.dataset.suffix || "";
    if (reduceMotion || target === 0) {
      element.textContent = prefix + target + suffix;
      return;
    }

    element.textContent = prefix + "0" + suffix;
    const delay = 180 + index * 180;
    window.setTimeout(() => {
      if (token !== gameOverRewardAnimationToken) return;
      const startedAt = performance.now();
      const duration = 780;
      const updateValue = now => {
        if (token !== gameOverRewardAnimationToken) return;
        const progress = clamp((now - startedAt) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = prefix + Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(updateValue);
      };
      requestAnimationFrame(updateValue);
    }, delay);
  });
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
  gameOverRewardAnimationToken += 1;
  ui.overlay.classList.add("hidden");
  ui.overlay.classList.remove("is-go");
  ui.overlay.removeAttribute("data-state");
  ui.overlayActions.innerHTML = "";
}

function restartFromLastCompletedTowerLevel() {
  const lastCompleted = Math.max(0, PlayerProfile.towerProgress.lastCompletedLevel);
  requestedTowerStartLevel = Math.max(1, Math.min(Math.max(1, currentTowerLevel - 1), lastCompleted || 1));
  hideOverlay();
  startGame();
}

function gameOver() {
  if (gameState === GAME_STATES.gameOver) {
    return;
  }

  if (window.VoxelOnline?.handleLocalGameOver?.()) {
    return;
  }

  applyActiveModeTheme();
  clearTowerTransition();
  clearResumeCountdown();
  stopPlayTimer();
  newHighScoreReached = newHighScoreReached || score > highScore;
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
    lastGameAchievements = matchRewards.unlockedAchievements || [];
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
  currentPiece = null;
  gameState = GAME_STATES.gameOver;
  clearHeldKeys();
  AudioManager.stopGameplayPlaylistAndReturnToMenu();
  showScreen(GAME_STATES.gameOver);
  renderGameOverOverlay();
  showTaskCompletedToasts(lastNewlyCompletedTasks);
  updateMenuUI();
}

function saveGame() {
  if (window.VoxelOnline?.isMatchActive?.()) {
    return;
  }

  if (!currentPiece || gameState === GAME_STATES.gameOver) {
    return;
  }

  const savedGame = {
    board,
    currentPiece: {
      type: currentPiece.type,
      matrix: currentPiece.matrix,
      x: currentPiece.x,
      y: currentPiece.y,
      towerVariants: currentPiece.towerVariants || null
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
    currentTowerLevel,
    currentTowerLevelLines,
    towerLevelTargetLines,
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
    clearAchievementToasts();
    isGameResultSaved = false;
    lastGameXpGain = 0;
    lastGameCoinsGain = 0;
    lastGameTaskRewardXp = 0;
    lastGameCompletedTasksCount = 0;
    lastGameTotalTasksCount = PlayerProfile.dailyTasks.length || 6;
    lastNewlyCompletedTasks = [];
    lastGameAchievements = [];
    lastGameProfileBefore = null;
    lastGameProfileAfter = null;
    selectedMode = normalizeMode(saved.selectedMode);
    relaxSavesRemaining = selectedMode === "relax"
      ? clamp(profileNumber(saved.relaxSavesRemaining, RELAX_MAX_SAVES), 0, RELAX_MAX_SAVES)
      : 0;
    relaxSavesUsed = selectedMode === "relax"
      ? clamp(profileNumber(saved.relaxSavesUsed), 0, RELAX_MAX_SAVES)
      : 0;
    currentTowerLevel = selectedMode === "tower" ? Math.max(1, profileNumber(saved.currentTowerLevel, 1)) : 1;
    currentTowerLevelLines = selectedMode === "tower" ? profileNumber(saved.currentTowerLevelLines) : 0;
    towerLevelTargetLines = selectedMode === "tower"
      ? Math.max(1, profileNumber(saved.towerLevelTargetLines, getTowerLevelConfig(currentTowerLevel).targetLines))
      : 3;
    towerLevelCompleted = false;
    isTowerIntroPlaying = false;
    towerIntroFinishing = false;
    towerIntroBlocks = [];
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
    updateTowerLevelUI();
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
  } else if (gameState === GAME_STATES.towerIntro) {
    updateTowerIntro(deltaTime);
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
  if (isCoinRewardModalOpen()) {
    if (event.code === "Escape") {
      event.preventDefault();
      closeCoinRewardModal();
    }
    return;
  }

  if (isShopOpen()) {
    if (event.code === "Escape") {
      event.preventDefault();
      closeShop();
    }
    return;
  }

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
  if (selectedMode === "tower" && (isTowerIntroPlaying || towerTransitionInProgress || towerLevelCompleted)) {
    return;
  }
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
