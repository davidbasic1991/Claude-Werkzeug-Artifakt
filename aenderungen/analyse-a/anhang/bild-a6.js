// A6: Suche «Aufgabe 150» bei 160 Seiten; Trefferliste, Klick auf Treffer, Statuszeile, Seite gezeichnet? Aufruf: node bild-a6.js PORT ZIEL.png
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const fc = p.waitForEvent('filechooser'); await p.evaluate(() => LW.fuehreAus('import.html')); const c = await fc; await c.setFiles(path.join(__dirname, 'dossier-160.html'));
  await p.locator('[role=dialog]').getByRole('button', { name: 'In Bausteine umwandeln' }).click();
  await p.waitForFunction(() => /übernommen/.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 120000 }); await p.waitForTimeout(4000);
  for (let i = 0; i < 2; i++) { const s = p.locator('[role=dialog]').getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); }
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  await p.evaluate(() => LW.fuehreAus('suchen.oeffnen')); await p.waitForTimeout(800);
  const feld = p.locator('input[aria-label="Im Dokument suchen"], input[placeholder="Im Dokument suchen"]').first(); await feld.fill('Aufgabe 150'); await p.waitForTimeout(1500);
  const umfeld = async () => p.evaluate(() => { let e = document.querySelector('input[aria-label="Im Dokument suchen"], input[placeholder="Im Dokument suchen"]'); for (let k = 0; k < 4 && e; k++) e = e.parentElement; return e ? e.innerText.replace(/\n/g, ' | ').slice(0, 260) : null; });
  const liste = await umfeld();
  await p.waitForFunction(() => !LW.fluss.beschaeftigt(), null, { timeout: 120000, polling: 500 }); await p.waitForTimeout(800);
  const listeSpaeter = await umfeld();
  const treffer = p.locator('.lw-ns-treffer').first(); console.log('treffer-elemente', await treffer.count()); await treffer.click().catch(() => {}); await p.waitForTimeout(1500);
  const nach = await p.evaluate(() => { const s = Array.from(document.querySelectorAll('.lw-seite[data-seite]')); const i = s.findIndex(x => { const r = x.getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; }); const sv = s[i]; return { sichtbareSeite: i + 1, sichtbarHatText: sv ? sv.innerText.trim().length > 50 : false, fern: sv ? sv.classList.contains('lw-fern') : null, status: ((document.querySelector('#lw-status') || {}).innerText || '').split('\n')[1] || '' }; });
  await p.screenshot({ path: ZIEL });
  console.log(JSON.stringify({ liste, listeSpaeter, nach, fehler: f })); await b.close(); })();
