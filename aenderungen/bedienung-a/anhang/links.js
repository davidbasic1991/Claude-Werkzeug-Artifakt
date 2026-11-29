const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 const r = {};
 r.kopf = await p.evaluate(() => { const sb = document.getElementById('lw-seitenleiste'), z = sb.querySelector('.lw-sb-werkzeug'); const ys = [...z.querySelectorAll('[role=tab], [data-aktion]')].map(e => Math.round(e.getBoundingClientRect().top)); return { tabs: [...document.querySelectorAll('#lw-sl-reiter [role=tab]')].map(t => t.getAttribute('aria-label')), eineLinie: Math.max(...ys) - Math.min(...ys) <= 4, ansichtAbstand: Math.round(document.getElementById('lw-sl-ansicht').getBoundingClientRect().top - sb.getBoundingClientRect().top) }; });
 await p.screenshot({ path: O+'/links-seiten.png', clip:{x:0,y:150,width:320,height:400} });
 await p.click('#lw-sl-reiter-vaults'); await p.waitForTimeout(800);
 r.vaults = await p.evaluate(() => { const v = document.getElementById('lw-sl-vaults'); return { sicht: v && !v.hidden, inhalt: v && (v.querySelector('#lw-vp-suche') ? 'suche' : v.querySelector('[data-vault="grund"]') ? 'grund: ' + v.textContent.trim().slice(0,90) : v.textContent.slice(0,60)), akt: LW.seitenReiter.aktuell() }; });
 await p.screenshot({ path: O+'/links-vaults.png', clip:{x:0,y:150,width:320,height:500} });
 await p.click('#lw-sl-reiter-ziele'); await p.waitForTimeout(500);
 await p.screenshot({ path: O+'/links-ziele.png', clip:{x:0,y:150,width:320,height:400} });
 await p.click('#lw-seitenleiste [data-aktion="zu"]'); await p.waitForTimeout(600);
 await p.evaluate(() => LW.seitenReiter.zeige('vaults')); await p.waitForTimeout(800);
 r.wiederAuf = await p.evaluate(() => { const sb = document.getElementById('lw-seitenleiste'); return { breit: Math.round(sb.getBoundingClientRect().width), akt: LW.seitenReiter.aktuell() }; });
 console.log(JSON.stringify({ r, f })); await b.close(); })();
