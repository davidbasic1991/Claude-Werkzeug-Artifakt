// A3: 160-Seiten-Dossier, Klick in Absätze auf verschiedenen Seiten; Zeit von LW.block je Aufruf und Statuszeile. Aufruf: node bild-a3.js PORT ZIEL.png
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const fc = p.waitForEvent('filechooser'); await p.evaluate(() => LW.fuehreAus('import.html')); const c = await fc; await c.setFiles(path.join(__dirname, 'dossier-160.html'));
  await p.locator('[role=dialog]').getByRole('button', { name: 'In Bausteine umwandeln' }).click();
  await p.waitForFunction(() => /übernommen/.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 120000 }); await p.waitForTimeout(3000);
  for (let i = 0; i < 2; i++) { const s = p.locator('[role=dialog]').getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); }
  const ms = await p.evaluate(() => { const ids = Object.values(LW.zustand.doc.stories)[0].bloecke.map(b => b.id); const t = performance.now(); for (let i = 0; i < 200; i++) LW.block(ids[(i * 37) % ids.length]); return Math.round((performance.now() - t) / 200 * 100) / 100; });
  const p20 = p.locator('.lw-seite[data-seite]').nth(20).locator('.lw-rahmen p').first(); await p20.scrollIntoViewIfNeeded(); await p20.click(); await p.waitForTimeout(800);
  await p.screenshot({ path: ZIEL, clip: { x: 0, y: 840, width: 1440, height: 60 } });
  console.log(JSON.stringify({ msJeAufruf: ms, status: await p.evaluate(() => (document.querySelector('#lw-status') || {}).innerText), fehler: f })); await b.close(); })();
