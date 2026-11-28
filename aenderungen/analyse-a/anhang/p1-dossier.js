// Belastungsprobe 1: 160-Seiten-HTML-Dossier übernehmen (Bausteine und Original), messen. Aufruf: node p1-dossier.js PORT
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const PORT = process.argv[2] || 8861, DIR = __dirname, log = (...a) => console.log(...a);
const R = {};
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, acceptDownloads: true });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', e => fehler.push('pageerror: ' + e.message)); p.on('crash', () => console.log('ABSTURZ')); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') fehler.push(m.type() + ': ' + m.text().slice(0, 200)); });
  await p.goto('http://127.0.0.1:' + PORT + '/neu/index.html');
  await p.waitForFunction(() => window.LW && LW.ablage && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  const befehl = async (t) => { await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type(t); await p.waitForTimeout(800); await p.keyboard.press('Enter'); await p.waitForTimeout(800); };
  const importiere = async (datei, knopf) => {
    const fc = p.waitForEvent('filechooser', { timeout: 15000 });
    await befehl('HTML-Dossier übernehmen');
    const c = await fc; const t0 = Date.now(); await c.setFiles(path.join(DIR, datei));
    await p.getByRole('button', { name: knopf }).click({ timeout: 15000 }).catch(e => log('knopf fehlt', knopf, e.message.slice(0, 80)));
    const tK = Date.now();
    await p.waitForFunction(() => document.querySelector('.lw-toast') && /übernommen|nicht|zu gross/i.test(Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent).join(' ')), null, { timeout: 240000 }).catch(() => log('kein toast'));
    return { ms: Date.now() - tK, toasts: await p.evaluate(() => Array.from(document.querySelectorAll('.lw-toast')).map(x => x.textContent.slice(0, 160))) };
  };
  // A: in Bausteine umwandeln
  let r = await importiere('dossier-160.html', 'In Bausteine umwandeln'); R.bausteineImport = r;
  await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  // Bericht-Dialog schliessen
  for (let i = 0; i < 3; i++) { const d = p.getByRole('button', { name: 'Schliessen' }); if (await d.count()) await d.first().click().catch(() => {}); await p.waitForTimeout(300); }
  await p.waitForTimeout(3000);
  R.dokA = await p.evaluate(() => { const d = LW.zustand.doc; return { art: d && d.art, seiten: d && d.seiten.length, seitenDom: document.querySelectorAll('.lw-seite[data-seite]').length, gezeichnet: document.querySelectorAll('.lw-seite[data-seite] .lw-rahmen').length, json: JSON.stringify(d).length, heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, stories: d && d.stories ? Object.keys(d.stories).length : 0 }; });
  log('dokA', JSON.stringify(R.dokA));
  await p.screenshot({ path: path.join(DIR, 'p1-bausteine.png') });
  // Speichern: warten auf Statusanzeige
  const status = async () => p.evaluate(() => { const e = document.querySelector('[class*=speicher], .lw-status-speichern, [data-speicher]'); return e ? e.textContent.trim().slice(0, 60) : null; });
  R.statusNachImport = await status();
  // Tippen auf Seite 1 und auf letzter Seite: Event Timing
  const tippe = async (selSeite) => {
    const loc = p.locator('.lw-seite[data-seite]').nth(selSeite).locator('[contenteditable=true] p, .lw-rahmen p').first();
    await loc.scrollIntoViewIfNeeded(); await loc.click(); await p.keyboard.press('End');
    await p.evaluate(() => { window.__ev = []; window.__po = new PerformanceObserver(l => l.getEntries().forEach(e => { if (e.name === 'keydown' || e.name === 'keypress' || e.name === 'input' || e.name === 'keyup') window.__ev.push(Math.round(e.duration)); })); window.__po.observe({ type: 'event', durationThreshold: 16, buffered: false }); });
    const t0 = Date.now(); await p.keyboard.type(' Messung mit zwanzig Zeichen', { delay: 60 }); const t = Date.now() - t0;
    await p.waitForTimeout(800);
    return p.evaluate(() => { window.__po.disconnect(); const v = window.__ev.slice().sort((a, b) => a - b); return { n: v.length, median: v[Math.floor(v.length / 2)] || null, max: v[v.length - 1] || null, ueber100: v.filter(x => x > 100).length }; });
  };
  R.tippenSeite1 = await tippe(0).catch(e => 'fehler ' + e.message.slice(0, 100));
  const n = R.dokA.seitenDom; R.tippenLetzte = await tippe(Math.max(0, n - 2)).catch(e => 'fehler ' + e.message.slice(0, 100));
  log('tippen', JSON.stringify(R.tippenSeite1), JSON.stringify(R.tippenLetzte));
  // Verlauf-Speicher: 20 Wörter mit Pause > 1 s (je ein Schritt), Heap davor und danach (mit gc über CDP)
  const cdp = await ctx.newCDPSession(p); await cdp.send('HeapProfiler.enable');
  const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); return p.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1048576)); };
  R.storyZeichen = await p.evaluate(() => { const d = LW.zustand.doc; return d.stories ? Object.values(d.stories).map(s => JSON.stringify(s).length) : null; });
  R.heapVor = await heap(); const s0 = await p.evaluate(() => LW.verlaufListe().stand);
  for (let i = 0; i < 20; i++) { await p.keyboard.type(' wort' + i); await p.waitForTimeout(1150); }
  R.heapNach20 = await heap(); log('heap', R.storyZeichen, R.heapVor, R.heapNach20, R.schritte20); R.schritte20 = (await p.evaluate(() => LW.verlaufListe().stand)) - s0;
  // Inhaltsverzeichnis einfügen (Ctrl+Home, Befehl)
  await p.keyboard.press('Control+Home'); await p.waitForTimeout(500);
  let t0 = Date.now(); await befehl('Inhaltsverzeichnis'); await p.waitForTimeout(1500);
  R.verzeichnisDialog = await p.evaluate(() => Array.from(document.querySelectorAll('[role=dialog]')).map(e => e.innerText.slice(0, 400)));
  const ein = p.locator('[role=dialog]').getByRole('button', { name: /Einfügen/ }); if (await ein.count()) { t0 = Date.now(); await ein.first().click(); await p.waitForTimeout(2000); R.verzeichnisMs = Date.now() - t0; }
  R.nachVerzeichnis = await p.evaluate(() => ({ seiten: LW.zustand.doc.seiten.length, verlauf: LW.verlaufListe().schritte.slice(-3).map(s => s.titel) }));
  // Rückgängig
  t0 = Date.now(); await p.keyboard.press('Control+z'); await p.waitForTimeout(1500); R.rueckMs = Date.now() - t0;
  R.nachRueck = await p.evaluate(() => ({ seiten: LW.zustand.doc.seiten.length, verlauf: LW.verlaufListe().stand }));
  // Suche
  await p.keyboard.press('Control+f'); await p.waitForTimeout(800);
  await p.keyboard.type('Aufgabe 150'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
  R.suche = await p.evaluate(() => ({ markiert: (window.getSelection() + '').slice(0, 40), dialog: Array.from(document.querySelectorAll('.lw-suchen, [class*=suchen]')).map(e => e.innerText.slice(0, 200)).slice(0, 2) }));
  await p.screenshot({ path: path.join(DIR, 'p1-suche.png') });
  await p.keyboard.press('Escape');
  // Navigation-Bereich
  await befehl('Navigation'); await p.waitForTimeout(1200);
  R.navigation = await p.evaluate(() => { const e = document.querySelector('[class*=navigation]'); return e ? { eintraege: e.querySelectorAll('li, [role=treeitem], button').length, text: e.innerText.slice(0, 200) } : null; });
  await p.screenshot({ path: path.join(DIR, 'p1-navigation.png') });
  // Speichern abwarten
  await p.waitForTimeout(6000);
  R.ablageStat = await p.evaluate(() => JSON.parse(JSON.stringify(LW.ablage.stat)));
  R.statusEnde = await status();
  R.localStorage = await p.evaluate(() => { let s = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); s += k.length + (localStorage.getItem(k) || '').length; } return { eintraege: localStorage.length, zeichen: s }; });
  const idA = await p.evaluate(() => LW.zustand.doc.id);
  // Neu laden und wieder öffnen
  await p.reload(); await p.waitForFunction(() => window.LW && LW.ablage && LW.zustand, null, { timeout: 30000 }); await p.waitForTimeout(1500);
  t0 = Date.now(); await p.evaluate((id) => LW.oeffne(id), idA); await p.waitForFunction(() => LW.zustand.doc && document.querySelectorAll('.lw-seite[data-seite]').length > 100, null, { timeout: 120000 }).catch(() => {}); R.oeffnenMs = Date.now() - t0;
  R.nachLaden = await p.evaluate(() => ({ seiten: LW.zustand.doc && LW.zustand.doc.seiten.length, enthaeltMessung: JSON.stringify(LW.zustand.doc).indexOf('Messung mit zwanzig') >= 0 }));
  log('A', JSON.stringify(R, null, 1));
  // B: Original 1:1
  r = await importiere('dossier-160.html', 'Original 1:1'); R.originalImport = r;
  await p.waitForTimeout(3000);
  R.dokB = await p.evaluate(() => { const d = LW.zustand.doc; return d ? { art: d.art, seitenZahl: d.seitenZahl, htmlZeichen: (d.html || '').length } : null; });
  await p.screenshot({ path: path.join(DIR, 'p1-original.png') });
  await p.waitForTimeout(5000);
  R.ablageStatB = await p.evaluate(() => JSON.parse(JSON.stringify(LW.ablage.stat)));
  R.fehler = fehler.slice(0, 30);
  fs.writeFileSync(path.join(DIR, 'p1-ergebnis.json'), JSON.stringify(R, null, 1));
  log(JSON.stringify(R, null, 1));
  await b.close();
})();
