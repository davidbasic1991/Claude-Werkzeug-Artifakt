// A5: 160-Seiten-Dossier, am Ende tippen (Event Timing), dann Stand mit immerVoll vergleichen. Aufruf: node bild-a5.js PORT ZIEL.png
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const fc = p.waitForEvent('filechooser'); await p.evaluate(() => LW.fuehreAus('import.html')); const c = await fc; await c.setFiles(path.join(__dirname, 'dossier-160.html'));
  await p.locator('[role=dialog]').getByRole('button', { name: 'In Bausteine umwandeln' }).click();
  await p.waitForFunction(() => /übernommen/.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 120000 }); await p.waitForTimeout(5000);
  for (let i = 0; i < 2; i++) { const s = p.locator('[role=dialog]').getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); }
  const geteilt = await p.evaluate(() => { const s = Object.values(LW.fluss.stand)[0]; return s && s.teile ? Object.values(s.teile).filter(t => t && (t.schnitt || t.klemme)).length : null; });
  const n = await p.locator('.lw-seite[data-seite]').count(); const last = p.locator('.lw-seite[data-seite]').nth(n - 2).locator('.lw-rahmen p').last();
  await last.scrollIntoViewIfNeeded(); await last.click(); await p.keyboard.press('End');
  await p.evaluate(() => { window.__ev = []; window.__po = new PerformanceObserver(l => l.getEntries().forEach(e => { if (/key|input/.test(e.name)) window.__ev.push(Math.round(e.duration)); })); window.__po.observe({ type: 'event', durationThreshold: 16 }); });
  await p.keyboard.type(' und noch ein paar Worte am Ende des Dokuments zum Messen', { delay: 60 }); await p.waitForTimeout(3000);
  await p.waitForFunction(() => !LW.fluss.beschaeftigt(), null, { timeout: 60000 });
  const zeit = await p.evaluate(() => { window.__po.disconnect(); const v = window.__ev.slice().sort((a, b) => a - b); return { n: v.length, median: v[v.length >> 1] || 0, max: v[v.length - 1] || 0, ueber100: v.filter(x => x > 100).length }; });
  const st1 = await p.evaluate(() => JSON.stringify(Object.values(LW.fluss.stand)[0]) + '|' + LW.zustand.doc.seiten.length);
  await p.evaluate(() => { LW.fluss.immerVoll = true; LW.fluss.plane(null); LW.fluss.jetzt(); });
  await p.waitForFunction(() => !LW.fluss.beschaeftigt(), null, { timeout: 60000 }); await p.waitForTimeout(500);
  const st2 = await p.evaluate(() => JSON.stringify(Object.values(LW.fluss.stand)[0]) + '|' + LW.zustand.doc.seiten.length);
  await p.screenshot({ path: ZIEL });
  console.log(JSON.stringify({ geteilteAbsaetze: geteilt, tippen: zeit, gleichWieVoll: st1 === st2, laenge: st1.length, fehler: f })); await b.close(); })();
