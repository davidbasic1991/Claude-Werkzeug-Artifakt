const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept());
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.click('#lw-seitenleiste [data-aktion="zu"]'); await p.waitForTimeout(1200);
 const r = await p.evaluate(() => { const q = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), getComputedStyle(e).display, getComputedStyle(e).position]; };
  const wl = document.querySelector('.lw-wl, #lw-werkzeugleiste, [class*=werkzeugleiste]');
  return { sb: q('#lw-seitenleiste'), zone: q('#lw-zone-seiten'), zoneKnopf: q('#lw-zone-seiten button'), wl: wl && [wl.id || wl.className, ...(()=>{const r=wl.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]})()] }; });
 await p.screenshot({ path: O+'/zu-links.png', clip:{x:0,y:150,width:500,height:500} });
 console.log(JSON.stringify(r)); await b.close(); })();
