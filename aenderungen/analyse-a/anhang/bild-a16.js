// A16: Form einfügen und wählen, ⌘K «Textumbruch», Enter; Foto. Aufruf: node bild-a16.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Umbruch', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.type('Text neben der Form.'); await p.waitForTimeout(800);
  await p.evaluate(() => LW.fuehreAus('form.einfuegen', 'rechteck')); await p.waitForTimeout(1200);
  const gew = await p.evaluate(() => LW.objekte.gewaehlteRahmen().map(r => r.typ));
  await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type('Textumbruch'); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  await p.screenshot({ path: ZIEL });
  console.log(JSON.stringify({ gewaehlt: gew, menue: await p.evaluate(() => Array.from(document.querySelectorAll('.lw-menu')).map(m => m.getAttribute('aria-label') + ': ' + m.innerText.replace(/\n/g, ' | ').slice(0, 160))), fehler: f })); await b.close(); })();
