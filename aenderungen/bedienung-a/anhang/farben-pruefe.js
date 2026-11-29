const { chromium } = require('playwright'); const O = process.env.O; const liste = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message)); p.on('console', m => { if (m.type()==='error') f.push(m.text().slice(0,160)); });
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage && LW.farben, null, {timeout:30000}); await p.waitForTimeout(1500);
 const start = await p.evaluate(() => ({ farbe: document.body.getAttribute('data-farbe'), logo: getComputedStyle(document.querySelector('#bs-hg stop')).stopColor }));
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.evaluate(() => { const l = document.getElementById('vorschau-leiste'); if (l) l.style.display = 'none'; });
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().dblclick(); await p.waitForTimeout(300); await p.mouse.move(700, 880);
 const r = {};
 for (const id of liste) {
  await p.evaluate(id => LW.farben.setze(id), id); await p.waitForTimeout(700);
  r[id] = await p.evaluate(() => { const st = document.querySelector('#bs-hg stop'); const fav = document.querySelector('link[rel=icon]').href; return { logo: getComputedStyle(st).stopColor, favLen: fav.length, text: getComputedStyle(document.body).color, kopf: getComputedStyle(document.getElementById('lw-kopf')).backgroundColor }; });
  await p.screenshot({ path: O + '/' + id + '.png' });
  await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type('seite'); await p.waitForTimeout(400);
  await p.screenshot({ path: O + '/' + id + '-dialog.png', clip: { x: 300, y: 0, width: 840, height: 520 } });
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  await p.click('#lw-status [aria-label^="Farbe der Oberfläche"]'); await p.waitForTimeout(400);
  await p.screenshot({ path: O + '/' + id + '-menu.png', clip: { x: 1040, y: 380, width: 400, height: 520 } });
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 }
 console.log(JSON.stringify({ start, r, fehler: f })); await b.close(); })();
