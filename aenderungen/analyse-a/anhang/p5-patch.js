// Prüft V1 (Wiederholen nach schnellem Ctrl+Z) und V2 (Dauertippen wird übernommen und gespeichert). Aufruf: node p5-patch.js PORT
const { chromium } = require('playwright'); const PORT = process.argv[2];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const fehler = [];
  p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => { if (m.type() === 'error') fehler.push(m.text().slice(0, 150)); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Patchprobe', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click();
  await p.keyboard.type('Eins'); await p.waitForTimeout(1500);
  await p.keyboard.type(' zwei'); await p.keyboard.press('Control+z'); await p.waitForTimeout(300);   // innerhalb 400 ms
  const nachZ = await p.evaluate(() => document.querySelector('.lw-seite[data-seite] .lw-rahmen p').textContent);
  await p.keyboard.press('Control+Shift+z'); await p.waitForTimeout(500);
  const nachY = await p.evaluate(() => document.querySelector('.lw-seite[data-seite] .lw-rahmen p').textContent);
  const toasts = await p.evaluate(() => Array.from(document.querySelectorAll('.lw-toast')).map(t => t.textContent.slice(0, 80)));
  console.log('V1 nach Ctrl+Z:', JSON.stringify(nachZ), 'nach Wiederholen:', JSON.stringify(nachY), 'Meldungen:', JSON.stringify(toasts));
  await p.keyboard.press('End');
  const s0 = await p.evaluate(() => LW.ablage.stat.geschrieben);
  await p.keyboard.type('a'.repeat(66), { delay: 150 });
  const s1 = await p.evaluate(() => LW.ablage.stat.geschrieben); const sch = await p.evaluate(() => LW.verlaufListe().stand);
  const status = await p.evaluate(() => document.querySelector('.lw-statusleiste, [class*=statusleiste]') ? document.querySelector('.lw-statusleiste, [class*=statusleiste]').innerText.slice(0, 60) : null);
  console.log('V2 Schreibvorgänge während 10 s Dauertippen (150 ms Abstand):', s1 - s0, 'Verlauf-Schritte:', sch, 'Fehler:', JSON.stringify(fehler));
  await b.close();
})();
