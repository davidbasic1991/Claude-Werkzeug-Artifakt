const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 const k = p.locator('.lw-bo-drehknopf');
 const info = () => p.evaluate(() => { const k = document.querySelector('.lw-bo-drehknopf'); const sel = window.getSelection(); const n = sel.anchorNode && (sel.anchorNode.nodeType===3 ? sel.anchorNode.parentElement : sel.anchorNode);
   return { now: k.getAttribute('aria-valuenow'), dis: k.getAttribute('aria-disabled'), text: sel.toString(), fs: n ? getComputedStyle(n).fontSize : null }; });
 const r = { alt: await p.evaluate(() => ({ plus: !!document.querySelector('[aria-label="Schriftgrad vergrössern"]'), dreh: !!document.querySelector('.lw-bo-dreh-knopf') })) };
 r.ohne = await info();
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().dblclick(); await p.waitForTimeout(400);
 r.wort = await info();
 const bx = await k.boundingBox(); r.box = bx;
 await p.screenshot({ path: O+'/D5-gebaut.png', clip:{x:130,y:58,width:380,height:100} });
 // Ziehen 30px hoch
 await p.mouse.move(bx.x+bx.width/2, bx.y+bx.height/2); await p.mouse.down(); await p.mouse.move(bx.x+bx.width/2, bx.y+bx.height/2-15, {steps:5}); await p.mouse.move(bx.x+bx.width/2, bx.y+bx.height/2-30, {steps:5});
 r.waehrend = await info(); await p.mouse.up(); await p.waitForTimeout(500); r.nachZug = await info();
 await p.screenshot({ path: O+'/D5-gebaut-gedreht.png', clip:{x:130,y:58,width:380,height:100} });
 // Rad
 await p.mouse.move(bx.x+bx.width/2, bx.y+bx.height/2); for (let i=0;i<3;i++){ await p.mouse.wheel(0,-100); await p.waitForTimeout(60); } await p.waitForTimeout(700); r.nachRad = await info();
 // Undo
 await p.keyboard.press('Control+z'); await p.waitForTimeout(500); r.undo1 = await info();
 await p.keyboard.press('Control+z'); await p.waitForTimeout(500); r.undo2 = await info();
 // Eintippen
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().dblclick(); await p.waitForTimeout(300);
 await k.click(); await p.waitForTimeout(300); await p.keyboard.type('2'); await p.keyboard.press('Enter'); await p.waitForTimeout(600); r.tipp2 = await info();
 // Liste
 await p.click('.lw-bo-groesse-pfeil'); await p.waitForTimeout(400); r.liste = await p.evaluate(() => [...document.querySelectorAll('[role=menu] [role^=menuitem], .lw-menu-eintrag')].slice(0,5).map(e=>e.textContent.trim()));
 await p.screenshot({ path: O+'/D5-gebaut-liste.png', clip:{x:130,y:58,width:420,height:420} });
 await p.keyboard.press('Escape');
 console.log(JSON.stringify({ r, fehler: f })); await b.close(); })();
