const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message));
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage && LW.farben, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.evaluate(() => { const l = document.getElementById('vorschau-leiste'); if (l) l.style.display = 'none'; });
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().click(); await p.waitForTimeout(400); await p.mouse.move(700, 880);
 const reiter = async (n) => { await p.locator('#lw-band-o-reiter [role=tab]', {hasText:n}).first().click(); await p.waitForTimeout(600); };
 const weg = (namen) => p.evaluate((namen) => { const alle = [...document.querySelectorAll('#lw-band-o-inhalt button, #lw-band-o-inhalt [role=button], #lw-band-o-inhalt label')];
   namen.forEach(n => alle.filter(b => { const t = (b.getAttribute('aria-label') || b.getAttribute('data-tipp') || b.textContent || '').trim(); return t === n || t.startsWith(n + ' (') || t.startsWith(n + ':'); }).forEach(b => { (b.closest('.lw-bo-teil, .lw-bo-geteilt') || b).style.display = 'none'; })); }, namen);
 // vorher
 await p.screenshot({ path: O+'/kopf-vorher.png', clip:{x:0,y:0,width:1440,height:60} });
 await p.screenshot({ path: O+'/links-vorher.png', clip:{x:0,y:150,width:240,height:120} });
 await reiter('Ansicht'); await p.screenshot({ path: O+'/ansicht-vorher.png', clip:{x:0,y:55,width:1440,height:100} });
 await reiter('Überprüfen'); await p.screenshot({ path: O+'/pruefen-vorher.png', clip:{x:0,y:55,width:1440,height:100} });
 // nachher: Kopf
 await p.evaluate(() => {
   const sz = document.getElementById('lw-schnell'); if (sz) [...sz.querySelectorAll('button')].forEach(b => { const t = b.getAttribute('aria-label') || ''; if (/Drucken|anpassen/.test(t)) b.style.display = 'none'; });
   const w = document.getElementById('lw-kopf-werkzeug'), h = document.getElementById('lw-kopf-hilfe');
   const z = document.createElement('button'); z.className = 'lw-symbolknopf'; z.id = 'm-zahnrad'; z.title = 'Einstellungen';
   z.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2 1.2M17.8 15.3l2 1.2M4.2 16.5l2-1.2M17.8 8.7l2-1.2M5.6 4.9l1.7 1.7M16.7 17.4l1.7 1.7M5.6 19.1l1.7-1.7M16.7 6.6l1.7-1.7"/></svg>';
   z.style.cssText = 'width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;color:var(--text);background:transparent;border:0';
   w.insertBefore(z, h);
   const fix = document.querySelector('#lw-seitenleiste [data-aktion="fix"]'); if (fix) fix.style.display = 'none';
 });
 await p.waitForTimeout(400);
 await p.screenshot({ path: O+'/kopf-nachher.png', clip:{x:0,y:0,width:1440,height:60} });
 await p.screenshot({ path: O+'/links-nachher.png', clip:{x:0,y:150,width:240,height:120} });
 await reiter('Ansicht'); await weg(['Lineal','Navigationsbereich','Intelligente Führungslinien','Hilfslinien','Hilfslinien sperren','Raster anzeigen','Am Raster ausrichten','Grundlinienraster']);
 await p.waitForTimeout(400); await p.screenshot({ path: O+'/ansicht-nachher.png', clip:{x:0,y:55,width:1440,height:100} });
 await reiter('Überprüfen'); await weg(['Sprache','Autokorrektur','Wellenlinien']);
 await p.waitForTimeout(400); await p.screenshot({ path: O+'/pruefen-nachher.png', clip:{x:0,y:55,width:1440,height:100} });
 console.log(JSON.stringify({ f })); await b.close(); })();
