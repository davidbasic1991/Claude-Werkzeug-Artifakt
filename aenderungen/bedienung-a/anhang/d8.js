const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 const oeffne = async () => { await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
  if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
  await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500); };
 await oeffne();
 const st = () => p.evaluate(() => ({ tabs: [...document.querySelectorAll('#lw-sl-reiter [role=tab]')].map(t => t.getAttribute('aria-label') + (t.getAttribute('aria-selected')==='true'?'*':'')),
   schalter: (s => s && !s.hidden ? [...s.querySelectorAll('button')].map(k => k.textContent + (k.getAttribute('aria-pressed')==='true'?'*':'')).join('|') : 'versteckt')(document.getElementById('lw-sl-ansicht')),
   liste: !document.getElementById('lw-seitenliste').hidden, nav: !document.getElementById('lw-nav').hidden, akt: LW.seitenReiter.aktuell() }));
 const r = {};
 r.start = await st(); await p.screenshot({ path: O+'/D8-gebaut-miniaturen.png', clip:{x:0,y:190,width:240,height:420} });
 await p.click('#lw-sl-ansicht-gliederung'); await p.waitForTimeout(500); r.glied = await st(); await p.screenshot({ path: O+'/D8-gebaut-gliederung.png', clip:{x:0,y:190,width:240,height:420} });
 await p.click('#lw-sl-reiter-suchen'); await p.waitForTimeout(400); r.suchen = await st();
 await p.click('#lw-sl-reiter-seiten'); await p.waitForTimeout(400); r.zurueck = await st();
 await p.evaluate(() => LW.fuehreAus('navigation.zeigen')); await p.waitForTimeout(400); r.befehl = await st();
 await oeffne(); r.neuGeladen = await st();
 console.log(JSON.stringify({ r, fehler: f }, null, 0)); await b.close(); })();
