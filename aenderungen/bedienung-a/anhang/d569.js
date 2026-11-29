const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
 // Attrappe für sample, damit der Chat ohne echte Laufzeit geprüft werden kann
 await ctx.addInitScript(() => { window.__aufrufe = []; window.claude = { use: function (n) { return Promise.resolve(n === 'sample' ? function (p, o) { window.__aufrufe.push({ p: String(typeof p === 'string' ? p : JSON.stringify(p)).slice(-400), o: { model: o && o.model, effort: o && o.effort, tier: o && o.modelTier } }); if (o && o.onText) o.onText({ text: 'Vorschlag: «Wasser', delta: '' }); return Promise.resolve({ text: 'Vorschlag: «Wasser kommt aus dem Hahn.»' }); } : null); } }; });
 const p = await ctx.newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 const absatz = p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first();
 const r = {};
 // D5: Wort grösser, echte Schriftgrösse
 await absatz.dblclick(); await p.waitForTimeout(400);
 const k = p.locator('.lw-bo-drehknopf'); const bx = await k.boundingBox();
 await p.mouse.move(bx.x+20, bx.y+20); await p.mouse.down(); await p.mouse.move(bx.x+20, bx.y-10, {steps:8}); await p.mouse.up(); await p.waitForTimeout(600);
 r.d5 = await p.evaluate(() => { const s = window.getSelection(); const n = s.focusNode && (s.focusNode.nodeType===3 ? s.focusNode.parentElement : s.focusNode); return { wert: document.querySelector('.lw-bo-drehknopf').getAttribute('aria-valuenow'), fs: n && getComputedStyle(n).fontSize, txt: s.toString() }; });
 await p.keyboard.press('Control+z'); await p.waitForTimeout(400);
 // D5 1pt
 await absatz.dblclick(); await p.waitForTimeout(300); await k.focus(); await p.keyboard.press('Home'); await p.waitForTimeout(800);
 r.d5min = await p.evaluate(() => document.querySelector('.lw-bo-drehknopf').getAttribute('aria-valuenow'));
 await p.keyboard.press('Control+z'); await p.waitForTimeout(400);
 // D6: Menü und Linie
 await absatz.click(); await p.waitForTimeout(300);
 const rk = p.locator('[aria-label^="Rahmenlinien"], [data-tipp^="Rahmenlinien"]').first(); r.d6knopf = await rk.count();
 const pf = p.locator('.lw-bo-knopf--geteilt-pfeil, [aria-label*="Rahmenlinien"][aria-haspopup]').first();
 await p.evaluate(() => LW.fuehreAus('absatz.rahmen-unten')); await p.waitForTimeout(400);
 r.d6 = await p.evaluate(() => { const el = [...document.querySelectorAll('[contenteditable=true] p.lw-b')].find(e => /Wasser kommt bei uns/.test(e.textContent)); const cs = getComputedStyle(el); return { rl: el.getAttribute('data-rl'), unten: cs.borderBottomWidth + ' ' + cs.borderBottomStyle, akt: LW.rahmenlinieAktuell() }; });
 await p.screenshot({ path: O+'/D6-gebaut-linie.png', clip:{x:420,y:150,width:760,height:330} });
 // Menü öffnen über Pfeil des geteilten Knopfs
 const pfeil = await p.evaluate(() => { const k = [...document.querySelectorAll('[data-tipp^="Rahmenlinien"], [aria-label^="Rahmenlinien"]')][0]; if (!k) return null; const w = k.closest('.lw-bo-geteilt') || k.parentElement; const a = w.querySelector('[aria-haspopup]'); const r = (a||k).getBoundingClientRect(); return [r.x + r.width - 5, r.y + r.height/2]; });
 if (pfeil) { await p.mouse.click(pfeil[0], pfeil[1]); await p.waitForTimeout(500); }
 r.d6menu = await p.evaluate(() => [...document.querySelectorAll('[role=menu] [role^=menuitem], .lw-menu-eintrag')].map(e => e.textContent.trim()).slice(0,6));
 await p.screenshot({ path: O+'/D6-gebaut-menu.png', clip:{x:500,y:58,width:480,height:330} });
 await p.keyboard.press('Escape');
 await p.keyboard.press('Control+z'); await p.waitForTimeout(400);
 r.d6undo = await p.evaluate(() => { const el = [...document.querySelectorAll('[contenteditable=true] p.lw-b')].find(e => /Wasser kommt bei uns/.test(e.textContent)); return el.getAttribute('data-rl'); });
 // Opus B: Galerie-Fuss
 const auf = p.locator('[aria-label*="Formatvorlagen"][aria-haspopup], .lw-katalog-auf').first();
 if (await auf.count()) { await auf.click(); await p.waitForTimeout(500); }
 r.galerie = await p.evaluate(() => [...document.querySelectorAll('.lw-katalog-galerie-fuss button')].map(b => b.textContent + (b.getAttribute('aria-disabled') ? '(gesperrt)' : '')));
 await p.keyboard.press('Escape');
 // Layout > Auswahlbereich
 await p.locator('#lw-band-o-reiter [role=tab]', {hasText:'Layout'}).click(); await p.waitForTimeout(500);
 r.auswahlbereich = await p.evaluate(() => !!document.querySelector('#lw-band-o-inhalt [data-befehl="auswahlbereich.zeigen"], #lw-band-o-inhalt [aria-label="Auswahlbereich"]') || [...document.querySelectorAll('#lw-band-o-inhalt button')].some(b => /Auswahlbereich/.test(b.textContent + (b.getAttribute('aria-label')||''))));
 await p.locator('#lw-band-o-reiter [role=tab]', {hasText:'Start'}).click(); await p.waitForTimeout(300);
 // D9: Chat
 await absatz.dblclick(); await p.waitForTimeout(300);
 await p.evaluate(() => LW.fuehreAus('hilfe.fenster')); await p.waitForTimeout(800);
 r.d9da = await p.evaluate(() => ({ chat: !!document.querySelector('[data-chat="chat"]'), grund: (document.querySelector('[data-chat="grund"]')||{}).textContent || null, modelle: [...document.querySelectorAll('[data-chat="modell"] option')].map(o=>o.textContent) }));
 await p.selectOption('[data-chat="modell"]', { index: 1 }); await p.selectOption('[data-chat="effort"]', { index: 2 });
 await p.fill('[data-chat="eingabe"]', 'Mach das einfacher'); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
 const dlg = p.getByRole('button', { name: 'An Claude senden' }); if (await dlg.count()) { await dlg.click(); await p.waitForTimeout(1200); }
 r.d9 = await p.evaluate(() => ({ aufrufe: window.__aufrufe.map(a => a.o), ich: document.querySelectorAll('[data-chat="ich"]').length, claude: [...document.querySelectorAll('[data-chat="claude"]')].map(e => e.textContent.slice(0,60)), fehler: (document.querySelector('[data-chat="fehler"]')||{}).textContent || null }));
 const box = await p.evaluate(() => { const c = document.querySelector('[data-chat="chat"]'); const a = c.closest('aside') || c; const r = a.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
 await p.screenshot({ path: O+'/D9-gebaut.png', clip:{x:Math.max(0,box[0]-6),y:Math.max(0,box[1]-6),width:box[2]+12,height:Math.min(700,box[3]+12)} });
 const ueb = p.locator('[data-chat="uebernehmen"]').first(); if (await ueb.count()) { await ueb.click(); await p.waitForTimeout(600); }
 r.d9ueb = await p.evaluate(() => [...document.querySelectorAll('[contenteditable=true] p.lw-b')].map(e => e.textContent).find(t => /Hahn/.test(t)) || null);
 await p.screenshot({ path: O+'/D-gebaut-ganz.png' });
 console.log(JSON.stringify({ r, fehler: f }, null, 1)); await b.close(); })();
