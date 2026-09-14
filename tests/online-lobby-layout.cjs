const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, channel: process.env.BROWSER_CHANNEL || 'msedge' });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    fs.mkdirSync('outputs/qa', { recursive: true });
    await page.goto('http://127.0.0.1:4173/index.html');
    await page.locator('#onlineButton').click();
    for (const [width, height] of [[1366, 768], [1600, 900], [1920, 1080], [390, 844]]) {
      await page.setViewportSize({ width, height });
      await page.screenshot({ path: `outputs/qa/online-lobby-${width}.png`, fullPage: true });
      const layout = await page.evaluate(() => {
        const rect = selector => {
          const el = document.querySelector(selector);
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
        };
        return {
          panel: rect('#onlineScreen .online-shell'),
          input: rect('#onlineRoomCodeInput'),
          join: rect('#joinOnlineRoomButton'),
          back: rect('#onlineBackButton'),
          badge: rect('#onlineConnectionBadge'),
          badgeOverflow: document.querySelector('#onlineConnectionBadge').scrollWidth > document.querySelector('#onlineConnectionBadge').clientWidth,
          viewport: innerWidth
        };
      });
      assert.ok(layout.panel.x >= 0 && layout.panel.right <= width + 1, JSON.stringify(layout));
      assert.ok(Math.abs(layout.input.height - layout.join.height) < 1);
      assert.ok(layout.back.right <= width && layout.back.x >= 0);
      assert.equal(layout.badgeOverflow, false, 'server status text must fit');
      assert.ok(layout.badge.right <= width);
      if (width > 900) {
        assert.ok(layout.panel.y >= 0 && layout.panel.bottom <= height + 1);
        assert.ok(Math.abs(layout.input.y - layout.join.y) < 1);
        assert.ok(Math.abs(layout.panel.x - (width - layout.panel.width) / 2) < 2);
      }
      console.log(`${width}x${height}: layout OK`);
    }
    assert.deepEqual(errors, []);
    console.log('No uncaught browser errors');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
