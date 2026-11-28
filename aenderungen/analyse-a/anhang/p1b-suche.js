// Nachtrag Probe 1: Suche, Navigation, Original 1:1 bei 160 Seiten. Aufruf: node p1b-suche.js PORT
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const PORT = process.argv[2] || 8861, DIR = __dirname, log = (...a) => console.log(...a); const R = {};
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const fehler = []; p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => { if (m.type() === 'error') fehler.push(m.text().slice(0, 200)); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const imp = async (knopf) => { const fc = p.waitForEvent('filechooser'); await p.evaluate(() => LW.fuehreAus('import.html')); const c = await fc; await c.setFiles(path.join(DIR, 'dossier-160.html')); await p.locator('[role=dialog]').getByRole('button', { name: knopf }).click(); const t = Date.now(); await p.waitForFunction(() => /übernommen/.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 120000 }); return Date.now() - t; };
  R.importMs = await imp('In Bausteine umwandeln'); await p.waitForTimeout(1500);
  for (let i = 0; i < 2; i++) { const s = p.locator('[role=dialog]').getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); await p.waitForTimeout(300); }
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  // Suche über Befehl (Taste ⌘F auf dem Mac; hier Linux)
  await p.evaluate(() => LW.fuehreAus('suchen.oeffnen')); await p.waitForTimeout(800);
  const feld = p.locator('input[type=search], input[type=text]').filter({ hasNot: p.locator('[disabled]') });
  R.suchfelder = await p.evaluate(() => Array.from(document.querySelectorAll('input')).filter(i => i.offsetParent).map(i => (i.placeholder || i.getAttribute('aria-label') || i.type)).slice(0, 10));
  const sf = p.locator('input:visible').filter({ has: p.locator(':scope') }); 
  const ziel = p.locator('input[aria-label="Im Dokument suchen"], input[placeholder="Im Dokument suchen"]').first();
  if (await ziel.count()) { await ziel.fill('Aufgabe 150'); const t = Date.now(); await ziel.press('Enter'); await p.waitForTimeout(1500); R.sucheMs = Date.now() - t; }
  R.sucheErgebnis = await p.evaluate(() => { const i = document.querySelector('input[aria-label="Im Dokument suchen"], input[placeholder="Im Dokument suchen"]'); let e = i; for (let k = 0; k < 4 && e; k++) e = e.parentElement; const s = Array.from(document.querySelectorAll('.lw-seite[data-seite]')); const nr = s.findIndex(x => { const r = x.getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; }) + 1; return { auswahl: String(window.getSelection()).slice(0, 40), seiteSichtbar: nr, umfeld: e ? e.innerText.slice(0, 300) : null }; });
  await p.screenshot({ path: path.join(DIR, 'p1b-suche.png') });
  await p.keyboard.press('Escape');
  const t1 = Date.now(); await p.evaluate(() => LW.fuehreAus('navigation.zeigen')); await p.waitForTimeout(1500); R.navMs = Date.now() - t1;
  await p.screenshot({ path: path.join(DIR, 'p1b-navigation.png') });
  R.nav = await p.evaluate(() => { const e = Array.from(document.querySelectorAll('[class*=navi], [class*=gliederung]')).filter(x => x.offsetParent)[0]; return e ? { klasse: e.className, eintraege: e.querySelectorAll('button, li, a').length, anfang: e.innerText.slice(0, 160) } : null; });
  // Original 1:1
  R.originalMs = await imp('Original 1:1'); await p.waitForTimeout(4000);
  R.original = await p.evaluate(() => { const f = document.querySelector('iframe'); let n = null; try { n = f && f.contentDocument ? f.contentDocument.querySelectorAll('section.page').length : null; } catch (e) { n = 'gesperrt'; } return { ansicht: LW.zustand.ansicht, art: LW.zustand.doc && LW.zustand.doc.art, seitenZahl: LW.zustand.doc && LW.zustand.doc.seitenZahl, iframes: document.querySelectorAll('iframe').length, sectionsImRahmen: n }; });
  await p.screenshot({ path: path.join(DIR, 'p1b-original.png') });
  R.fehler = fehler; fs.writeFileSync(path.join(DIR, 'p1b-ergebnis.json'), JSON.stringify(R, null, 1)); log(JSON.stringify(R, null, 1)); await b.close();
})();
