// A2: 160-Seiten-Dossier; 15 Tipp-Schritte auf verschiedenen Seiten + Absatz (Enter) + Löschen; alles zurück und wieder vor: Inhalt gleich? Speicher des Verlaufs. Aufruf: node bild-a2.js PORT ZIEL.png
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const fc = p.waitForEvent('filechooser'); await p.evaluate(() => LW.fuehreAus('import.html')); const c = await fc; await c.setFiles(path.join(__dirname, 'dossier-160.html'));
  await p.locator('[role=dialog]').getByRole('button', { name: 'In Bausteine umwandeln' }).click();
  await p.waitForFunction(() => /übernommen/.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 120000 }); await p.waitForTimeout(4000);
  for (let i = 0; i < 2; i++) { const s = p.locator('[role=dialog]').getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); }
  const inhalt = () => p.evaluate(() => JSON.stringify(LW.zustand.doc.stories) + '#' + LW.zustand.doc.seiten.length);
  await p.evaluate(() => { LW.TIPP_PAUSE = 0; LW.verlaufLeeren && LW.verlaufLeeren(); });   // Messhilfe: jeder Übernahme-Schritt ein eigener Schritt
  const start = await inhalt(); const s0 = await p.evaluate(() => LW.verlaufListe().stand);
  for (let i = 0; i < 15; i++) { const loc = p.locator('.lw-seite[data-seite]').nth(i * 9).locator('.lw-rahmen p').first(); await loc.scrollIntoViewIfNeeded(); await loc.click(); await p.keyboard.press('End'); await p.keyboard.type(' Schritt' + i); await p.waitForTimeout(700); if (i === 5) { await p.keyboard.press('Enter'); await p.keyboard.type('Neuer Absatz'); await p.waitForTimeout(700); } if (i === 9) { await p.keyboard.press('Shift+Home'); await p.keyboard.press('Delete'); await p.waitForTimeout(700); } }
  await p.waitForTimeout(1500);
  const ende = await inhalt(); const schritte = (await p.evaluate(() => LW.verlaufListe().stand)) - s0;
  const zeichen = await p.evaluate(() => LW.verlaufZeichen ? LW.verlaufZeichen() : null);
  const heap = await p.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1048576));
  await p.screenshot({ path: ZIEL });
  const t0 = Date.now(); for (let i = 0; i < schritte; i++) await p.evaluate(() => LW.rueckgaengig()); await p.waitForTimeout(1500); const msRueck = Date.now() - t0;
  const nachRueck = await inhalt();
  for (let i = 0; i < schritte; i++) await p.evaluate(() => LW.wiederholen()); await p.waitForTimeout(1500);
  const nachVor = await inhalt();
  console.log(JSON.stringify({ schritte, verlaufZeichen: zeichen, heapMB: heap, msAllesZurueck: msRueck, zurueckGleichStart: nachRueck === start, vorGleichEnde: nachVor === ende, geaendert: start !== ende, fehler: f })); await b.close(); })();
