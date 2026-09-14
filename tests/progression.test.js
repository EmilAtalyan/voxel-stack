const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const runtime = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const markup = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
const styles = fs.readFileSync(require.resolve('../outputs/ui-cleanup.css'), 'utf8');

function extractFunction(name) {
  const start = runtime.indexOf(`function ${name}(`);
  const next = runtime.indexOf('\nfunction ', start + 1);
  return runtime.slice(start, next);
}

test('player ranks progress through all six requested titles', () => {
  const ranks = runtime.slice(runtime.indexOf('const PLAYER_RANKS'), runtime.indexOf('const MODE_START_DESCRIPTIONS'));
  const context = { profileNumber: value => Math.max(0, Math.floor(Number(value) || 0)) };
  vm.createContext(context);
  vm.runInContext(`${ranks}\n${extractFunction('getPlayerRank')}\nthis.rank = getPlayerRank;`, context);
  assert.deepEqual([1, 3, 6, 11, 21, 35].map(level => context.rank(level).title), [
    'Новичок', 'Игрок', 'Мастер блоков', 'Башенный инженер', 'Кибер-чемпион', 'Легенда Voxel'
  ]);
});

test('achievement rules unlock the requested milestones once', () => {
  const definitions = runtime.slice(runtime.indexOf('const ACHIEVEMENT_DEFINITIONS'), runtime.indexOf('const COLLECTION_CATEGORIES'));
  const unlockStart = runtime.indexOf('function getAchievementUnlocks(');
  const unlockFunction = runtime.slice(unlockStart, runtime.indexOf('\n\nconst PlayerProfile', unlockStart));
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${definitions}\n${unlockFunction}\nthis.unlocks = getAchievementUnlocks;`, context);
  const profile = {
    totalLines: 1,
    bestCombo: 5,
    totalTetrises: 1,
    towerProgress: { lastCompletedLevel: 5 },
    coins: 1000,
    achievements: {}
  };
  const unlocked = context.unlocks(profile, { beatRecord: true });
  assert.deepEqual(Array.from(unlocked, item => item.id), [
    'first_line', 'combo_x5', 'first_tetris', 'tower_level_5', 'coins_1000', 'beat_record'
  ]);
  profile.achievements.first_line = Date.now();
  assert.equal(context.unlocks(profile, { beatRecord: true }).some(item => item.id === 'first_line'), false);
});

test('profile persists achievements, collection and Tetris totals', () => {
  assert.match(runtime, /totalTetrises: this\.totalTetrises/);
  assert.match(runtime, /achievements: this\.achievements/);
  assert.match(runtime, /collection: this\.collection/);
  assert.match(markup, /id="profileAchievementsList"/);
  assert.match(markup, /id="profileCollectionList"/);
});

test('new games show mode details and a 3-2-1 intro', () => {
  const intro = extractFunction('startModeIntro');
  assert.match(intro, /countdownSteps = \["3", "2", "1"\]/);
  assert.match(runtime, /renderModeStartOverlay/);
  assert.match(styles, /data-state="mode-start"/);
  assert.match(extractFunction('pauseGame'), /dataset\.state === "mode-start"/);
});

test('Game Over displays achievements and animated XP and coin rewards', () => {
  const details = extractFunction('getGameOverDetails');
  assert.match(details, /НОВЫЕ ДОСТИЖЕНИЯ/);
  assert.match(details, /game-over-reward-count/);
  assert.match(runtime, /function animateGameOverRewards/);
});
