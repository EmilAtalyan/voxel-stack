const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(require.resolve('../outputs/script-runtime.js'), 'utf8');
const musicDir = path.resolve(__dirname, '../outputs/assets/audio/music');

test('Voxel Stack replaces Block Stack Pulse only in menu music', () => {
  assert.match(source, /id: "voxel-stack"[\s\S]*?name: "Voxel Stack"[\s\S]*?src: "assets\/audio\/music\/voxel-stack\.mp3"/);
  assert.match(source, /const DEFAULT_MENU_TRACK_ID = "voxel-stack"/);
  assert.match(source, /const DEFAULT_GAMEPLAY_TRACK_ID = "block-stack-pulse"/);
  assert.match(source, /const MENU_TRACKS = MUSIC_TRACKS\.filter\(\(track\) => track\.id !== "block-stack-pulse"\)/);
  assert.match(source, /const GAMEPLAY_TRACKS = MUSIC_TRACKS\.filter\(\(track\) => track\.id !== "voxel-stack"\)/);
  assert.ok(fs.existsSync(path.join(musicDir, 'voxel-stack.mp3')));
  assert.ok(fs.existsSync(path.join(musicDir, 'block-stack-pulse.mp3')));
});

test('invalid saved menu track migrates to the menu default without changing gameplay selection', () => {
  const initStart = source.indexOf('  init() {');
  const initEnd = source.indexOf('\n  getTrack(', initStart);
  const initSource = source.slice(initStart, initEnd);
  assert.match(initSource, /this\.selectedMenuTrackId = this\.getMenuTrack\(savedMenuTrackId\)\.id/);
  assert.match(initSource, /this\.selectedGameplayTrackId = this\.getGameplayTrack/);
  assert.match(initSource, /this\.persistSelectedTracks\(\)/);
});
