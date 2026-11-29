// A9: Dokument, ⌘K «Papierformat», A3 quer, Übernehmen; Foto; dann ⌘Z. Aufruf: node bild-a9.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Plakatprobe', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.type('Plakat Titel'); await p.waitForTimeout(800);
  await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type('Papierformat'); await p.waitForTimeout(800);
  const treffer = await p.evaluate(() => Array.from(document.querySelectorAll('.lw-bf-eintrag')).slice(0, 3).map(e => e.innerText.replace(/\n/g, ' ')));
  await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  const dlg = await p.locator('.lw-dialog--papierformat').count();
  let nach = null, rueck = null;
  if (dlg) {
    await p.locator('input[data-papier=A3]').check(); await p.locator('input[data-papier=quer]').check(); await p.waitForTimeout(300);
    await p.screenshot({ path: ZIEL.replace('.png', '-dialog.png') });
    await p.getByRole('button', { name: 'Übernehmen' }).click(); await p.waitForTimeout(1500);
    nach = await p.evaluate(() => ({ format: LW.zustand.doc.format, seitePx: (() => { const r = document.querySelector('.lw-seite[data-seite]').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })(), haupt: LW.zustand.doc.seiten[0].rahmen.filter(r => r.rolle === 'haupt').map(r => [r.x, r.y, r.b, r.h]) }));
  }
  await p.screenshot({ path: ZIEL });
  if (dlg) { await p.keyboard.press('Escape'); await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.press('Control+z'); await p.waitForTimeout(1000); rueck = await p.evaluate(() => LW.zustand.doc.format); }
  console.log(JSON.stringify({ treffer, dialog: dlg, nach, nachRueckgaengig: rueck, fehler: f })); await b.close(); })();
