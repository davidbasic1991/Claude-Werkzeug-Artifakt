// A10: Dokument «Ohne Vorlage» (wie LW.neu es nach der Bitte an B anlegt), Absatz tippen, Zeichen je Zeile messen. Aufruf: node bild-a10.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand && LW.ablage, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(async () => { const d = LW.neuesDokument('Zeilenlänge', 'dokument', { ohneVorlage: true }); await LW.ablage.speichern(d); return LW.oeffne(d.id); }); await p.waitForTimeout(2500);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  await p.keyboard.type('Die Lernenden lesen den Text zuerst still und markieren unbekannte Wörter. Danach vergleichen sie ihre Notizen in Partnerarbeit und klären offene Fragen gemeinsam mit der Lehrperson.', { delay: 3 });
  await p.waitForTimeout(800);
  const z = await p.evaluate(() => { const pEl = document.querySelector('.lw-seite[data-seite] .lw-rahmen p'); const tw = document.createTreeWalker(pEl, NodeFilter.SHOW_TEXT); let n, zeilen = {}; while ((n = tw.nextNode())) for (let i = 0; i < n.length; i++) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getClientRects()[0]; if (!q) continue; const y = Math.round(q.top); zeilen[y] = (zeilen[y] || 0) + 1; } const cs = getComputedStyle(pEl); return { zeichenJeZeile: Object.values(zeilen), groesse: cs.fontSize, raender: LW.zustand.doc.raender }; });
  await p.screenshot({ path: ZIEL });
  console.log(JSON.stringify({ z, fehler: f })); await b.close(); })();
