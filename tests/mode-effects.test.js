const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const extract = name => source.slice(
  source.indexOf(`function ${name}(`),
  source.indexOf('\nfunction ', source.indexOf(`function ${name}(`) + 1)
);

function loadEffectFunction(name) {
  const context = vm.createContext({
    selectedMode: 'classic',
    normalizeMode: mode => ['classic', 'relax', 'tower'].includes(mode) ? mode : 'classic'
  });
  vm.runInContext(extract(name), context);
  return context[name];
}

test('line clear effects use cyan, mint and gold mode palettes', () => {
  const settingsFor = loadEffectFunction('getLineBreakEffectSettings');
  const classic = settingsFor('classic');
  const relax = settingsFor('relax');
  const tower = settingsFor('tower');
  assert.match(classic.glow, /103, 232, 249/);
  assert.match(relax.glow, /45, 212, 191/);
  assert.match(tower.glow, /245, 158, 11/);
  assert.ok(relax.flashAlpha < classic.flashAlpha);
  assert.ok(tower.shakeIntensity > relax.shakeIntensity);
  assert.deepEqual(Array.from(tower.colors), ['#fde68a', '#fbbf24', '#d97706', '#78350f']);
});

test('hard drop trails have distinct mode colors and weight', () => {
  const settingsFor = loadEffectFunction('getDropTrailSettings');
  const classic = settingsFor('classic');
  const relax = settingsFor('relax');
  const tower = settingsFor('tower');
  assert.match(classic.glow, /56, 189, 248/);
  assert.match(relax.glow, /45, 212, 191/);
  assert.match(tower.glow, /245, 158, 11/);
  assert.ok(relax.alpha < classic.alpha);
  assert.ok(tower.widthFactor > classic.widthFactor);
  assert.ok(tower.duration > relax.duration);
});

test('single-player and online renderers use the effect settings captured for their mode', () => {
  assert.match(source, /getDropTrailSettings\(gameInstance\?\.mode \|\| selectedMode\)/);
  assert.match(source, /renderContext\.shadowColor = trail\.settings\.glow/);
  assert.match(source, /ctx\.shadowColor = hardDropTrail\.settings\.glow/);
  assert.match(source, /getLineBreakEffectSettings\(gameInstance\.mode \|\| selectedMode\)/);
});
