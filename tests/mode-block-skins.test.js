const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const runtime = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const markup = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
const styles = fs.readFileSync(require.resolve('../outputs/shop.css'), 'utf8');

test('each main mode has its own built-in block skin', () => {
  const defaults = runtime.slice(runtime.indexOf('const DEFAULT_MODE_BLOCK_SKINS'), runtime.indexOf('const BLOCK_SKIN_MODE_LABELS'));
  assert.match(defaults, /classic: "classic_glass"/);
  assert.match(defaults, /relax: "relax_green_glass"/);
  assert.match(defaults, /tower: "tower_gold_glass"/);
  assert.match(runtime, /classic_glass: null/);
  assert.match(runtime, /relax_green_glass: null/);
  assert.match(runtime, /tower_gold_glass: null/);
});

test('mode selections are migrated safely and persisted independently', () => {
  assert.match(runtime, /modeBlockSkinSelections: \{\}/);
  assert.match(runtime, /const selectionSource = \{ \.\.\.\(saved\.modeBlockSkinSelections \|\| \{\}\) \}/);
  assert.match(runtime, /selectionSource\.classic = savedEquipped\.skins/);
  assert.match(runtime, /this\.modeBlockSkinSelections = normalizeModeBlockSkinSelections/);
  assert.match(runtime, /modeBlockSkinSelections: this\.modeBlockSkinSelections/);
});

test('purchased block skins require an explicit per-mode selection', () => {
  const purchaseStart = runtime.indexOf('buyOrSelectShopItem(itemId)');
  const purchase = runtime.slice(purchaseStart, runtime.indexOf('\n  updateUI() {', purchaseStart));
  assert.match(purchase, /if \(item\.type === "blockSkin"\)/);
  assert.match(purchase, /return \{ status: "owned", item \}/);
  assert.match(runtime, /function setBlockSkinForMode\(modeId, skinId\)/);
  assert.match(runtime, /PlayerProfile\.modeBlockSkinSelections\[mode\] = skinId/);
  assert.match(runtime, /function resetBlockSkinForMode\(modeId\)/);
  assert.match(runtime, /delete PlayerProfile\.modeBlockSkinSelections\[mode\]/);
});

test('shop exposes responsive controls for Classic, Relax and Tower', () => {
  assert.match(markup, /id="shopModeSelector"/);
  assert.match(markup, /id="shopOwnedSkinsList"/);
  assert.match(markup, /id="modeSkinCurrentValue"/);
  assert.match(runtime, /Object\.entries\(BLOCK_SKIN_MODE_LABELS\)/);
  assert.match(styles, /\.shop-mode-selector/);
  assert.match(styles, /\.shop-owned-skins-list/);
  assert.match(styles, /\.mode-skin-default-preview\.is-relax/);
});
