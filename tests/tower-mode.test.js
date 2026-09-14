const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const extract = name => source.slice(source.indexOf(`function ${name}(`), source.indexOf('\nfunction ', source.indexOf(`function ${name}(`) + 1));

test('tower difficulty grows smoothly from four rows', () => {
  const context = vm.createContext({});
  vm.runInContext(extract('getTowerLevelConfig'), context);
  const expected = [
    [1, 4, 3],
    [2, 5, 4],
    [3, 6, 5],
    [4, 7, 6],
    [5, 8, 7]
  ];
  expected.forEach(([level, rows, targetLines]) => {
    const config = context.getTowerLevelConfig(level);
    assert.equal(config.rows, rows);
    assert.equal(config.targetLines, targetLines);
  });
  assert.equal(context.getTowerLevelConfig(15).rows, 12);
  assert.equal(context.getTowerLevelConfig(15).targetLines, 14);
  assert.ok(context.getTowerLevelConfig(10).gameSpeedMultiplier < context.getTowerLevelConfig(15).gameSpeedMultiplier);
});

test('first tower level only fills the bottom four rows and keeps room to play', () => {
  const context = vm.createContext({
    ROWS: 20,
    COLS: 10,
    COLORS: { O: '#facc15', L: '#f59e0b' },
    createTowerBlock: () => ({ type: 'tower', material: 'gold_black', variant: 'gold' })
  });
  vm.runInContext(
    extract('getTowerLevelConfig') + '\n' +
    extract('generateTowerBoardForLevel') + '\n' +
    extract('createBoard'),
    context
  );
  let seed = 12345;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const board = context.generateTowerBoardForLevel(1, random);
  assert.ok(board.slice(0, 16).flat().every(cell => cell === null));
  assert.ok(board.slice(16).flat().some(Boolean));
  assert.ok(board.slice(16).every(row => row.filter(cell => !cell).length >= 3));
  assert.ok(board.slice(0, 4).flat().every(cell => cell === null));
  assert.ok(board.slice(16).flat().filter(Boolean).every(cell => cell.type === 'tower' && cell.material === 'gold_black'));
});

test('tower uses a stable gold and black canvas palette', () => {
  const variantSource = source.slice(source.indexOf('const TOWER_BLOCK_VARIANTS'), source.indexOf('function getRandomTowerBlockVariant'));
  const variants = ['gold', 'amber', 'bronze', 'darkGold', 'blackGold'];
  variants.forEach(variant => assert.match(variantSource, new RegExp(`"${variant}"`)));
  assert.match(variantSource, /const TOWER_BLOCK_PALETTES/);
  assert.match(source, /function drawTowerYellowBlackBlock\(/);
  assert.match(source, /function drawTowerBlockPixels\(/);
  assert.match(source, /color\.type === "tower"/);
  const renderer = extract('drawTowerBlockPixels');
  assert.doesNotMatch(renderer, /Math\.random/);
  assert.match(renderer, /renderVariant === "active"/);
  assert.match(renderer, /renderVariant === "ghost"/);
  assert.match(renderer, /0\.91/);
});

test('tower intro normalizes every starter cell and uses the tower sprite-aware renderer', () => {
  const introUpdate = extract('updateTowerIntro');
  const introDraw = extract('drawTowerIntroBlocks');
  assert.match(introUpdate, /normalizeTowerBlock\(item\.color\)/);
  assert.match(introDraw, /drawBlockPixels\(/);
  assert.match(introDraw, /mode: "tower"/);
});

test('selecting tower only selects it while the start button opens the level choice', () => {
  const selection = extract('selectMode');
  const start = extract('startGame');
  assert.doesNotMatch(selection, /showTowerResumeDialog/);
  assert.doesNotMatch(selection, /startTowerLevel/);
  assert.match(selection, /localStorage\.setItem\(STORAGE_KEYS\.selectedMode, selectedMode\)/);
  assert.match(selection, /goToMainMenu\(\)/);
  assert.match(start, /showTowerResumeDialog\(\)/);
  assert.match(start, /startTowerLevel\(startLevel\)/);
});

test('tower completion advances automatically without action buttons', () => {
  const html = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
  assert.doesNotMatch(html, /id="towerNextLevelButton"/);
  assert.doesNotMatch(html, /id="towerMainMenuButton"/);
  const completion = extract('completeTowerLevel');
  assert.match(completion, /setTimeout/);
  assert.match(completion, /startTowerLevel\(completedLevel \+ 1\)/);
});

test('tower completion rewards once and starts the next level after the pause', () => {
  let timeoutCallback;
  let startedLevel = 0;
  let xpAwarded = 0;
  const classList = { add() {}, remove() {} };
  const context = vm.createContext({
    towerLevelCompleted: false,
    towerTransitionInProgress: false,
    towerTransitionTimeoutId: null,
    currentTowerLevel: 4,
    currentPiece: { type: 'T' },
    selectedMode: 'tower',
    gameState: 'playing',
    GAME_STATES: { towerComplete: 'towerComplete' },
    stopPlayTimer() {},
    clearHeldKeys() {},
    clearSavedGame() {},
    startTowerLevel(level) { startedLevel = level; },
    PlayerProfile: {
      towerProgress: { lastCompletedLevel: 3, maxUnlockedLevel: 4, bestLevel: 3, totalCompleted: 0 },
      coins: 0,
      save() {},
      addXp(value) { xpAwarded += value; }
    },
    ui: {
      towerLevelOverlay: { classList },
      towerOverlayTitle: { textContent: '' },
      towerOverlaySubtitle: { textContent: '' },
      towerCompleteReward: { innerHTML: '', classList }
    },
    window: { setTimeout(callback) { timeoutCallback = callback; return 7; } }
  });
  vm.runInContext(extract('completeTowerLevel'), context);
  context.completeTowerLevel();
  context.completeTowerLevel();
  assert.equal(context.PlayerProfile.coins, 10);
  assert.equal(xpAwarded, 50);
  assert.equal(context.PlayerProfile.towerProgress.lastCompletedLevel, 4);
  assert.equal(context.PlayerProfile.towerProgress.totalCompleted, 1);
  timeoutCallback();
  assert.equal(startedLevel, 5);
});

test('legacy selection migrates to available tower', () => {
  const config = source.slice(source.indexOf('const GAME_MODES ='), source.indexOf('const RELAX_MAX_SAVES'));
  const context = vm.createContext({});
  vm.runInContext(config + '\n' + extract('normalizeMode'), context);
  assert.equal(context.normalizeMode('survival'), 'tower');
  assert.equal(context.normalizeMode('survival_mode'), 'tower');
  assert.equal(context.normalizeMode('tower'), 'tower');
});

test('tower replaces survival in third card', () => {
  const html = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
  const ids = [...html.matchAll(/data-mode="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(ids, ['classic','relax','tower','speed','challenge','time','hardcore']);
});
