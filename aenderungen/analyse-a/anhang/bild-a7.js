// A7: 160-Seiten-Dossier übernehmen, speichern lassen, am Anfang tippen, warten: wie viele Teile werden neu geschrieben? Neu laden: Text da? Aufruf: node bild-a7.js PORT ZIEL.png
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const fc = p.waitForEvent('filechooser'); await p.evaluate(() => LW.fuehreAus('import.html')); const c = await fc; await c.setFiles(path.join(__dirname, 'dossier-160.html'));
  await p.locator('[role=dialog]').getByRole('button', { name: 'In Bausteine umwandeln' }).click();
  await p.waitForFunction(() => /übernommen/.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 120000 }); await p.waitForTimeout(6000);
  for (let i = 0; i < 2; i++) { const s = p.locator('[role=dialog]').getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); }
  const erst = await p.evaluate(() => JSON.parse(JSON.stringify(LW.ablage.stat.letzte)));
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.press('Home'); await p.keyboard.type('Neu: '); await p.waitForTimeout(4000);
  const danach = await p.evaluate(() => JSON.parse(JSON.stringify(LW.ablage.stat.letzte)));
  await p.screenshot({ path: ZIEL, clip: { x: 0, y: 840, width: 1440, height: 60 } });
  const id = await p.evaluate(() => LW.zustand.doc.id);
  await p.reload(); await p.waitForFunction(() => window.LW && LW.zustand && LW.ablage, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate((i) => LW.oeffne(i), id); await p.waitForTimeout(4000);
  const da = await p.evaluate(() => ({ seiten: LW.zustand.doc && LW.zustand.doc.seiten.length, neu: JSON.stringify(LW.zustand.doc).indexOf('Neu: ') >= 0 }));
  console.log(JSON.stringify({ ersteSpeicherung: erst, nachTippenAmAnfang: danach, nachNeuLaden: da, fehler: f })); await b.close(); })();
