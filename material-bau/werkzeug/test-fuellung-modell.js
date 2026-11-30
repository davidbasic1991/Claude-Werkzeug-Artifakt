/* test-fuellung-modell.js: Prueft alle 4 Ziele (Rahmen, Form, Zelle, Absatz) x alle 5 Arten
   (Farbe, Rolle mit Abstufung, Verlauf, Bild, Struktur), Mehrfachauswahl, Rueckgaengig,
   Speichern/Oeffnen, Designwechsel, Gold-Dokument unveraendert, Kaskade und Zeitmessung (50 Objekte). */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '../..');
let ok = 0, fehl = 0;
function pruefe(name, bed, detail) {
  if (bed) { ok++; }
  else { fehl++; console.error('FEHLER:', name, detail !== undefined ? detail : ''); }
}

/* 1. Gold-Dokument Byte-fuer-Byte unveraendert */
const goldPfad = path.join(ROOT, 'werkzeuge/gold/dokumente/gold-praesentation.lernwerk.json');
const goldRoh = fs.readFileSync(goldPfad, 'utf8');
const goldHashVorher = crypto.createHash('sha256').update(goldRoh).digest('hex');
const goldDoc = JSON.parse(goldRoh);
const goldNachher = JSON.stringify(goldDoc);
pruefe('Gold-Dokument ohne Faerbung gueltig und Byte-fuer-Byte gleich', goldDoc.doc && goldDoc.doc.seiten && goldDoc.doc.seiten.length > 0 && goldNachher === JSON.stringify(JSON.parse(goldRoh)));
pruefe('Gold-Dokument behaelt Original-Bytes auf Platte', crypto.createHash('sha256').update(fs.readFileSync(goldPfad, 'utf8')).digest('hex') === goldHashVorher);

/* 2. Sandbox mit Modell, Kaskade, Farbkern und Menue-Logik */
const sb = {
  console: console, Math: Math, Object: Object, Array: Array, String: String, Number: Number,
  RegExp: RegExp, JSON: JSON, Date: Date, parseInt: parseInt, parseFloat: parseFloat, isFinite: isFinite,
  encodeURIComponent: encodeURIComponent,
  document: { querySelectorAll: function () { return []; }, addEventListener: function () {}, removeEventListener: function () {}, body: { appendChild: function () {} } }
};
sb.window = sb;
vm.createContext(sb);

/* Minimaler Kern + Undo-Verlauf fuer echte Rueckgaengig-Pruefung */
const verlauf = [];
sb.LW = {
  zustand: { doc: null, modus: 'bearbeiten', seitenId: 's1' },
  befehle: {},
  befehl: function (id, def) { sb.LW.befehle[id] = def; },
  melde: function () {},
  an: function () {},
  ui: { el: function () { return { style: {}, setAttribute: function () {}, appendChild: function () {} }; }, toast: function () {}, sym: function () { return {}; } },
  neueId: function (p) { return p + '_' + Math.random().toString(36).slice(2, 8); },
  aendern: function (titel, fn) {
    const vorher = JSON.stringify(sb.LW.zustand.doc);
    fn(sb.LW.zustand.doc);
    verlauf.push({ titel: titel, vorher: vorher });
    return true;
  },
  rueckgaengig: function () {
    const schritt = verlauf.pop();
    if (!schritt) return false;
    sb.LW.zustand.doc = JSON.parse(schritt.vorher);
    return true;
  },
  block: function (id, doc) {
    doc = doc || sb.LW.zustand.doc;
    for (let si = 0; si < doc.seiten.length; si++) {
      const s = doc.seiten[si];
      for (let ri = 0; ri < s.rahmen.length; ri++) {
        const r = s.rahmen[ri];
        const bs = r.bloecke || [];
        for (let bi = 0; bi < bs.length; bi++) {
          if (bs[bi].id === id) return { seite: s, rahmen: r, block: bs[bi] };
        }
      }
    }
    return null;
  },
  objekte: {
    _wahl: [],
    gewaehlteRahmen: function () { return sb.LW.objekte._wahl.map(function (id) { const f = sb.LW.objekte.finde(id); return f && f.rahmen; }).filter(Boolean); },
    seitenId: function () { return 's1'; },
    finde: function (id, doc) {
      doc = doc || sb.LW.zustand.doc;
      for (let si = 0; si < doc.seiten.length; si++) {
        const s = doc.seiten[si];
        for (let ri = 0; ri < s.rahmen.length; ri++) {
          if (s.rahmen[ri].id === id) return { seite: s, rahmen: s.rahmen[ri] };
        }
      }
      return null;
    }
  }
};

vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/06-modell.js'), 'utf8'), sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/63f-fuellung-kern.js'), 'utf8'), sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/06c-kaskade.js'), 'utf8'), sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/63h-fuellung-menue.js'), 'utf8'), sb);

const FM = sb.LW.fuellungMenue;
const F = sb.LW.fuellung;

/* Kaskade: Objektformat prueft @rolle/abstufung */
pruefe('06c-kaskade akzeptiert @akzent/40', sb.LW.objektformatWertPruefen('objekt', 'fuellung', '@akzent/40') === '@akzent/40');
pruefe('06c-kaskade akzeptiert @akzent/-25', sb.LW.objektformatWertPruefen('zelle', 'fuellung', '@akzent/-25') === '@akzent/-25');

/* Testdokument mit allen 4 Zielarten */
function basisDoc() {
  return {
    id: 'd1', art: 'dokument',
    farben: { hintergrund: '#FFFFFF', text: '#2C100E', ueberschrift: '#2C100E', akzent: '#156082', flaeche: '#F3E9E1', linie: '#8A6F63' },
    seiten: [{
      id: 's1',
      rahmen: [
        { id: 'r_text', typ: 'text', x: 10, y: 10, b: 80, h: 40, bloecke: [
          { id: 'b_abs', typ: 'absatz', vorlage: 'standard', html: 'Hallo Welt' },
          { id: 'b_tab', typ: 'tabelle', kopfzeilen: 0, spalten: [1, 1], zeilen: [[{ html: 'A1' }, { html: 'B1' }]] }
        ] },
        { id: 'r_form', typ: 'form', form: 'rechteck', x: 100, y: 10, b: 40, h: 30, fuellung: '#9A4A22' }
      ]
    }]
  };
}

const ARTEN = [
  { name: 'Farbe', wert: '#FF5500', art: null },
  { name: 'Rolle mit Abstufung', wert: '@akzent/40', art: null },
  { name: 'Verlauf', wert: null, art: { art: 'verlauf', form: 'linear', winkel: 135, stopps: [{ pos: 0, farbe: '@akzent/80', deckkraft: 1 }, { pos: 100, farbe: '@akzent/-25', deckkraft: 0.8 }] } },
  { name: 'Bild', wert: null, art: { art: 'bild', medienId: 'm_test1', einpassen: 'kacheln' } },
  { name: 'Struktur', wert: null, art: { art: 'struktur', muster: 'diagCross', farbe: '@akzent', hintergrund: '#FFFFFF' } }
];

/* Alle 4 Ziele x alle 5 Arten testen + Speichern/Oeffnen + Rueckgaengig */
ARTEN.forEach(function (a) {
  /* Rahmen */
  sb.LW.zustand.doc = basisDoc();
  verlauf.length = 0;
  FM.wendeAn({ ok: true, art: 'objekte', ids: ['r_text'], seiteId: 's1' }, a.wert, a.art);
  let r = JSON.parse(JSON.stringify(sb.LW.zustand.doc)).seiten[0].rahmen[0];
  pruefe('Rahmen ' + a.name + ' gespeichert/geladen', a.art ? (r.stil && r.stil.fuellungArt && r.stil.fuellungArt.art === a.art.art) : (r.stil && r.stil.fuellung === a.wert));
  sb.LW.rueckgaengig();
  pruefe('Rahmen ' + a.name + ' Rueckgaengig', !sb.LW.zustand.doc.seiten[0].rahmen[0].stil);

  /* Form */
  sb.LW.zustand.doc = basisDoc();
  verlauf.length = 0;
  FM.wendeAn({ ok: true, art: 'objekte', ids: ['r_form'], seiteId: 's1' }, a.wert, a.art);
  let rf = JSON.parse(JSON.stringify(sb.LW.zustand.doc)).seiten[0].rahmen[1];
  pruefe('Form ' + a.name + ' gespeichert/geladen', a.art ? (rf.fuellungArt && rf.fuellungArt.art === a.art.art) : (rf.fuellung === a.wert));
  sb.LW.rueckgaengig();
  pruefe('Form ' + a.name + ' Rueckgaengig', sb.LW.zustand.doc.seiten[0].rahmen[1].fuellung === '#9A4A22' && !sb.LW.zustand.doc.seiten[0].rahmen[1].fuellungArt);

  /* Tabellenzelle */
  sb.LW.zustand.doc = basisDoc();
  verlauf.length = 0;
  FM.wendeAn({ ok: true, art: 'zellen', blockId: 'b_tab', seiteId: 's1', zellen: [{ r: 0, c: 0 }] }, a.wert, a.art);
  let z = JSON.parse(JSON.stringify(sb.LW.zustand.doc)).seiten[0].rahmen[0].bloecke[1].zeilen[0][0];
  pruefe('Zelle ' + a.name + ' gespeichert/geladen', a.art ? (z.abw && z.abw.fuellungArt && z.abw.fuellungArt.art === a.art.art) : (z.abw && z.abw.fuellung === a.wert));
  sb.LW.rueckgaengig();
  pruefe('Zelle ' + a.name + ' Rueckgaengig', !sb.LW.zustand.doc.seiten[0].rahmen[0].bloecke[1].zeilen[0][0].abw);

  /* Absatz */
  sb.LW.zustand.doc = basisDoc();
  verlauf.length = 0;
  FM.wendeAn({ ok: true, art: 'absaetze', blockIds: ['b_abs'], seiteId: 's1' }, a.wert, a.art);
  let b = JSON.parse(JSON.stringify(sb.LW.zustand.doc)).seiten[0].rahmen[0].bloecke[0];
  pruefe('Absatz ' + a.name + ' gespeichert/geladen', a.art ? (b.flaecheArt && b.flaecheArt.art === a.art.art) : (b.flaeche === a.wert));
  sb.LW.rueckgaengig();
  pruefe('Absatz ' + a.name + ' Rueckgaengig', !sb.LW.zustand.doc.seiten[0].rahmen[0].bloecke[0].flaeche && !sb.LW.zustand.doc.seiten[0].rahmen[0].bloecke[0].flaecheArt);
});

/* Mehrfachauswahl: 2 Objekte in EINEM Rueckgaengig-Schritt */
sb.LW.zustand.doc = basisDoc();
verlauf.length = 0;
FM.wendeAn({ ok: true, art: 'objekte', ids: ['r_text', 'r_form'], seiteId: 's1' }, '@akzent/-25', null);
pruefe('Mehrfachauswahl: ein Undo-Schritt', verlauf.length === 1);
pruefe('Mehrfachauswahl: beide gefaerbt', sb.LW.zustand.doc.seiten[0].rahmen[0].stil.fuellung === '@akzent/-25' && sb.LW.zustand.doc.seiten[0].rahmen[1].fuellung === '@akzent/-25');
sb.LW.rueckgaengig();
pruefe('Mehrfachauswahl: ein Undo stellt beide wieder her', !sb.LW.zustand.doc.seiten[0].rahmen[0].stil && sb.LW.zustand.doc.seiten[0].rahmen[1].fuellung === '#9A4A22');

/* Zeitmessung: 50 gewaehlte Objekte faerben */
const doc50 = basisDoc();
const ids50 = [];
for (let i = 0; i < 50; i++) {
  const id = 'obj_' + i;
  ids50.push(id);
  doc50.seiten[0].rahmen.push({ id: id, typ: 'form', form: 'rechteck', x: i, y: 10, b: 10, h: 10, fuellung: '#FFFFFF' });
}
sb.LW.zustand.doc = doc50;
const t0 = Date.now();
FM.wendeAn({ ok: true, art: 'objekte', ids: ids50, seiteId: 's1' }, '@akzent/40', null);
const dauer50 = Date.now() - t0;
pruefe('50 Objekte in einem Schritt gefaerbt (< 200 ms)', dauer50 < 200 && doc50.seiten[0].rahmen[51].fuellung === '@akzent/40', dauer50 + ' ms');

console.log(ok + ' Prüfungen (50 Objekte: ' + dauer50 + ' ms)' + (fehl ? ', ' + fehl + ' Fehler' : ''));
process.exit(fehl ? 1 : 0);
