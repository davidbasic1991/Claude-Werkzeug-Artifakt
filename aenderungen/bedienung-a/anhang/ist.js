const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })).newPage(); const f=[];
 p.on('pageerror', e => f.push(e.message)); p.on('dialog', d => d.accept());
 await p.goto('http://127.0.0.1:8867/'); await p.waitForFunction(() => window.LW && LW.zustand && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1200);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.screenshot({ path: O+'/ist-ganz.png' });
 const r = await p.evaluate(() => {
  const vis = e => { const r = e.getBoundingClientRect(); return r.width>0 && r.height>0 && getComputedStyle(e).visibility!=='hidden'; };
  const txt = e => (e.getAttribute('aria-label')||e.getAttribute('data-tipp')||e.title||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,40);
  const box = e => { const r=e.getBoundingClientRect(); return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]; };
  const kopf = document.querySelector('header'); const band = document.querySelector('#lw-band, .lw-band');
  const links = [...document.querySelectorAll('[role=tab]')].filter(vis).map(e=>({t:txt(e),b:box(e)}));
  const werkzeug = [...document.querySelectorAll('button')].filter(vis).filter(e=>{const r=e.getBoundingClientRect(); return r.x>230&&r.x<290&&r.y>200;}).map(txt);
  const groesse = [...document.querySelectorAll('[class*=groesse], [data-tipp*=Schriftgr], [aria-label*=Schriftgr]')].filter(vis).map(e=>({c:e.className, t:txt(e), b:box(e)}));
  return { kopfH: kopf&&box(kopf), bandH: band&&box(band), kopfKnoepfe: kopf?[...kopf.querySelectorAll('button')].filter(vis).map(txt):[], tabs: links, werkzeug, groesse };
 });
 console.log(JSON.stringify(r,null,1));
 await p.screenshot({ path: O+'/ist-kopf-band.png', clip:{x:0,y:0,width:1440,height:190} });
 await p.screenshot({ path: O+'/ist-links.png', clip:{x:0,y:190,width:300,height:670} });
 await p.screenshot({ path: O+'/ist-rechts.png', clip:{x:1230,y:190,width:210,height:670} });
 await p.getByText('Wasser kommt bei uns', {exact:false}).first().dblclick(); await p.waitForTimeout(500); const dreh = p.locator('.lw-bo-groesse-wrap button').last(); if (await dreh.count()) { const dis = await dreh.getAttribute('aria-disabled'); console.log('dreh deaktiviert nach Wortwahl:', dis); await dreh.click({force:true}); await p.waitForTimeout(600); await p.screenshot({ path: O+'/ist-dreh.png', clip:{x:150,y:60,width:600,height:400} }); await p.keyboard.press('Escape'); }
 console.log(JSON.stringify({fehler:f})); await b.close(); })();
