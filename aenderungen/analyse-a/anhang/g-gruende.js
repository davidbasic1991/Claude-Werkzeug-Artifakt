const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto('http://127.0.0.1:8861/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const zaehle = () => p.evaluate(() => { const r = { true: 0, grund: 0, ohneGrund: [] }; Object.keys(LW.befehle).forEach(id => { const a = LW.befehlAktiv(id); if (a === true) r.true++; else if (typeof a === 'string' && a.trim()) r.grund++; else r.ohneGrund.push(id + '=' + JSON.stringify(a)); }); return r; });
  const o = await zaehle();
  await p.evaluate(() => LW.neu('G', 'dokument')); await p.waitForTimeout(1500); const d = await zaehle();
  await p.evaluate(() => LW.neu('P', 'praesentation')); await p.waitForTimeout(1500); const pr = await zaehle();
  console.log(JSON.stringify({ ohneDokument: { aktiv: o.true, mitGrund: o.grund, ohneGrund: o.ohneGrund.length, bsp: o.ohneGrund.slice(0, 8) }, dokument: { aktiv: d.true, mitGrund: d.grund, ohneGrund: d.ohneGrund.length, bsp: d.ohneGrund.slice(0, 12) }, praesentation: { ohneGrund: pr.ohneGrund.length, bsp: pr.ohneGrund.slice(0, 8) } }, null, 1)); await b.close(); })();
