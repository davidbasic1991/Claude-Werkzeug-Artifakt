const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 const r = {};
 r.rechts = await p.evaluate(() => { const z = document.querySelector('#lw-panel-reiter'); const ys = [...z.closest('.lw-sb-werkzeug').querySelectorAll('[role=tab], [data-aktion]')].map(e => Math.round(e.getBoundingClientRect().top)); return { tabs: [...z.querySelectorAll('[role=tab]')].map(t => t.getAttribute('aria-label') || t.textContent.trim()), eineLinie: Math.max(...ys) - Math.min(...ys) <= 4 }; });
 r.links = await p.evaluate(() => [...document.querySelectorAll('#lw-sl-reiter [role=tab]')].map(t => t.getAttribute('aria-label')));
 await p.evaluate(() => LW.fuehreAus('vault.suche')); await p.waitForTimeout(800);
 r.vaultBefehl = await p.evaluate(() => ({ akt: LW.seitenReiter.aktuell(), sicht: !document.getElementById('lw-sl-vaults').hidden }));
 await p.evaluate(() => LW.zeigePanel && LW.zeigePanel('vaults')); await p.waitForTimeout(500);
 r.zeigePanel = await p.evaluate(() => LW.seitenReiter.aktuell());
 await p.evaluate(() => LW.seitenReiter.zeige('seiten'));
 await p.click('#lw-panel-reiter [role=tab]:nth-child(2)'); await p.waitForTimeout(600);
 await p.screenshot({ path: O+'/D12-beide.png' });
 console.log(JSON.stringify({ r, f })); await b.close(); })();
