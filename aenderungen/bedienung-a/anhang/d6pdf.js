const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message));
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().click(); await p.waitForTimeout(300);
 await p.evaluate(() => LW.fuehreAus('absatz.rahmen-beide')); await p.waitForTimeout(500);
 const res = await p.evaluate(async () => {
  const bytes = await LW.pdf.bytes(LW.zustand.doc, { art: 'pdf' });
  if (LW.pdfwerkstatt && LW.pdfwerkstatt.renderer) await LW.pdfwerkstatt.renderer.verfuegbar();
  const lib = window.pdfjsLib; if (!lib) return { n: bytes.length, lib: false, kandidaten: Object.keys(LW).filter(k => /pdf/i.test(k)) };
  const d = await lib.getDocument({ data: bytes }).promise; const pg = await d.getPage(1); const vp = pg.getViewport({ scale: 1.6 });
  const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
  return { n: bytes.length, url: c.toDataURL('image/png') }; });
 if (res.url) { const fs = require('fs'); fs.writeFileSync(O + '/D6-pdf-seite1.png', Buffer.from(res.url.split(',')[1], 'base64')); delete res.url; }
 console.log(JSON.stringify({ res, f })); await b.close(); })();
