const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().click(); await p.keyboard.type('abc'); await p.waitForTimeout(800);
 const r = {}; r.anzahl = await p.evaluate(() => document.querySelectorAll('[data-verlauf-knopf], #lw-kopf-verlauf').length);
 r.ort = await p.evaluate(() => { const k = document.getElementById('lw-kopf-verlauf'); return k && (k.parentElement.id + ' vor ' + (k.nextElementSibling||{}).id); });
 await p.click('#lw-kopf-verlauf'); await p.waitForTimeout(500);
 r.offen = await p.evaluate(() => { const k = document.getElementById('lw-kopf-verlauf'), l = document.querySelector('.lw-verlauf-klapp'); return { l: !!l, exp: k.getAttribute('aria-expanded'), kr: Math.round(k.getBoundingClientRect().right), lr: l && Math.round(l.getBoundingClientRect().right), n: l && l.querySelectorAll('button').length }; });
 await p.screenshot({ path: O+'/D3-im-kopf.png', clip:{x:700,y:0,width:740,height:420} });
 await p.click('#lw-kopf-verlauf'); await p.waitForTimeout(400);
 r.zu = await p.evaluate(() => ({ l: !!document.querySelector('.lw-verlauf-klapp'), fokus: document.activeElement && document.activeElement.id }));
 await p.screenshot({ path: O+'/D-alles-ganz.png' });
 console.log(JSON.stringify({ r, f })); await b.close(); })();
