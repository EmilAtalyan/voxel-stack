const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const markup = fs.readFileSync(require.resolve('../outputs/index.html'), 'utf8');
const online = fs.readFileSync(require.resolve('../outputs/online-mode.js'), 'utf8');
const styles = fs.readFileSync(require.resolve('../outputs/online-lobby.css'), 'utf8');

function functionSource(name, nextName) {
  const start = online.indexOf(`  function ${name}(`);
  const end = nextName ? online.indexOf(`  function ${nextName}(`, start + 1) : online.length;
  return online.slice(start, end);
}

test('online duel markup separates start and room panels', () => {
  assert.match(markup, /id="onlineEntryView" class="[^"]*online-duel-start-panel/);
  assert.match(markup, /id="onlineLobbyView" class="[^"]*online-duel-room-panel hidden/);
  assert.match(styles, /\.online-duel-start-panel\.hidden[\s\S]*?display: none !important/);
});

test('opening online duel always starts without a room panel', () => {
  const open = functionSource('open', 'createRoom');
  assert.match(online, /let onlineDuelViewState = "start"/);
  assert.match(open, /showOnlineDuelStart\(\)/);
  assert.doesNotMatch(open, /showOnlineDuelRoom\(\)/);
});

test('room UI appears only after a successful room event', () => {
  const events = functionSource('handleServerEvent', 'updateRoom');
  const lobby = functionSource('showLobby', 'renderLobby');
  assert.match(events, /case "roomJoined"[\s\S]*?showLobby\(\)/);
  assert.match(lobby, /showOnlineDuelRoom\(\)/);
});

test('leaving a lobby returns to the online start screen', () => {
  const leave = functionSource('leaveRoom', 'showEntry');
  assert.match(leave, /showEntry\(\)/);
  assert.match(online, /leaveOnlineRoomButton\?\.addEventListener\("click", \(\) => leaveRoom\(\)\)/);
});

test('room mode styling supports classic, relax and tower', () => {
  assert.match(markup, /option value="classic"/);
  assert.match(markup, /option value="relax"/);
  assert.match(markup, /option value="tower"/);
  assert.match(styles, /data-mode="relax"/);
  assert.match(styles, /data-mode="tower"/);
});
