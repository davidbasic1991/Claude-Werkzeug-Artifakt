/* == 68f-blattdesigns-daten-2.js: Blatt-Designs Etappe 3, Teil Opus A (03-80er, 04-90er, 05-3d). Besitzer: Opus A ==
   Hängt die Pakete an LW.blattDesignDaten an (Datei 68d, Opus B). Vertrag 3, Fassung 3 (VORLAGEN-REGELN.md), mit dem Nachtrag Etappe 3
   (nummer.form 'abgerundet', nummer.schatten, kaesten[art].schatten und .rundung). Musterblatt, Grundvorlagen und Formhilfen kommen aus
   LW.blattDesignHilfe (68d), damit alle Designs dasselbe Gerüst haben. Masse in mm auf A4 hoch; Vorbild 794 px = 210 mm (1 px ≈ 0,2646 mm).
   Schmuck mindestens 5 mm vom Blattrand (E12 b); Formen, wo eine Form es kann, sonst ein SVG-Bild (E11 b). == */
(function () {
  'use strict';
  var LW = window.LW;
  var H = LW.blattDesignHilfe;
  if (!H || !H.vorlagen || !H.muster || !H.checkFormate || !Array.isArray(LW.blattDesignDaten)) { if (window.console) console.warn('68f: LW.blattDesignHilfe fehlt, Designs 80er/90er/3D nicht geladen'); return; }
  var v = H.v, rechteck = H.rechteck;

  function svgUrl(s) { return 'data:image/svg+xml;base64,' + (typeof btoa === 'function' ? btoa(s) : Buffer.from(s).toString('base64')); }
  function bild(id, x, y, b, h, svg, z) {
    var r = { id: id, typ: 'bild', rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, datenUrl: svgUrl(svg), alt: '', dekorativ: true };
    Object.keys(z || {}).forEach(function (k) { r[k] = z[k]; });
    return r;
  }
  function kopfSvg(w, h, inhalt, ohneVerhaeltnis) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"' + (ohneVerhaeltnis ? ' preserveAspectRatio="none"' : '') + '>' + inhalt + '</svg>';
  }

  /* ---------- 03-80er (Synthwave auf Weiss): Violett, Pink, Petrol; kursive, gesperrte Titel; Sonne, Verlaufslinie, Gitter am Rand ---------- */
  function sonne80() {
    var clip = '<defs><clipPath id="s"><path d="M0 36V35A35 35 0 0 1 70 35V36Z"/></clipPath></defs>';
    return kopfSvg(70, 36, clip + '<g clip-path="url(#s)"><rect width="70" height="16.2" fill="#F04FA0"/><rect y="18.7" width="70" height="7.2" fill="#F04FA0"/><rect y="28.8" width="70" height="7.2" fill="#7A2BB5"/></g>');
  }
  function linie80() {
    return kopfSvg(120, 3, '<defs><linearGradient id="g"><stop offset="0" stop-color="#0E8A96"/><stop offset="1" stop-color="#C2287F"/></linearGradient></defs><rect width="120" height="3" fill="url(#g)"/>', true);
  }
  function gitter80() {
    /* Vorbild: waagrechte Linien alle 6 px (Petrol 50 %), senkrechte alle 60 px (35 %); hier als feste Mischfarben auf Weiss */
    var w = 756, h = 30, s = '';
    for (var y = 0.5; y < h; y += 6) s += '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '" stroke="#87C5CB" stroke-width="1"/>';
    for (var x = 0.5; x < w; x += 60) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + h + '" stroke="#A6D4D8" stroke-width="1"/>';
    return kopfSvg(w, h, s, true);
  }
  var F80 = { hintergrund: '#FFFFFF', text: '#1E1433', ueberschrift: '#4B1A7A', akzent: '#C2287F', flaeche: '#F7F0FB', linie: '#8E7BA8' };
  var achtziger = {
    vertrag: 3, blatt: true, id: 'blatt-80er', fassung: 1, name: '80er', fuer: 'dokument',
    beschreibung: 'Synthwave auf Weiss: Violett, Pink und Petrol, kursive gesperrte Titel, kleine Sonne, Verlaufslinie und Gitter am Rand.',
    farben: F80, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 15, r: 16, u: 20, l: 16 },
    vorlagen: H.vorlagen('Century Gothic', F80, { vorlagen: {
      titel: { kursiv: true, laufweite: 1.4 },
      u1: { kursiv: true, laufweite: 0.5, farbe: '#0E6B75' }, u2: { kursiv: true, farbe: '#0E6B75' },
      auftrag: { kursiv: true, farbe: '#0E6B75' },   // ohne Laufweite: die Zeitangabe im Auftrag erbt sie sonst (Zeichenvorlagen kennen keine Laufweite)
      selbsteinschaetzung: { kursiv: true, farbe: '#4B1A7A' },
      zeitangabe: { kursiv: false }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#F7F0FB', rand: '#C2287F', randStil: 'links', randBreite: 3.75, spalten: 2 } },
      bausteine: { nummer: { form: 'abgerundet', flaeche: '#FFFFFF', text: '#4B1A7A', rand: { farbe: '#0E8A96', breite: 1.5 }, ring: null } },
      kopfFuss: { groesse: 7.5, farbe: '#1E1433' }
    },
    objektformate: H.checkFormate('blatt-check-80er', { linie: '#8E7BA8', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#4B1A7A' }),
    schmuck: [
      bild('bs-80-1', 185.2, 5, 18.5, 9.5, sonne80(), { anker: 'or', schmuckSeite: 'erste' }),
      bild('bs-80-2', 16.4, 5, 31.8, 0.8, linie80(), { anker: 'ol' }),
      bild('bs-80-3', 5, 284, 200, 8, gitter80(), { anker: 'u', vollBreite: true })
    ],
    muster: H.muster('blatt-check-80er')
  };

  /* ---------- 04-90er (Memphis): Violett, Türkis, Pink, Gelb; Zickzack-Bänder, Punkte, Dreiecke, harte versetzte Schatten ---------- */
  function zickzack(farbe, oben) {
    var w = 756, d = 'M0 ' + (oben ? 11 : 3);
    for (var x = 6, i = 0; x <= w; x += 6, i++) d += ' L' + x + ' ' + ((i % 2 === 0) === oben ? 3 : 11);
    return kopfSvg(w, 14, '<path d="' + d + '" fill="none" stroke="' + farbe + '" stroke-width="2.4" stroke-linejoin="miter"/>', true);
  }
  function punkte90() {
    var s = '';
    for (var y = 5; y < 90; y += 10) for (var x = 5; x < 30; x += 10) s += '<circle cx="' + x + '" cy="' + y + '" r="2" fill="#FF5DA2"/>';
    return kopfSvg(30, 90, s);
  }
  function dreieck90(farbe, nachRechts) {
    return kopfSvg(26, 48, '<path d="' + (nachRechts ? 'M0 0L26 24L0 48Z' : 'M26 0L0 24L26 48Z') + '" fill="' + farbe + '"/>');
  }
  var F90 = { hintergrund: '#FFFFFF', text: '#1D1433', ueberschrift: '#3B1F7A', akzent: '#7B2FF7', flaeche: '#E8FBF8', linie: '#6B5B8C' };
  var neunziger = {
    vertrag: 3, blatt: true, id: 'blatt-90er', fassung: 1, name: '90er', fuer: 'dokument',
    beschreibung: 'Memphis: Violett, Türkis, Pink und Gelb, Zickzack-Bänder, Punkte und Dreiecke am Rand, Kästen mit hartem Schatten.',
    farben: F90, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 16, r: 16, u: 16, l: 16 },
    vorlagen: H.vorlagen('Century Gothic', F90, { vorlagen: {
      u1: { farbe: '#6A22D6' }, u2: { farbe: '#6A22D6' }, auftrag: { farbe: '#6A22D6' },
      selbsteinschaetzung: { farbe: '#3B1F7A' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#E8FBF8', rand: '#1D1433', randStil: 'voll', randBreite: 1.5, spalten: 2, rundung: 0, schatten: { farbe: '#FF5DA2', x: 4.5, y: 4.5 } } },
      bausteine: { nummer: { form: 'quadrat', flaeche: '#FFD23F', text: '#1D1433', rand: { farbe: '#1D1433', breite: 1.5 }, ring: null, schatten: { farbe: '#2EC4B6', x: 2.25, y: 2.25 } } },
      kopfFuss: { groesse: 7.5, farbe: '#1D1433' }
    },
    objektformate: H.checkFormate('blatt-check-90er', { linie: '#1D1433', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#3B1F7A' }),
    schmuck: [
      bild('bs-90-1', 5, 5, 200, 3.7, zickzack('#7B2FF7', true), { anker: 'o', vollBreite: true }),
      bild('bs-90-2', 5, 288.3, 200, 3.7, zickzack('#FF5DA2', false), { anker: 'u', vollBreite: true }),
      bild('bs-90-3', 197, 31.8, 7.9, 23.8, punkte90(), { anker: 'or', schmuckSeite: 'erste' }),
      bild('bs-90-4', 5, 148.2, 6.9, 12.7, dreieck90('#2EC4B6', true), { anker: 'l' }),
      bild('bs-90-5', 198.6, 185.2, 6.4, 11.8, dreieck90('#FFD23F', false), { anker: 'r' })
    ],
    muster: H.muster('blatt-check-90er')
  };

  /* ---------- 05-3d: Nachtblau und Gold; erhabene Kästen mit fester Unterkante, Nummern als Goldkugeln, runde Titelschrift ---------- */
  function kugel(hell, mitte, dunkel, kante, stopMitte) {
    return kopfSvg(40, 40, '<defs><radialGradient id="k" cx="34%" cy="28%" r="75%"><stop offset="0" stop-color="' + hell + '"/><stop offset="' + stopMitte + '" stop-color="' + mitte + '"/>' +
      '<stop offset=".62" stop-color="' + dunkel + '"/><stop offset="1" stop-color="' + kante + '"/></radialGradient></defs><circle cx="20" cy="20" r="20" fill="url(#k)"/>');
  }
  var gold = kugel('#FFFBE8', '#FFE08A', '#F0B236', '#B67612', '.22');
  var blau = kugel('#FFFFFF', '#B9C4FF', '#4A52C8', '#23236B', '.25');
  var F3 = { hintergrund: '#FFFFFF', text: '#1D1D33', ueberschrift: '#23236B', akzent: '#C98A16', flaeche: '#F4F4FB', linie: '#6E6D7C' };
  var SCHRIFT_RUND = 'Nunito';   // Ersatz für Arial Rounded MT Bold (E15 c, Wahl Opus B: Nunito Bold, echtes Fett, im Werkzeug vorhanden)
  var dreiD = {
    vertrag: 3, blatt: true, id: 'blatt-3d', fassung: 1, name: '3D', fuer: 'dokument',
    beschreibung: 'Erhabene Kästen mit fester Unterkante, Nummern als Goldkugeln, Nachtblau und Gold, runde Titelschrift.',
    farben: F3, schrift: 'Century Gothic', schriftTitel: SCHRIFT_RUND, raender: { o: 15, r: 16, u: 16, l: 16 },
    vorlagen: H.vorlagen('Century Gothic', F3, { schriftTitel: SCHRIFT_RUND, vorlagen: {
      titel: { groesse: 26 },
      'kopf-blatt': { farbe: '#23236B' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#F7F7FC', rand: '#77769F', randStil: 'voll', randBreite: 1.1, spalten: 2, rundung: 3.4, schatten: { farbe: '#AAA9CF', x: 0, y: 3.75 } } },
      bausteine: { nummer: { form: 'kreis', flaeche: '#F3B63A', text: '#1D1300', rand: { farbe: '#8A5A08', breite: 0.75 }, ring: null, schatten: { farbe: '#B98420', x: 0, y: 2 } } },
      kopfFuss: { groesse: 7.5, farbe: '#1D1D33' }
    },
    objektformate: H.checkFormate('blatt-check-3d', { linie: '#C9C8DA', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#23236B' }),
    schmuck: [
      bild('bs-3d-1', 5.3, 5, 4, 4, blau, { anker: 'ol' }),
      bild('bs-3d-2', 197, 31.5, 6.6, 6.6, gold, { anker: 'or', schmuckSeite: 'erste' }),
      bild('bs-3d-3', 194.6, 28.6, 2.9, 2.9, gold, { anker: 'or', schmuckSeite: 'erste' })
    ],
    muster: H.muster('blatt-check-3d')
  };

  LW.blattDesignDaten.push(achtziger, neunziger, dreiD);
})();
