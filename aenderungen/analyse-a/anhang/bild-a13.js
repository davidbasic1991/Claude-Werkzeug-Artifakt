// A13: Absatz mit 100 000 Zeichen einfügen (Zwischenablage), Zeit, Meldung, Absatzzahl, ⌘Z. Aufruf: node bild-a13.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://127.0.0.1:' + PORT }); const p = await ctx.newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Langer Absatz', 'dokument')); await p.waitForTimeout(2000);
  await p.evaluate(() => { let s = ''; while (s.length < 100000) s += 'Die Lernenden vergleichen die Werte und begründen ihre Wahl. '; return navigator.clipboard.writeText(s); });
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  const t0 = Date.now(); await p.keyboard.press('Control+v');
  await p.waitForFunction(() => LW.fluss && !LW.fluss.beschaeftigt(), null, { timeout: 300000, polling: 500 }).catch(() => {}); const ms = Date.now() - t0;
  const r = await p.evaluate(() => { const d = LW.zustand.doc, st = d.stories && Object.values(d.stories)[0]; return { absaetze: st ? st.bloecke.length : null, seiten: d.seiten.length, meldung: Array.from(document.querySelectorAll('.lw-toast')).map(t => t.textContent.slice(0, 140)), schritte: LW.verlaufListe().schritte.slice(-2).map(s => s.titel) }; });
  await p.screenshot({ path: ZIEL });
  await p.keyboard.press('Control+z'); await p.waitForTimeout(2500);
  const nachZ = await p.evaluate(() => { const d = LW.zustand.doc, st = d.stories && Object.values(d.stories)[0]; return { absaetze: st ? st.bloecke.length : null, zeichen: JSON.stringify(st || d.seiten[0]).length }; });
  console.log(JSON.stringify({ msBisRuhig: ms, r, nachZ, fehler: f })); await b.close(); })();
