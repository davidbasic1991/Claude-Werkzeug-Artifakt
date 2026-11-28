// Belastungsprobe 3: grosser Scan, Export Word/PDF/PowerPoint, Word wieder einlesen. Aufruf: node p3-export.js PORT
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const PORT = process.argv[2] || 8861, DIR = __dirname, log = (...a) => console.log(...a); const R = {};
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, acceptDownloads: true });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', e => fehler.push('pageerror: ' + e.message)); p.on('console', m => { if (m.type() === 'error') fehler.push('console: ' + m.text().slice(0, 200)); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  // Grosser «Scan» 6000×4200 px als JPEG (Rauschen, damit er gross bleibt)
  const b64 = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 6000; c.height = 4200; const g = c.getContext('2d'); const im = g.createImageData(6000, 4200); for (let i = 0; i < im.data.length; i += 4) { const v = (Math.random() * 255) | 0; im.data[i] = v; im.data[i + 1] = (v * 0.8) | 0; im.data[i + 2] = (v * 0.6) | 0; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); const bl = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.95)); const ab = new Uint8Array(await bl.arrayBuffer()); let s = ''; for (let i = 0; i < ab.length; i += 32768) s += String.fromCharCode.apply(null, ab.subarray(i, i + 32768)); return btoa(s); });
  fs.writeFileSync(path.join(DIR, 'scan.jpg'), Buffer.from(b64, 'base64')); R.scanBytes = fs.statSync(path.join(DIR, 'scan.jpg')).size;
  await p.evaluate(() => LW.neu('Exportprobe', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  await p.keyboard.type('Wasser im Alltag'); await p.keyboard.press('Enter');
  for (let i = 0; i < 6; i++) { await p.keyboard.type('Absatz ' + i + ': Die Lernenden untersuchen, wie viel Wasser eine Familie an einem Tag braucht, und vergleichen die Werte.'); await p.keyboard.press('Enter'); }
  await p.waitForTimeout(1200);
  // Bild einfügen (frei) über Dateiwahl
  const fc = p.waitForEvent('filechooser', { timeout: 15000 }); const t0 = Date.now();
  await p.evaluate(() => LW.fuehreAus('bild.frei')); const c = await fc.catch(() => null);
  if (c) { await c.setFiles(path.join(DIR, 'scan.jpg')); await p.waitForTimeout(6000); }
  R.bildMs = Date.now() - t0;
  R.bild = await p.evaluate(() => { const d = LW.zustand.doc; const r = d.seiten.flatMap(s => s.rahmen).filter(r => r.typ === 'bild'); return { bildrahmen: r.length, medienId: r[0] && (r[0].medienId || r[0].medien || null), docJson: JSON.stringify(d).length }; });
  if (R.bild.medienId) R.medium = await p.evaluate((id) => LW.medien && LW.medien.info ? LW.medien.info(id) : null, R.bild.medienId).catch(() => null);
  await p.waitForTimeout(3000);
  R.ablage = await p.evaluate(() => { let n = 0, s = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^lw1:m-/.test(k)) { n++; s += localStorage.getItem(k).length; } } return { medienEintraege: n, medienZeichen: s }; });
  await p.screenshot({ path: path.join(DIR, 'p3-bild.png') });
  const lade = async (id, name) => { const dl = p.waitForEvent('download', { timeout: 120000 }); const t = Date.now(); await p.evaluate((x) => LW.fuehreAus(x), id); await p.waitForTimeout(1500);
    const k = p.getByRole('button', { name: /speichern|Exportieren|Herunterladen/i }); if (await k.count() && !(await dl.then(() => 1, () => 0).catch(() => 0))) { } 
    const d = await dl.catch(() => null); if (!d) return { fehlt: true }; const f = path.join(DIR, name); await d.saveAs(f); return { bytes: fs.statSync(f).size, ms: Date.now() - t }; };
  R.docx = await lade('export.docx', 'probe.docx');
  R.pptxHinweis = 'Dokument, nicht Präsentation';
  R.pdf = await lade('export.pdf', 'probe.pdf');
  R.toasts = await p.evaluate(() => Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent.slice(0, 200)));
  const vorher = await p.evaluate(() => { const d = LW.zustand.doc; const st = d.stories ? Object.values(d.stories) : []; return { absaetze: st.reduce((n, s) => n + s.bloecke.length, 0), text: st.map(s => s.bloecke.map(b => (b.html || '').replace(/<[^>]+>/g, '')).join('|')).join('#').slice(0, 300), rahmen: d.seiten.flatMap(s => s.rahmen).map(r => r.typ + ':' + r.rolle) }; });
  R.vorher = vorher;
  if (R.docx.bytes) { const fc2 = p.waitForEvent('filechooser', { timeout: 15000 }); await p.evaluate(() => LW.fuehreAus('import.docx')); const c2 = await fc2.catch(() => null);
    if (c2) { await c2.setFiles(path.join(DIR, 'probe.docx')); await p.waitForTimeout(8000); for (let i = 0; i < 2; i++) { const s = p.getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); } }
    R.nachher = await p.evaluate(() => { const d = LW.zustand.doc; const st = d.stories ? Object.values(d.stories) : []; return { titel: d.titel, absaetze: st.reduce((n, s) => n + s.bloecke.length, 0), text: st.map(s => s.bloecke.map(b => (b.html || '').replace(/<[^>]+>/g, '')).join('|')).join('#').slice(0, 300), rahmen: d.seiten.flatMap(s => s.rahmen).map(r => r.typ + ':' + r.rolle) }; }); }
  if (R.pdf.bytes) { const t = fs.readFileSync(path.join(DIR, 'probe.pdf')).toString('latin1'); R.pdfSeiten = (t.match(/\/Type\s*\/Page[^s]/g) || []).length; R.pdfStructTree = /StructTreeRoot/.test(t); }
  if (process.argv[3]) await p.screenshot({ path: process.argv[3] }); R.fehler = fehler; fs.writeFileSync(path.join(DIR, 'p3-' + PORT + '.json'), JSON.stringify(R, null, 1)); log(JSON.stringify(R, null, 1)); await b.close();
})();
