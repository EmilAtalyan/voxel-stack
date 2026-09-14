const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const runtime = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const styles = fs.readFileSync(require.resolve('../outputs/shop.css'), 'utf8');
const blockDirectory = path.resolve(__dirname, '../outputs/assets/images/blocks');

const spriteFiles = [
  'classic-neon.png',
  'glass-block.png',
  'gold-block.png',
  'tower-block.png',
  'crystal-block.png',
  'fire-block.png'
];

test('all six block sprite paths and generated PNG assets exist', () => {
  const registry = runtime.slice(runtime.indexOf('const BLOCK_SPRITES'), runtime.indexOf('const BLOCK_SPRITE_GLOWS'));
  spriteFiles.forEach(file => {
    assert.match(registry, new RegExp(`assets/images/blocks/${file.replace('.', '\\.')}`));
    const buffer = fs.readFileSync(path.join(blockDirectory, file));
    assert.equal(buffer.subarray(1, 4).toString('ascii'), 'PNG');
    assert.equal(buffer.readUInt32BE(16), 512);
    assert.equal(buffer.readUInt32BE(20), 512);
  });
});

test('sprite loader caches successful images and tolerates failed files', () => {
  const loader = runtime.slice(runtime.indexOf('function loadBlockSprites'), runtime.indexOf('function getSpriteSkinForShopItem'));
  assert.match(loader, /new Image\(\)/);
  assert.match(loader, /loadedBlockSprites\[skinId\] = image/);
  assert.match(loader, /failedBlockSprites\.add\(skinId\)/);
  assert.match(runtime, /loadBlockSprites\(\);/);
});

test('drawSpriteBlock returns false for fallback and uses drawImage when ready', () => {
  const renderer = runtime.slice(runtime.indexOf('function drawSpriteBlock'), runtime.indexOf('const RELAX_GLASS_COLORS'));
  assert.match(renderer, /if \(!image\) return false/);
  assert.match(renderer, /context\.drawImage\(image, blockX, blockY, blockSize, blockSize\)/);
  assert.match(renderer, /return true/);
  const mainRenderer = runtime.slice(runtime.indexOf('function drawBlockPixels'), runtime.indexOf('function drawTowerYellowBlackBlock'));
  assert.match(mainRenderer, /if \(drawSpriteBlock/);
  assert.match(mainRenderer, /drawTowerBlockPixels/);
  assert.match(mainRenderer, /drawRelaxGlassBlockPixels/);
});

test('Tower, ghost, active, preview and online board share the sprite-aware renderer', () => {
  assert.match(runtime, /function getBlockSkinForMode\(modeId = selectedMode\)/);
  assert.match(runtime, /tower: "tower_gold_glass"/);
  assert.match(runtime, /tower_gold_glass: null/);
  assert.match(runtime, /variant === "ghost" \? Math\.min\(alpha, 0\.28\)/);
  assert.match(runtime, /glow: variant === "active" \|\| variant === "preview"/);
  assert.match(runtime, /function drawMiniPiece[\s\S]*drawBlockPixels/);
  assert.match(runtime, /function drawTowerIntroBlocks[\s\S]*drawBlockPixels/);
  assert.match(runtime, /function drawGameInstance[\s\S]*drawBoardCells/);
});

test('shop block skins have image previews and persisted sprite values', () => {
  ['gold', 'glass', 'crystal', 'fire'].forEach(value => {
    assert.match(runtime, new RegExp(`type: "blockSkin", value: "${value}"`));
  });
  assert.match(runtime, /icon\.className = "shop-block-preview"/);
  assert.match(runtime, /selectedCosmetics: \{ blockSkin: getActiveBlockSkin\("classic"\) \}/);
  assert.match(styles, /\.shop-block-preview\s*{[\s\S]*width: 96px;[\s\S]*object-fit: contain;/);
});
