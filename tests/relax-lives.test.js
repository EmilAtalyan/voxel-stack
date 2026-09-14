const test = require('node:test');
const assert = require('node:assert/strict');
const { botInternals: { useBotRelaxLife } } = require('../outputs/dev-server');

test('relax rescue clears only four top rows and consumes one life', () => {
  const state = { board: Array.from({ length: 20 }, () => Array(10).fill('#fff')), relaxLives: 3 };
  assert.equal(useBotRelaxLife(state, 'relax'), true);
  assert.equal(state.relaxLives, 2);
  assert.equal(state.relaxLivesUsed, 1);
  assert.ok(state.board.slice(0, 4).flat().every(cell => cell === null));
  assert.ok(state.board.slice(4).flat().every(cell => cell === '#fff'));
  useBotRelaxLife(state, 'relax');
  useBotRelaxLife(state, 'relax');
  assert.equal(useBotRelaxLife(state, 'relax'), false);
  assert.equal(state.relaxLives, 0);
});

test('classic never consumes relax lives', () => {
  const state = { board: [], relaxLives: 3 };
  assert.equal(useBotRelaxLife(state, 'classic'), false);
  assert.equal(state.relaxLives, 3);
});
