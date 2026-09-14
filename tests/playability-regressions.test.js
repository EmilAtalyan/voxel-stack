const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const runtime = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const online = fs.readFileSync(require.resolve('../outputs/online-mode.js'), 'utf8');
const styles = fs.readFileSync(require.resolve('../outputs/style-clean.css'), 'utf8');
const markup = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');

function extract(source, name) {
  const start = source.indexOf(`function ${name}(`);
  return source.slice(start, source.indexOf('\n  function ', start + 1));
}

test('online Tower bypasses the single-player resume dialog', () => {
  const startGame = runtime.slice(runtime.indexOf('function startGame('), runtime.indexOf('\nfunction initMenuStars'));
  assert.match(startGame, /!window\.VoxelOnline\?\.isMatchActive\?\.\(\)/);
});

test('online match rewards the local player exactly once', () => {
  const beginMatch = extract(online, 'beginMatch');
  const finishMatch = extract(online, 'finishMatch');
  const reward = extract(online, 'rewardLocalPlayerOnce');
  assert.match(beginMatch, /localMatchRewarded = false/);
  assert.match(finishMatch, /rewardLocalPlayerOnce\(payload\)/);
  assert.match(reward, /if \(localMatchRewarded\) return/);
  assert.match(reward, /localMatchRewarded = true/);
  assert.match(reward, /PlayerProfile\.addGameResult/);
});

test('online Tower board comparison uses block values instead of object identity', () => {
  const boardsEqual = extract(online, 'boardsEqual');
  const cellsEqual = extract(online, 'boardCellsEqual');
  assert.match(boardsEqual, /boardCellsEqual/);
  assert.match(cellsEqual, /first\.variant === second\.variant/);
});

test('mobile screens scroll vertically without horizontal overflow', () => {
  assert.match(styles, /@media \(max-width: 900px\)[\s\S]*?\.screen\s*\{[\s\S]*?overflow-y: auto;[\s\S]*?overflow-x: hidden;/);
});

test('Game Over saves profile rewards only once', () => {
  const gameOver = runtime.slice(runtime.indexOf('function gameOver('), runtime.indexOf('\nfunction updateGameOverOverlay'));
  assert.match(gameOver, /if \(gameState === GAME_STATES\.gameOver\)\s*\{\s*return;/);
  assert.match(gameOver, /if \(!isGameResultSaved\)/);
  assert.match(gameOver, /PlayerProfile\.addGameResult/);
  assert.match(gameOver, /isGameResultSaved = true/);
});

test('Relax lives stay available in the mobile game header', () => {
  assert.match(markup, /id="mobileRelaxSaveIndicator"/);
  assert.match(runtime, /mobileRelaxLivesHearts\.replaceChildren/);
  assert.match(runtime, /mobileRelaxSaveIndicator\.classList\.toggle\("hidden", !isRelax\)/);
  assert.match(styles, /body\.theme-relax:not\(\.online-match-active\)[\s\S]*?\.mobile-relax-save-indicator:not\(\.hidden\)/);
});
