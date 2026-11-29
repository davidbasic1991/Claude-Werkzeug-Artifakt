const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 const r = {};
 r.kopf = await p.evaluate(() => ({ claudeOben: !!document.getElementById('lw-kopf-claude'), claudeRechts: !![...document.querySelectorAll('[role=tab]')].find(t => /Claude/.test(t.getAttribute('aria-label')||'')), linksReiter: [...document.querySelectorAll('#lw-sl-reiter [role=tab]')].map(t=>t.getAttribute('aria-label')) }));
 await p.click('#lw-kopf-suche'); await p.waitForTimeout(500);
 await p.keyboard.type('Waschmaschine'); await p.waitForTimeout(500);
 r.liste = await p.evaluate(() => [...document.querySelectorAll('.lw-bf-gruppe, .lw-bf-eintrag')].map(e => (e.classList.contains('lw-bf-gruppe') ? '## ' : '') + e.textContent.trim().slice(0, 90)));
 await p.screenshot({ path: O+'/suche-oben.png', clip:{x:300,y:0,width:840,height:420} });
 const tr = p.locator('.lw-bf-eintrag', { hasText: 'Waschmaschine' }).first(); await tr.click(); await p.waitForTimeout(1200);
 r.nachKlick = await p.evaluate(() => ({ leiste: !!document.querySelector('.lw-such-zaehler'), zaehler: (document.querySelector('.lw-such-zaehler')||{}).textContent, feld: (document.querySelector('input[aria-label="Suchen"]')||{}).value, seite: LW.zustand.seitenId && LW.seitenNr(LW.zustand.seitenId) }));
 await p.screenshot({ path: O+'/suche-sprung.png' });
 await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 // Strg+F
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().click(); await p.keyboard.press('Control+f'); await p.waitForTimeout(500);
 r.strgF = await p.evaluate(() => ({ leiste: !!document.querySelector('.lw-such-zaehler'), linksSuchen: LW.seitenReiter.aktuell() }));
 console.log(JSON.stringify({ r, f }, null, 1)); await b.close(); })();
