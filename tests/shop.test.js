const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const runtime = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const markup = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
const styles = fs.readFileSync(require.resolve('../outputs/shop.css'), 'utf8');
const coinStyles = fs.readFileSync(require.resolve('../outputs/coins-button.css'), 'utf8');

test('shop sits between Online Duel and Settings in the main menu', () => {
  const onlineIndex = markup.indexOf('id="onlineButton"');
  const shopIndex = markup.indexOf('id="shopButton"');
  const settingsIndex = markup.indexOf('id="settingsButton"');
  assert.ok(onlineIndex >= 0 && onlineIndex < shopIndex);
  assert.ok(shopIndex < settingsIndex);
});

test('coin balance and reward action share one accessible button', () => {
  const widget = markup.slice(markup.indexOf('id="coinsRewardWidget"'), markup.indexOf('<button id="playerProfileButton"'));
  assert.match(widget, /^id="coinsRewardWidget" class="coins-reward-widget">/);
  assert.equal((widget.match(/<button/g) || []).length, 1);
  assert.match(widget, /id="coinsRewardButton"/);
  assert.match(widget, /id="coinsValue"/);
  assert.match(widget, /id="coinsRewardAction"/);
  assert.doesNotMatch(widget, /coinsPlusButton|coinsButton/);
  assert.match(coinStyles, /grid-template-columns: 1fr 1px 64px/);
});

test('shop and timed reward dialogs are accessible and hidden initially', () => {
  assert.match(markup, /id="shopOverlay" class="shop-overlay hidden" aria-hidden="true"/);
  assert.match(markup, /id="coinRewardModal" class="coin-reward-modal" aria-hidden="true"/);
  assert.match(markup, /role="dialog" aria-modal="true" aria-labelledby="shopTitle"/);
  assert.match(markup, /role="dialog" aria-modal="true" aria-labelledby="coinRewardTitle"/);
  assert.match(styles, /\.shop-overlay\.hidden\s*{\s*display: none;/);
});

test('shop reuses the persisted PlayerProfile coins and collection', () => {
  assert.match(runtime, /buyOrSelectShopItem\(itemId\)/);
  assert.match(runtime, /this\.coins -= item\.cost/);
  assert.match(runtime, /this\.collection\[item\.category\] = owned/);
  assert.match(runtime, /return \{ status: "purchased", item \}/);
  assert.match(runtime, /equipped: this\.equipped/);
  assert.match(runtime, /function claimCoinReward\(\)[\s\S]*PlayerProfile\.coins \+= currentStep\.amount;[\s\S]*PlayerProfile\.save\(\);/);
});

test('shop has real selectable collection items and responsive layout', () => {
  const shopItems = runtime.slice(runtime.indexOf('const SHOP_ITEMS'), runtime.indexOf('function getPlayerRank'));
  assert.ok((shopItems.match(/category:/g) || []).length >= 8);
  assert.equal((shopItems.match(/type: "blockSkin"/g) || []).length, 4);
  assert.match(runtime, /owned \? "Куплено" : `Купить/);
  assert.match(runtime, /function renderModeSkinManager\(\)/);
  assert.match(styles, /@media \(max-width: 760px\)/);
});
