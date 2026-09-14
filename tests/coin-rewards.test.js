const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const runtime = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const markup = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
const buttonStyles = fs.readFileSync(require.resolve('../outputs/coins-button.css'), 'utf8');
const modalStyles = fs.readFileSync(require.resolve('../outputs/coin-rewards.css'), 'utf8');

test('reward chain has the requested amounts and cooldowns', () => {
  const chain = runtime.slice(runtime.indexOf('const COIN_REWARD_STEPS'), runtime.indexOf('const MODE_START_DESCRIPTIONS'));
  assert.match(chain, /amount: 100, delayMs: 0/);
  assert.match(chain, /amount: 200, delayMs: 3 \* 60 \* 60 \* 1000/);
  assert.match(chain, /amount: 400, delayMs: 5 \* 60 \* 60 \* 1000/);
  assert.match(chain, /amount: 550, delayMs: 6 \* 60 \* 60 \* 1000/);
});

test('reward progress is migrated without replacing existing profile data', () => {
  assert.match(runtime, /coinReward: normalizeCoinReward\(\)/);
  assert.match(runtime, /this\.coinReward = normalizeCoinReward\(saved\.coinReward\)/);
  assert.match(runtime, /coinReward: this\.coinReward/);
  assert.match(runtime, /this\.coins = profileNumber\(saved\.coins\)/);
  assert.doesNotMatch(runtime, /saved\.coinReward[\s\S]{0,120}this\.coins = 0/);
});

test('claim is guarded, advances cyclically and persists atomically', () => {
  const claim = runtime.slice(runtime.indexOf('function claimCoinReward()'), runtime.indexOf('let coinRewardTimerInterval'));
  assert.match(claim, /if \(!isCoinRewardAvailable\(PlayerProfile\)\)/);
  assert.match(claim, /\(PlayerProfile\.coinReward\.stepIndex \+ 1\) % COIN_REWARD_STEPS\.length/);
  assert.match(claim, /PlayerProfile\.coins \+= currentStep\.amount/);
  assert.match(claim, /nextAvailableAt: now \+ nextStep\.delayMs/);
  assert.match(claim, /PlayerProfile\.save\(\)/);
  assert.match(claim, /return true/);
});

test('button, modal, timer and claimed feedback are connected', () => {
  assert.match(markup, /id="coinsRewardButton"/);
  assert.match(markup, /id="coinRewardSteps"/);
  assert.match(markup, /id="coinRewardClaimButton"/);
  assert.match(markup, /id="coinRewardToast"/);
  assert.match(runtime, /window\.setInterval\(updateCoinRewardButton, 1000\)/);
  assert.match(runtime, /action\.textContent = formatCoinRewardTimer/);
  assert.match(runtime, /action\.textContent = "✓"/);
  assert.match(buttonStyles, /animation: coinsBorderSpin 4\.4s linear infinite/);
  assert.match(modalStyles, /\.coin-reward-modal\.active \{ display: flex; \}/);
});

test('legacy separate plus control and fake top-up are removed', () => {
  assert.doesNotMatch(markup, /coinsPlusButton|coinsTopupOverlay|addTestCoinsButton/);
  assert.doesNotMatch(runtime, /openCoinsTopup|addTestCoins/);
});
