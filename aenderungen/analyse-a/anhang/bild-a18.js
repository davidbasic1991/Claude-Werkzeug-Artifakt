const { chromium } = require('playwright');
(async () => { const PORT = process.argv[2]; const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('K1', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.type('Kapitel'); await p.getByText('Überschrift 1', { exact: true }).first().click().catch(() => {}); await p.waitForTimeout(800);
  const r = await p.evaluate(() => { if (!LW.exportVerlust) return 'Funktion fehlt'; const o = {}; ['pdf', 'broschuere', 'doppelseiten', 'docx', 'pptx'].forEach(z => o[z] = LW.exportVerlust(LW.zustand.doc, z)); return o; });
  console.log(JSON.stringify({ r, fehler: f })); await b.close(); })();
