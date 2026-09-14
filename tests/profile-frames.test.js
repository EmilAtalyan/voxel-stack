const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const runtime = fs.readFileSync(path.join(root, 'outputs', 'script-runtime.js'), 'utf8');
const markup = fs.readFileSync(path.join(root, 'outputs', 'index.html'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'outputs', 'profile-frames.css'), 'utf8');

function extractFunction(name) {
  const start = runtime.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `${name} must exist`);
  const next = runtime.indexOf('\nfunction ', start + 1);
  return runtime.slice(start, next === -1 ? runtime.length : next);
}

test('all eleven transparent profile-frame PNG assets are present', () => {
  const levels = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  levels.forEach(level => {
    const file = path.join(root, 'outputs', 'assets', 'images', 'profile-frames', `frame-level-${level}.png`);
    const png = fs.readFileSync(file);
    assert.equal(png.subarray(1, 4).toString(), 'PNG');
    const colorType = png[25];
    assert.ok(colorType === 4 || colorType === 6, `${path.basename(file)} must contain an alpha channel`);
  });
});

test('profile frame catalog has requested milestones and level 100 mythic rarity', () => {
  const start = runtime.indexOf('const PROFILE_FRAMES');
  const end = runtime.indexOf('const PROFILE_FRAME_RARITY_LABELS', start);
  const source = runtime.slice(start, end);
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${source}\nthis.frames = PROFILE_FRAMES;`, context);
  assert.deepEqual(Array.from(context.frames, frame => frame.unlockLevel), [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
  assert.deepEqual({ ...context.frames.at(-1) }, {
    id: 'frame_level_100',
    title: 'Легендарная',
    unlockLevel: 100,
    asset: 'assets/images/profile-frames/frame-level-100.png',
    rarity: 'mythic',
    description: 'Легенда Voxel Stack'
  });
});

test('selection rejects locked frames without saving and image fallback stops after base failure', () => {
  const start = runtime.indexOf('const PROFILE_FRAMES');
  const end = runtime.indexOf('const PROFILE_FRAME_RARITY_LABELS', start);
  let saves = 0;
  const context = {
    profileNumber: (n, fallback = 1) => Number.isFinite(Number(n)) ? Math.max(1, Number(n)) : fallback,
    PlayerProfile: {level: 12, selectedProfileFrameId: 'frame_level_90', unlockedProfileFrameIds: ['frame_level_90'], save() { saves++; }, updateUI() {}},
    SfxManager: {play() {}}
  };
  vm.createContext(context);
  vm.runInContext(runtime.slice(start, end) + ['normalizeUnlockedProfileFrameIds', 'getUnlockedProfileFrames', 'getSelectedProfileFrame', 'selectProfileFrame', 'setProfileFrameImage'].map(extractFunction).join('\n'), context);
  assert.equal(context.getSelectedProfileFrame().id, 'frame_level_1');
  assert.equal(context.selectProfileFrame('frame_level_90'), false);
  assert.equal(saves, 0);
  assert.equal(context.selectProfileFrame('frame_level_10'), true);
  assert.equal(saves, 1);
  const image = {dataset: {}, src: ''};
  context.setProfileFrameImage(image, {id:'missing', asset:'missing.png', title:'Missing'});
  image.onerror();
  assert.equal(image.src, 'assets/images/profile-frames/frame-level-1.png');
  assert.equal(image.onerror, null);
});

test('saved frame migration keeps unlocked frames and rejects locked or invalid selections', () => {
  const catalogStart = runtime.indexOf('const PROFILE_FRAMES');
  const catalogEnd = runtime.indexOf('const PROFILE_FRAME_RARITY_LABELS', catalogStart);
  const context = { profileNumber: (value, fallback = 0) => Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : fallback };
  vm.createContext(context);
  vm.runInContext(`${runtime.slice(catalogStart, catalogEnd)}\n${extractFunction('normalizeUnlockedProfileFrameIds')}\n${extractFunction('normalizeSelectedProfileFrameId')}\nthis.unlock = normalizeUnlockedProfileFrameIds; this.select = normalizeSelectedProfileFrameId;`, context);
  const unlockedAt20 = Array.from(context.unlock([], 20));
  assert.deepEqual(unlockedAt20, ['frame_level_1', 'frame_level_10', 'frame_level_20']);
  assert.deepEqual(Array.from(context.unlock(['frame_level_90'], 12)), ['frame_level_1', 'frame_level_10'], 'saved IDs cannot bypass level requirements');
  assert.equal(context.select('frame_level_20', unlockedAt20), 'frame_level_20');
  assert.equal(context.select('frame_level_30', unlockedAt20), 'frame_level_1');
  assert.equal(context.select('missing', unlockedAt20), 'frame_level_1');
});

test('profile UI renders selectable cards and overlays the selected frame safely', () => {
  assert.match(markup, /id="profileFramesList"/);
  assert.match(markup, /id="profileFramesSummary"/);
  assert.equal((markup.match(/data-profile-frame-image/g) || []).length, 2);
  assert.match(runtime, /selectedProfileFrameId: this\.selectedProfileFrameId/);
  assert.match(runtime, /unlockedProfileFrameIds: this\.unlockedProfileFrameIds/);
  assert.match(extractFunction('selectProfileFrame'), /if \(!frame \|\| !unlocked\) return false/);
  assert.match(runtime, /addXp\(amount\) \{[\s\S]*?showProfileFrameUnlockToasts\(newlyUnlockedFrames\);/);
  assert.match(styles, /\.profile-avatar-frame-wrap[\s\S]*overflow: visible !important/);
  assert.match(styles, /\.profile-avatar-frame-wrap > \.profile-frame-image[\s\S]*pointer-events: none/);
});
