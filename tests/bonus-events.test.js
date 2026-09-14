const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const cleanupCss = fs.readFileSync(require.resolve('../outputs/ui-cleanup.css'), 'utf8');
const extract = name => source.slice(source.indexOf(`function ${name}(`), source.indexOf('\nfunction ', source.indexOf(`function ${name}(`) + 1));
const constants = source.slice(source.indexOf('const BONUS_EVENT_TYPES'), source.indexOf('const PIECE_TYPES'));
const context = vm.createContext({});
vm.runInContext(
  constants + '\n' +
  extract('getLineClearBonusType') + '\n' +
  extract('getComboBonusType') + '\n' +
  extract('getBonusVisualStyle'),
  context
);

test('line clear events use cyan, turquoise, violet and gold', () => {
  assert.deepEqual(Array.from([1, 2, 3, 4].map(context.getLineClearBonusType)), ['lineClear', 'doubleLine', 'tripleLine', 'tetris']);
  assert.equal(context.getBonusVisualStyle('lineClear').color, '#35d6ff');
  assert.equal(context.getBonusVisualStyle('doubleLine').color, '#35d6b0');
  assert.equal(context.getBonusVisualStyle('tripleLine').color, '#a86bff');
  assert.equal(context.getBonusVisualStyle('tetris').color, '#facc15');
});

test('combo event color grows with combo strength', () => {
  assert.equal(context.getComboBonusType(2), 'comboSmall');
  assert.equal(context.getComboBonusType(3), 'comboMedium');
  assert.equal(context.getComboBonusType(5), 'comboBig');
  assert.equal(context.getComboBonusType(8), 'comboLegendary');
  assert.equal(context.getBonusVisualStyle('comboBig').color, '#ff4d9d');
  assert.equal(context.getBonusVisualStyle('comboLegendary').color, '#facc15');
});

test('bonus list stays compact and supports level and record events', () => {
  assert.match(source, /const MAX_BONUS_MESSAGES = 3/);
  assert.match(source, /createBonusMessage\(null, 0, "levelUp"/);
  assert.match(source, /createBonusMessage\(null, 0, "newRecord"/);
});

test('bonus cards use a clean soft glass style without decorative shadow layers', () => {
  const cardRule = cleanupCss.slice(
    cleanupCss.indexOf('#gameScreen .bonus-message {'),
    cleanupCss.indexOf('#gameScreen .bonus-message .bonus-title')
  );
  assert.match(cardRule, /box-shadow:\s*0 0 10px color-mix/);
  assert.match(cardRule, /filter:\s*none !important/);
  assert.match(cardRule, /\.bonus-message::before/);
  assert.match(cardRule, /content:\s*none !important/);
  assert.doesNotMatch(cardRule, /0 20px 60px|0 25px 80px|0 0 40px/);
});
