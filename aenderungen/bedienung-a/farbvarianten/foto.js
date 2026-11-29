const { chromium } = require('playwright'); const fs = require('fs'); const D = process.env.D; const liste = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
 const p = await ctx.newPage(); p.on('dialog', d => d.accept()); const f = []; p.on('pageerror', e => f.push(e.message));
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 if (!(await p.getByText('Vorschau Dokument', {exact:true}).count())) { await p.click('#vorschau-beispiele'); await p.waitForLoadState('load'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(2000); }
 await p.getByText('Vorschau Dokument', {exact:true}).first().click(); await p.waitForTimeout(2500);
 await p.evaluate(() => { const l = document.getElementById('vorschau-leiste'); if (l) l.style.display = 'none'; });
 await p.locator('[contenteditable=true] p.lw-b', {hasText:'Wasser kommt bei uns'}).first().dblclick(); await p.waitForTimeout(400);
 await p.mouse.move(700, 880);
 for (const v of liste) {
  await p.evaluate(() => { const s = document.getElementById('variante-css'); if (s) s.remove(); });
  if (v !== 'V0') { const css = fs.readFileSync(D + '/' + v + '.css', 'utf8') + '\n' + fs.readFileSync(D + '/gemeinsam.css', 'utf8'); await p.evaluate(c => { const s = document.createElement('style'); s.id = 'variante-css'; s.textContent = c; document.head.appendChild(s); }, css); }
  await p.waitForTimeout(900);
  await p.screenshot({ path: D + '/' + v + '.png' });
 }
 console.log(JSON.stringify({ fertig: liste, fehler: f })); await b.close(); })();
