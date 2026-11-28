// Prüft V4 im Browser: Broschüre aus einem Dokument mit Überschrift (Lesezeichen) und Link; Meldung nach dem Speichern. Aufruf: node p6-broschuere.js PORT
const { chromium } = require('playwright'); const PORT = process.argv[2], ZIEL = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true })).newPage(); const fehler = [];
  p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => { if (m.type() === 'error') fehler.push(m.text().slice(0, 150)); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Heftprobe', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  await p.keyboard.type('Kapitel eins'); await p.waitForTimeout(300);
  await p.getByText('Überschrift 1', { exact: true }).first().click().catch(() => {}); await p.waitForTimeout(500);
  await p.keyboard.press('End'); await p.keyboard.press('Enter'); await p.keyboard.type('Text mit Link.'); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.fuehreAus('export.pdf-dialog')); await p.waitForTimeout(800);
  const dl = p.waitForEvent('download', { timeout: 120000 });
  await p.getByRole('button', { name: 'Als Broschüre speichern' }).first().click(); await dl; await p.waitForTimeout(1500);
  const t = await p.evaluate(() => Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent.slice(0, 120)));
  await p.getByText('Bericht zeigen').last().click().catch(() => {}); await p.waitForTimeout(600);
  const d = await p.evaluate(() => Array.from(document.querySelectorAll('[role=dialog]')).map(e => e.innerText.slice(0, 500)));
  if (ZIEL) await p.screenshot({ path: ZIEL });
  console.log('Meldungen:', JSON.stringify(t)); console.log('Bericht:', JSON.stringify(d)); console.log('Vorlage Absatz 1:', await p.evaluate(() => { const s = Object.values(LW.zustand.doc.stories || {})[0]; return s ? s.bloecke[0].vorlage : LW.zustand.doc.seiten[0].rahmen[0].bloecke[0].vorlage; }), 'Fehler:', JSON.stringify(fehler));
  await b.close();
})();
