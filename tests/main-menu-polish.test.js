const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const markup = fs.readFileSync(path.join(root, 'outputs', 'index.html'), 'utf8');
const runtime = fs.readFileSync(path.join(root, 'outputs', 'script-runtime.js'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'outputs', 'main-menu-polish.css'), 'utf8');
const frameStyles = fs.readFileSync(path.join(root, 'outputs', 'profile-frames.css'), 'utf8');

test('selected mode card shows icon, title, score and concise description', () => {
  assert.match(markup, /id="selectedModeIcon"/);
  assert.match(markup, /id="selectedModeValue"/);
  assert.match(markup, /class="menu-high-score-readout"/);
  assert.match(markup, /id="selectedModeDescription"/);
  assert.match(runtime, /const MENU_MODE_PRESENTATION = \{/);
  assert.match(runtime, /ui\.selectedModeLabel\.dataset\.mode = normalizeMode\(selectedMode\)/);
  const selectModeSource = runtime.slice(runtime.indexOf('function selectMode('), runtime.indexOf('\nfunction startModeIntro'));
  assert.match(selectModeSource, /clearMenuMessage\(\)/);
  assert.doesNotMatch(selectModeSource, /ModeSelected/);
  assert.ok(markup.indexOf('class="top-left-mode-area"') < markup.indexOf('class="menu-scene"'));
  assert.match(styles, /\.top-left-mode-area[\s\S]*position: absolute[\s\S]*top: 22px[\s\S]*left: 28px/);
});

test('main menu keeps the requested button order and shop badge', () => {
  const ids = [...markup.matchAll(/id="(startGameButton|continueGameButton|modesButton|onlineButton|shopButton|settingsButton|exitButton)"/g)]
    .map(match => match[1]);
  assert.deepEqual(ids, [
    'startGameButton', 'continueGameButton', 'modesButton', 'onlineButton', 'shopButton', 'settingsButton', 'exitButton'
  ]);
  assert.match(markup, /class="shop-badge">СКИНЫ</);
});

test('mode accents, primary action and golden shop remain scoped to the main menu', () => {
  assert.match(styles, /body\.theme-classic[\s\S]*--menu-accent: #35d6ff/);
  assert.match(styles, /body\.theme-relax[\s\S]*--menu-accent: #35d6b0/);
  assert.match(styles, /body\.theme-tower[\s\S]*--menu-accent: #facc15/);
  assert.match(styles, /body\.theme-hardcore[\s\S]*--menu-accent: #fb4f64/);
  assert.match(styles, /#mainMenuScreen #startGameButton/);
  assert.match(styles, /#mainMenuScreen \.shop-menu-button/);
});

test('floating cubes are decorative and reduced motion is respected', () => {
  assert.equal((markup.match(/class="floating-cube /g) || []).length, 4);
  assert.match(styles, /\.floating-cubes-layer[\s\S]*pointer-events: none/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test('compact and large profile frames have independent normalized sizing', () => {
  assert.match(frameStyles, /\.profile-avatar-frame-wrap-small[\s\S]*width: 40px !important/);
  assert.match(frameStyles, /\.profile-avatar-frame-wrap-small > \.profile-frame-image[\s\S]*width: 100% !important/);
  assert.match(frameStyles, /\.profile-avatar-frame-wrap-large[\s\S]*width: 92px !important/);
  assert.match(frameStyles, /\.profile-avatar-frame-wrap-large > \.profile-frame-image[\s\S]*width: 100% !important/);
  assert.match(styles, /#mainMenuScreen \.player-profile-content[\s\S]*grid-template-rows: auto auto 4px/);
});
