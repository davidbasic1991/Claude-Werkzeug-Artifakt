const { chromium } = require('playwright');
const fs = require('fs');
const SP = '/tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad';
const BASE = 'http://127.0.0.1:8890';
const DUMP = SP + '/wt-vorschau/werkzeuge/site/lw-dump.json';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const konsole = [];
function ueberwache(page, tag) {
  page.on('pageerror', (e) => konsole.push(tag + ' pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') konsole.push(tag + ' console.error: ' + m.text()); });
}
const bericht = {};

async function oeffneWerkzeug(page) {
  await page.goto(BASE + '/neu/index.html');
  await page.waitForFunction(() => window.LW && LW.ablage && LW.neu && LW.lernpfad && LW.lpEinfuegen, null, { timeout: 60000 });
  await wait(1500);
}
async function speichere(page) {
  await page.evaluate(async () => { if (LW.fluss && LW.fluss.beschaeftigt) while (LW.fluss.beschaeftigt()) await new Promise((r) => setTimeout(r, 200)); });
  await wait(800);
  await page.evaluate(async () => { await LW.ablage.speichern(LW.zustand.doc); });
  await wait(500);
}
async function seiten(page) { return page.evaluate(() => LW.zustand.doc.seiten.length); }

/* tippt Absätze mit Formatvorlage in den aktuellen Rahmen */
async function schreibe(page, vorlage, text) {
  await page.evaluate((v) => LW.fuehreAus('vorlage.setzen', v), vorlage);
  await page.keyboard.insertText(text);
  await wait(60);
}
async function enter(page) { await page.keyboard.press('Enter'); await wait(60); }

const TEXTE = {
  1: ['Wasser kommt bei uns selbstverständlich aus dem Hahn. Wir waschen uns damit, kochen mit ihm und trinken es täglich, ohne lange darüber nachzudenken. Erst wenn die Leitung einmal ausfällt, merken wir, wie sehr der Alltag davon abhängt.',
      'In der Schweiz verbraucht jede Person im Durchschnitt rund 140 Liter Trinkwasser pro Tag. Der grösste Teil davon fliesst durch die Toilette, die Dusche und die Waschmaschine, nur ein kleiner Anteil wird getrunken oder zum Kochen gebraucht.',
      'Das Trinkwasser stammt zu etwa 80 Prozent aus Grund- und Quellwasser. Es muss darum nur wenig aufbereitet werden und gehört zu den am strengsten kontrollierten Lebensmitteln des Landes.',
      'Wer genauer hinschaut, entdeckt, dass Wasser im Haushalt an unzähligen Stellen eine Rolle spielt: beim Zähneputzen, beim Abwaschen, beim Blumengiessen und beim Putzen.',
      'Auch ausserhalb der eigenen vier Wände ist Wasser überall: Es speist die Brunnen in der Stadt, füllt die Schwimmbäder im Sommer und sorgt dafür, dass Wiesen und Äcker grün bleiben. Die Landwirtschaft und die Industrie brauchen sogar mehr Wasser als alle Haushalte zusammen.',
      'Wasser verlässt das Haus nicht unbemerkt. Was wir in den Abfluss giessen, landet in der Kanalisation und wird in der Kläranlage gereinigt, bevor es in einen Fluss oder See zurückkehrt. Auf diesem Weg legt es viele Kilometer zurück.',
      'Ein Blick auf die Wasseruhr zeigt, wie viel in einer Woche zusammenkommt. Wer den Zählerstand morgens und abends abliest, kann gut abschätzen, wo besonders viel verbraucht wird.'],
  2: ['Unser Körper besteht zu etwa 60 Prozent aus Wasser. Es transportiert Nährstoffe, regelt die Körpertemperatur und hilft den Nieren, Abfallstoffe auszuscheiden. Schon ein kleiner Mangel macht müde und erschwert das Denken.',
      'Erwachsene sollten täglich etwa anderthalb bis zwei Liter trinken. Dazu zählen auch Tee, Suppe und wasserreiche Früchte wie Melonen oder Gurken. Bei Hitze und beim Sport braucht der Körper deutlich mehr.',
      'Am besten eignet sich Leitungswasser. Es ist günstig, jederzeit verfügbar und verursacht keinen Verpackungsmüll. Eine wiederbefüllbare Flasche in der Schultasche spart Geld und schont die Umwelt.',
      'Viele Menschen merken ihren Durst erst spät. Ein Glas Wasser am Morgen und eines zu jeder Mahlzeit sind ein einfacher Anfang, um genügend zu trinken.',
      'Zuckerhaltige Getränke löschen den Durst nur kurz und liefern viele unnötige Kalorien. Ungesüsster Tee oder Wasser mit einer Zitronenscheibe sind die bessere Wahl, vor allem über den ganzen Tag verteilt.',
      'Auch die Qualität des Wassers spielt eine Rolle. In der Schweiz darf es ohne Bedenken direkt aus der Leitung getrunken werden. Wer unterwegs ist, findet in vielen Städten öffentliche Brunnen, an denen man die Flasche auffüllen kann.',
      'Kinder und ältere Menschen spüren den Durst besonders schlecht. Es lohnt sich deshalb, ihnen regelmässig ein Glas anzubieten, ohne dass sie darum bitten müssen.'],
  3: ['Wasser ist nicht unbegrenzt verfügbar, auch wenn die Schweiz als Wasserschloss Europas gilt. Trockene Sommer zeigen immer wieder, dass Quellen versiegen und Bäche austrocknen können.',
      'Wer sparsam damit umgeht, schont nicht nur die Umwelt, sondern auch den eigenen Geldbeutel. Wassersparende Armaturen, eine kurze Dusche und die Spartaste an der Toilette senken den Verbrauch spürbar.',
      'Auch beim Einkaufen lässt sich Wasser sparen. Für die Herstellung eines einzigen Kilogramms Rindfleisch werden mehrere tausend Liter Wasser gebraucht, für ein Kilogramm Kartoffeln nur ein Bruchteil davon.',
      'Regenwasser kann gesammelt und für den Garten oder die Toilettenspülung verwendet werden. So bleibt das kostbare Trinkwasser dem vorbehalten, wofür es wirklich nötig ist.',
      'Eine undichte Leitung oder ein tropfender Wasserhahn verschwenden über das Jahr gerechnet tausende Liter. Wer ein Leck früh bemerkt und meldet, spart nicht nur Wasser, sondern verhindert auch Schäden am Gebäude.',
      'Beim Duschen lässt sich viel erreichen: Wer den Hahn beim Einseifen kurz zudreht, braucht deutlich weniger Wasser und Energie zum Erwärmen. Das schont das Klima und die Haushaltskasse gleichermassen.',
      'Am Ende kommt es auf viele kleine Gewohnheiten an. Wenn alle ein wenig aufmerksamer mit Wasser umgehen, bleibt es auch für kommende Generationen in guter Qualität verfügbar.']
};

async function dokument1(page) {
  await page.evaluate(async () => { const d = await LW.neu('Vorschau Dokument', 'dokument'); return d.id; });
  await wait(1200);
  await page.click('#lw-seiten .lw-rahmen[data-rolle="haupt"]');
  await wait(300);
  await schreibe(page, 'titel', 'Wasser im Alltag'); await enter(page);
  await schreibe(page, 'standard', 'Ein kurzer Überblick darüber, wo uns Wasser begegnet, warum wir es brauchen und wie wir sorgfältig damit umgehen.'); await enter(page);
  const KAP = ['Wo wir Wasser brauchen', 'Wasser und unsere Gesundheit', 'Wasser sparen im Alltag'];
  for (let k = 1; k <= 3; k++) {
    await schreibe(page, 'u1', KAP[k - 1]); await enter(page);
    for (const t of TEXTE[k]) { await schreibe(page, 'standard', t); await enter(page); }
    if (k === 1) {
      await schreibe(page, 'standard', 'Die wichtigsten Verwendungen im Haushalt:'); await enter(page);
      const li = ['Toilettenspülung und Körperpflege', 'Wäsche waschen und Geschirr spülen', 'Kochen, Trinken und Pflanzen giessen'];
      for (let i = 0; i < li.length; i++) {
        await page.keyboard.insertText(li[i]); await wait(60);
        if (i === 0) await page.evaluate(() => LW.fuehreAus('liste.punkt'));
        await enter(page);
      }
      await page.evaluate(() => LW.fuehreAus('liste.punkt'));   // leeren Listenpunkt wieder zum Absatz machen
      await wait(100);
    }
    if (k === 2) {
      await schreibe(page, 'standard', 'Richtwerte für die tägliche Trinkmenge:'); await enter(page);
      await page.evaluate(() => LW.fuehreAus('tabelle.einfuegen', { zeilen: 4, spalten: 3, kopf: true }));
      await wait(400);
      const zellen = [['Gruppe', 'Alter', 'Menge pro Tag'], ['Kinder', '4 bis 8 Jahre', 'ca. 1,0 Liter'], ['Jugendliche', '13 bis 18 Jahre', 'ca. 1,5 Liter'], ['Erwachsene', 'ab 19 Jahren', 'ca. 1,5 bis 2 Liter']];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        await page.keyboard.insertText(zellen[r][c]); await wait(40);
        if (!(r === 3 && c === 2)) { await page.keyboard.press('Tab'); await wait(40); }
      }
      await page.keyboard.press('Control+End'); await wait(200);
    }
  }
  await wait(500);
  // Form und frei platziertes Bild
  await page.evaluate(async () => { if (LW.fluss && LW.fluss.beschaeftigt) while (LW.fluss.beschaeftigt()) await new Promise((r) => setTimeout(r, 200)); });
  await wait(800);
  await page.evaluate(() => { const d = LW.zustand.doc; LW.zustand.seitenId = d.seiten[d.seiten.length - 1].id; });
  await page.evaluate(() => LW.fuehreAus('form.einfuegen', 'rechteck'));
  await wait(500);
  await page.evaluate(async () => {
    const c = document.createElement('canvas'); c.width = 800; c.height = 500; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#8fd0f5'); g.addColorStop(1, '#e6f5ff'); x.fillStyle = g; x.fillRect(0, 0, 800, 500);
    x.fillStyle = '#f7d56a'; x.beginPath(); x.arc(660, 100, 55, 0, 7); x.fill();
    x.fillStyle = '#2a7fc2'; x.fillRect(0, 330, 800, 170); x.fillStyle = '#4aa0de';
    for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(70 + i * 140, 335, 90, 22, 0, 0, 7); x.fill(); }
    x.fillStyle = '#5b8c3a'; x.beginPath(); x.moveTo(0, 330); x.lineTo(180, 210); x.lineTo(340, 330); x.fill();
    x.fillStyle = '#7aa84d'; x.beginPath(); x.moveTo(230, 330); x.lineTo(430, 180); x.lineTo(600, 330); x.fill();
    const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
    LW.fuehreAus('bild.frei', { blob, name: 'wasser.png' });
  });
  await wait(1500);
  await page.evaluate(() => {
    LW.aendern('Lage und Alternativtext', (d) => {
      const s = d.seiten[d.seiten.length - 1];
      s.rahmen.forEach((r) => {
        if (r.typ === 'bild') { r.x = 35; r.y = 185; r.alt = 'Landschaft mit See, Bergen und Sonne'; }
        if (r.typ === 'form') { r.x = 150; r.y = 200; }
      });
    });
  });
  await wait(600);
  const info = await page.evaluate(() => LW.zustand.doc.seiten.map((s) => s.rahmen.map((r) => r.typ + (r.rolle ? ':' + r.rolle : '') + '@' + Math.round(r.x) + ',' + Math.round(r.y) + ' ' + Math.round(r.b) + 'x' + Math.round(r.h)).join(' | ')));
  console.log('Dok1 Rahmen je Seite:', JSON.stringify(info));
}
async function dokument2(page) {
  const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 15000 }), page.evaluate(() => { LW.fuehreAus('import.html'); })]);
  await fc.setFiles(SP + '/analyse-a/probe/dossier-160.html');
  await wait(1500);
  const knopf = page.getByRole('button', { name: 'In Bausteine umwandeln' });
  await knopf.waitFor({ timeout: 60000 });
  await page.screenshot({ path: SP + '/probe-dialog.png' });
  await knopf.click();
  await wait(3000);
  await page.evaluate(async () => { const t0 = Date.now(); while (!LW.zustand.doc || (LW.fluss && LW.fluss.beschaeftigt && LW.fluss.beschaeftigt())) { if (Date.now() - t0 > 240000) break; await new Promise((r) => setTimeout(r, 500)); } });
  await wait(2000);
  await page.getByRole('button', { name: 'Schliessen' }).click({ timeout: 10000 }).catch(() => {});
  await wait(500);
  await page.evaluate(() => { LW.aendern('Titel', (d) => { d.titel = 'Vorschau Langes Dossier'; }); });
  await wait(800);
  console.log('Dok2 Titel/Seiten:', await page.evaluate(() => LW.zustand.doc.titel + ' / ' + LW.zustand.doc.seiten.length + ' / ' + LW.zustand.doc.art));
}
async function dialogeSchliessen(page, tag) {
  for (let i = 0; i < 6; i++) {
    const txt = await page.evaluate(() => { const d = document.querySelector('#lw-dialoge .lw-schleier'); return d ? (document.querySelector('#lw-dialoge').innerText || '').slice(0, 120) : null; });
    if (txt === null) return;
    console.log(tag, 'Dialog:', JSON.stringify(txt));
    await page.keyboard.press('Escape'); await wait(500);
  }
}
async function dokument3(page) {
  await dialogeSchliessen(page, 'vor Dok3');
  await page.evaluate(async () => { await LW.neu('Vorschau Präsentation', 'praesentation'); });
  await wait(1500);
  const F = [['Wasser im Alltag', 'Wo begegnet uns Wasser jeden Tag?'],
    ['Wo wir Wasser brauchen', 'Toilette, Dusche und Waschmaschine verbrauchen am meisten.\nNur ein kleiner Teil wird getrunken oder zum Kochen gebraucht.\nRund 140 Liter pro Person und Tag in der Schweiz.'],
    ['Wasser und Gesundheit', 'Der Körper besteht zu etwa 60 Prozent aus Wasser.\nErwachsene trinken täglich anderthalb bis zwei Liter.\nLeitungswasser ist günstig und überall verfügbar.'],
    ['Wasser sparen', 'Kurz duschen und den Hahn beim Einseifen zudrehen.\nTropfende Hähne und Lecks früh melden.\nRegenwasser für den Garten sammeln.']];
  const info = await page.evaluate(() => JSON.stringify(LW.zustand.doc.seiten.map((s) => [s.layout, s.rahmen.map((r) => r.typ + ':' + (r.rolle || r.platzhalter))])));
  console.log('Dok3 Start:', info);
  for (let i = 1; i < F.length; i++) { await page.evaluate(() => { const d = LW.zustand.doc; LW.zustand.seitenId = d.seiten[d.seiten.length - 1].id; LW.fuehreAus('seite.neu'); }); await wait(600); }
  for (let i = 0; i < F.length; i++) {
    const sid = await page.evaluate((i) => { const id = LW.zustand.doc.seiten[i].id; LW.zustand.seitenId = id; LW.editor.zeige && LW.editor.zeige(id); return id; }, i);
    await wait(500);
    for (const [rolle, text] of [['titel', F[i][0]], ['inhalt', F[i][1]]]) {
      const sel = '#lw-seiten .lw-seite[data-seite="' + sid + '"] .lw-rahmen[data-rolle="' + rolle + '"]';
      await page.locator(sel).click({ position: { x: 20, y: 12 } });
      await wait(200);
      const zeilen = text.split('\n');
      for (let z = 0; z < zeilen.length; z++) { await page.keyboard.insertText(zeilen[z]); if (z < zeilen.length - 1) await page.keyboard.press('Enter'); await wait(50); }
      await wait(200);
    }
    if (i === 0) {
      // Untertitel der Titelfolie bleibt im Inhaltsrahmen
    }
  }
  console.log('Dok3 nach seite.neu:', await page.evaluate(() => JSON.stringify(LW.zustand.doc.seiten.map((s) => [s.layout, s.rahmen.map((r) => r.typ + ':' + (r.rolle || r.platzhalter))]))));
}
async function dokument4(page) {
  const t = (x) => ({ absaetze: [{ laeufe: x ? [{ text: x }] : [] }] });
  const SYM = { quelle: 'dossier', name: 'pencil' };
  const studio = { meta: { titel: 'Vorschau Lernpfad' }, zonen: [{ id: 'z_teila', titel: 'Wasser' }],
    seiten: [{ id: 'p_start', vorlage: 'kapitel', modus: 'auto', zone: 'z_teila', label: 'Start', bausteine: [
      { id: 'b_kopf', art: 'kopf', props: { text: t('BKU1 | LS 0.01 Wasser im Alltag') } },
      { id: 'b_kq', art: 'kq', props: { text: t('Wo begegnet uns Wasser im Alltag?'), beschriftungen: { kernfrage: t('Kernfrage') }, symbole: { symbol: SYM } } },
      { id: 'b_p', art: 'paragraph', props: { text: t('Wasser ist im Haushalt, im Körper und in der Natur überall im Spiel.') } }] }] };
  const docId = await page.evaluate(async (studio) => { const d = await LW.lernpfad.ausStudio(studio, {}, 'Vorschau Lernpfad'); await LW.ablage.speichern(d); await LW.oeffne(d.id); return d.id; }, studio);
  await wait(1500);
  const ids = ['titelseite', 'landkarte', 'auftakt', 'auftrag', 'wissen', 'zusammenfassung', 'lerncheck', 'loesung', 'glossar'];
  const TXT = ['Wasser im Alltag', 'Wir erkunden, wo Wasser vorkommt und wie wir damit umgehen.', 'Stell dir vor, der Wasserhahn bleibt einen Tag lang trocken. Was würde sich ändern?',
    'Notiere drei Tätigkeiten am Tag, bei denen du Wasser brauchst, und schätze die Menge.', 'Eine Person in der Schweiz verbraucht rund 140 Liter Trinkwasser pro Tag.',
    'Wasser ist lebenswichtig, wird täglich vielfältig genutzt und lässt sich mit kleinen Gewohnheiten sparen.', 'Wie viele Liter Trinkwasser braucht eine Person in der Schweiz etwa pro Tag?',
    'Etwa 140 Liter pro Person und Tag, am meisten für Toilette, Dusche und Wäsche.', 'Trinkwasser: Wasser, das ohne Bedenken getrunken werden darf.'];
  const res = [];
  for (let k = 0; k < ids.length; k++) {
    const r = await page.evaluate(async ([vid, text]) => {
      const warte = (ms) => new Promise((res) => setTimeout(res, ms));
      LW.zustand.seitenId = LW.zustand.doc.seiten[LW.zustand.doc.seiten.length - 1].id;
      let sid; try { sid = LW.fuehreAus('lp.seite.neu', vid); } catch (e) { return { vid, fehler: 'WURF ' + e.message }; }
      await warte(500);
      if (!sid) return { vid, fehler: 'keine Seite' };
      const seiteEl = document.querySelector('#lw-seiten [data-seite="' + sid + '"]');
      if (!seiteEl) return { vid, sid, fehler: 'Seite nicht gezeichnet' };
      const def = seiteEl.querySelectorAll('.lp-defekt').length;
      const feld = seiteEl.querySelector('[data-lp-edit]');
      let getippt = 'kein Feld';
      if (feld && feld.getBoundingClientRect().width) {
        feld.focus();
        const abs = feld.querySelectorAll(':scope > bs-a'), ziel = abs[abs.length - 1] || feld, rg = document.createRange();
        if (ziel.querySelector('br[data-platzhalter]') && !ziel.textContent) rg.setStart(ziel, 0); else { rg.selectNodeContents(ziel); rg.collapse(false); }
        const s = getSelection(); s.removeAllRanges(); s.addRange(rg);
        document.execCommand('insertText', false, text);
        LW.editor.syncAusDom('Tippen'); await warte(300);
        getippt = JSON.stringify(LW.zustand.doc.seiten.find((x) => x.id === sid)).indexOf(text.slice(0, 12)) >= 0 ? 'ja' : 'NEIN';
      } else if (feld) getippt = '0px';
      return { vid, defekt: def, getippt };
    }, [ids[k], TXT[k]]);
    res.push(r);
  }
  console.log('Dok4 Seiten:', JSON.stringify(res));
  bericht.d4_details = res;
}
async function alleSpeichern(page) {
  await page.evaluate(async () => { if (LW.jetztSpeichern) await LW.jetztSpeichern(true); });
  await wait(1500);
}
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); ueberwache(page, 'K1');
  await oeffneWerkzeug(page);
  await dokument1(page); await speichere(page); bericht.d1 = await seiten(page);
  await dokument2(page); await speichere(page); bericht.d2 = await seiten(page);
  await dokument3(page); await speichere(page); bericht.d3 = await seiten(page);
  await dokument4(page); await speichere(page); await alleSpeichern(page); bericht.d4 = await seiten(page);
  const dump = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.indexOf('lw1:') === 0) o[k] = localStorage.getItem(k); } return o; });
  fs.writeFileSync(DUMP, JSON.stringify(dump));
  bericht.schluessel = Object.keys(dump).length; bericht.bytes = fs.statSync(DUMP).size;
  console.log('Schluessel:', Object.keys(dump).join(', ').slice(0, 800));
  await browser.close();

  /* zweiter frischer Kontext */
  const b2 = await chromium.launch();
  const c2 = await b2.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p2 = await c2.newPage(); ueberwache(p2, 'K2');
  await p2.goto(BASE + '/einspielen.html');
  try { await p2.waitForFunction(() => /^fertig \d+/.test(document.title), null, { timeout: 60000 }); } catch (e) { bericht.einspielen = 'Timeout, Titel: ' + await p2.title(); }
  bericht.einspielenTitel = await p2.title();
  await oeffneWerkzeug(p2);
  const titel = ['Vorschau Dokument', 'Vorschau Langes Dossier', 'Vorschau Präsentation', 'Vorschau Lernpfad'];
  const lib = await p2.evaluate(() => document.body.innerText);
  bericht.bibliothekZeigt = titel.map((t) => t + ': ' + (lib.indexOf(t) >= 0));
  await p2.screenshot({ path: SP + '/beispiele-0-bibliothek.png' });
  for (let n = 0; n < 4; n++) {
    const karte = p2.getByText(titel[n], { exact: true }).first();
    try { await karte.click({ timeout: 5000 }); } catch (e) { bericht['oeffne' + (n + 1)] = 'Karte nicht klickbar: ' + e.message.split('\n')[0]; }
    await wait(300);
    let ok = await p2.evaluate((t) => !!(LW.zustand.doc && LW.zustand.doc.titel === t), titel[n]);
    if (!ok) { // Doppelklick / Id aus dem Index
      await p2.getByText(titel[n], { exact: true }).first().dblclick({ timeout: 3000 }).catch(() => {});
      await wait(300);
      ok = await p2.evaluate((t) => !!(LW.zustand.doc && LW.zustand.doc.titel === t), titel[n]);
    }
    if (!ok) {
      const id = await p2.evaluate(async (t) => { const l = await LW.ablage.liste(); const e = (l || []).find((x) => x.titel === t); return e && e.id; }, titel[n]).catch(() => null);
      if (id) { await p2.evaluate((i) => LW.oeffne(i), id); bericht['oeffne' + (n + 1) + 'Weg'] = 'LW.oeffne mit Id'; }
    }
    await wait(3000);
    const st = await p2.evaluate(() => ({ t: LW.zustand.doc && LW.zustand.doc.titel, n: LW.zustand.doc && LW.zustand.doc.seiten.length }));
    bericht['offen' + (n + 1)] = st;
    await p2.screenshot({ path: SP + '/beispiele-' + (n + 1) + '.png' });
    // zurück zur Bibliothek
    await oeffneWerkzeug(p2);
  }
  console.log(JSON.stringify(bericht, null, 1));
  console.log('Konsole:', konsole.length ? konsole : 'keine');
  await b2.close();
})();
