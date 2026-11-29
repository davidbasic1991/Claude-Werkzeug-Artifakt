const { chromium } = require('playwright'); const O = process.env.O, PORT = process.env.PORT || 8869, B = +(process.env.B || 1440);
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: B, height: 900 } })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:'+PORT+'/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 const bib = await p.evaluate(() => ({ pfadIn: document.getElementById('lw-pfad').parentElement.className, kl: document.getElementById('lw-kopf').className }));
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 const m = await p.evaluate(() => { const r = e => e && e.getBoundingClientRect(); const band = document.getElementById('lw-band'), kopf = document.getElementById('lw-kopf'), rei = document.getElementById('lw-band-o-reiter');
  const tabs = [...rei.querySelectorAll('[role=tab]')].filter(t => !t.hidden && r(t).width > 0).map(t => t.textContent.trim());
  return { kopfH: Math.round(r(kopf).height), bandUnten: Math.round(r(band).bottom), reiterIn: rei.parentElement.id, tabs, pfadIn: document.getElementById('lw-pfad').parentElement.className, klappeIn: document.getElementById('lw-band-klappe').parentElement.id,
   ueberlauf: !!rei.querySelector('[aria-label*="Weitere"], .lw-bo-mehr'), verlauf: !!document.getElementById('lw-kopf-verlauf') }; });
 await p.screenshot({ path: O+'/D7-bau-'+B+'.png', clip:{x:0,y:0,width:B,height:200} });
 // Reiter wechseln + Klappe
 await p.locator('#lw-band-o-reiter [role=tab]', { hasText: 'Einfügen' }).first().click(); await p.waitForTimeout(500);
 const ein = await p.evaluate(() => document.querySelector('#lw-band-o-reiter [aria-selected=true]').textContent.trim());
 await p.click('#lw-band-klappe'); await p.waitForTimeout(500);
 const zu = await p.evaluate(() => Math.round(document.getElementById('lw-band').getBoundingClientRect().height));
 await p.click('#lw-band-klappe'); await p.waitForTimeout(500);
 // Pfad unten: Bibliothek klicken
 await p.locator('#lw-status #lw-pfad button', { hasText: 'Bibliothek' }).click(); await p.waitForTimeout(1200);
 const zur = await p.evaluate(() => ({ ansicht: LW.zustand.ansicht, pfadIn: document.getElementById('lw-pfad').parentElement.className, kl: document.getElementById('lw-kopf').className }));
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2000);
 const wieder = await p.evaluate(() => document.getElementById('lw-band-o-reiter').parentElement.id);
 await p.keyboard.press('Alt'); await p.waitForTimeout(400);
 console.log(JSON.stringify({ bib, m, ein, bandZuH: zu, zur, wieder, fehler: f }));
 await b.close(); })();
