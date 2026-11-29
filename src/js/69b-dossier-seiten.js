/* == js/69b-dossier-seiten.js: Titelseiten und Trennseiten (Wegweiser-Köpfe) als Seitenvorlagen. Dossier-Bauteile Hälfte A, Kürzel ts ==
   Vorbild: Muster a1.html, Abschnitte 2 und 3; Katalog A3-01, A3-02, B5-02 (Titelseiten), B2-05, A1-02 (Kapitel-Trennseiten), Abwandlungen A2-V4/V5/V6, A3-V4/V5/V6.
   Alles besteht aus normalen, bearbeitbaren Teilen (G1: nichts gesperrt, nichts als Bild):
     Fläche   = Textrahmen ohne Text mit Füllung/Kontur/Radius (rahmen.stil), Name «Fläche …»
     Text     = Textrahmen mit Absätzen in eigenen Formatvorlagen «ts-…» (Century Gothic, Farbe, Grösse änderbar wie jede Formatvorlage)
     Bild     = Bildrahmen ohne Bild (Platzhalter, grau mit Symbol); Doppelklick öffnet «Bilder» -> «Ersetzen» (60-bilder.js)
     Feld     = Ausfüllfeld (Block «feld») für Name, Klasse, Datum
     Form     = Rahmentyp «form» (Kreis)
   Aufbau jeder Vorlage: eine Funktion zeichne(z) in Millimetern auf dem Entwurfsformat (A4 hoch 210 x 297 oder quer 297 x 210).
   Sie füllt eine Liste von Teilen (z.f Fläche, z.t Text, z.b Bild, z.o Form, z.n Feld, z.haupt Haupttext-Rahmen). Aus derselben Liste entstehen
   die Seite (DS.baue) und das Vorschaubild in der Galerie (DS.vorschau): was man sieht, ist was eingefügt wird.
   Passt das Dokument nicht auf das Entwurfsformat, wird die Lage im Verhältnis umgerechnet (Schriftgrössen bleiben).
   Farben: eigene Konstanten PAL (Hex-Werte aus KATALOG Abschnitt 1 und Muster a1). Gibt es LW.varianten.palette (Opus B), ist DS.palette(fam) der Haken dafür.
   Datenformat der Vorlage (wie 69-seitenvorlagen-daten.js, plus): { id, name, beschreibung, gruppe:'Titelseiten'|'Trennseiten', dossier:true, muster, familie, quer }.
   Besitzer: ts. ES5. */
(function () {
  'use strict';
  var LW = window.LW; if (!LW) return;
  var DS = LW.dossierSeiten = {};
  var SCHRIFT = 'Century Gothic';

  /* ---------- Farben ---------- */
  var PAL = {
    A: { dunkel: '#391809', akzent: '#8b4303', sand: '#b99268', gelb: '#eca204', creme: '#fbf5e9', beige: '#efe4d2', band: '#e8ded6', linie: '#bf9c76',
         streifen: '#e6ddd6', kbalken: '#70330d', kchip: '#fdd194', karte: '#fffdf8', pille: '#5c3a28', punkt: '#eca204' },
    B: { dunkel: '#5b3726', akzent: '#a4502c', orange: '#c8673f', oliv: '#6e7347', pille: '#6a493a', creme: '#f6ece3', linie: '#c8967a', karte: '#fffdf8',
         olivhell: '#f2f0e4', olivtext: '#4b4f2e', sand: '#b98a5e' },
    C: { dunkel: '#5b3a29', akzent: '#976b3f', ocker: '#a27341', sand: '#c49a6c', beige: '#f3ebe2', kasten: '#f7f1ea', tag: '#eadfd2', text: '#6f4833',
         fliess: '#332822', karte: '#fcf8f2' },
    nacht: { grund: '#2a1d16', hell: '#f3e9d8', gelb: '#eca204', feld: '#4a3a30', linie: '#8a7664', sand: '#c9b8a2', titel2: '#f0d9b0' },
    petrol: { dunkel: '#1f4f4c', mittel: '#1f6f6b', orange: '#c9822b', grau: '#e0e3e2' },
    pflaume: { dunkel: '#7a3c6b', hell: '#dcc0d3', rosa: '#b0527a' }
  };
  DS.palette = function (fam) {
    var p = LW.varianten && typeof LW.varianten.palette === 'function' ? LW.varianten.palette(fam) : null;
    return Object.assign({}, p || {}, PAL[fam] || {});   // die gemessenen Werte dieser Datei gelten; LW.varianten ergänzt nur fehlende Rollen (sonst ändern sich Linien- und Textfarben der Muster)
  };
  var W_ = '#FFFFFF';

  /* ---------- Formatvorlagen (nur Daten; sie kommen ins Dokument, wenn eine Vorlage eingefügt wird) ---------- */
  var STILE = {};
  /* S(rolle, welt, name, pt, farbe, extra) -> Id der Formatvorlage. Gleiche Id = gleiche Vorlage (Zahlen müssen dann gleich sein). */
  function S(rolle, welt, name, pt, farbe, extra) {
    var id = 'ts-' + rolle + '-' + welt;
    if (!STILE[id]) {
      var v = { id: id, name: name, art: 'absatz', schrift: SCHRIFT, groesse: pt, fett: false, kursiv: false, farbe: farbe, zeilenhoehe: 1.25, davor: 0, danach: 0, ebene: 0, fest: false };
      Object.keys(extra || {}).forEach(function (k) { v[k] = extra[k]; });
      STILE[id] = v;
    }
    return id;
  }
  DS.stil = function (id) { return STILE[id] || null; };

  /* ---------- Zeichner: sammelt die Teile einer Vorlage ---------- */
  function Z(w, h) { this.W = w; this.H = h; this.teile = []; }
  Z.prototype.f = function (x, y, b, h, o) { this.teile.push({ k: 'f', x: x, y: y, b: b, h: h, o: o || {} }); return this; };
  Z.prototype.t = function (x, y, b, h, absaetze, o) { this.teile.push({ k: 't', x: x, y: y, b: b, h: h, a: absaetze, o: o || {} }); return this; };
  Z.prototype.b = function (x, y, b, h, o) { this.teile.push({ k: 'b', x: x, y: y, b: b, h: h, o: o || {} }); return this; };
  Z.prototype.o = function (form, x, y, b, h, o) { this.teile.push({ k: 'o', form: form, x: x, y: y, b: b, h: h, o: o || {} }); return this; };
  Z.prototype.n = function (x, y, b, h, text, o) { this.teile.push({ k: 'n', x: x, y: y, b: b, h: h, text: text, o: o || {} }); return this; };
  Z.prototype.haupt = function (y) { this.teile.push({ k: 'h', y: y }); return this; };
  /* Name, Klasse, Datum in einer Zeile */
  Z.prototype.felder = function (x, y, b, h, o) {
    var g = 4, w1 = (b - 2 * g) * 0.5, w2 = (b - 2 * g) * 0.25;
    return this.n(x, y, w1, h, 'Name', o).n(x + w1 + g, y, w2, h, 'Klasse', o).n(x + w1 + w2 + 2 * g, y, w2, h, 'Datum', o);
  };
  /* Name ganze Breite, darunter Klasse und Datum (wie im Muster); g = Abstand der Zeilen */
  Z.prototype.felder2 = function (x, y, b, h, g, o) {
    var w2 = (b - 5) / 2;
    return this.n(x, y, b, h, 'Name', o).n(x, y + h + g, w2, h, 'Klasse', o).n(x + w2 + 5, y + h + g, w2, h, 'Datum', o);
  };

  /* ================= Titelseiten ================= */
  var TXT = { kicker: 'Arbeitsdossier · Lernsituation 1.05', titel: 'Lebensmittel haltbar machen', sub: 'Verfahren vergleichen und begründet auswählen' };

  /* Titelbild-Karte (A3-01, B5-02): Bild über die ganze Seite, unten Karte mit gestricheltem Innenrand.
     Masse aus dem Muster a1.html (1 cqw = 2,1 mm): Karte 6 cqw vom unteren Rand, Innenabstand 6 cqw, Titel 8 cqw (47 pt), Untertitel 3,8 cqw (22 pt). */
  function karte(z, o) {
    var P = o.P, w = o.welt, x = o.streifen ? 18.9 : 12.6, b = 210 - x - 12.6, h = o.pillen ? 129 : 116, y = 284.4 - h, ix = x + 12.6, ib = b - 25.2;
    if (o.grund) z.f(0, 0, 210, 297, { fuell: o.grund, name: 'Seitenhintergrund' });
    if (o.bild !== false) z.b(0, 0, 210, 297, { name: 'Titelbild' });
    if (o.streifen) z.f(0, 0, 11.3, 297, { fuell: P.streifen, name: 'Fläche Streifen' });
    z.f(x, y, b, h, { fuell: o.karte || P.karte, radius: o.radius || 4.2, name: 'Fläche Karte' });
    z.f(x + 3.4, y + 3.4, b - 6.8, h - 6.8, { kontur: o.dash, kw: o.dw || 0.75, art: 'gestrichelt', radius: (o.radius || 4.2) - 1.5, name: 'Fläche Rand gestrichelt' });
    z.t(ix, y + 12.6, ib, 8, [[S('kick', w, 'Titelseite Kicker', 17, o.kick, { fett: true, versal: 'gross', laufweite: 2.4 }), o.kicker || TXT.kicker]], { name: 'Kicker' });
    z.t(ix, y + 24.1, ib, 37, [[S('titel', w, 'Titelseite Titel', 47, o.titel, { fett: true, zeilenhoehe: 1.08 }), o.t || TXT.titel]], { name: 'Titel' });
    z.t(ix, y + 65.3, ib, 21, [[S('sub', w, 'Titelseite Untertitel', 22, o.text || '#222222', { zeilenhoehe: 1.3 }), o.sub || TXT.sub]], { name: 'Untertitel' });
    var py = y + 90.5;
    if (o.pillen) {
      var pw = o.pillenBreite || 27, px = ix;
      o.pillen.forEach(function (t) {
        z.t(px, py, pw, 9, [[S('pille', w, 'Titelseite Pille', 13, W_, { fett: true, versal: o.pillenVersal === false ? '' : 'gross', laufweite: 0.8, ausrichtung: 'mitte' }), t]],
          { fuell: o.pille, radius: 99, vertikal: 'mitte', name: 'Pille' });
        px += pw + 2.5;
      });
    }
    z.felder(ix, y + h - 25.2, ib, 14.7, o.felderO);
    return z;
  }

  /* Titelseite Zusammenfassung (A3-02): beige Seite, grosser gestrichelter Rahmen (Rahmen 78 % Breite, 43 % Höhe; Titel 6 cqw, Lernsituation 4,4 cqw) */
  function deckblatt(z, o) {
    var P = o.P, w = o.welt;
    z.f(0, 0, 210, 297, { fuell: o.grund, name: 'Seitenhintergrund' });
    z.f(0, 0, 210, 0.4, { fuell: P.dunkel, name: 'Fläche Linie oben' });
    z.f(23.1, 16.8, 163.8, 127.7, { kontur: P.sand, kw: 6, art: 'gestrichelt', name: 'Fläche Rahmen gestrichelt' });
    z.t(35.7, 38, 138.6, 30, [[S('zt', w, 'Zusammenfassung Titel', 34, P.dunkel, { fett: true, versal: 'gross', zeilenhoehe: 1.1 }), 'Fachliche Zusammenfassung']], { name: 'Titel', vertikal: 'unten' });
    z.t(35.7, 75, 138.6, 12, [[S('zl', w, 'Zusammenfassung Lernsituation', 24, P.akzent, { fett: true, versal: 'gross', laufweite: 3.4 }), 'Lernsituation 2.05']], { name: 'Kicker' });
    z.f(35.7, 93, 42, 0.7, { fuell: P.sand, name: 'Fläche Strich' });
    z.t(35.7, 100, 138.6, 12, [[S('zs', w, 'Zusammenfassung Untertitel', 20, P.fliess), 'Lebensmittel haltbar machen']], { name: 'Untertitel' });
    z.felder(23.1, 259, 163.8, 15);
    return z;
  }

  /* Nachtbraun, Balken Petrol, Bild oben (A2-V4/V5/V6) und Abwandlungen: gleiche Bestandteile LS-Marke, Titel, Untertitel, Bild, Felder */
  function nacht(z, o) {
    var P = PAL.nacht, w = 'nacht', fo = { fuell: P.hell, radius: 2 };
    z.f(0, 0, 210, 297, { fuell: P.grund, name: 'Seitenhintergrund' });
    z.t(18.9, 18.9, 52, 18, [[S('ls', w, 'Titelseite Marke Nacht', 28, P.grund, { fett: true, ausrichtung: 'mitte' }), 'LS 1.05']], { fuell: P.gelb, radius: 4, vertikal: 'mitte', name: 'Marke' });
    z.t(18.9, o.bild ? 45.4 : 100, 172, 46, [[S('titel', w, 'Titelseite Titel Nacht', 52, P.hell, { fett: true, zeilenhoehe: 1.08 }), TXT.titel]], { name: 'Titel' });
    z.t(18.9, o.bild ? 99 : 150, 172, 25, [[S('sub', w, 'Titelseite Untertitel Nacht', 24, P.hell, { zeilenhoehe: 1.3 }), TXT.sub]], { name: 'Untertitel' });
    if (o.bild) { z.f(18.9, 132.7, 172.2, 83, { fuell: P.feld, radius: 6.3, name: 'Fläche Bildgrund' }); z.b(18.9, 132.7, 172.2, 83, { radius: 6.3, name: 'Titelbild' }); }
    else z.f(18.9, 196, 60, 1.2, { fuell: P.gelb, name: 'Fläche Strich' });
    z.felder2(18.9, 232, 172.2, 15.5, 14, fo);
    return z;
  }
  /* Titelseiten mit eingerücktem, rundem Bild (Muster a1.html «Titelseiten» A und B): LS-Pille, Titel, Untertitel, rundes Bildfenster, Felder.
     Das Bild ist ein Bildrahmen mit bildstil «rund» (z.b radius, auf 20 mm begrenzt); die Fläche dahinter hat die Farbe des Musters. */
  function bildfenster(z, o) {
    var P = o.P, w = o.welt, g = o.gross;
    if (o.kopf) z.f(0, 0, 210, 46.2, { fuell: P.beige, radius: [0, 0, 16.8, 16.8], name: 'Fläche Kopf' });   // Muster: unten gewölbter Kopf, hier mit rundem statt elliptischem Rand
    z.t(18.9, 18.9, g ? 56 : 52, g ? 20 : 18, [[S('ls', w, 'Titelseite Marke ' + o.name, g ? 30 : 28, W_, { fett: true, ausrichtung: 'mitte' }), 'LS 1.05']], { fuell: P.akzent, radius: 99, vertikal: 'mitte', name: 'Marke' });
    z.t(18.9, g ? 47.3 : 45.4, 172, 46, [[S('titel', w, 'Titelseite Titel ' + o.name, g ? 49 : 52, P.dunkel, { fett: true, zeilenhoehe: 1.08 }), TXT.titel]], { name: 'Titel' });
    z.t(18.9, 99, 172, 25, [[S('sub', w, 'Titelseite Untertitel ' + o.name, 24, o.subFarbe, { zeilenhoehe: 1.3, fett: !!o.subFett }), TXT.sub]], { name: 'Untertitel' });
    z.f(18.9, 132.7, 172.2, 83, { fuell: o.bildGrund, radius: o.ecken, name: 'Fläche Bildgrund' });
    z.b(18.9, 132.7, 172.2, 83, { radius: o.ecken, name: 'Titelbild' });
    z.felder2(18.9, 232, 172.2, 15.5, 14, o.felder);
    return z;
  }
  function balken(z, o) {
    var P = PAL.petrol, w = 'petrol', fo = { kontur: P.mittel, kw: 0.8 };
    z.f(0, 0, 19, 297, { fuell: P.mittel, name: 'Fläche Balken' });
    z.t(29, 16, 162, 34, [[S('ls', w, 'Titelseite Nummer Petrol', 74, P.mittel, { fett: true, zeilenhoehe: 1, laufweite: -1.5 }), 'LS 1.05']], { name: 'Marke' });
    z.t(29, 54, 162, 31, [[S('titel', w, 'Titelseite Titel Petrol', 38, P.dunkel, { fett: true, zeilenhoehe: 1.08 }), TXT.titel]], { name: 'Titel' });
    z.t(29, 88, 162, 14, [[S('sub', w, 'Titelseite Untertitel Petrol', 17, '#222222', { zeilenhoehe: 1.3 }), TXT.sub]], { name: 'Untertitel' });
    if (o.bild) z.b(29, 108, 162, 134, { name: 'Titelbild' }); else z.f(29, 130, 30, 1.2, { fuell: P.mittel, name: 'Fläche Strich' });
    z.felder2(29, 249, 162, 15, 4, fo);
    return z;
  }
  function bildkopf(z, o) {
    var w = 'gelb';
    z.b(0, 0, 210, 107, { name: 'Titelbild' });
    z.t(18.9, 113.3, 52, 18, [[S('ls', w, 'Titelseite Marke Gelb', 28, '#222222', { fett: true, ausrichtung: 'mitte' }), 'LS 1.05']], { fuell: '#eca204', radius: 4, vertikal: 'mitte', name: 'Marke' });
    z.t(18.9, 139, 172, 46, [[S('titel', w, 'Titelseite Titel Gelb', 52, '#222222', { fett: true, zeilenhoehe: 1.08 }), TXT.titel]], { name: 'Titel' });
    z.t(18.9, 190, 172, 25, [[S('sub', w, 'Titelseite Untertitel Gelb', 24, '#222222', { zeilenhoehe: 1.3 }), TXT.sub]], { name: 'Untertitel' });
    if (o.kreis) z.o('kreis', 150, 80, 40, 40, { fuell: '#eca204', linie: null, name: 'Form Kreis' });
    z.felder(18.9, 224, 172.2, 16, { kontur: '#222222', kw: 1, radius: 6.3 });
    return z;
  }

  /* ================= Trennseiten ================= */
  var LZ = [['K2', '<b>Nennen</b> Sie drei Verfahren.'], ['K2', '<b>Erklären</b> Sie die Wirkung.'], ['K3', '<b>Wählen</b> Sie ein Verfahren aus.']];
  /* Lernziel-Zeilen: Balken (Fläche), Marke (K2/LZ), Text. Muster: Zeile 3,7 cqw (22 pt), Innenabstand 2,4/3 cqw, Abstand 2 cqw */
  function lernziele(z, o) {
    var y = o.y, w = o.welt, x = o.x || 19, b = o.b || 172, h = o.zh || 20, st = o.schritt || 25.5;
    LZ.forEach(function (r, i) {
      var yy = y + i * st;
      z.f(x, yy, b, h, { fuell: o.balken, radius: o.radius, name: 'Fläche Lernziel ' + (i + 1) });
      z.t(x + 5, yy + (h - 8.5) / 2, 14, 8.5, [[S('chip', w, 'Trennseite Lernziel-Marke', 15, o.chipText, { fett: true, ausrichtung: 'mitte' }), o.marke || r[0]]],
        { fuell: o.chip, radius: o.chipRadius == null ? 1.7 : o.chipRadius, vertikal: 'mitte', name: 'Marke ' + (i + 1) });
      z.t(x + 23, yy, b - 27, h, [[S('lz', w, 'Trennseite Lernziel', 21, o.text), r[1]]], { vertikal: 'mitte', name: 'Lernziel ' + (i + 1) });
    });
  }
  function wegweiser(z, o) {   // B2-05 A und B (Kicker, Zahl, Titel, Linie, Lernziele); B hat die Datumszeile, alles darunter 15 mm tiefer
    var P = o.P, w = o.welt, d = o.datum ? 15 : 0;
    if (o.grund) z.f(0, 0, 210, 297, { fuell: o.grund, name: 'Seitenhintergrund' });
    z.t(19, 19, 120, 9, [[S('kick', w, 'Trennseite Kicker', 17, o.kick, { fett: true, versal: 'gross', laufweite: 1.8 }), 'Wegweiser · Teil 3']], { name: 'Kicker' });
    if (o.datum) z.t(100, 33, 91, 8, [[S('datum', w, 'Trennseite Datum', 15, P.dunkel, { ausrichtung: 'rechts' }), 'Dienstag, 01.12.2026']], { name: 'Datum' });
    z.t(19, 29 + d, 100, 64, [[S('zahl', w, 'Trennseite Zahl', 178, o.kick, { zeilenhoehe: 0.95 }), '3']], { name: 'Zahl' });
    z.t(19, 97 + d, 172, 48, [[S('ttitel', w, 'Trennseite Titel', 48, P.dunkel, { zeilenhoehe: 1.1 }), 'Verfahren zum <b>Haltbarmachen</b>']], { vertikal: 'unten', name: 'Titel' });
    z.f(19, 147 + d, 172, o.dicke || 0.35, { fuell: o.linie, name: 'Fläche Linie' });
    z.f(19, 159.5 + d, 0.9, 13, { fuell: o.akzentBalken, name: 'Fläche Balken' });
    z.t(23, 159.5 + d, 168, 13, [[S('lzk', w, 'Trennseite Lernziele-Kopf', 24, P.dunkel, { fett: true }), 'Heutige Lernziele: Ich kann …']], { vertikal: 'mitte', name: 'Lernziele-Kopf' });
    lernziele(z, { y: 178 + d, welt: w, balken: o.balken, radius: o.radius, chip: o.chip, chipText: o.chipText, text: '#ffffff', marke: o.marke });
    return z;
  }

  /* ================= Vorlagen ================= */
  var VORLAGEN = [];
  function def(id, gruppe, name, beschreibung, muster, fam, quer, zeichne) {
    VORLAGEN.push({ id: id, gruppe: gruppe, name: name, beschreibung: beschreibung, muster: muster, familie: fam, quer: !!quer, zeichne: zeichne });
  }
  var T = 'Titelseiten', K = 'Trennseiten';
  function A() { return DS.palette('A'); } function Bp() { return DS.palette('B'); } function C() { return DS.palette('C'); }

  /* --- 7 Muster Titelseiten --- */
  def('ts-karte-a', T, 'Titelbild-Karte A', 'Bild, links beiger Streifen, Karte mit Kicker, Titel, Teil-Pillen und Feldern (Familie A, Muster A3-01·A).', 'A3-01·A', 'A', false, function (z) {
    var P = A(); return karte(z, { P: P, welt: 'a', streifen: true, dash: P.sand, kick: P.akzent, titel: P.dunkel, pille: P.pille, pillen: ['Teil 1', 'Teil 2', 'Teil 3', 'Teil 4', 'Teil 5'] }); });
  def('ts-karte-b', T, 'Titelbild-Karte B', 'Bild, runde Karte mit orangem gestricheltem Rand und Datums-Pillen (Familie B, Muster A3-01·B).', 'A3-01·B', 'B', false, function (z) {
    var P = Bp(); return karte(z, { P: P, welt: 'b', radius: 3, dash: P.orange, dw: 1, kick: P.akzent, titel: P.dunkel, pille: P.pille, pillenBreite: 66, pillenVersal: false,
      pillen: ['Teil 1 · Di, 24.11.2026', 'Teil 2 · Di, 01.12.2026'], kicker: 'Arbeitsdossier · Lernsituation 2.06' }); });
  def('ts-karte-c', T, 'Titelbild-Karte C', 'Bild, eckige Karte mit gestricheltem Rand, ohne Pillen (Familie C, Muster A3-01·C).', 'A3-01·C', 'C', false, function (z) {
    var P = C(); return karte(z, { P: P, welt: 'c', radius: 1.5, dash: P.ocker, dw: 1.1, kick: P.akzent, titel: P.dunkel, text: P.fliess, kicker: 'Arbeitsdossier · Lernsituation 2.05' }); });
  def('ts-deckblatt-c', T, 'Deckblatt Zusammenfassung', 'Beige Seite mit grossem gestricheltem Rahmen: «Fachliche Zusammenfassung» (Familie C, Muster A3-02·C).', 'A3-02·C', 'C', false, function (z) {
    var P = C(); return deckblatt(z, { P: P, welt: 'c', grund: P.beige }); });
  def('ts-nacht', T, 'Titelseite Nachtbraun', 'Dunkle Seite mit gelber Marke, Titel, Bild und Feldern (Muster A2-V4).', 'A2-V4', 'A', false, function (z) { return nacht(z, { bild: true }); });
  def('ts-bildfenster-a', T, 'Karte mit Bildfenster A', 'Weisse Seite mit beigem Kopf, brauner Marke, Titel, rundem Bildfenster und Feldern mit beigem Rand (Familie A, Muster A2-01·A).', 'A2-01·A', 'A', false, function (z) {
    var P = A(); return bildfenster(z, { P: P, welt: 'bfa', name: 'Bildfenster A', kopf: true, subFarbe: '#3a3a3a', bildGrund: '#e2ddd5', ecken: 14.7, felder: { fuell: '#faf5ea', kontur: '#e0cfb0', kw: 1.1, radius: 6.3 } }); });
  def('ts-bildfenster-b', T, 'Karte mit Bildfenster B', 'Weisse Seite mit grosser brauner Marke, Titel, olivem Untertitel, rundem Bildfenster und Feldern als Pillen (Familie B, Muster A2-01·B).', 'A2-01·B', 'B', false, function (z) {
    var P = Bp(); return bildfenster(z, { P: P, welt: 'bfb', name: 'Bildfenster B', gross: true, subFarbe: P.oliv, subFett: true, bildGrund: '#e3e2dd', ecken: 12.6, felder: { fuell: P.olivhell, radius: 99 } }); });
  def('ts-balken-petrol', T, 'Titelseite Balken Petrol', 'Petrolfarbener Balken links, grosse Nummer, Titel und Bild (Muster A2-V5).', 'A2-V5', 'frei', false, function (z) { return balken(z, { bild: true }); });
  def('ts-bild-oben', T, 'Titelseite Bild oben', 'Bild über der oberen Seitenhälfte, gelbe Marke, Titel und Felder (Muster A2-V6).', 'A2-V6', 'frei', false, function (z) { return bildkopf(z, {}); });

  /* --- abgeleitete Titelseiten --- */
  def('ts-karte-a-hell', T, 'Titelkarte A, ohne Bild', 'Cremefarbene Seite mit beigem Kopf und der Karte aus Familie A, ohne Bildfläche.', 'abgeleitet A3-01·A', 'A', false, function (z) {
    var P = A(); z.f(0, 0, 210, 297, { fuell: P.creme, name: 'Seitenhintergrund' }); z.f(0, 0, 210, 90, { fuell: P.beige, name: 'Fläche Kopf' });
    return karte(z, { P: P, welt: 'a', bild: false, dash: P.sand, kick: P.akzent, titel: P.dunkel, pille: P.pille, pillen: ['Teil 1', 'Teil 2', 'Teil 3', 'Teil 4', 'Teil 5'] }); });
  def('ts-karte-b-dunkel', T, 'Titelkarte B, dunkle Karte', 'Bild mit dunkelbrauner Karte, hellem Text und rostroten Pillen (Familie B).', 'abgeleitet A3-01·B', 'B', false, function (z) {
    var P = Bp(); return karte(z, { P: P, welt: 'bd', radius: 3, karte: P.dunkel, felderO: { fuell: P.creme, radius: 2 }, dash: P.orange, dw: 1, kick: '#f1c3a8', titel: '#ffffff', text: P.creme, pille: P.akzent, pillenBreite: 66, pillenVersal: false,
      pillen: ['Teil 1 · Di, 24.11.2026', 'Teil 2 · Di, 01.12.2026'], kicker: 'Arbeitsdossier · Lernsituation 2.06' }); });
  def('ts-linie-c', T, 'Titelblock C, ohne Bild', 'Heller Titelblock mit dicker Linie, Kicker, Titel und Feldern; ohne Karte und Bild (Familie C).', 'abgeleitet A3-01·C', 'C', false, function (z) {
    var P = C();
    z.f(0, 0, 210, 6, { fuell: P.sand, name: 'Fläche Linie oben' });
    z.t(25, 58, 160, 9, [[S('kick', 'cl', 'Titelseite Kicker C', 15, P.akzent, { fett: true, versal: 'gross', laufweite: 1.4 }), 'Arbeitsdossier · Lernsituation 2.05']], { name: 'Kicker' });
    z.f(25, 68, 160, 1.1, { fuell: P.sand, name: 'Fläche Linie' });
    z.t(25, 76, 160, 56, [[S('titel', 'cl', 'Titelseite Titel C', 46, P.text, { zeilenhoehe: 1.1 }), TXT.titel]], { name: 'Titel' });
    z.t(25, 138, 160, 22, [[S('sub', 'cl', 'Titelseite Untertitel C', 20, P.fliess), TXT.sub]], { name: 'Untertitel' });
    return z.felder(25, 246, 160, 14); });
  def('ts-quer-bild-links', T, 'Titel quer, Bild links', 'Querformat: Bild füllt die linke Hälfte, rechts Kicker, Titel, Pillen und Felder (Familie A). Gedacht für ein Dokument im Querformat.', 'abgeleitet A3-01', 'A', true, function (z) {
    var P = A();
    z.b(0, 0, 148, 210, { name: 'Titelbild' }); z.f(148, 0, 4, 210, { fuell: P.gelb, name: 'Fläche Streifen' });
    z.t(165, 24, 115, 9, [[S('kick', 'aq', 'Titelseite Kicker quer', 12.5, P.akzent, { fett: true, versal: 'gross', laufweite: 1.6 }), TXT.kicker]], { name: 'Kicker' });
    z.t(165, 38, 115, 40, [[S('titel', 'aq', 'Titelseite Titel gross', 40, P.dunkel, { fett: true, zeilenhoehe: 1.08 }), TXT.titel]], { name: 'Titel' });
    z.t(165, 82, 115, 24, [[S('sub', 'a', 'Titelseite Untertitel', 20, P.dunkel, { zeilenhoehe: 1.3 }), TXT.sub]], { name: 'Untertitel' });
    ['Teil 1', 'Teil 2', 'Teil 3'].forEach(function (t, i) {
      z.t(165 + i * 27, 112, 24, 8, [[S('pille', 'a', 'Titelseite Pille', 13, W_, { fett: true, versal: 'gross', laufweite: 0.8, ausrichtung: 'mitte' }), t]], { fuell: P.pille, radius: 99, vertikal: 'mitte', name: 'Pille' });
    });
    return z.n(165, 138, 115, 14, 'Name').n(165, 158, 55, 14, 'Klasse').n(225, 158, 55, 14, 'Datum'); });
  def('ts-quer-nacht', T, 'Titel quer, Nachtbraun', 'Querformat, dunkel: gelber Balken links, Titel gross, Bild als Streifen rechts (Familie Nachtbraun). Gedacht für ein Dokument im Querformat.', 'abgeleitet A2-V4', 'frei', true, function (z) {
    var P = PAL.nacht;
    z.f(0, 0, 297, 210, { fuell: P.grund, name: 'Seitenhintergrund' }); z.f(0, 0, 8, 210, { fuell: P.gelb, name: 'Fläche Balken' });
    z.b(190, 0, 107, 210, { name: 'Titelbild' });
    z.t(24, 22, 52, 18, [[S('ls', 'nacht', 'Titelseite Marke Nacht', 28, P.grund, { fett: true, ausrichtung: 'mitte' }), 'LS 1.05']], { fuell: P.gelb, radius: 4, vertikal: 'mitte', name: 'Marke' });
    z.t(24, 62, 150, 44, [[S('titel', 'nachtq', 'Titelseite Titel Nacht gross', 50, P.hell, { fett: true, zeilenhoehe: 1.1 }), TXT.titel]], { name: 'Titel' });
    z.t(24, 112, 150, 26, [[S('sub', 'nacht', 'Titelseite Untertitel Nacht', 22, P.hell), TXT.sub]], { name: 'Untertitel' });
    var fo = { fuell: P.hell, radius: 2 }; return z.n(24, 160, 150, 14, 'Name', fo).n(24, 180, 72, 14, 'Klasse', fo).n(102, 180, 72, 14, 'Datum', fo); });
  def('ts-nacht-schlicht', T, 'Titelseite Nachtbraun, ohne Bild', 'Dunkle Seite ohne Bild: gelbe Marke, grosser Titel, gelber Strich und Felder (Muster A2-V4, ohne Bild).', 'abgeleitet A2-V4', 'frei', false, function (z) { return nacht(z, { bild: false }); });
  def('ts-balken-hell', T, 'Titelseite Balken Petrol, ohne Bild', 'Petrolbalken links, grosse Nummer, Titel und Strich; ohne Bild (Muster A2-V5, ohne Bild).', 'abgeleitet A2-V5', 'frei', false, function (z) { return balken(z, { bild: false }); });
  def('ts-bild-oben-kreis', T, 'Titelseite Bild oben mit Kreis', 'Bild oben wie A2-V6, dazu ein gelber Kreis als Schmuck: frei verschiebbar, lösch- und umfärbbar.', 'abgeleitet A2-V6', 'frei', false, function (z) { return bildkopf(z, { kreis: true }); });
  def('ts-pflaume', T, 'Titelseite Farbblock Pflaume', 'Farbfläche oben mit grossem Titel in Weiss, Bild darunter, umrandete Felder (Farbwelt Pflaume).', 'abgeleitet A2-V6', 'frei', false, function (z) {
    var P = PAL.pflaume;
    z.f(0, 0, 210, 120, { fuell: P.dunkel, name: 'Fläche Farbblock' });
    z.t(19, 19, 52, 18, [[S('ls', 'pf', 'Titelseite Marke Pflaume', 28, P.dunkel, { fett: true, ausrichtung: 'mitte' }), 'LS 1.05']], { fuell: W_, radius: 2, vertikal: 'mitte', name: 'Marke' });
    z.t(19, 60, 172, 50, [[S('titel', 'pf', 'Titelseite Titel Pflaume', 52, W_, { fett: true, zeilenhoehe: 1.1 }), TXT.titel]], { vertikal: 'unten', name: 'Titel' });
    z.t(19, 126, 172, 18, [[S('sub', 'pf', 'Titelseite Untertitel Pflaume', 22, P.dunkel), TXT.sub]], { name: 'Untertitel' });
    z.b(19, 148, 172, 82, { name: 'Titelbild' });
    return z.felder(19, 246, 172, 14); });

  /* --- 6 Muster Trennseiten --- */
  def('ts-wegweiser-a', K, 'Wegweiser-Kopf A', 'Cremefarbene Seite: Kicker, grosse Zahl, Titel mit Linie, Lernziele als dunkle Balken mit K-Marke (Muster B2-05·A).', 'B2-05·A', 'A', false, function (z) {
    var P = A(); return wegweiser(z, { P: P, welt: 'a', grund: P.creme, kick: P.akzent, linie: P.linie, akzentBalken: P.akzent, balken: P.kbalken, radius: 3.4, chip: P.kchip, chipText: P.dunkel }); });
  def('ts-wegweiser-b', K, 'Wegweiser-Kopf B', 'Weisse Seite mit Datum rechts, rostrotem Kicker und braunen LZ-Balken (Muster B2-05·B).', 'B2-05·B', 'B', false, function (z) {
    var P = Bp(); return wegweiser(z, { P: P, welt: 'b', kick: P.akzent, datum: true, linie: P.linie, akzentBalken: P.orange, balken: P.dunkel, radius: 5, chip: P.akzent, chipText: W_, marke: 'LZ' }); });
  def('ts-teil-c', K, 'Teil-Titelblock C', 'Kicker mit Lernsituation, «Teil 3 | Titel», dicke Linie, Lernziele auf beigen Flächen (Muster A1-02·C).', 'A1-02·C', 'C', false, function (z) {
    var P = C();
    z.t(19, 19, 172, 9, [[S('kick', 'c', 'Trennseite Kicker', 17, P.akzent, { fett: true, versal: 'gross', laufweite: 1.8 }), 'LS 2.05: Lebensmittel haltbar machen']], { name: 'Kicker' });
    z.t(19, 35, 172, 40, [[S('ttitel', 'c', 'Trennseite Titel', 44, P.text, { zeilenhoehe: 1.15 }), '<b>Teil 3</b> | Verfahren zum Haltbarmachen']], { name: 'Titel' });
    z.t(19, 89, 172, 14, [[S('lzk', 'c', 'Trennseite Lernziele-Kopf', 28, P.text), 'Lernziele: Ich kann …']], { vertikal: 'unten', name: 'Lernziele-Kopf' });
    z.f(19, 105.5, 172, 0.6, { fuell: P.sand, name: 'Fläche Linie unten' });
    lernziele(z, { y: 114, welt: 'c', balken: P.kasten, radius: 0, chip: P.tag, chipText: P.dunkel, chipRadius: 0.5, text: P.fliess, zh: 19.5, schritt: 24.5 });
    return z; });
  def('ts-trenn-nacht', K, 'Trennseite Nachtbraun', 'Dunkle Seite, grosse gelbe Zahl, Titel und Lernziele mit Pfeilen (Muster A3-V4).', 'A3-V4', 'A', false, function (z) {
    var P = PAL.nacht, w = 'nacht';
    z.f(0, 0, 210, 297, { fuell: P.grund, name: 'Seitenhintergrund' });
    z.t(19, 16, 120, 88, [[S('zahl', w, 'Trennseite Zahl Nacht', 230, P.gelb, { fett: true, zeilenhoehe: 1 }), '3']], { name: 'Zahl' });
    z.t(19, 108, 172, 44, [[S('ttitel', w, 'Trennseite Titel Nacht', 52, P.hell, { fett: true, zeilenhoehe: 1.1 }), 'Verfahren zum Haltbarmachen']], { name: 'Titel' });
    z.t(19, 216, 172, 9, [[S('kick', w, 'Trennseite Kicker Nacht', 19, P.gelb, { fett: true, versal: 'gross', laufweite: 2.2 }), 'Lernziele']], { name: 'Kicker' });
    z.t(19, 234, 172, 46, [[S('liste', w, 'Trennseite Liste Nacht', 22, P.hell, { zeilenhoehe: 1.4, danach: 12 }), '→ Ich kann drei Verfahren nennen.'],
      [S('liste', w), '→ Ich kann die Wirkung erklären.'], [S('liste', w), '→ Ich kann ein Verfahren auswählen.']], { name: 'Lernziele' });
    return z; });
  def('ts-trenn-balken', K, 'Trennseite Balken Petrol', 'Petrolbalken links, Zahl, Titel mit Linie, Lernziele mit Balken (Muster A3-V5).', 'A3-V5', 'frei', false, function (z) {
    var P = PAL.petrol, w = 'petrol';
    z.f(0, 0, 19, 297, { fuell: P.mittel, name: 'Fläche Balken' });
    z.t(29, 10, 140, 54, [[S('zahl', w, 'Trennseite Zahl Petrol', 130, P.mittel, { fett: true, zeilenhoehe: 1 }), '3']], { name: 'Zahl' });
    z.t(29, 62, 162, 30, [[S('ttitel', w, 'Trennseite Titel Petrol', 34, P.dunkel, { fett: true, zeilenhoehe: 1.1 }), 'Verfahren zum Haltbarmachen']], { vertikal: 'unten', name: 'Titel' });
    z.f(29, 95, 162, 1.4, { fuell: P.mittel, name: 'Fläche Linie' });
    z.t(29, 246, 162, 7, [[S('kick', w, 'Trennseite Kicker Petrol', 11, P.mittel, { fett: true, versal: 'gross', laufweite: 1.6 }), 'Lernziele']], { name: 'Kicker' });
    ['Ich kann drei Verfahren nennen.', 'Ich kann die Wirkung erklären.', 'Ich kann ein Verfahren auswählen.'].forEach(function (t, i) {
      z.f(29, 256 + i * 10.2, 1.2, 8, { fuell: P.mittel, name: 'Fläche Balken ' + (i + 1) });
      z.t(34, 256 + i * 10.2, 157, 8, [[S('lz', w, 'Trennseite Lernziel Petrol', 14, '#222222'), t]], { vertikal: 'mitte', name: 'Lernziel ' + (i + 1) });
    });
    return z; });
  def('ts-trenn-farbblock', K, 'Trennseite Farbblock Pflaume', 'Pflaumenfarbener Block oben mit weisser Zahl, Titel und umrandete Lernziele (Muster A3-V6).', 'A3-V6', 'frei', false, function (z) {
    var P = PAL.pflaume, w = 'pf';
    z.f(0, 0, 210, 137, { fuell: P.dunkel, name: 'Fläche Farbblock' });
    z.t(19, 16, 140, 100, [[S('zahl', w, 'Trennseite Zahl Pflaume', 262, W_, { fett: true, zeilenhoehe: 1 }), '3']], { vertikal: 'unten', name: 'Zahl' });
    z.t(19, 146, 172, 42, [[S('ttitel', w, 'Trennseite Titel Pflaume', 48, P.dunkel, { fett: true, zeilenhoehe: 1.1 }), 'Verfahren zum Haltbarmachen']], { name: 'Titel' });
    ['Ich kann drei Verfahren nennen.', 'Ich kann die Wirkung erklären.', 'Ich kann ein Verfahren auswählen.'].forEach(function (t, i) {
      z.t(19, 215 + i * 26, 172, 21, [[S('lz', w, 'Trennseite Lernziel Pflaume', 22, '#222222'), t]],
        { kontur: P.hell, kw: 1.3, radius: 6.3, innen: [0, 6, 0, 6], vertikal: 'mitte', name: 'Lernziel ' + (i + 1) });
    });
    return z; });

  /* --- abgeleitete Trennseiten --- */
  def('ts-trenn-kreis-a', K, 'Trennseite Kreis A', 'Zahl in einem beigen Kreis, Titel, Lernziele in einer cremefarbenen Karte mit gelben Punkten (Familie A).', 'abgeleitet B2-05·A', 'A', false, function (z) {
    var P = A();
    z.o('kreis', 19, 22, 46, 46, { fuell: P.beige, linie: null, name: 'Form Kreis' });
    z.t(19, 22, 46, 46, [[S('zahl', 'ak', 'Trennseite Zahl im Kreis', 54, P.dunkel, { fett: true, zeilenhoehe: 1, ausrichtung: 'mitte' }), '3']], { vertikal: 'mitte', name: 'Zahl' });
    z.t(19, 78, 172, 62, [[S('kick', 'a', 'Trennseite Kicker', 8, P.akzent, { fett: true, versal: 'gross', laufweite: 1.2 }), 'Wegweiser · Teil 3'],
      [S('titel', 'ak', 'Trennseite Titel Kreis', 44, P.dunkel, { fett: true, zeilenhoehe: 1.1, davor: 4 }), 'Verfahren zum Haltbarmachen']], { name: 'Titel' });
    z.f(19, 150, 172, 80, { fuell: P.creme, radius: 5, name: 'Fläche Karte' });
    z.t(27, 158, 156, 9, [[S('kick', 'a', 'Trennseite Kicker', 8, P.akzent, { fett: true, versal: 'gross', laufweite: 1.2 }), 'Lernziele']], { name: 'Kicker' });
    ['Ich kann drei Verfahren nennen.', 'Ich kann die Wirkung erklären.', 'Ich kann ein Verfahren auswählen.'].forEach(function (t, i) {
      z.o('kreis', 27, 175 + i * 17 + 3, 4, 4, { fuell: P.punkt, linie: null, name: 'Form Punkt ' + (i + 1) });
      z.t(35, 175 + i * 17, 148, 10, [[S('lz', 'ak', 'Trennseite Lernziel Kreis', 19, P.dunkel), t]], { vertikal: 'mitte', name: 'Lernziel ' + (i + 1) });
    });
    return z; });
  def('ts-trenn-pille-b', K, 'Trennseite Pille B', 'Zahl in einer braunen Pille, Titel, Lernziele als olivfarbene Pillen (Familie B).', 'abgeleitet B2-05·B', 'B', false, function (z) {
    var P = Bp();
    z.t(19, 24, 56, 28, [[S('zahl', 'bp', 'Trennseite Zahl Pille', 40, W_, { fett: true, zeilenhoehe: 1, ausrichtung: 'mitte' }), 'Teil 3']], { fuell: P.dunkel, radius: 99, vertikal: 'mitte', name: 'Zahl-Pille' });
    z.t(19, 66, 172, 44, [[S('titel', 'bp', 'Trennseite Titel Pille', 44, P.dunkel, { fett: true, zeilenhoehe: 1.1 }), 'Verfahren zum Haltbarmachen']], { vertikal: 'unten', name: 'Titel' });
    z.t(19, 118, 172, 9, [[S('kick', 'bp', 'Trennseite Kicker Pille', 15, P.oliv, { fett: true, versal: 'gross', laufweite: 1.2 }), 'Heutige Lernziele: Ich kann …']], { name: 'Kicker' });
    ['Verfahren nennen', 'Wirkung erklären', 'Verfahren auswählen'].forEach(function (t, i) {
      z.t(19, 132 + i * 17, 130, 12, [[S('lz', 'bp', 'Trennseite Lernziel Pille', 18, P.olivtext, { ausrichtung: 'mitte' }), t]], { fuell: P.olivhell, radius: 99, vertikal: 'mitte', name: 'Lernziel ' + (i + 1) });
    });
    return z; });
  def('ts-trenn-linie-c', K, 'Trennseite Linie C', 'Dicke braune Linie oben, grosse helle Zahl, Titel, Lernziele zwischen dünnen Linien (Familie C).', 'abgeleitet A1-02·C', 'C', false, function (z) {
    var P = C();
    z.f(0, 0, 210, 9, { fuell: P.dunkel, name: 'Fläche Linie oben' });
    z.t(19, 24, 120, 70, [[S('zahl', 'cl', 'Trennseite Zahl hell', 110, P.sand, { zeilenhoehe: 1 }), '3']], { name: 'Zahl' });
    z.t(19, 100, 172, 40, [[S('titel', 'cl', 'Trennseite Titel C gross', 44, P.text, { zeilenhoehe: 1.1 }), '<b>Teil 3</b> | Verfahren zum Haltbarmachen']], { vertikal: 'unten', name: 'Titel' });
    ['Ich kann drei Verfahren nennen.', 'Ich kann die Wirkung erklären.', 'Ich kann ein Verfahren auswählen.'].forEach(function (t, i) {
      z.f(19, 160 + i * 18, 172, 0.35, { fuell: P.dunkel, name: 'Fläche Linie ' + (i + 1) });
      z.t(19, 161 + i * 18, 172, 16, [[S('lz', 'cl', 'Trennseite Lernziel C', 19, P.fliess), t]], { vertikal: 'mitte', name: 'Lernziel ' + (i + 1) });
    });
    return z; });
  def('ts-trenn-quer', K, 'Trennseite quer, Farbfeld links', 'Querformat: dunkles Farbfeld mit grosser Zahl links, rechts Kicker, Titel und Lernziele (Familie A). Gedacht für ein Dokument im Querformat.', 'abgeleitet B2-05·A', 'A', true, function (z) {
    var P = A();
    z.f(0, 0, 100, 210, { fuell: P.dunkel, name: 'Fläche Farbfeld' });
    z.t(10, 40, 80, 100, [[S('zahl', 'aq', 'Trennseite Zahl hell', 120, P.kchip, { fett: true, zeilenhoehe: 1, ausrichtung: 'mitte' }), '3']], { vertikal: 'mitte', name: 'Zahl' });
    z.t(116, 26, 160, 9, [[S('kick', 'a', 'Trennseite Kicker', 8, P.akzent, { fett: true, versal: 'gross', laufweite: 1.2 }), 'Wegweiser · Teil 3']], { name: 'Kicker' });
    z.t(116, 38, 160, 42, [[S('titel', 'aq2', 'Trennseite Titel quer', 40, P.dunkel, { zeilenhoehe: 1.1 }), 'Verfahren zum <b>Haltbarmachen</b>']], { name: 'Titel' });
    z.f(116, 84, 160, 0.35, { fuell: P.linie, name: 'Fläche Linie' });
    lernziele(z, { y: 96, welt: 'a', x: 116, b: 160, balken: P.kbalken, radius: 1.6, chip: P.kchip, chipText: P.dunkel, text: '#ffffff' });
    return z; });
  def('ts-trenn-bild', K, 'Trennseite mit Bild', 'Bild über der oberen Seitenhälfte, darunter Kicker, Zahl, Titel und eine Zeile Lernziel (Familie A).', 'abgeleitet B2-05·A', 'A', false, function (z) {
    var P = A();
    z.f(0, 0, 210, 297, { fuell: P.creme, name: 'Seitenhintergrund' });
    z.b(0, 0, 210, 130, { name: 'Kapitelbild' });
    z.t(19, 140, 172, 9, [[S('kick', 'a', 'Trennseite Kicker', 8, P.akzent, { fett: true, versal: 'gross', laufweite: 1.2 }), 'Wegweiser · Teil 3']], { name: 'Kicker' });
    z.t(19, 154, 172, 40, [[S('titel', 'ab', 'Trennseite Titel gross', 46, P.dunkel, { fett: true, zeilenhoehe: 1.1 }), 'Verfahren zum Haltbarmachen']], { name: 'Titel' });
    z.f(19, 200, 42, 0.7, { fuell: P.linie, name: 'Fläche Strich' });
    z.t(19, 208, 172, 30, [[S('sub', 'ab', 'Trennseite Untertitel', 18, P.dunkel), 'Heutige Lernziele: Ich kann drei Verfahren nennen, ihre Wirkung erklären und eines auswählen.']], { name: 'Lernziele' });
    return z; });
  def('ts-wegweiser-kopf-a', K, 'Wegweiser-Kopf A mit Textfläche', 'Kopf wie Wegweiser A, aber kompakt oben: darunter bleibt die Textfläche der Seite zum Weiterschreiben (Familie A).', 'abgeleitet B2-05·A', 'A', false, function (z) {
    var P = A();
    z.f(0, 0, 210, 82, { fuell: P.creme, name: 'Fläche Kopf' });
    z.t(19, 12, 120, 9, [[S('kick', 'a', 'Trennseite Kicker', 8, P.akzent, { fett: true, versal: 'gross', laufweite: 1.2 }), 'Wegweiser · Teil 3']], { name: 'Kicker' });
    z.t(19, 22, 32, 30, [[S('zahl', 'wk', 'Wegweiser-Kopf Zahl', 64, P.akzent, { zeilenhoehe: 1 }), '3']], { name: 'Zahl' });
    z.t(54, 24, 137, 26, [[S('titel', 'wk', 'Wegweiser-Kopf Titel', 30, P.dunkel, { zeilenhoehe: 1.1 }), 'Verfahren zum <b>Haltbarmachen</b>']], { vertikal: 'mitte', name: 'Titel' });
    z.f(19, 57, 172, 0.35, { fuell: P.linie, name: 'Fläche Linie' });
    z.f(19, 64, 0.9, 10, { fuell: P.akzent, name: 'Fläche Balken' });
    z.t(23, 64, 168, 10, [[S('lzk', 'wk', 'Wegweiser-Kopf Lernziel', 14, P.dunkel, { fett: true }), 'Heute: Ich kann Verfahren nennen, erklären und auswählen.']], { vertikal: 'mitte', name: 'Lernziel' });
    return z.haupt(90); });

  /* ---------- Zugriff ---------- */
  var spezCache = {};
  function finde(id) { for (var i = 0; i < VORLAGEN.length; i++) if (VORLAGEN[i].id === id) return VORLAGEN[i]; return null; }
  /* Liste für die Galerie (Daten wie die 16 Seitenvorlagen, plus gruppe, dossier, muster, quer) */
  DS.vorlagen = function () {
    return VORLAGEN.map(function (v) {
      return { id: v.id, name: v.name, beschreibung: v.beschreibung, gruppe: v.gruppe, dossier: true, muster: v.muster, familie: v.familie, quer: v.quer };
    });
  };
  DS.hat = function (id) { return !!finde(id); };
  /* Teile der Vorlage: { W, H, teile } (frisch gezeichnet, damit Palette-Änderungen gelten) */
  DS.spez = function (id) {
    var v = finde(id); if (!v) return null;
    var z = new Z(v.quer ? 297 : 210, v.quer ? 210 : 297), r = v.zeichne(z) || z;
    return { W: r.W, H: r.H, teile: r.teile, quer: v.quer };
  };
  DS.verwendeteStile = function (spez) {
    var ids = {};
    spez.teile.forEach(function (t) { (t.a || []).forEach(function (a) { ids[a[0]] = 1; }); });
    return Object.keys(ids);
  };

  /* ---------- Seite bauen (nur innerhalb von LW.aendern aufrufen) ---------- */
  function rund(z) { return Math.round(z * 100) / 100; }
  function stilVon(o, innenStandard) {
    var s = {};
    if (o.fuell) s.fuellung = o.fuell;
    if (o.kontur) s.kontur = { farbe: o.kontur, breite: o.kw || 1, art: o.art === 'gestrichelt' ? 'gestrichelt' : 'durchgezogen' };
    if (o.radius) s.radius = o.radius;
    if (o.innen != null) s.innen = o.innen; else if (innenStandard != null) s.innen = innenStandard;
    if (o.vertikal) s.vertikal = o.vertikal;
    return Object.keys(s).length ? s : null;
  }
  DS.baue = function (doc, id) {
    var sp = DS.spez(id), v = finde(id); if (!sp) throw new Error('Diese Seitenvorlage gibt es nicht.');
    if (!doc.vorlagen) doc.vorlagen = {};
    DS.verwendeteStile(sp).forEach(function (sid) { if (!doc.vorlagen[sid] && STILE[sid]) doc.vorlagen[sid] = JSON.parse(JSON.stringify(STILE[sid])); });
    var s = LW.neueSeite(doc, 'text'), haupt = s.rahmen[0], sx = doc.format.b / sp.W, sy = doc.format.h / sp.H;
    s.rahmen = [];
    var hilf = { seiten: doc.seiten.concat([s]) }; Object.keys(doc).forEach(function (k) { if (!(k in hilf)) hilf[k] = doc[k]; });
    function mass(t) { return [rund(t.x * sx), rund(t.y * sy), rund(t.b * sx), rund(t.h * sy)]; }
    function fertig(r, name, st) { if (name) r.name = name; if (st) r.stil = st; s.rahmen.push(r); return r; }
    sp.teile.forEach(function (t) {
      var m, o = t.o || {}, r;
      if (t.k === 'f') { m = mass(t); fertig(LW.neuerRahmen(m[0], m[1], m[2], m[3], [LW.neuerBlock('standard')]), o.name || 'Fläche', stilVon(o) || { deckkraft: 1 }); }
      else if (t.k === 't') {
        m = mass(t);
        var bl = t.a.map(function (a) { return LW.neuerBlock(a[0], a[1]); });
        fertig(LW.neuerRahmen(m[0], m[1], m[2], m[3], bl), o.name || 'Text', stilVon(o));
      } else if (t.k === 'b') {
        m = mass(t);
        r = { id: LW.neueId('r'), typ: 'bild', platzhalter: null, rolle: 'frei', bloecke: [], x: m[0], y: m[1], b: m[2], h: m[3], medienId: null, alt: '', dekorativ: true };
        if (o.radius) r.bildstil = { maske: 'rund', ecken: Math.min(o.radius, 20) };   // runde Ecken über den Bildstil (60b-bildstil.js), nicht über rahmen.stil: stil machte das Bild «mit Zusatzdaten»
        s.rahmen.push(r);   // ohne stil und name: sonst gilt das Bild als «mit Zusatzdaten» und lässt sich nicht ersetzen (60-bilder.js B.fremd)
      } else if (t.k === 'o') {
        m = mass(t);
        r = { id: LW.neueId('r'), typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], x: m[0], y: m[1], b: m[2], h: m[3], form: t.form,
          fuellung: o.fuell || null, linie: o.linie || null, linienbreite: 1, text: '', textfarbe: '#FFFFFF', textgroesse: 14, fett: false };
        fertig(r, o.name || 'Form', null);
      } else if (t.k === 'n') {
        m = mass(t);
        fertig(LW.neuerRahmen(m[0], m[1], m[2], m[3], [LW.neuesFeld('text', t.text, hilf)]), 'Feld ' + t.text, stilVon(o.fuell || o.kontur ? Object.assign({ vertikal: 'mitte' }, o) : o, o.fuell || o.kontur ? [0, 2, 0, 2] : null));
      } else if (t.k === 'h') {
        var ra = doc.raender;
        haupt.x = ra.l; haupt.y = rund(t.y * sy); haupt.b = rund(doc.format.b - ra.l - ra.r); haupt.h = rund(doc.format.h - ra.u - haupt.y);
        s.rahmen.push(haupt);
      }
    });
    return s;
  };

  /* ---------- Vorschaubild für die Galerie (aus denselben Teilen) ---------- */
  function klartext(html) { return String(html || '').replace(/<[^>]*>/g, ''); }
  DS.vorschau = function (id) {
    var sp = DS.spez(id), el = LW.ui.el; if (!sp) return null;
    var seite = el('div', { class: 'lw-ts-seite', 'aria-hidden': 'true' });
    seite.style.aspectRatio = sp.W + ' / ' + sp.H;
    function pos(e, t) { e.style.left = (t.x / sp.W * 100) + '%'; e.style.top = (t.y / sp.H * 100) + '%'; e.style.width = (t.b / sp.W * 100) + '%'; e.style.height = (t.h / sp.H * 100) + '%'; }
    function deko(e, o) {
      if (o.fuell) e.style.backgroundColor = o.fuell;
      if (o.kontur) e.style.border = Math.max(1, Math.round((o.kw || 1) * 0.6)) + 'px ' + (o.art === 'gestrichelt' ? 'dashed' : 'solid') + ' ' + o.kontur;
      if (Array.isArray(o.radius)) e.style.borderRadius = o.radius.map(function (r) { return (r / sp.W * 100) + 'cqw'; }).join(' ');
      else if (o.radius) e.style.borderRadius = o.radius >= 50 ? '999px' : (o.radius / sp.W * 100) + 'cqw';
    }
    sp.teile.forEach(function (t) {
      var o = t.o || {}, e;
      if (t.k === 'h') {
        e = el('div', { class: 'lw-ts-haupt' }); pos(e, { x: 8, y: t.y, b: sp.W - 16, h: sp.H - t.y - 10 }); seite.appendChild(e); return;
      }
      e = el('div', { class: 'lw-ts-teil lw-ts-' + t.k }); pos(e, t); deko(e, o);
      if (t.k === 'o') e.style.borderRadius = '50%';
      if (t.k === 't') {
        e.style.display = 'flex'; e.style.flexDirection = 'column';
        e.style.justifyContent = o.vertikal === 'mitte' ? 'center' : o.vertikal === 'unten' ? 'flex-end' : 'flex-start';
        t.a.forEach(function (a) {
          var st = STILE[a[0]] || {}, p = el('div', { class: 'lw-ts-absatz', text: klartext(a[1]) });
          p.style.fontSize = (st.groesse * 0.3528 / sp.W * 100) + 'cqw'; p.style.color = st.farbe || '#222';
          p.style.fontWeight = st.fett ? '700' : '400';
          p.style.textAlign = st.ausrichtung === 'mitte' ? 'center' : st.ausrichtung === 'rechts' ? 'right' : 'left';
          if (st.versal === 'gross') p.style.textTransform = 'uppercase';
          p.style.lineHeight = String(st.zeilenhoehe || 1.25);
          e.appendChild(p);
        });
      }
      if (t.k === 'n') e.style.borderBottom = '1px solid #9a9a9a';
      seite.appendChild(e);
    });
    return seite;
  };
})();
