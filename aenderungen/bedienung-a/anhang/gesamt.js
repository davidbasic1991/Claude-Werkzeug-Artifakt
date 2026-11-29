const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.evaluate(() => { const l = document.getElementById('vorschau-leiste'); if (l) l.style.display = 'none'; });
 const r = {};
 r.statusFarbknopf = await p.evaluate(() => !!document.querySelector('#lw-status [aria-label^="Farbe der Oberfläche"]'));
 await p.click('#lw-kopf-hilfe'); await p.waitForTimeout(900);
 r.fenster = await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].pop(); return d && { titel: (d.getAttribute('aria-label') || (d.querySelector('h2')||{}).textContent || '').trim(), gruppen: [...d.querySelectorAll('h2,h3,legend,[data-gruppe] > *:first-child')].map(h => h.textContent.trim()).filter(Boolean).slice(0, 20), claude: !!d.querySelector('[data-einst="claude"]'), farben: d.querySelectorAll('.lw-farbe-kachel').length }; });
 await p.screenshot({ path: O + '/gesamt-einstellungen.png' });
 const k = p.locator('.lw-farbe-kachel[data-farbe="blau"]'); if (await k.count()) { await k.click(); await p.waitForTimeout(600); }
 r.farbeNachKlick = await p.evaluate(() => document.body.getAttribute('data-farbe'));
 await p.screenshot({ path: O + '/gesamt-einstellungen-blau.png' });
 for (const n of ['Claude','Hilfe','Schreiben']) { const t = p.locator('[role=dialog] button, [role=dialog] [role=tab]', { hasText: n }).first(); if (await t.count()) { await t.click(); await p.waitForTimeout(400); await p.screenshot({ path: O + '/gesamt-' + n + '.png', clip:{x:280,y:160,width:880,height:560} }); } }
 r.claudeDa = await p.evaluate(() => !!document.querySelector('[data-einst="claude"]'));
 const sc = p.locator('[data-einst="claude"]'); if (await sc.count()) { await sc.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await p.screenshot({ path: O + '/gesamt-einstellungen-claude.png' }); }
 await p.keyboard.press('Escape'); await p.waitForTimeout(500);
 r.nachEsc = await p.evaluate(() => ({ offen: !![...document.querySelectorAll('[role=dialog]')].length, fokus: document.activeElement && document.activeElement.id }));
 await p.evaluate(() => LW.farben.setze('espresso'));
 console.log(JSON.stringify({ r, f }, null, 1)); await b.close(); })();
