/* test-zauberstab-objekte.js: Tests für zauberstab-objekte.js
   Übertragene Tests aus VectorCraft (crates/engine/src/cmd/wand.rs) sowie eigene Tests
   für Rahmen & Formen gemischt, Deckkraft, Gruppen, Sichtbarkeit/Sperre (inkl. Ebenen)
   und Leistungsmessung bei 20 000 Objekten.
   Aufruf: node test-zauberstab-objekte.js */
'use strict';

var ZO = require('../../src/js/59b-zauberstab-objekte.js');

var fehler = 0;
var ok = 0;

function pruefe(name, bed) {
  if (bed) {
    ok++;
  } else {
    fehler++;
    console.log('FEHLER: ' + name);
  }
}

function gleich(name, ist, soll) {
  var a = JSON.stringify(ist);
  var b = JSON.stringify(soll);
  pruefe(name + (a === b ? '' : '\n   ist:  ' + a + '\n   soll: ' + b), a === b);
}

function form(id, fuellung, linie, breite, extra) {
  var o = { id: id, typ: 'form', form: 'rechteck', fuellung: fuellung, linie: linie, linienbreite: breite };
  if (extra) {
    Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
  }
  return o;
}

function rahmen(id, typ, stil, extra) {
  var o = { id: id, typ: typ || 'text', stil: stil || {} };
  if (extra) {
    Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
  }
  return o;
}

/* ============================================================================
   1. Übertragene Tests aus VectorCraft: crates/engine/src/cmd/wand.rs
   ============================================================================ */

(function testFillToleranceStrokeWeightAndModes() {
  var a = form('a', '#ffffff', '#000000', 1.0);
  var b = form('b', '#fafafa', '#000000', 4.0);
  var c = form('c', '#ff0000', '#000000', 1.0);
  var liste = [a, b, c];

  /* Vorgabe: Füllfarbe ein, Toleranz 32 -> #ffffff und #fafafa (Abstand sqrt(3*25)=8.66 <= 32) */
  gleich('VectorCraft fill_tolerance Vorgabe 32 -> [a, b]', ZO.auswaehlen(liste, a), ['a', 'b']);

  /* Toleranz 0 -> nur a */
  var wahl = ZO.auswaehlen(liste, a, { fuellToleranz: 0 });
  gleich('VectorCraft fill_tolerance 0 -> [a]', wahl, ['a']);

  /* Shift-Klick (add) auf c -> [a, c] */
  wahl = ZO.auswaehlen(liste, c, { fuellToleranz: 0 }, 'hinzufuegen', wahl);
  gleich('VectorCraft mode add -> [a, c]', wahl, ['a', 'c']);

  /* Nur Konturstärke (Füllung aus), Toleranz 0.5 -> a und c teilen 1 pt */
  var nurStaerke = { fuellfarbe: false, konturstaerke: true, staerkeToleranz: 0.5 };
  wahl = ZO.auswaehlen(liste, a, nurStaerke);
  gleich('VectorCraft strokeWeight only -> [a, c]', wahl, ['a', 'c']);

  /* Alt-Klick (subtract) auf a -> leer */
  wahl = ZO.auswaehlen(liste, a, nurStaerke, 'abziehen', wahl);
  gleich('VectorCraft mode subtract -> []', wahl, []);

  /* Reset stellt Vorgaben wieder her */
  gleich('VectorCraft reset -> VORGABEN', ZO.pruefeEinstellungen({ zuruecksetzen: true }, nurStaerke), ZO.VORGABEN);
})();

(function testOpacity() {
  var a = rahmen('a', 'text', { fuellung: '#000000', kontur: { farbe: '#000000', breite: 1 }, deckkraft: 1.0 });
  var b = rahmen('b', 'text', { fuellung: '#000000', kontur: { farbe: '#000000', breite: 1 }, deckkraft: 0.5 });
  gleich('VectorCraft opacity=true trennt 100 % und 50 %', ZO.auswaehlen([a, b], a, { deckkraft: true }), ['a']);
  gleich('VectorCraft opacity=true mit Tol 50 % wählt beide', ZO.auswaehlen([a, b], a, { deckkraft: true, deckkraftToleranz: 50 }), ['a', 'b']);
})();

(function testRgbDistanceExactBoundary() {
  var a = form('a', '#000000', '#000000', 1.0);
  var b = form('b', '#0a0000', '#000000', 1.0); // Abstand genau 10
  gleich('VectorCraft RGB-Abstand 10 bei Tol 10 -> [a, b]', ZO.auswaehlen([a, b], a, { fuellToleranz: 10 }), ['a', 'b']);
  gleich('VectorCraft RGB-Abstand 10 bei Tol 9.9 -> [a]', ZO.auswaehlen([a, b], a, { fuellToleranz: 9.9 }), ['a']);
  gleich('VectorCraft Tol 255 akzeptiert', ZO.pruefeEinstellungen({ fuellToleranz: 255 }).fuellToleranz, 255);
})();

(function testRejectsOutOfRangeSettings() {
  var ungueltig = [
    { fuellToleranz: 256 },
    { konturToleranz: 256 },
    { fuellToleranz: -1 },
    { fuellToleranz: '40' },
    { staerkeToleranz: 1001 },
    { deckkraftToleranz: -0.5 },
    { deckkraftToleranz: 100.1 },
    { fuellfarbe: 'yes' },
    { fuellToleranz: null },
    { konturfarbe: null },
    { zuruecksetzen: 'yes', fuellfarbe: false }
  ];
  for (var i = 0; i < ungueltig.length; i++) {
    var geworfen = false;
    try {
      ZO.pruefeEinstellungen(ungueltig[i]);
    } catch (e) {
      geworfen = true;
    }
    pruefe('VectorCraft ungültige Einstellung #' + i + ' wird abgelehnt', geworfen);
  }
  /* Weggelassener Schlüssel behält bestehenden Wert */
  var vorher = ZO.pruefeEinstellungen({ fuellToleranz: 40, konturToleranz: 50 });
  var nachher = ZO.pruefeEinstellungen({ konturfarbe: true }, vorher);
  gleich('VectorCraft weggelassener Wert bleibt erhalten', [nachher.fuellToleranz, nachher.konturToleranz, nachher.konturfarbe], [40, 50, true]);
})();

/* ============================================================================
   2. Eigene Tests: Rahmen & Formen gemischt, Deckkraft, Gruppen, Ebenen
   ============================================================================ */

(function testRahmenUndFormenGemischt() {
  var t1 = rahmen('t1', 'text', { fuellung: '#3E7CB1', kontur: { farbe: '#1F5F8B', breite: 2, art: 'voll' } });
  var b1 = rahmen('b1', 'bild', { fuellung: '#4080B5', kontur: { farbe: '#20608C', breite: 2.5, art: 'voll' }, deckkraft: 0.96 });
  var f1 = form('f1', '#3E7CB1', '#1F5F8B', 2);
  var f2 = form('f2', '#FF0000', '#1F5F8B', 2);
  var t2 = rahmen('t2', 'text', { fuellung: '#3E7CB1', kontur: { farbe: '#1F5F8B', breite: 2, art: 'voll' }, deckkraft: 0.5 });
  var seite = [t1, b1, f1, f2, t2];

  /* Füllfarbe allein: t1, b1 (Abstand ~6.1), f1, t2 */
  gleich('Gemischt Füllfarbe (Textrahmen, Bildrahmen, Form)', ZO.auswaehlen(seite, f1, { fuellfarbe: true, fuellToleranz: 10 }), ['t1', 'b1', 'f1', 't2']);

  /* Konturfarbe + Konturstärke (Füllung aus): alle 5 haben ähnliche Konturfarbe & Breite innerhalb 5 pt */
  gleich('Gemischt Konturfarbe + Konturstärke', ZO.auswaehlen(seite, t1, { fuellfarbe: false, konturfarbe: true, konturToleranz: 10, konturstaerke: true, staerkeToleranz: 1 }), ['t1', 'b1', 'f1', 'f2', 't2']);

  /* Deckkraft: f1 gilt als 100 %; t1 (fehlt = 100 %) und b1 (96 %, Abstand 4 % <= 5 %) passen; t2 (50 %) nicht */
  gleich('Gemischt Deckkraft: Form=100 %, Rahmen ohne Deckkraft=100 %, 96 % in Tol 5 %', ZO.auswaehlen(seite, f1, { fuellfarbe: true, fuellToleranz: 10, deckkraft: true, deckkraftToleranz: 5 }), ['t1', 'b1', 'f1']);

  /* Deckkraft Tol 3 %: b1 (96 %) fällt raus, t1 und f1 bleiben */
  gleich('Gemischt Deckkraft Tol 3 % trennt 96 % ab', ZO.auswaehlen(seite, f1, { fuellfarbe: true, fuellToleranz: 10, deckkraft: true, deckkraftToleranz: 3 }), ['t1', 'f1']);
})();

(function testKeineFarbeUndVerlauf() {
  var leer1 = rahmen('l1', 'text', {});
  var leer2 = form('l2', '', '', 0);
  var weiss = form('w1', '#ffffff', '', 0);
  gleich('Keine Füllung passt nur zu keiner Füllung', ZO.auswaehlen([leer1, leer2, weiss], leer1, { fuellfarbe: true, fuellToleranz: 255 }), ['l1', 'l2']);

  /* Verläufe (Sonderobjekt) nur bei exakter Gleichheit */
  var g1 = { id: 'g1', typ: 'form', fuellung: { art: 'verlauf', stops: ['#fff', '#000'] } };
  var g2 = { id: 'g2', typ: 'form', fuellung: { art: 'verlauf', stops: ['#fff', '#000'] } };
  var g3 = { id: 'g3', typ: 'form', fuellung: { art: 'verlauf', stops: ['#fff', '#111'] } };
  gleich('Verlauf nur bei exakter Gleichheit', ZO.auswaehlen([g1, g2, g3], g1, { fuellfarbe: true, fuellToleranz: 255 }), ['g1', 'g2']);
})();

(function testSichtbarkeitSperreUndEbenen() {
  var ebenen = [
    { id: 'e_1', name: 'Ebene 1', sichtbar: true, gesperrt: false, druck: true },
    { id: 'e_zu', name: 'Gesperrt', sichtbar: true, gesperrt: true, druck: true },
    { id: 'e_aus', name: 'Versteckt', sichtbar: false, gesperrt: false, druck: true }
  ];
  var liste = [
    form('ok1', '#ff0000', '', 0),
    form('gesp', '#ff0000', '', 0, { gesperrt: true }),
    form('verb', '#ff0000', '', 0, { verborgen: true }),
    form('ebZu', '#ff0000', '', 0, { ebene: 'e_zu' }),
    form('ebAus', '#ff0000', '', 0, { ebene: 'e_aus' }),
    form('ok2', '#ff0000', '', 0, { ebene: 'e_1' })
  ];
  gleich('Nur sichtbare, nicht gesperrte Objekte (Objekt + Ebene)', ZO.auswaehlen(liste, 'ok1', null, 'neu', null, { ebenen: ebenen }), ['ok1', 'ok2']);
})();

(function testGruppenGanzWieOWaehle() {
  /* g_a liegt in g_top (verschachtelte Gruppe); wenn r2 (rot) getroffen wird, müssen r1 (blau) und r3 (grün) mitgewählt werden */
  var gruppen = {
    g_top: { id: 'g_top', eltern: null },
    g_a: { id: 'g_a', eltern: 'g_top' }
  };
  var liste = [
    form('r1', '#0000ff', '', 0, { gruppe: 'g_top' }),
    form('r2', '#ff0000', '', 0, { gruppe: 'g_a' }),
    form('r3', '#00ff00', '', 0, { gruppe: 'g_a' }),
    form('frei', '#ff0000', '', 0)
  ];
  var wahl = ZO.auswaehlen(liste, 'frei', { fuellToleranz: 0 }, 'neu', null, { gruppen: gruppen });
  gleich('Gruppen werden immer ganz gewählt (inkl. verschachtelt)', wahl, ['r1', 'r2', 'r3', 'frei']);

  /* Abziehen eines Treffers in der Gruppe zieht die ganze Gruppe ab */
  var nachAbzug = ZO.auswaehlen(liste, 'r2', { fuellToleranz: 0 }, 'abziehen', ['r1', 'r2', 'r3', 'frei'], { gruppen: gruppen });
  gleich('Abziehen entfernt ganze Gruppe + Treffer', nachAbzug, []);

  /* Reihenfolge bei add bleibt erhalten */
  var addiert = ZO.auswaehlen(liste, 'frei', { fuellToleranz: 0 }, 'hinzufuegen', ['frei'], { gruppen: gruppen });
  gleich('Hinzufügen behält bisherige Reihenfolge und hängt neue an', addiert, ['frei', 'r1', 'r2', 'r3']);
})();

/* ============================================================================
   3. Leistungsmessung: 20 000 Objekte (analog VectorCraft wand_session(100))
   ============================================================================ */

(function testLeistung20000Objekte() {
  var liste = [];
  for (var i = 0; i < 20000; i++) {
    liste.push({
      id: 'o_' + i,
      typ: i % 2 === 0 ? 'form' : 'text',
      fuellung: i % 2 === 0 ? (i % 4 === 0 ? '#ff0000' : '#0000ff') : undefined,
      linie: '#000000',
      linienbreite: 1,
      stil: i % 2 === 1 ? { fuellung: i % 4 === 1 ? '#ff0000' : '#0000ff', kontur: { farbe: '#000000', breite: 1 } } : undefined,
      gesperrt: i % 97 === 5,
      verborgen: i % 89 === 7
    });
  }
  var t0 = Date.now();
  var hits = ZO.auswaehlen(liste, liste[0], { fuellToleranz: 32 }, 'neu');
  var tNeu = Date.now() - t0;

  var bisher = [];
  for (var k = liste.length - 1; k >= 0; k -= 3) bisher.push(liste[k].id);
  var t1 = Date.now();
  var addHits = ZO.auswaehlen(liste, liste[0], { fuellToleranz: 32 }, 'hinzufuegen', bisher);
  var tAdd = Date.now() - t1;

  var t2 = Date.now();
  var subHits = ZO.auswaehlen(liste, liste[0], { fuellToleranz: 32 }, 'abziehen', bisher);
  var tSub = Date.now() - t2;

  pruefe('20 000 Objekte: Trefferanzahl plausibel (~9780)', hits.length > 9000 && hits.length < 10000);
  pruefe('20 000 Objekte: add >= hits', addHits.length >= hits.length);
  pruefe('20 000 Objekte: sub < bisher', subHits.length < bisher.length);

  console.log('MESSUNG 20 000 Objekte:');
  console.log('  neu:         ' + tNeu + ' ms');
  console.log('  hinzufuegen: ' + tAdd + ' ms');
  console.log('  abziehen:    ' + tSub + ' ms');
})();

console.log('\nzauberstab-objekte: ' + ok + ' bestanden, ' + fehler + ' fehlgeschlagen.');
process.exit(fehler > 0 ? 1 : 0);
