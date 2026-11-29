const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message));
 await p.goto('http://127.0.0.1:8867/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.evaluate(() => document.getElementById('vorschau-leiste') && (document.getElementById('vorschau-leiste').style.display='none'));
 await p.screenshot({ path: O+'/D-vorher-ganz.png' });
 await p.screenshot({ path: O+'/D7-vorher.png', clip:{x:0,y:0,width:1440,height:190} });
 await p.screenshot({ path: O+'/D8-vorher.png', clip:{x:0,y:190,width:240,height:400} });
 await p.screenshot({ path: O+'/D5-vorher.png', clip:{x:130,y:95,width:360,height:60} });
 await p.evaluate(() => { const t = [...document.querySelectorAll('[role=tab]')].find(e => /Claude/.test(e.getAttribute('aria-label')||e.textContent)); if (t) t.click(); }); await p.waitForTimeout(800); await p.screenshot({ path: O+'/D9-vorher.png', clip:{x:1230,y:190,width:210,height:600} });
 await p.screenshot({ path: O+'/D6-vorher.png', clip:{x:530,y:95,width:260,height:85} });
 await p.evaluate(() => {
  const css = document.createElement('style'); css.textContent = `
  .m-knopf{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:15px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#EDE3D6;font:13px Inter,system-ui;cursor:pointer}
  .m-dreh{display:inline-flex;align-items:center;gap:8px;padding:0 4px 0 2px}
  .m-knob{position:relative;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#5a504a,#2b2522);box-shadow:inset 0 0 0 2px #8C5832,0 2px 6px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;color:#F6EBDD;font:600 14px Inter}
  .m-knob:after{content:'';position:absolute;top:3px;left:50%;width:3px;height:9px;margin-left:-1.5px;border-radius:2px;background:#D39A68;transform-origin:50% 19px;transform:rotate(-40deg)}
  .m-skala{font:11px Inter;color:#B9AEA2;line-height:1.2}
  .m-menu{position:absolute;z-index:99999;min-width:250px;padding:6px;border-radius:12px;background:rgba(40,35,32,.97);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.5);font:13px Inter;color:#EDE3D6}
  .m-menu div{display:flex;gap:10px;align-items:center;padding:6px 10px;border-radius:7px}.m-menu div:hover,.m-menu .an{background:#8C5832}
  .m-menu hr{border:0;border-top:1px solid rgba(255,255,255,.12);margin:4px 6px}
  .m-ico{width:16px;height:16px;border:1px dashed #9b8f84;box-sizing:border-box}`;
  document.head.appendChild(css);
 });
 // D5: Drehknopf statt vier Wege
 await p.evaluate(() => {
  const w = document.querySelector('.lw-bo-groesse-wrap'); const z = w.parentElement;
  w.querySelector('.lw-bo-dreh-knopf').style.display='none';
  [...z.querySelectorAll('button')].filter(e=>/Schriftgrad (ver)/.test(e.getAttribute('aria-label')||'')).forEach(e=>e.style.display='none');
  const d = document.createElement('span'); d.className='m-dreh'; d.innerHTML='<span class="m-knob">12</span><span class="m-skala">pt<br>1–96</span>';
  w.querySelector('.lw-bo-groesse-kombi').style.display='none'; w.appendChild(d);
 });
 await p.waitForTimeout(300); await p.screenshot({ path: O+'/D5-nachher.png', clip:{x:130,y:95,width:360,height:60} });
 // D6: Rahmenlinien-Knopf im Absatz
 const r6 = await p.evaluate(() => {
  const g = document.querySelector('[data-gruppe=absatz]'); const zeilen = g.querySelectorAll('.lw-bo-zeile, [class*=zeile]'); const z = zeilen[zeilen.length-1] || g;
  const k = document.createElement('button'); k.className='lw-bo-knopf lw-bo-knopf--s lw-w'; k.style.cssText='width:auto;padding:0 6px;outline:2px solid #D39A68;outline-offset:1px';
  k.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#EDE3D6" stroke-width="1.2"><rect x="2" y="2" width="14" height="14" stroke-dasharray="2 2"/><line x1="2" y1="16" x2="16" y2="16" stroke-width="2.4" stroke-dasharray="0"/></svg> ▾';
  z.appendChild(k); const r = k.getBoundingClientRect();
  const m = document.createElement('div'); m.className='m-menu'; m.style.left=(r.left-60)+'px'; m.style.top=(r.bottom+6)+'px';
  m.innerHTML = ['Untere Rahmenlinie','Obere Rahmenlinie','Linke Rahmenlinie','Rechte Rahmenlinie','—','Kein Rahmen','Alle Rahmenlinien','Rahmenlinien aussen','—','Horizontale Linie','—','Rahmen und Schattierung…'].map((t,i)=>t==='—'?'<hr>':'<div class="'+(i===0?'an':'')+'"><span class="m-ico"></span>'+t+'</div>').join('');
  document.body.appendChild(m); return [r.left, r.top]; });
 await p.waitForTimeout(300); await p.screenshot({ path: O+'/D6-nachher.png', clip:{x:Math.max(0,r6[0]-330),y:95,width:600,height:440} });
 await p.evaluate(() => document.querySelectorAll('.m-menu').forEach(e=>e.remove()));
 // D8: Gliederung in Seiten
 await p.evaluate(() => {
  const r = document.getElementById('lw-sl-reiter'); [...r.querySelectorAll('[role=tab]')].forEach(t => { if (/Gliederung/.test(t.getAttribute('aria-label')||t.textContent)) t.style.display='none'; });
  const sb = document.getElementById('lw-seitenleiste'); const seg = document.createElement('div');
  seg.style.cssText='display:flex;margin:8px 10px 4px;padding:3px;border-radius:15px;background:rgba(0,0,0,.25);font:12px Inter;color:#EDE3D6';
  seg.innerHTML='<span style="flex:1;text-align:center;padding:4px 0;border-radius:12px;background:#8C5832">Miniaturen</span><span style="flex:1;text-align:center;padding:4px 0">Gliederung</span>';
  r.parentElement.insertBefore(seg, r.nextSibling);
 });
 await p.waitForTimeout(300); await p.screenshot({ path: O+'/D8-nachher.png', clip:{x:0,y:190,width:240,height:400} });
 // D7: Kopf und Band in einer Zeile (im Kopf selbst, Raster bleibt)
 const h7 = await p.evaluate(() => {
  const kopf = document.querySelector('header'); const bk = document.querySelector('.lw-band-kopf'); const band = document.getElementById('lw-band');
  const reiter = document.getElementById('lw-band-o-reiter'); const links = kopf.querySelector('.lw-kopf-links');
  const pfad = document.getElementById('lw-pfad'); const rechts = kopf.querySelector('.lw-kopf-rechts');
  reiter.style.cssText += ';display:flex;flex-wrap:nowrap;overflow:visible;width:auto;max-width:none;margin-left:10px';
  [...reiter.children].forEach(c => c.style.display = '');
  links.parentElement.insertBefore(reiter, links.nextSibling);
  const st = document.querySelector('footer, #lw-status, .lw-status'); if (st && pfad) { pfad.style.marginRight='16px'; st.insertBefore(pfad, st.firstChild); }
  const vl = document.createElement('button'); vl.className='m-knopf'; vl.title='Verlauf'; vl.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#EDE3D6" stroke-width="1.4"><circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/></svg>';
  rechts.insertBefore(vl, rechts.firstChild);
  bk.style.display = 'none';
  kopf.style.cssText += ';display:flex !important;flex-wrap:nowrap;align-items:center;gap:8px;grid-template-columns:none';
  const modus = document.getElementById('lw-modus');
  links.style.flex='none'; reiter.style.flex='none';
  const sp = document.createElement('span'); sp.style.flex='1'; kopf.insertBefore(sp, modus);
  modus.style.cssText += ';flex:none;position:static;transform:none;margin:0';
  rechts.style.cssText += ';flex:none;margin-left:6px';
  const gl = modus.querySelector('.lw-gleiter'); if (gl) gl.style.display='none';
  const akt = modus.querySelector('.lw-angekommen, [aria-pressed=true], [aria-checked=true]') || modus.querySelector('button'); if (akt) { akt.style.background='#8C5832'; akt.style.borderRadius='14px'; akt.style.color='#F6EBDD'; }
  const such = [...rechts.querySelectorAll('button')].find(b => /Befehle suchen/.test(b.getAttribute('aria-label')||b.textContent));
  if (such) { [...such.childNodes].forEach(n => { if (n.nodeType===3) n.textContent=''; else if (!n.querySelector || !n.querySelector('svg') && n.tagName!=='svg') n.style.display='none'; }); such.style.width='34px'; such.style.padding='0'; such.style.justifyContent='center'; }

  [...reiter.querySelectorAll('[role=tab]')].forEach(t => { t.style.padding='0 9px'; });
  window.dispatchEvent(new Event('resize'));
  const r = band.getBoundingClientRect(); return Math.round(r.bottom);
 });
 await p.waitForTimeout(1000);
 await p.screenshot({ path: O+'/D7-nachher.png', clip:{x:0,y:0,width:1440,height:190} });
 await p.screenshot({ path: O+'/D-nachher-ganz.png' });
 // D9: Claude-Chat mit Modell und Effort (Attrappe im Bereich rechts)
 await p.evaluate(() => {
  const t = [...document.querySelectorAll('[role=tab]')].find(e => /Claude/.test(e.getAttribute('aria-label')||e.textContent)); if (t) t.click();
 });
 await p.waitForTimeout(800);
 const box9 = await p.evaluate(() => {
  const sb = [...document.querySelectorAll('aside')].pop(); const r = sb.getBoundingClientRect();
  const m = document.createElement('div');
  m.style.cssText = `position:fixed;left:${r.left+4}px;top:${r.top+60}px;width:${r.width-8}px;height:${r.height-66}px;z-index:9999;padding:8px;box-sizing:border-box;background:#3a332f;border-radius:14px;display:flex;flex-direction:column;gap:8px;font:13px Inter;color:#EDE3D6`;
  m.innerHTML = `
   <div style="display:flex;gap:6px"><span class="m-knopf" style="flex:1;justify-content:space-between;white-space:nowrap;font-size:12px;padding:0 8px">Opus 5.5 ▾</span><span class="m-knopf" style="flex:1;justify-content:space-between;white-space:nowrap;font-size:12px;padding:0 8px">Mittel ▾</span></div>
   <div style="font-weight:600">Claude</div><div style="font-size:11px;color:#B9AEA2">Sieht: dieses Dokument und deine Markierung</div>
   <div style="flex:1;overflow:hidden;display:flex;flex-direction:column;gap:8px">
    <div style="align-self:flex-end;max-width:85%;background:#8C5832;color:#F6EBDD;padding:8px 10px;border-radius:12px 12px 2px 12px">Mach den markierten Absatz einfacher, für die 5. Klasse.</div>
    <div style="max-width:100%;background:rgba(255,255,255,.07);padding:8px 10px;border-radius:12px 12px 12px 2px;line-height:1.4">Vorschlag: «Wasser kommt bei uns aus dem Hahn. Wir waschen, kochen und trinken damit jeden Tag.»<div style="display:flex;gap:6px;margin-top:8px"><span class="m-knopf" style="height:26px;background:#8C5832">Übernehmen</span><span class="m-knopf" style="height:26px">Kopie</span></div></div>
   </div>
   <div style="display:flex;gap:6px;align-items:center;border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:6px 6px 6px 10px;background:rgba(0,0,0,.2)"><span style="flex:1;color:#9b8f84">Frag Claude zum Dokument…</span><span class="m-knopf" style="height:28px;width:28px;padding:0;justify-content:center;background:#8C5832">↑</span></div>`;
  document.body.appendChild(m); return [r.left, r.top, r.width, r.height]; });
 await p.waitForTimeout(300);
 await p.screenshot({ path: O+'/D9-nachher.png', clip:{x:Math.round(box9[0])-10,y:Math.round(box9[1])-10,width:Math.round(box9[2])+20,height:Math.min(700,Math.round(box9[3])+20)} });
 console.log(JSON.stringify({bandUnten: h7, fehler: f}));
 await b.close(); })();
