// A17: tippen, Verlauf-Bereich öffnen, Titel der Schritte. Aufruf: node bild-a17.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Verlauf', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.type('Wasser im Alltag messen'); await p.waitForTimeout(3500);
  await p.keyboard.press('Enter'); await p.keyboard.type('Zweiter Absatz folgt hier'); await p.waitForTimeout(3500);
  await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type('Verlauf'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
  await p.screenshot({ path: ZIEL });
  console.log(JSON.stringify({ titel: await p.evaluate(() => LW.verlaufListe().schritte.map(s => s.titel)), fehler: f })); await b.close(); })();
