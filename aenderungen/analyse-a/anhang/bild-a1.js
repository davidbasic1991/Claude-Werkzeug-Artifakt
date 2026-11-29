// A1 Bild: «Eins» tippen, Pause, « zwei», sofort ⌘Z, dann ⇧⌘Z; Foto. Aufruf: node bild-a1.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Wiederholen', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.type('Eins'); await p.waitForTimeout(1500);
  await p.keyboard.type(' zwei'); await p.keyboard.press('Control+z'); await p.waitForTimeout(300); await p.keyboard.press('Control+Shift+z'); await p.waitForTimeout(400);
  await p.screenshot({ path: ZIEL, clip: { x: 230, y: 180, width: 1000, height: 720 } });
  console.log(JSON.stringify({ text: await p.evaluate(() => document.querySelector('.lw-seite[data-seite] .lw-rahmen p').textContent), toasts: await p.evaluate(() => Array.from(document.querySelectorAll('.lw-toast')).map(t => t.textContent)), fehler: f })); await b.close(); })();
