// A11: Kontext kopieren (Zwischenablage lesen), Antwort einfügen, Änderung 1 mit Enter übernehmen, ⌘Z. Aufruf: node bild-a11.js PORT ZIEL.png
const { chromium } = require('playwright');
(async () => { const [PORT, ZIEL] = process.argv.slice(2); const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://127.0.0.1:' + PORT }); const p = await ctx.newPage(); const f = [];
  p.on('pageerror', e => f.push(e.message)); p.on('console', m => { if (m.type() === 'error') f.push(m.text()); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html'); await p.waitForFunction(() => window.LW && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => LW.neu('Claude-Probe', 'dokument')); await p.waitForTimeout(2000);
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.type('Die Lernenden lessen den Text genau.'); await p.waitForTimeout(1500);
  const ck = async (t) => { await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type(t); await p.waitForTimeout(800); const tr = await p.evaluate(() => Array.from(document.querySelectorAll('.lw-bf-eintrag')).slice(0, 2).map(e => e.innerText.replace(/\n/g, ' '))); await p.keyboard.press('Enter'); await p.waitForTimeout(900); return tr; };
  const t1 = await ck('Kontext für Claude');
  let ablage = null; try { ablage = await p.evaluate(() => navigator.clipboard.readText()); } catch (e) { ablage = 'Fehler ' + e.message; }
  const id = (ablage || '').match(/\[(b_[^\]]+)\] Die Lernenden/); 
  for (let i = 0; i < 2; i++) { const s = p.getByRole('button', { name: 'Schliessen' }); if (await s.count()) await s.first().click().catch(() => {}); }
  const t2 = await ck('Änderungen von Claude prüfen');
  let erg = null;
  if (id) {
    await p.locator('[role=dialog] textarea').first().fill(JSON.stringify([{ block: id[1], alt: 'lessen', neu: 'lesen' }]));
    const weiter = p.locator('[role=dialog]').getByRole('button').filter({ hasNotText: 'Abbrechen' }).last(); await weiter.click(); await p.waitForTimeout(800);
    await p.screenshot({ path: ZIEL.replace('.png', '-liste.png') });
    await p.keyboard.press('Enter'); await p.waitForTimeout(800);
    erg = await p.evaluate(() => document.querySelector('.lw-seite[data-seite] .lw-rahmen p').textContent);
  }
  await p.screenshot({ path: ZIEL });
  for (let i = 0; i < 3; i++) await p.keyboard.press('Escape');
  await p.locator('.lw-seite[data-seite] .lw-rahmen p').first().click(); await p.keyboard.press('Control+z'); await p.waitForTimeout(800);
  const rueck = await p.evaluate(() => document.querySelector('.lw-seite[data-seite] .lw-rahmen p').textContent);
  console.log(JSON.stringify({ t1, ablageAnfang: (ablage || '').slice(0, 300), t2, nachUebernehmen: erg, nachRueck: rueck, verlauf: await p.evaluate(() => LW.verlaufListe().schritte.map(s => s.titel)), fehler: f })); await b.close(); })();
