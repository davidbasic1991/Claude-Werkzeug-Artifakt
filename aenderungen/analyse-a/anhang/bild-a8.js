// A8: zwei Tabs, gleiches Dokument. Tab A tippt und speichert; kommt in Tab B 'ablage-fremd'? Dann B «Meinen Stand behalten» (erzwingen): Fassung des fremden Stands? Aufruf: node bild-a8.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const f = [];
  const auf = async () => { const p = await ctx.newPage(); p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); }); await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand && LW.ablage, null, { timeout: 30000 }); await p.waitForTimeout(1500); return p; };
  const A = await auf(); await A.evaluate(() => LW.neu('Zwei Fenster', 'dokument')); await A.waitForTimeout(2500); const id = await A.evaluate(() => LW.zustand.doc.id);
  const B = await auf(); await B.evaluate((i) => { window.__fremd = []; LW.an('ablage-fremd', d => window.__fremd.push(d)); return LW.oeffne(i); }, id); await B.waitForTimeout(2000);
  await A.bringToFront(); await A.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await A.keyboard.type('Text aus Fenster A'); await A.waitForTimeout(3500);
  const fremd = await B.evaluate(() => window.__fremd);
  await B.bringToFront(); await B.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await B.keyboard.type('Text aus Fenster B'); await B.waitForTimeout(3500);
  const status = await B.evaluate(() => ({ speicher: LW.zustand.speicher, leiste: (document.querySelector('#lw-status') || {}).innerText }));
  await B.screenshot({ path: ZIEL });
  let fass = null;
  await B.evaluate((i) => LW.ablage.speichern(LW.zustand.doc, { erzwingen: true }).catch(e => 'Fehler ' + e.message), id); await B.waitForTimeout(1000);
  fass = await B.evaluate((i) => LW.ablage.fassungen(i).then(l => l.map(x => x.name + (x.auto ? ' (auto)' : ''))), id);
  console.log(JSON.stringify({ meldungInB: fremd, statusB: status, fassungenNachErzwingen: fass, fehler: f })); await b.close(); })();
