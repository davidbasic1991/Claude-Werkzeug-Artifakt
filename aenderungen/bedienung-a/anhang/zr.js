const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.evaluate(() => { const l = document.getElementById('vorschau-leiste'); if (l) l.style.display = 'none'; });
 await p.screenshot({ path: O+'/zahnrad-kopf.png', clip:{x:900,y:0,width:540,height:60} });
 await p.click('#lw-kopf-hilfe'); await p.waitForTimeout(500);
 const r = { menu: await p.evaluate(() => [...document.querySelectorAll('.lw-menu-eintrag')].map(e => e.textContent.trim())) };
 await p.keyboard.press('Escape');
 await p.locator('#lw-band-o-reiter [role=tab]', {hasText:'Überprüfen'}).click(); await p.waitForTimeout(500);
 r.autokorrekturImBand = await p.evaluate(() => [...document.querySelectorAll('#lw-band-o-inhalt *')].some(e => e.children.length === 0 && /Autokorrektur/.test(e.textContent)));
 r.wellen = await p.evaluate(() => [...document.querySelectorAll('#lw-band-o-inhalt *')].some(e => e.children.length === 0 && /Wellenlinien/.test(e.textContent)));
 console.log(JSON.stringify({ r, f })); await b.close(); })();
