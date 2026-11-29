const { chromium } = require('playwright'); const O = process.env.O;
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage(); p.on('dialog', d => d.accept()); const f=[]; p.on('pageerror', e=>f.push(e.message));
 await p.goto('http://127.0.0.1:8869/'); await p.waitForFunction(() => window.LW && LW.ablage, null, {timeout:30000}); await p.waitForTimeout(1500);
 const r = await p.evaluate(() => {
  var reg = {}; LW.einstellungen = { gruppe: function (id, def) { reg[id] = def; } }; LW.melde('einstellungen-bereit');
  var box = document.createElement('div'); box.style.cssText = 'position:fixed;left:400px;top:120px;width:520px;max-height:700px;overflow:auto;padding:18px;z-index:99999;border-radius:16px;background:rgb(var(--aussen));color:var(--text)';
  Object.keys(reg).sort(function (a, b) { return (reg[a].prio || 0) - (reg[b].prio || 0); }).forEach(function (id) { var h = document.createElement('h3'); h.textContent = reg[id].titel; box.appendChild(h); reg[id].zeichne(box); });
  document.body.appendChild(box);
  return { gruppen: Object.keys(reg), modell: [...box.querySelectorAll('select')].map(s => s.getAttribute('aria-label')) };
 });
 await p.waitForTimeout(500);
 await p.screenshot({ path: O + '/einst-gruppen-attrappe.png', clip: { x: 390, y: 110, width: 540, height: 600 } });
 await p.selectOption('select[aria-label="Modell im Chat"]', 'claude-sonnet-5-5');
 r.gemerkt = await p.evaluate(() => localStorage.getItem('lw-chat-modell'));
 console.log(JSON.stringify({ r, f })); await b.close(); })();
