// Belastungsprobe 2: leeres Dokument und leere Plakatseite. Aufruf: node p2-leer.js PORT
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const PORT = process.argv[2] || 8861, DIR = __dirname, log = (...a) => console.log(...a); const R = {};
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', e => fehler.push('pageerror: ' + e.message)); p.on('crash', () => console.log('ABSTURZ der Seite')); p.on('console', m => { if (m.type() === 'error') fehler.push('console: ' + m.text().slice(0, 200)); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.screenshot({ path: path.join(DIR, 'p2-start.png') });
  // Neues Dokument über die Oberfläche
  const neuKnopf = p.getByRole('button', { name: /Neues Dokument/ }).first();
  R.neuKnopf = await neuKnopf.count(); if (R.neuKnopf) { await neuKnopf.click(); await p.waitForTimeout(1000); }
  R.neuDialog = await p.evaluate(() => Array.from(document.querySelectorAll('[role=dialog]')).map(e => e.innerText.slice(0, 600)));
  await p.screenshot({ path: path.join(DIR, 'p2-neu-dialog.png') });
  const anlegen = p.getByRole('button', { name: 'Anlegen' }); if (await anlegen.count()) { await anlegen.first().click(); await p.waitForTimeout(2000); } else { await p.evaluate(() => LW.neu('Leer', 'dokument')); await p.waitForTimeout(2000); R.neuUeberApi = true; }
  await p.screenshot({ path: path.join(DIR, 'p2-leeres-dokument.png') });
  R.leer = await p.evaluate(() => { const d = LW.zustand.doc; const s = document.querySelector('.lw-seite[data-seite]'); const r = s && s.querySelector('.lw-rahmen'); const ph = s && s.querySelector('[data-platzhalter], .lw-platzhalter, [placeholder]');
    return { art: d.art, format: d.format, raender: d.seitenRaender || null, vorlage: d.design || d.vorlagenPaket || null, hinweisText: s ? (getComputedStyle(s.querySelector('p') || s, '::before').content || '') : null, sichtbarerText: s ? s.innerText.slice(0, 200) : null, rahmenBreitePx: r ? Math.round(r.getBoundingClientRect().width) : null, seiteBreitePx: s ? Math.round(s.getBoundingClientRect().width) : null, raster: LW.ablage.gemerkt('raster', null), einrasten: LW.objekte && LW.objekte.einrasten ? LW.objekte.einrasten() : null }; });
  // Zeilenlänge: langen Absatz tippen und Zeichen der ersten Zeile zählen
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  await p.keyboard.type('Die Lernenden lesen den Text zuerst still und markieren unbekannte Wörter. Danach vergleichen sie ihre Notizen in Partnerarbeit und klären offene Fragen gemeinsam mit der Lehrperson.', { delay: 5 });
  await p.waitForTimeout(800);
  R.zeile = await p.evaluate(() => { const pEl = document.querySelector('.lw-seite[data-seite] .lw-rahmen p'); const t = pEl.firstChild; const tn = document.createTreeWalker(pEl, NodeFilter.SHOW_TEXT); let n, zeilen = {}; while ((n = tn.nextNode())) { for (let i = 0; i < n.length; i++) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getClientRects()[0]; if (!q) continue; const y = Math.round(q.top); zeilen[y] = (zeilen[y] || 0) + 1; } } const cs = getComputedStyle(pEl); return { zeichenJeZeile: Object.values(zeilen), schrift: cs.fontFamily, groesse: cs.fontSize }; });
  // Freies Objekt in Dokument: Textfeld einfügen über ⌘K
  const befehl = async (t) => { await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type(t); await p.waitForTimeout(800); R['ck:' + t] = await p.evaluate(() => Array.from(document.querySelectorAll('[role=option], .lw-bf-eintrag, li')).slice(0, 5).map(e => e.innerText.slice(0, 60))); await p.keyboard.press('Enter'); await p.waitForTimeout(1000); };
  await befehl('Textfeld');
  R.nachTextfeld = await p.evaluate(() => ({ rahmen: LW.zustand.doc.seiten[0].rahmen.map(r => ({ rolle: r.rolle, typ: r.typ, x: r.x, y: r.y, b: r.b, h: r.h })), umfluss: null }));
  await p.screenshot({ path: path.join(DIR, 'p2-textfeld.png') });
  // Plakat: Präsentation, Format eigenes A2 hoch
  await p.evaluate(() => LW.neu('Plakat', 'praesentation')); await p.waitForTimeout(2000);
  await befehl('Folienformat');
  R.formatDialog = await p.evaluate(() => Array.from(document.querySelectorAll('[role=dialog]')).map(e => e.innerText.slice(0, 600)));
  await p.screenshot({ path: path.join(DIR, 'p2-folienformat.png') });
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  await p.evaluate(() => LW.aendern('Plakatformat', d => LW.formatSetzen(d, 420, 594))); await p.waitForTimeout(1500);
  await p.screenshot({ path: path.join(DIR, 'p2-plakat.png') });
  R.plakat = await p.evaluate(() => { const d = LW.zustand.doc; return { format: d.format, layout: d.seiten[0].layout, rahmen: d.seiten[0].rahmen.map(r => ({ rolle: r.rolle, x: r.x, y: r.y, b: r.b, h: r.h })) }; });
  R.fehler = fehler; fs.writeFileSync(path.join(DIR, 'p2-ergebnis.json'), JSON.stringify(R, null, 1)); log(JSON.stringify(R, null, 1)); await b.close();
})();
