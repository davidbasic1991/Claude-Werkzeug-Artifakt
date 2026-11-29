/* == js/65b-schaubild-formen.js: Dossier-Schaubilder als bearbeitbare Objekte (Hälfte A, «sb») ==
   Im Gegensatz zu 65-schaubild.js (ein Bild) entsteht hier eine GRUPPE aus Formen (62-formen.js) und Textrahmen (13-objekte.js, mit rahmen.stil aus 13c):
   jeder Text, jede Farbe, jedes Teil ist einzeln änderbar, verschiebbar und löschbar; ein Rückgängig-Schritt macht das ganze Schaubild wieder weg.
   Aufbau: reine Rechnung (ohne DOM) LW.schaubildFormen.erzeuge(art, opt) -> { b, h, teile:[Rahmen], name }, dann einfuegen() (eine Änderung, Gruppe über LW.objekte.logik.gruppieren).
   Befehl: schaubild.dossier (arg: { art, pal, form, fuell, n } oder leer = Galerie). Farbwelten: A, B, C (gemessene Hex-Werte der Dossiers) und drei Abwandlungen.
   Text: Textrahmen mit Absatzvorlage «standard», Schrift/Grösse/Farbe als Zeichenformat (span data-fmt); Schrift Century Gothic.
   Anschluss für LW.varianten: LW.schaubildFormen.objekte(s, ort, doc) -> [Rahmen], synchron, ohne LW.aendern (Signatur bei der Funktion unten).
   Nicht drin: echter Farbverlauf (Formen kennen keinen; dafür Stufen), Balkendiagramme A5-10/A5-11 (die liegen bei den Diagrammen, 84-diagramme.js). */
(function () {
  'use strict';
  var LW = window.LW;
  var S = LW.schaubildFormen = {};
  var SCHRIFT = 'Century Gothic';
  var PT = 25.4 / 72;
  var zaehler = 0;

  function rund(z) { return Math.round(z * 100) / 100; }
  function nid(p) { return LW.neueId ? LW.neueId(p) : p + '_sb' + (++zaehler); }
  function hexNum(h) { var n = parseInt(String(h).slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function hexStr(r) { return '#' + r.map(function (x) { return ('0' + Math.max(0, Math.min(255, Math.round(x))).toString(16)).slice(-2); }).join('').toUpperCase(); }
  function mix(a, b, t) { var x = hexNum(a), y = hexNum(b); return hexStr([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
  function lum(h) { var c = hexNum(h); return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------- Farbwelten ----------
     Rollen: dunkel (Band, Titel), mittel, akzent (Hervorhebungen), rand (Karamell: Linien, Ränder), band (hell-mittel), hell (Kartenfläche), creme (Seitengrund),
     text (Fliesstext), grau (Beschriftung), verlauf [von, mitte, bis] (Zeitleiste). A, B, C: Hex-Werte aus dem Katalog (Abschnitt 1, gemessen). */
  var PAL = {
    A: { id: 'A', name: 'Familie A (Braun)', dunkel: '#391809', mittel: '#5A3D29', akzent: '#8B4303', rand: '#BF9C76', band: '#B99268', hell: '#E8DED6', creme: '#FBF5E9', text: '#2C261E', grau: '#6A5A50', hervor: '#ECA204', verlauf: ['#6B6E3E', '#E0C040', '#CC4A3A'], stil: ['eckig', 'voll'] },
    B: { id: 'B', name: 'Familie B (Rotbraun, Oliv)', dunkel: '#5B3726', mittel: '#7D4B33', akzent: '#C8673F', rand: '#C0956E', band: '#B98A5E', hell: '#F6ECE3', creme: '#FBF6F1', text: '#3B2A20', grau: '#7A6A60', hervor: '#6E7347', verlauf: ['#6E7347', '#B98A5E', '#C8673F'], stil: ['pille', 'voll'] },
    C: { id: 'C', name: 'Familie C (Sandbraun)', dunkel: '#5B3A29', mittel: '#80523A', akzent: '#976B3F', rand: '#C49A6C', band: '#A27341', hell: '#E5D7C7', creme: '#F7F1EA', text: '#332822', grau: '#5E5550', hervor: '#2F5228', verlauf: ['#0B5226', '#CD9B11', '#C00000'], stil: ['eckig', 'rand'] },
    pastell: { id: 'pastell', name: 'Pastell warm', dunkel: '#8A6A5A', mittel: '#C9A58F', akzent: '#D98C6A', rand: '#E8C9B3', band: '#E3B9A0', hell: '#FBE9DC', creme: '#FFF7F0', text: '#5A4036', grau: '#8C766B', hervor: '#E9B872', verlauf: ['#A9C49A', '#F0D58A', '#E8A090'], stil: ['pille', 'hell'] },
    kuehl: { id: 'kuehl', name: 'Kühl (Petrol, Grün)', dunkel: '#0F4C5C', mittel: '#1F6F78', akzent: '#2A7F62', rand: '#7FB7B0', band: '#5FA8A0', hell: '#D6EBE8', creme: '#EEF6F5', text: '#17323A', grau: '#4F6A70', hervor: '#E0A100', verlauf: ['#2A7F62', '#E0C040', '#D9534F'], stil: ['rund', 'voll'] },
    dunkel: { id: 'dunkel', name: 'Kontrastreich dunkel', dunkel: '#1F1410', mittel: '#4A2C1E', akzent: '#D9531E', rand: '#ECA204', band: '#976B3F', hell: '#F3E3CF', creme: '#FFF8EA', text: '#1F1410', grau: '#5E5550', hervor: '#ECA204', verlauf: ['#2D6A4F', '#ECA204', '#C8300F'], stil: ['eckig', 'voll'] }
  };
  var PAL_REIHE = ['A', 'B', 'C', 'pastell', 'kuehl', 'dunkel'];
  S.PALETTEN = PAL;
  S.PALETTEN_REIHE = PAL_REIHE;
  /* Farbe 0..1: hell -> band -> dunkel */
  function ton(p, t) { t = Math.max(0, Math.min(1, t)); return t < 0.5 ? mix(p.hell, p.band, t * 2) : mix(p.band, p.dunkel, (t - 0.5) * 2); }
  function reihe(p, i, n) { return n < 2 ? p.mittel : ton(p, 0.45 + 0.55 * i / (n - 1)); }
  function auf(p, fuellung) { return lum(fuellung) < 150 ? '#FFFFFF' : p.text; }
  /* Kontrast nach WCAG; lesbar(): bleibt die Schriftfarbe auf der Fläche unter 3:1, wird die bessere von Weiss, Text- und Dunkelfarbe der Farbwelt genommen */
  function relLum(h) { return hexNum(h).map(function (c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  function kontrast(a, b) { var x = relLum(a), y = relLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function lesbar(farbe, fuellung, p) {
    if (kontrast(farbe, fuellung) >= 3) return farbe;
    return ['#FFFFFF', p.text, p.dunkel].reduce(function (best, c) { return kontrast(c, fuellung) > kontrast(best, fuellung) ? c : best; }, farbe);
  }

  /* ---------- Zeichner ---------- */
  function block(l, z) {
    var fs = Math.max(5, Math.round((l.fs || 10) * z.s * 2) / 2), t = '<span data-fmt="1" style="font-family:' + SCHRIFT + ';font-size:' + fs + 'pt;color:' + (l.fuell ? lesbar(l.farbe || z.pal.text, l.fuell, z.pal) : (l.farbe || z.pal.text)) + '">' + esc(l.t) + '</span>';
    if (l.fett) t = '<b>' + t + '</b>';
    if (l.kursiv) t = '<i>' + t + '</i>';
    var ausr = l.ausr || 'mitte';
    return { id: nid('b'), typ: 'absatz', vorlage: 'standard', html: t, liste: null, ausrichtung: ausr === 'links' ? null : ausr, zeilenhoehe: 1.15, davor: 0 };
  }
  function Zeichner(pal, B, o) {
    var z = { pal: pal, B: B, s: B / 170, o: o || {}, teile: [] };
    z.m = function (v) { return rund(v * z.s); };   // Mass in mm, mit der Breite skaliert
    /* Textrahmen. zeilen: Text oder [{ t, fs, fett, farbe, kursiv, ausr }]. p: { fuell, kontur:{ farbe, breite, art }, radius, fs, fett, farbe, ausr, vert, innen, name, drehung } */
    z.text = function (x, y, b, h, zeilen, p) {
      p = p || {};
      var arr = typeof zeilen === 'string' ? zeilen.split('\n').map(function (t) { return { t: t }; }) : zeilen;
      var bl = arr.map(function (l) {
        return block({ t: l.t, fs: l.fs || p.fs || 10, fett: l.fett != null ? l.fett : p.fett, kursiv: l.kursiv, farbe: l.farbe || p.farbe, ausr: l.ausr || p.ausr, fuell: p.fuell }, z);
      });
      var r = { id: nid('r'), typ: 'text', platzhalter: null, rolle: 'frei', x: rund(x), y: rund(y), b: rund(b), h: rund(h), bloecke: bl, name: p.name || 'Text' };
      var st = {};
      if (p.fuell) st.fuellung = p.fuell;
      if (p.kontur) st.kontur = { farbe: p.kontur.farbe, breite: p.kontur.breite, art: p.kontur.art || 'voll' };
      if (p.radius != null && (Array.isArray(p.radius) ? p.radius.some(function (q) { return q > 0; }) : p.radius > 0)) st.radius = Array.isArray(p.radius) ? p.radius.map(rund) : rund(p.radius);
      st.innen = (p.innen || [0.6, 1.2, 0.6, 1.2]).map(function (q) { return rund(q * (p.innenSkaliert === false ? 1 : z.s)); });
      st.vertikal = p.vert || 'mitte';
      /* Der Absatz «standard» hat 6 pt Abstand danach; der steht auch unter dem letzten Absatz und schöbe den Text aus der Mitte (gemessen: 4 px zu hoch).
         Ausgleich: oben so viel mehr Innenabstand, dass die Mitte wieder stimmt (Innenabstand oben + 6 pt = Mitte um 3 pt nach unten). */
      if (st.vertikal === 'mitte') st.innen[0] = rund(st.innen[0] + 6 * PT);
      r.stil = st;
      if (p.drehung) r.drehung = rund(p.drehung);
      z.teile.push(r);
      return r;
    };
    /* Form (62-formen.js). p: { fuell, linie, lw (pt), name, drehung, spiegelV, spiegelH } */
    z.form = function (x, y, b, h, form, p) {
      p = p || {};
      var r = { id: nid('r'), typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], x: rund(x), y: rund(y), b: rund(b), h: rund(h), form: form,
        fuellung: p.fuell || null, linie: p.linie || null, linienbreite: p.lw != null ? p.lw : 0, text: '', textfarbe: '#000000', textgroesse: 12, fett: false, name: p.name || 'Form' };
      if (p.drehung) r.drehung = rund(p.drehung);
      if (p.spiegelV) r.spiegelV = true;
      if (p.spiegelH) r.spiegelH = true;
      z.teile.push(r);
      return r;
    };
    /* gerade Linie von (x1,y1) nach (x2,y2): Form «linie», gedreht */
    z.linie = function (x1, y1, x2, y2, farbe, lw, name, pfeil) {
      var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      return z.form((x1 + x2) / 2 - L / 2, (y1 + y2) / 2 - 2, L, 4, pfeil ? 'pfeil-linie' : 'linie', { linie: farbe, lw: lw, name: name || 'Linie', drehung: Math.abs(a) < 0.01 ? 0 : a });
    };
    /* dünner Balken als Verbinder (waagerecht oder senkrecht) */
    z.balken = function (x, y, b, h, farbe, name) { return z.form(x, y, b, h, 'rechteck', { fuell: farbe, lw: 0, name: name || 'Verbinder' }); };
    /* Kasten nach Ausführung (form: eckig | rund | pille; fuell: voll | hell | rand) */
    z.kasten = function (x, y, b, h, zeilen, farbe, p) {
      p = p || {};
      var o = z.o, f = o.fuell || 'voll', rad, q = {};
      var vorg = o.form || 'eckig';
      rad = vorg === 'pille' ? Math.min(h / 2, z.m(12)) : vorg === 'rund' ? Math.min(z.m(3.2), h / 3) : z.m(0.6);
      if (p.radius != null) rad = p.radius;
      if (f === 'voll') { q.fuell = farbe; q.farbe = auf(z.pal, farbe); }
      else if (f === 'hell') { q.fuell = mix(farbe, '#FFFFFF', 0.8); q.kontur = { farbe: farbe, breite: 1 }; q.farbe = z.pal.text; }
      else { q.fuell = '#FFFFFF'; q.kontur = { farbe: farbe, breite: 1.5 }; q.farbe = z.pal.text; }
      q.radius = rad; q.fs = p.fs || 10; q.fett = p.fett; q.vert = p.vert; q.ausr = p.ausr; q.innen = p.innen; q.name = p.name;
      return z.text(x, y, b, h, zeilen, q);
    };
    return z;
  }

  /* ---------- Vorlagen ----------
     Jede Vorlage: { id, kennung, name, wort (Suchwörter), anzahl: { min, max, std, wort } oder { werte, std, wort } | null, stilbar, tipp, bau: function (z, n) } */
  var V = [];
  function vorlage(def) { V.push(def); }
  function lauf(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function wort(liste, i, vorg) { return liste[i] != null ? liste[i] : (vorg || 'Text') + ' ' + (i + 1); }

  /* A5-01 Drei Kreise */
  vorlage({ id: 'kreise', kennung: 'A5-01', name: 'Kreise ineinander', wort: 'kreise drei ineinander legende bereiche kern', anzahl: { min: 2, max: 4, std: 3, wort: 'Kreise' }, stilbar: false,
    tipp: 'Verschachtelte Kreise mit Legende (Kern, Mitte, Aussen).',
    bau: function (z, n) {
      var p = z.pal, s = z.s, D = z.B * 0.42, d = [], i, namen, titel, kurz, farben = [];
      for (i = 0; i < n; i++) d.push(D * Math.pow(0.67, i));
      namen = n === 2 ? ['Äusserer Bereich', 'Kernbereich'] : n === 3 ? ['Äusserer Bereich', 'Mittlerer Bereich', 'Kernbereich'] : ['Umfeld', 'Äusserer Bereich', 'Mittlerer Bereich', 'Kernbereich'];
      titel = n === 2 ? ['Aussen', 'Kern'] : n === 3 ? ['Aussen', 'Mitte', 'Kern'] : ['Umfeld', 'Aussen', 'Mitte', 'Kern'];
      kurz = n === 2 ? ['Umfeld, Regeln', 'Ich, Haltung'] : n === 3 ? ['Umfeld, Regeln', 'Gruppe, Rolle', 'Ich, Haltung'] : ['Gesellschaft', 'Umfeld, Regeln', 'Gruppe, Rolle', 'Ich, Haltung'];
      for (i = 0; i < n; i++) farben.push(ton(p, i / (n - 1)));
      farben[n - 1] = p.dunkel;
      for (i = 0; i < n; i++) z.form((D - d[i]) / 2, D - d[i], d[i], d[i], 'kreis', { fuell: farben[i], linie: p.mittel, lw: 0.75, name: 'Kreis ' + (i + 1) });
      for (i = 0; i < n; i++) {
        var ring = i < n - 1 ? d[i] - d[i + 1] : d[i], ly = i < n - 1 ? D - d[i] + ring * 0.12 : D - d[i] + d[i] * 0.3, lh = i < n - 1 ? ring * 0.7 : d[i] * 0.4;
        z.text((D - d[i] * 0.78) / 2, ly, d[i] * 0.78, lh, namen[i], { fs: 9.5, fett: i === n - 1, farbe: auf(p, farben[i]), name: 'Beschriftung ' + (i + 1) });
      }
      var x0 = D + z.B * 0.08, rh = D / n, dot = z.m(6.5);
      for (i = 0; i < n; i++) {
        var ry = i * rh + (rh - z.m(14)) / 2;
        z.form(x0, ry + z.m(3), dot, dot, 'kreis', { fuell: farben[i], linie: p.mittel, lw: 0.75, name: 'Legendenpunkt ' + (i + 1) });
        z.text(x0 + dot + z.m(2.5), ry, z.B - x0 - dot - z.m(2.5), z.m(14), [{ t: titel[i], fs: 11, fett: true, farbe: p.dunkel, ausr: 'links' }, { t: kurz[i], fs: 9, farbe: p.grau, ausr: 'links' }], { vert: 'mitte', name: 'Legende ' + (i + 1) });
      }
    } });

  /* A5-02 Mindmap */
  vorlage({ id: 'mindmap', kennung: 'A5-02', name: 'Mindmap', wort: 'mindmap gedanken aeste zentrum ziel', anzahl: { min: 3, max: 6, std: 3, wort: 'Äste' }, stilbar: false,
    tipp: 'Zentrum mit Ästen; unter jedem Ast steht eine kurze Bewertung.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, s = z.s, H = B * 0.6, cx = B / 2, cy = H / 2, pw = B * 0.22, ph = z.m(9), ew = B * 0.3, eh = B * 0.13;
      var Rx = B / 2 - pw / 2 - z.m(2), Ry = H / 2 - ph / 2 - z.m(6);
      var aeste = ['Spaziergang', 'Museum', 'Schifffahrt', 'Wanderung', 'Picknick', 'Velotour'], notiz = ['Kosten + 80', 'Wetter + 90', 'Regen − 60', 'Zeit + 40', 'Preis − 20', 'Spass + 70'], i, pos = [];
      for (i = 0; i < n; i++) {
        var phi = (-90 + 180 / n + 360 * i / n) * Math.PI / 180;
        pos.push([cx + Rx * Math.cos(phi), cy + Ry * Math.sin(phi)]);
      }
      pos.forEach(function (q, k) { z.linie(cx, cy, q[0], q[1], p.band, 2, 'Ast-Linie ' + (k + 1)); });
      z.form(cx - ew / 2, cy - eh / 2, ew, eh, 'ellipse', { fuell: p.dunkel, lw: 0, name: 'Zentrum' });
      z.text(cx - ew / 2, cy - eh / 2, ew, eh, 'Ziel: Ausflug', { fs: 11, fett: true, farbe: '#FFFFFF', name: 'Zentrum-Text' });
      pos.forEach(function (q, k) {
        var f = k % 2 ? p.akzent : p.mittel;
        z.text(q[0] - pw / 2, q[1] - ph / 2, pw, ph, wort(aeste, k, 'Ast'), { fuell: f, radius: ph / 2, fs: 9.5, fett: true, farbe: auf(p, f), name: 'Ast ' + (k + 1) });
        z.text(q[0] - pw / 2, q[1] + ph / 2 + z.m(0.8), pw, z.m(5), wort(notiz, k, 'Notiz'), { fs: 8.5, fett: true, farbe: p.akzent, name: 'Notiz ' + (k + 1) });
      });
    } });

  /* A5-03 Waage */
  vorlage({ id: 'waage', kennung: 'A5-03', name: 'Waage (Pro und Kontra)', wort: 'waage pro kontra gewicht abwaegen', anzahl: { min: 2, max: 5, std: 3, wort: 'Gewichte rechts' }, stilbar: false,
    tipp: 'Zwei Schalen: links ein schweres Gewicht, rechts mehrere kleine.',
    bau: function (z, n) {
      var p = z.pal, k = z.B / 260, i, X = function (v) { return v * k; };
      z.balken(X(127.5), X(50), X(5), X(78), p.dunkel, 'Pfahl');
      z.form(X(98), X(128), X(64), X(7), 'rund-rechteck', { fuell: p.dunkel, lw: 0, name: 'Fuss' });
      z.linie(X(40), X(62), X(220), X(34), p.dunkel, 4 * k / PT, 'Balken');
      [[40, 62, 16, 106], [40, 62, 64, 106], [220, 34, 196, 72], [220, 34, 244, 72]].forEach(function (q, j) { z.linie(X(q[0]), X(q[1]), X(q[2]), X(q[3]), p.dunkel, 0.9, 'Faden ' + (j + 1)); });
      z.form(X(124), X(42), X(12), X(12), 'kreis', { fuell: '#FFFFFF', linie: p.dunkel, lw: 2.2, name: 'Drehpunkt' });
      z.form(X(10), X(106), X(60), X(20), 'halbkreis', { fuell: p.hell, linie: p.dunkel, lw: 0.9, drehung: 180, name: 'Schale links' });
      z.form(X(190), X(72), X(60), X(20), 'halbkreis', { fuell: p.hell, linie: p.dunkel, lw: 0.9, drehung: 180, name: 'Schale rechts' });
      z.form(X(22), X(80), X(36), X(26), 'rund-rechteck', { fuell: p.mittel, lw: 0, name: 'Gewicht links' });
      var w = Math.min(12, (56 - (n - 1) * 3) / n), gx = 220 - (n * w + (n - 1) * 3) / 2;
      for (i = 0; i < n; i++) z.form(X(gx + i * (w + 3)), X(72 - w), X(w), X(w), 'rund-rechteck', { fuell: p.akzent, lw: 0, name: 'Gewicht rechts ' + (i + 1) });
      z.text(X(0), X(130), X(80), X(18), 'ein schweres Kontra', { fs: 9, fett: true, farbe: p.akzent, name: 'Beschriftung links' });
      z.text(X(178), X(112), X(80), X(18), ['ein kleines Pro', 'zwei kleine Pro', 'drei kleine Pro', 'vier kleine Pro', 'fünf kleine Pro'][n - 1] || 'kleine Pro', { fs: 9, fett: true, farbe: p.akzent, name: 'Beschriftung rechts' });
    } });

  /* A5-04 Morphologischer Kasten */
  vorlage({ id: 'morph', kennung: 'A5-04', name: 'Morphologischer Kasten', wort: 'morphologisch kasten auswahl kombination spalten', anzahl: { min: 3, max: 5, std: 3, wort: 'Spalten' }, stilbar: false,
    tipp: 'Spalten mit Auswahlkärtchen; die gewählten sind dunkel und verbunden.',
    bau: function (z, n) {
      var p = z.pal, gap = z.m(12), cw = (z.B - (n - 1) * gap) / n, hh = z.m(7), ph = z.m(9), pg = z.m(3), c, r;
      var kopf = ['Ort', 'Weg', 'Essen', 'Wetter', 'Dauer'], zellen = [['Park', 'Museum', 'See'], ['Tram', 'Velo', 'Bus'], ['Picknick', 'Café', 'Imbiss'], ['Sonne', 'Regen', 'Wind'], ['Halbtag', 'Ganztag', 'Abend']], sel = [2, 0, 0, 1, 0];
      var y0 = hh + z.m(2), mitte = function (rr) { return y0 + rr * (ph + pg) + ph / 2; };
      for (c = 0; c < n - 1; c++) {
        var ya = mitte(sel[c]), yb = mitte(sel[c + 1]), xa = c * (cw + gap) + cw, xb = xa + gap;
        if (Math.abs(ya - yb) < 0.1) z.linie(xa, ya, xb, yb, p.mittel, 2, 'Verbinder ' + (c + 1));
        else z.form(xa, Math.min(ya, yb), gap, Math.abs(yb - ya), 'stufen-linie', { linie: p.mittel, lw: 2, spiegelV: yb < ya, name: 'Verbinder ' + (c + 1) });
      }
      for (c = 0; c < n; c++) {
        var x = c * (cw + gap);
        z.text(x, 0, cw, hh, kopf[c], { fs: 11, fett: true, farbe: p.dunkel, name: 'Spalte ' + (c + 1) });
        for (r = 0; r < 3; r++) {
          var a = sel[c] === r;
          z.text(x, y0 + r * (ph + pg), cw, ph, zellen[c][r], a ? { fuell: p.mittel, radius: z.m(2.2), fs: 9.5, fett: true, farbe: '#FFFFFF', name: 'Auswahl ' + (c + 1) + '.' + (r + 1) }
            : { fuell: '#FFFFFF', kontur: { farbe: p.band, breite: 1 }, radius: z.m(2.2), fs: 9.5, fett: true, farbe: '#333333', name: 'Auswahl ' + (c + 1) + '.' + (r + 1) });
        }
      }
    } });

  /* A5-05 Zeitstrahl */
  vorlage({ id: 'zeitstrahl', kennung: 'A5-05', name: 'Zeitstrahl', wort: 'zeitstrahl stationen lernpfad ablauf zeit', anzahl: { min: 3, max: 6, std: 3, wort: 'Stationen' }, stilbar: false,
    tipp: 'Linie mit Kreisen; der letzte Kreis ist gefüllt und hervorgehoben.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, d = z.m(8), yl = z.m(6), i, cw = B / n;
      var tit = ['Erkennen', 'Handeln', 'Melden', 'Auswerten', 'Üben', 'Festigen'], txt = ['Lage prüfen', 'Hilfe holen', 'Wichtiges weitergeben', 'Rückblick halten', 'Abläufe trainieren', 'Sicher werden'];
      z.linie(0, yl, B, yl, p.rand, 3, 'Zeitlinie');
      for (i = 0; i < n; i++) {
        var cx = cw * (i + 0.5), letzt = i === n - 1;
        z.form(cx - d / 2, yl - d / 2, d, d, 'kreis', { fuell: letzt ? p.dunkel : '#FFFFFF', linie: letzt ? p.dunkel : p.akzent, lw: 2, name: 'Station ' + (i + 1) });
        z.text(cx - cw * 0.46, yl + d / 2 + z.m(2), cw * 0.92, z.m(22), [{ t: tit[i], fs: 10.5, fett: true, farbe: letzt ? p.akzent : p.dunkel }, { t: txt[i], fs: 9, farbe: p.text }], { vert: 'oben', name: 'Text Station ' + (i + 1) });
      }
    } });

  /* A5-06 Skalenbalken mit Punktepillen */
  vorlage({ id: 'skalenbalken', kennung: 'A5-06', name: 'Skalenbalken mit Punkten', wort: 'skala balken karten punkte pillen entscheiden stufen', anzahl: { min: 3, max: 6, std: 5, wort: 'Karten' }, stilbar: false,
    tipp: 'Karten von hell nach dunkel, darunter Punktepillen und eine Stufenleiste.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, gap = z.m(3), cw = (B - (n - 1) * gap) / n, ch = z.m(34), i, d = z.m(9), r = z.m(3);
      var tit = ['Allein entscheiden', 'Befragen, dann entscheiden', 'Abstimmen', 'Gemeinsam suchen', 'Alle tragen mit', 'Einigen'];
      var gef = n === 5 ? [1, 3, 5, 7, 8] : lauf(n).map(function (q) { return Math.max(1, Math.round(8 * (q + 1) / n)); });
      for (i = 0; i < n; i++) {
        var x = i * (cw + gap), f = reihe(p, i, n);
        z.text(x, 0, cw, ch, tit[i], { fuell: f, radius: [r, r, r, r], fs: 9.5, fett: true, farbe: auf(p, f), vert: 'unten', innen: [1, 1.5, 3, 1.5], name: 'Karte ' + (i + 1) });
        z.text(x + cw / 2 - d / 2, z.m(4), d, d, String(i + 1), { fuell: '#FFFFFF', radius: d / 2, fs: 10, fett: true, farbe: f, innen: [0, 0, 0, 0], name: 'Zahl ' + (i + 1) });
        z.text(x, ch + gap, cw, z.m(7), new Array(gef[i] + 1).join('●') + new Array(9 - gef[i]).join('○'), { fuell: '#FFFFFF', radius: z.m(3.5), kontur: { farbe: p.rand, breite: 1 }, fs: 7, farbe: p.akzent, name: 'Punkte ' + (i + 1) });
      }
      var by = ch + gap + z.m(7) + z.m(5), m = 16, bh = z.m(5), bw = B / m;
      for (i = 0; i < m; i++) z.balken(i * bw, by, bw + 0.05, bh, ton(p, 0.15 + 0.85 * i / (m - 1)), 'Stufe ' + (i + 1));
      z.text(0, by + bh + z.m(1), B * 0.4, z.m(6), 'eine Person entscheidet', { fs: 9, fett: true, farbe: p.mittel, ausr: 'links', name: 'Beschriftung links' });
      z.text(B * 0.6, by + bh + z.m(1), B * 0.4, z.m(6), 'alle tragen mit', { fs: 9, fett: true, farbe: p.mittel, ausr: 'rechts', name: 'Beschriftung rechts' });
    } });

  /* A5-07 Formen-Zeilenkarten */
  vorlage({ id: 'zeilenkarten', kennung: 'A5-07', name: 'Zeilenkarten (Formen im Vergleich)', wort: 'zeilenkarten tabelle karten vorteile nachteile formen vergleich', anzahl: { min: 2, max: 4, std: 3, wort: 'Karten' }, stilbar: false,
    tipp: 'Je Karte ein Kopfband und drei Spalten: Beschreibung, Vorteile, Nachteile.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, hh = z.m(8), bh = z.m(24), gap = z.m(4), r = z.m(2.5), i, d = z.m(6);
      var nm = ['Einzelarbeit', 'Partnerarbeit', 'Gruppenarbeit', 'Plenum'], kurz = ['allein, in Ruhe', 'zu zweit', 'drei bis fünf Personen', 'alle gemeinsam'];
      var bs = ['Beispiel: eine Aufgabe lösen', 'Beispiel: Antworten vergleichen', 'Beispiel: ein Plakat gestalten', 'Beispiel: Ergebnisse vorstellen'];
      var w1 = B * 0.4, w2 = B * 0.3;
      for (i = 0; i < n; i++) {
        var y = i * (hh + bh + gap), f = reihe(p, i, n), fc = auf(p, f), ky = { farbe: p.rand, breite: 1, art: 'voll' };
        z.text(0, y, B * 0.55, hh, nm[i], { fuell: f, radius: [r, 0, 0, 0], fs: 10.5, fett: true, farbe: fc, ausr: 'links', innen: [0.5, 1.5, 0.5, 11], name: 'Kopf ' + (i + 1) });
        z.text(B * 0.55, y, B * 0.45, hh, kurz[i], { fuell: f, radius: [0, r, 0, 0], fs: 8.5, farbe: fc, ausr: 'rechts', innen: [0.5, 2.5, 0.5, 1], name: 'Kurzbeschreibung ' + (i + 1) });
        z.text(z.m(2), y + (hh - d) / 2, d, d, String(i + 1), { fuell: '#FFFFFF', radius: d / 2, fs: 9, fett: true, farbe: f, innen: [0, 0, 0, 0], name: 'Zahl ' + (i + 1) });
        z.text(0, y + hh, w1, bh, [{ t: 'Beschreibung', fett: true, fs: 9, farbe: p.dunkel, ausr: 'links' }, { t: 'Was passiert hier?', fs: 8.5, ausr: 'links' }, { t: bs[i], fs: 8.5, kursiv: true, farbe: p.grau, ausr: 'links' }], { fuell: '#FFFFFF', kontur: ky, radius: [0, 0, 0, r], vert: 'oben', innen: [1.5, 2, 1, 2], name: 'Beschreibung ' + (i + 1) });
        z.text(w1, y + hh, w2, bh, [{ t: 'Vorteile', fett: true, fs: 9, farbe: p.dunkel, ausr: 'links' }, { t: '• schnell', fs: 8.5, ausr: 'links' }, { t: '• einfach', fs: 8.5, ausr: 'links' }], { fuell: p.creme, kontur: ky, radius: 0, vert: 'oben', innen: [1.5, 2, 1, 2], name: 'Vorteile ' + (i + 1) });
        z.text(w1 + w2, y + hh, B - w1 - w2, bh, [{ t: 'Nachteile', fett: true, fs: 9, farbe: p.dunkel, ausr: 'links' }, { t: '• braucht Zeit', fs: 8.5, ausr: 'links' }, { t: '• wenig Austausch', fs: 8.5, ausr: 'links' }], { fuell: p.creme, kontur: ky, radius: [0, 0, r, 0], vert: 'oben', innen: [1.5, 2, 1, 2], name: 'Nachteile ' + (i + 1) });
      }
    } });

  /* A5-08 Skala-Balken */
  vorlage({ id: 'skala', kennung: 'A5-08', name: 'Skala-Balken (wenig bis viel)', wort: 'skala balken kacheln stufen erfahrung phasen', anzahl: { min: 3, max: 6, std: 3, wort: 'Kacheln' }, stilbar: false,
    tipp: 'Aneinanderstossende Kacheln von hell nach dunkel mit Beschriftung darunter.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, h = z.m(13), r = z.m(3.5), i, cw = B / n, nm = ['Wenig', 'Etwas', 'Mittel', 'Viel', 'Sehr viel', 'Profi'];
      for (i = 0; i < n; i++) {
        var f = reihe(p, i, n);
        z.text(i * cw, 0, cw + (i < n - 1 ? 0.05 : 0), h, nm[i], { fuell: f, radius: [i === 0 ? r : 0, i === n - 1 ? r : 0, i === n - 1 ? r : 0, i === 0 ? r : 0], fs: 10.5, fett: true, farbe: auf(p, f), name: 'Kachel ' + (i + 1) });
      }
      var y = h + z.m(3);
      z.text(0, y, B * 0.26, z.m(6), 'wenig Erfahrung', { fs: 9, fett: true, farbe: p.mittel, ausr: 'links', name: 'Beschriftung links' });
      z.form(B * 0.28, y + z.m(0.5), B * 0.44, z.m(5), 'pfeil-linie', { linie: p.akzent, lw: 1.5, name: 'Pfeil' });
      z.text(B * 0.74, y, B * 0.26, z.m(6), 'viel Erfahrung', { fs: 9, fett: true, farbe: p.mittel, ausr: 'rechts', name: 'Beschriftung rechts' });
    } });

  /* A5-09 Prozentbalken */
  vorlage({ id: 'prozent', kennung: 'A5-09', name: 'Prozentbalken', wort: 'prozent balken anteile segmente aufbau', anzahl: { min: 2, max: 5, std: 3, wort: 'Segmente' }, stilbar: false,
    tipp: 'Segmente in einer Reihe, die Breite folgt dem Prozentwert.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, gap = z.m(1.5), h = z.m(16), r = z.m(3), i, W = B - (n - 1) * gap, x = 0;
      var pr = { 2: [30, 70], 3: [15, 75, 10], 4: [10, 50, 30, 10], 5: [10, 20, 40, 20, 10] }[n], nm = ['Einleitung', 'Hauptteil', 'Schluss', 'Ausblick', 'Rückblick'];
      var cols = [p.band, p.mittel, p.dunkel, p.akzent, p.rand];
      for (i = 0; i < n; i++) {
        var w = W * pr[i] / 100;
        z.text(x, 0, w, h, pr[i] + ' %', { fuell: cols[i], radius: r, fs: 14, fett: true, farbe: auf(p, cols[i]), innen: [0, 0.5, 0, 0.5], name: 'Segment ' + (i + 1) });
        z.text(x, h + z.m(2), w, z.m(7), nm[i], { fs: 9.5, fett: true, farbe: p.mittel, innen: [0, 0, 0, 0], name: 'Beschriftung ' + (i + 1) });
        x += w + gap;
      }
    } });

  /* A5-12 Prozesskette mit Pfeil */
  vorlage({ id: 'kette', kennung: 'A5-12', name: 'Prozesskette mit Pfeilen', wort: 'prozess kette schritte pfeil karten nummer ablauf', anzahl: { min: 3, max: 6, std: 3, wort: 'Schritte' }, stilbar: false,
    tipp: 'Weisse Karten mit Nummernkreis; zwischen den Karten ein Pfeil. Ab fünf Schritten zwei Reihen.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, per = n <= 4 ? n : Math.ceil(n / 2), aw = z.m(9), gap = aw + z.m(3), cw = (B - (per - 1) * gap) / per, ch = z.m(32), i;
      var tit = ['Beobachten', 'Planen', 'Ausführen', 'Prüfen', 'Anpassen', 'Festhalten'], txt = ['Was fällt auf?', 'Was ist zu tun?', 'Los geht es', 'Hat es gewirkt?', 'Was ändern wir?', 'Was bleibt?'];
      for (i = 0; i < n; i++) {
        var row = Math.floor(i / per), col = i % per, x = col * (cw + gap), y = row * (ch + z.m(10)), letzt = i === n - 1;
        z.text(x, y, cw, ch, [{ t: tit[i], fs: 10.5, fett: true, farbe: p.dunkel }, { t: txt[i], fs: 9, farbe: p.text }], { fuell: '#FFFFFF', kontur: { farbe: letzt ? p.dunkel : p.rand, breite: letzt ? 2.5 : 1.5 }, radius: z.m(3), innen: [9, 2, 2, 2], name: 'Karte ' + (i + 1) });
        var nf = letzt ? p.dunkel : (i === 0 ? p.rand : (i % 2 ? p.dunkel : p.mittel)), d = z.m(8);
        z.text(x + cw / 2 - d / 2, y + z.m(2.5), d, d, String(i + 1), { fuell: nf, radius: d / 2, fs: 10, fett: true, farbe: auf(p, nf), innen: [0, 0, 0, 0], name: 'Nummer ' + (i + 1) });
        if (col < per - 1 && i < n - 1) z.form(x + cw + z.m(1.5), y + ch / 2 - z.m(4.5), aw, z.m(9), 'pfeil-rechts', { fuell: p.akzent, lw: 0, name: 'Pfeil ' + (i + 1) });
      }
    } });

  /* A5-13 Kreislauf (Mäander) */
  vorlage({ id: 'kreislauf', kennung: 'A5-13', name: 'Kreislauf (Mäander)', wort: 'kreislauf maeander zyklus schritte pfeile', anzahl: { werte: [4, 6, 8], std: 6, wort: 'Schritte' }, stilbar: false,
    tipp: 'Zwei Reihen mit Pfeilen: oben nach rechts, unten zurück, links wieder hinauf.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, cols = n / 2, ag = z.m(14), cw = (B - (cols - 1) * ag) / cols, ch = z.m(22), vg = z.m(20), i, d = z.m(7);
      var tit = ['Problem erkennen', 'Ursache suchen', 'Ziele setzen', 'Lösung planen', 'Umsetzen', 'Auswerten', 'Teilen', 'Weiterdenken'];
      var pos = function (i) { return i < cols ? { c: i, r: 0 } : { c: cols - 1 - (i - cols), r: 1 }; };
      for (i = 0; i < n; i++) {
        var q = pos(i), x = q.c * (cw + ag), y = q.r * (ch + vg), hl = i === 4 && n >= 6;
        z.text(x, y, cw, ch, tit[i], { fuell: '#FFFFFF', kontur: { farbe: hl ? p.dunkel : p.rand, breite: hl ? 3 : 1.5 }, radius: z.m(3), fs: 9.5, fett: true, farbe: p.dunkel, innen: [3, 2, 1, 2], name: 'Schritt ' + (i + 1) });
        z.text(x + z.m(2), y + z.m(2), d, d, String(i + 1), { fuell: p.mittel, radius: d / 2, fs: 9, fett: true, farbe: '#FFFFFF', innen: [0, 0, 0, 0], name: 'Nummer ' + (i + 1) });
      }
      var aw = z.m(10), ah = z.m(8);
      for (i = 0; i < cols - 1; i++) {
        z.form(i * (cw + ag) + cw + (ag - aw) / 2, ch / 2 - ah / 2, aw, ah, 'pfeil-rechts', { fuell: p.akzent, name: 'Pfeil oben ' + (i + 1) });
        z.form(i * (cw + ag) + cw + (ag - aw) / 2, ch + vg + ch / 2 - ah / 2, aw, ah, 'pfeil-links', { fuell: p.akzent, name: 'Pfeil unten ' + (i + 1) });
      }
      z.form(B - cw / 2 - ah / 2, ch + (vg - aw) / 2, ah, aw, 'pfeil-unten', { fuell: p.akzent, name: 'Pfeil rechts runter' });
      z.form(cw / 2 - ah / 2, ch + (vg - aw) / 2, ah, aw, 'pfeil-oben', { fuell: p.akzent, name: 'Pfeil links hinauf' });
      z.text(cw / 2 + ah, ch + (vg - z.m(6)) / 2, cw * 0.9, z.m(6), 'nächstes Problem', { fs: 8.5, fett: true, farbe: p.akzent, ausr: 'links', innen: [0, 0, 0, 1], name: 'Beschriftung' });
    } });

  /* A5-14 Gruppierte Schritt-Liste */
  vorlage({ id: 'schrittliste', kennung: 'A5-14', name: 'Schritte in Gruppen', wort: 'schritt liste gruppen leitfaden glieder nummern vorbereiten', anzahl: { min: 3, max: 9, std: 9, wort: 'Schritte' }, stilbar: false,
    tipp: 'Links die Gruppen, rechts nummerierte Zeilen.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, rh = z.m(10.5), g = z.m(1.8), gw = B * 0.26, i, g3 = [Math.ceil(n / 3), Math.ceil((n - Math.ceil(n / 3)) / 2)], d = z.m(7);
      g3.push(n - g3[0] - g3[1]);
      var gn = ['Vorbereiten', 'Entscheiden', 'Umsetzen und auswerten'], gf = [p.rand, p.mittel, p.dunkel], st = [['Ausgangslage klären', 'Beteiligte benennen', 'Ziel festlegen', 'Material sammeln', 'Zeit planen', 'Rollen verteilen', 'Regeln klären', 'Räume vorbereiten', 'Start vorbereiten']];
      var tx = ['Ausgangslage klären', 'Ziel festlegen', 'Möglichkeiten sammeln', 'Möglichkeiten vergleichen', 'Entscheid fällen', 'Aufgaben verteilen', 'Umsetzen', 'Ergebnis prüfen', 'Rückblick halten'], k = 0, y = 0, gi;
      for (gi = 0; gi < 3; gi++) {
        var c = g3[gi]; if (c <= 0) continue;
        var gh = c * rh + (c - 1) * g;
        z.text(0, y, gw, gh, gn[gi], { fuell: gf[gi], radius: z.m(3), fs: 10, fett: true, farbe: auf(p, gf[gi]), name: 'Gruppe ' + (gi + 1) });
        for (i = 0; i < c; i++, k++) {
          var yy = y + i * (rh + g);
          z.text(gw + z.m(3), yy, B - gw - z.m(3), rh, wort(tx, k, 'Schritt'), { fuell: '#FFFFFF', kontur: { farbe: p.hell === '#FFFFFF' ? p.rand : mix(p.rand, '#FFFFFF', 0.4), breite: 1 }, radius: z.m(2), fs: 9.5, ausr: 'links', innen: [0.5, 2, 0.5, 11], name: 'Zeile ' + (k + 1) });
          z.text(gw + z.m(5), yy + (rh - d) / 2, d, d, String(k + 1), { fuell: p.mittel, radius: d / 2, fs: 9, fett: true, farbe: '#FFFFFF', innen: [0, 0, 0, 0], name: 'Nummer ' + (k + 1) });
        }
        y += gh + z.m(3);
      }
      z.text(gw + z.m(3), y - z.m(1), B - gw - z.m(3), z.m(6), 'Der Kreis beginnt von vorn.', { fs: 9, fett: true, farbe: p.akzent, ausr: 'links', innen: [0, 0, 0, 1], name: 'Zusatz' });
    } });

  /* A5-15 Phasen-Spalten */
  vorlage({ id: 'phasen', kennung: 'A5-15', name: 'Phasen-Spalten', wort: 'phasen spalten vorher beginn waehrend schluss teamtreffen', anzahl: { min: 3, max: 5, std: 4, wort: 'Spalten' }, stilbar: false,
    tipp: 'Spalten mit Kopfband in Stufenfarbe und Stichpunkten.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, gap = z.m(3), cw = (B - (n - 1) * gap) / n, hh = z.m(10), bh = z.m(44), r = z.m(3), i;
      var nm = ['Vorher', 'Beginn', 'Während', 'Schluss', 'Danach'], pu = [['Ziel klären', 'Einladen', 'Raum richten'], ['Begrüssen', 'Ablauf zeigen', 'Regeln nennen'], ['Aufgaben bearbeiten', 'Zeit im Blick', 'Ergebnisse halten'], ['Zusammenfassen', 'Aufgaben verteilen', 'Danke sagen'], ['Protokoll senden', 'Rückmeldung holen', 'Nächstes planen']];
      for (i = 0; i < n; i++) {
        var x = i * (cw + gap), f = reihe(p, i, n);
        z.text(x, 0, cw, hh, nm[i], { fuell: f, radius: [r, r, 0, 0], fs: 10.5, fett: true, farbe: auf(p, f), name: 'Kopf ' + (i + 1) });
        z.text(x, hh, cw, bh, pu[i].map(function (t) { return { t: '• ' + t, fs: 9, ausr: 'links' }; }), { fuell: '#FFFFFF', kontur: { farbe: p.rand, breite: 1 }, radius: [0, 0, r, r], vert: 'oben', innen: [2.5, 2, 1, 2.5], name: 'Inhalt ' + (i + 1) });
      }
    } });

  /* A5-16 Farbverlauf-Zeitleiste (als Stufen) */
  vorlage({ id: 'verlauf', kennung: 'A5-16', name: 'Zeitleiste mit Farbverlauf', wort: 'zeitleiste verlauf regel minuten konzentration ampel', anzahl: null, stilbar: false,
    tipp: 'Farbverlauf in 16 Stufen (ein echter Verlauf ist bei Formen nicht möglich), rechts die Kapsel «Konzentration erschöpft».',
    bau: function (z) {
      var p = z.pal, B = z.B, bw = B * 0.7, h = z.m(9), m = 16, i, v = p.verlauf, sw = bw / m, y0 = z.m(8);
      z.text(0, 0, B * 0.6, z.m(6.5), 'Aufmerksamkeit im Verlauf', { fs: 10, fett: true, farbe: p.dunkel, ausr: 'links', name: 'Titel' });
      for (i = 0; i < m; i++) {
        var t = i / (m - 1), f = t < 0.5 ? mix(v[0], v[1], t * 2) : mix(v[1], v[2], (t - 0.5) * 2), r = h / 2;
        z.text(i * sw, y0, sw + (i < m - 1 ? 0.05 : 0), h, '', { fuell: f, radius: [i === 0 ? r : 0, i === m - 1 ? r : 0, i === m - 1 ? r : 0, i === 0 ? r : 0], name: 'Stufe ' + (i + 1) });
      }
      z.text(bw + z.m(4), y0, B - bw - z.m(4), h, 'Konzentration erschöpft', { fuell: p.hell, kontur: { farbe: p.rand, breite: 1.2, art: 'gestrichelt' }, radius: h / 2, fs: 9, fett: true, farbe: p.dunkel, name: 'Kapsel' });
      z.balken(0, y0 + h + z.m(1), z.m(0.6), z.m(5), p.dunkel, 'Strich links');
      z.balken(bw - z.m(0.6), y0 + h + z.m(1), z.m(0.6), z.m(5), p.dunkel, 'Strich rechts');
      z.text(0, y0 + h + z.m(6.5), B * 0.3, z.m(6), '0 Min.', { fs: 9, fett: true, farbe: p.dunkel, ausr: 'links', name: 'Beschriftung links' });
      z.text(bw - B * 0.3, y0 + h + z.m(6.5), B * 0.3, z.m(6), '20 Min.', { fs: 9, fett: true, farbe: p.dunkel, ausr: 'rechts', name: 'Beschriftung rechts' });
    } });

  /* Prozess (Ausführung wählbar: Familie A eckig, B Pillen, C Linien, Abwandlungen) */
  vorlage({ id: 'prozess', kennung: 'Prozess', name: 'Prozess', wort: 'prozess schritte ablauf pfeil kette reihe', anzahl: { min: 3, max: 6, std: 4, wort: 'Schritte' }, stilbar: true,
    tipp: 'Schritte in einer Reihe mit Pfeilen. Form und Füllung wählbar (eckig, rund, Pille; voll, hell, nur Rand).',
    bau: function (z, n) {
      var p = z.pal, B = z.B, per = n <= 4 ? n : Math.ceil(n / 2), aw = z.m(8), gap = aw + z.m(3), cw = (B - (per - 1) * gap) / per, ch = z.m(22), i;
      var tit = ['Planen', 'Umsetzen', 'Prüfen', 'Anpassen', 'Festhalten', 'Teilen'], txt = ['Ziel klären', 'Schritt für Schritt', 'Wirkung ansehen', 'Verbessern', 'Ergebnis sichern', 'Weitergeben'];
      for (i = 0; i < n; i++) {
        var row = Math.floor(i / per), col = i % per, x = col * (cw + gap), y = row * (ch + z.m(9));
        z.kasten(x, y, cw, ch, [{ t: tit[i], fs: 10.5, fett: true }, { t: txt[i], fs: 8.5 }], reihe(p, i, n), { name: 'Schritt ' + (i + 1) });
        if (col < per - 1 && i < n - 1) z.form(x + cw + z.m(1.5), y + ch / 2 - z.m(4), aw, z.m(8), 'pfeil-rechts', { fuell: p.akzent, lw: 0, name: 'Pfeil ' + (i + 1) });
      }
    } });

  /* Zyklus */
  vorlage({ id: 'zyklus', kennung: 'Zyklus', name: 'Zyklus', wort: 'zyklus kreis kreislauf stationen pfeile runde', anzahl: { min: 3, max: 8, std: 4, wort: 'Stationen' }, stilbar: true,
    tipp: 'Stationen auf einem Kreis, Pfeile dazwischen, in der Mitte ein Titel.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, w = n > 6 ? B * 0.17 : B * 0.21, h = z.m(11), Rx = B * (n > 6 ? 0.31 : n > 4 ? 0.29 : 0.24), Ry = B * (n > 4 ? 0.22 : 0.15), cx = Rx + w / 2, cy = Ry + h / 2, i;
      var tit = ['Planen', 'Handeln', 'Prüfen', 'Anpassen', 'Festigen', 'Teilen', 'Staunen', 'Fragen'];
      for (i = 0; i < n; i++) {
        var ph = (-90 + 360 * i / n) * Math.PI / 180, ph2 = (-90 + 360 * (i + 0.5) / n) * Math.PI / 180;
        z.kasten(cx + Rx * Math.cos(ph) - w / 2, cy + Ry * Math.sin(ph) - h / 2, w, h, tit[i], reihe(p, i, n), { fs: n > 6 ? 8.5 : 10, fett: true, name: 'Station ' + (i + 1) });
        var ax = cx + Rx * Math.cos(ph2), ay = cy + Ry * Math.sin(ph2), ang = Math.atan2(Ry * Math.cos(ph2), -Rx * Math.sin(ph2)) * 180 / Math.PI, aw = z.m(9), ah = z.m(7);
        z.form(ax - aw / 2, ay - ah / 2, aw, ah, 'pfeil-rechts', { fuell: p.akzent, lw: 0, drehung: ang, name: 'Pfeil ' + (i + 1) });
      }
      z.text(cx - B * 0.12, cy - z.m(6), B * 0.24, z.m(12), 'Kreislauf', { fs: 13, fett: true, farbe: p.dunkel, name: 'Mitte' });
    } });

  /* Hierarchie */
  vorlage({ id: 'hierarchie', kennung: 'Hierarchie', name: 'Hierarchie (Baum)', wort: 'hierarchie baum aufbau organigramm ebenen', anzahl: { min: 2, max: 5, std: 3, wort: 'Äste' }, stilbar: true,
    tipp: 'Spitze, darunter die Äste, darunter je ein oder zwei Blätter.',
    bau: function (z, n) {
      var p = z.pal, B = z.B, bh = z.m(11), vg = z.m(13), lk = n <= 3 ? 2 : 1, L = n * lk, gap = z.m(3), lw = (B - (L - 1) * gap) / L, i, j, t = z.m(0.6), cap = ['Unterstufe', 'Mittelstufe', 'Oberstufe', 'Förderung', 'Verwaltung'];
      var rw = Math.min(B * 0.3, B / 2), cx = B / 2, y1 = bh + vg, y2 = 2 * (bh + vg), cw = lk === 2 ? lw * 2 + gap : lw, cxs = [];
      for (i = 0; i < n; i++) cxs.push(i * (lk * (lw + gap)) + (lk * lw + (lk - 1) * gap) / 2);
      /* Verbinder zuerst (liegen hinten) */
      var ym = bh + vg / 2;
      z.balken(cx - t / 2, bh, t, vg / 2, p.rand, 'Verbinder Spitze');
      z.balken(cxs[0], ym - t / 2, cxs[n - 1] - cxs[0] + t, t, p.rand, 'Verbinder quer');
      cxs.forEach(function (c, k) {
        z.balken(c - t / 2, ym, t, vg / 2, p.rand, 'Verbinder Ast ' + (k + 1));
        var ym2 = y1 + bh + vg / 2;
        z.balken(c - t / 2, y1 + bh, t, vg / 2, p.rand, 'Verbinder Blätter ' + (k + 1));
        var l0 = k * lk * (lw + gap) + lw / 2, l1 = l0 + (lk - 1) * (lw + gap);
        if (lk === 2) z.balken(l0, ym2 - t / 2, l1 - l0 + t, t, p.rand, 'Verbinder Blattleiste ' + (k + 1));
        for (j = 0; j < lk; j++) z.balken(k * lk * (lw + gap) + j * (lw + gap) + lw / 2 - t / 2, ym2, t, vg / 2, p.rand, 'Verbinder Blatt ' + (k + 1) + '.' + (j + 1));
      });
      z.kasten(cx - rw / 2, 0, rw, bh, 'Schule', p.dunkel, { fs: 11, fett: true, name: 'Spitze' });
      cxs.forEach(function (c, k) {
        z.kasten(c - Math.min(cw, B * 0.24) / 2, y1, Math.min(cw, B * 0.24), bh, wort(cap, k, 'Ast'), p.mittel, { fs: 10, fett: true, name: 'Ast ' + (k + 1) });
        for (j = 0; j < lk; j++) z.kasten(k * lk * (lw + gap) + j * (lw + gap), y2, lw, bh, lk === 2 ? 'Blatt ' + (k + 1) + String.fromCharCode(97 + j) : 'Blatt ' + (k + 1), p.band, { fs: 9, name: 'Blatt ' + (k + 1) + '.' + (j + 1) });
      });
    } });

  S.VORLAGEN = V;
  function finde(id) { for (var i = 0; i < V.length; i++) if (V[i].id === id) return V[i]; return null; }
  S.vorlage = finde;

  /* Standardwerte und Prüfung der Wahl */
  S.optionen = function (art, opt) {
    var v = finde(art) || V[0], o = opt || {}, pal = PAL[o.pal] ? o.pal : 'A', st = PAL[pal].stil, n = +o.n;
    var a = v.anzahl;
    if (!a) n = 0;
    else if (a.werte) n = a.werte.indexOf(n) >= 0 ? n : a.std;
    else n = isFinite(n) && n >= a.min && n <= a.max ? Math.round(n) : a.std;
    var form = ['eckig', 'rund', 'pille'].indexOf(o.form) >= 0 ? o.form : st[0], fuell = ['voll', 'hell', 'rand'].indexOf(o.fuell) >= 0 ? o.fuell : st[1];
    return { art: v.id, pal: pal, n: n, form: form, fuell: fuell, b: +o.b > 0 ? +o.b : 170 };
  };

  /* Erzeugt die Teile (Rahmen mit Seitenkoordinaten ab 0/0). -> { art, name, b, h, teile, n } */
  S.erzeuge = function (art, opt) {
    var o = S.optionen(art, opt), v = finde(o.art), z = Zeichner(PAL[o.pal], o.b, { form: o.form, fuell: o.fuell });
    v.bau(z, o.n);
    var x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    z.teile.forEach(function (r) {
      var bx = r.x, by = r.y, ex = r.x + r.b, ey = r.y + r.h;
      if (r.drehung) { var mx = r.x + r.b / 2, my = r.y + r.h / 2, a = r.drehung * Math.PI / 180, hw = (Math.abs(Math.cos(a)) * r.b + Math.abs(Math.sin(a)) * r.h) / 2, hh = (Math.abs(Math.sin(a)) * r.b + Math.abs(Math.cos(a)) * r.h) / 2; bx = mx - hw; ex = mx + hw; by = my - hh; ey = my + hh; }
      if (r.form === 'linie' || r.form === 'pfeil-linie') { /* die Linie liegt in der Mitte der Höhe: Kasten für die Grösse genügt */ }
      x1 = Math.min(x1, bx); y1 = Math.min(y1, by); x2 = Math.max(x2, ex); y2 = Math.max(y2, ey);
    });
    z.teile.forEach(function (r) { r.x = rund(r.x - x1); r.y = rund(r.y - y1); });
    return { art: v.id, name: v.name, b: rund(x2 - x1), h: rund(y2 - y1), teile: z.teile, n: o.n, optionen: o };
  };

  /* ---------- Einfügen ---------- */
  function seitenMass(doc) {
    var f = doc.format, r = doc.raender || { l: 20, r: 20, o: 20, u: 20 };
    return { b: f.b, h: f.h, nutzb: f.b - r.l - r.r, nutzh: f.h - r.o - r.u, l: r.l, o: r.o };
  }
  /* Synchron, ohne LW.aendern: erzeugt die Rahmen eines Schaubilds an einem Ort und gibt sie zurück (Anschluss für LW.varianten, Teiltyp «objekte»).
     s   = { art, pal, n, form, fuellung }   (art: Vorlagen-Id aus S.VORLAGEN; pal: A|B|C|pastell|kuehl|dunkel; n: Anzahl; form: eckig|rund|pille; fuellung: voll|hell|rand; alles ausser art darf fehlen)
     ort = { seite, x, y, einhaengen }       (seite: Seitenobjekt oder Seiten-Id; x, y: linke obere Ecke in mm, fehlt = waagerecht mittig, oben am Rand;
                                              einhaengen: false = nur zurückgeben; sonst werden die Rahmen in seite.rahmen gelegt und als Gruppe eingetragen)
     doc = Dokument (Format, Ränder); fehlt = LW.zustand.doc.
     Rückgabe: Array der Rahmen (Eigenschaften .gruppe = Gruppen-Id, .b/.h/.name am Array); Seite zu gross: das Schaubild wird verkleinert. */
  S.objekte = function (s, ort, doc) {
    s = s || {}; ort = ort || {}; doc = doc || (LW.zustand && LW.zustand.doc);
    var m = seitenMass(doc), o = S.optionen(s.art, { pal: s.pal, n: s.n, form: s.form, fuell: s.fuellung || s.fuell }), pa = doc.art === 'praesentation';
    var bz = Math.min(pa ? m.b * 0.8 : 170, m.nutzb > 40 ? m.nutzb : m.b * 0.8), E = S.erzeuge(o.art, { pal: o.pal, n: o.n, form: o.form, fuell: o.fuell, b: bz });
    var maxh = m.nutzh > 40 ? m.nutzh : m.h * 0.9;
    if (E.h > maxh) E = S.erzeuge(o.art, { pal: o.pal, n: o.n, form: o.form, fuell: o.fuell, b: bz * maxh / E.h });
    var seite = ort.seite && typeof ort.seite === 'object' ? ort.seite : (doc.seiten || []).filter(function (q) { return q.id === ort.seite; })[0] || doc.seiten[0];
    var ox = ort.x != null ? +ort.x : rund((m.b - E.b) / 2), oy = ort.y != null ? +ort.y : rund(Math.max(m.o, (m.h - E.h) / 2)), gid = LW.neueId('g');
    E.teile.forEach(function (r) {
      r.x = rund(r.x + ox); r.y = rund(r.y + oy);
      if (r.typ === 'text') LW.rahmenBloecke(r).forEach(function (bl) { if (LW.saeubern) bl.html = LW.saeubern(bl.html); });
      // Wie ein eingefügtes Bild: der Fliesstext läuft über und unter dem Schaubild weiter (Umfluss «Oben und unten»); Texte im Schaubild weichen keinem Teil aus
      if (ort.umfluss !== false && doc.art !== 'praesentation') { r.umfluss = 'oben-unten'; if (r.typ === 'text') r.umflussIgnorieren = true; }
    });
    if (ort.einhaengen !== false) {
      if (!seite.rahmen) seite.rahmen = [];
      E.teile.forEach(function (r) { seite.rahmen.push(r); });
      O_gruppieren(E.teile, gid, seite);
    } else E.teile.forEach(function (r) { r.gruppe = gid; });
    E.teile.gruppe = gid; E.teile.b = E.b; E.teile.h = E.h; E.teile.name = E.name; E.teile.art = o.art;
    return E.teile;
  };
  function O_gruppieren(teile, gid, seite) { LW.objekte.logik.gruppieren(teile, gid, seite); }

  S.einfuegen = function (art, opt) {
    var O = LW.objekte, doc = LW.zustand && LW.zustand.doc;
    if (!O) return false;
    var g = O.grund(); if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; }
    var o = S.optionen(art, opt), sid = LW.zustand.seitenId; if (!LW.seite(sid)) sid = doc.seiten[0].id;
    var teile = null;
    var ok = LW.aendern(S.vorlage(o.art).name + ' einfügen', function (d) {
      teile = S.objekte({ art: o.art, pal: o.pal, n: o.n, form: o.form, fuellung: o.fuell }, { seite: LW.seite(sid) }, d);
    }, { seiten: [sid] });
    if (ok && teile) { O.waehle(teile.map(function (r) { return r.id; })); if (LW.ui && LW.ui.toast) LW.ui.toast(teile.name + ' eingefügt. Ein Klick wählt das ganze Schaubild, ein Doppelklick ein einzelnes Teil.', 'ok'); }
    return ok && teile ? teile.gruppe : false;
  };

  /* ---------- Vorschau (SVG) ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(n, a) { var e = document.createElementNS(NS, n); Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; }
  S.vorschau = function (E) {
    var svg = svgEl('svg', { viewBox: '-2 -2 ' + (E.b + 4) + ' ' + (E.h + 4), preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true', focusable: 'false' });
    E.teile.forEach(function (r) {
      var g = svgEl('g', { transform: 'translate(' + r.x + ' ' + r.y + ')' + (r.drehung ? ' rotate(' + r.drehung + ' ' + r.b / 2 + ' ' + r.h / 2 + ')' : '') });
      if (r.typ === 'text') {
        var st = r.stil || {}, k = st.kontur, rad = Array.isArray(st.radius) ? Math.max.apply(null, st.radius) : (st.radius || 0);
        if (st.fuellung || k) g.appendChild(svgEl('rect', { width: r.b, height: r.h, rx: Math.min(rad, r.b / 2, r.h / 2), fill: st.fuellung || 'none', stroke: k ? k.farbe : 'none', 'stroke-width': k ? Math.max(0.25, k.breite * PT) : 0 }));
        var bl = LW.rahmenBloecke(r).filter(function (b) { return b.html; }), n = bl.length, lh = 0;
        bl.forEach(function (b) {
          var fm = /font-size:([\d.]+)pt;color:(#[0-9A-Fa-f]{6})/.exec(b.html) || [0, 10, '#000000'], fs = fm[1] * PT * 0.95;
          lh += fs * 1.3;
        });
        var y = st.vertikal === 'oben' ? 0 : st.vertikal === 'unten' ? r.h - lh : (r.h - lh) / 2;
        bl.forEach(function (b) {
          var fm = /font-size:([\d.]+)pt;color:(#[0-9A-Fa-f]{6})/.exec(b.html) || [0, 10, '#000000'], fs = fm[1] * PT * 0.95, tx = b.html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
          var a = b.ausrichtung === 'rechts' ? 'end' : b.ausrichtung === 'mitte' ? 'middle' : 'start', ix = (st.innen || [0, 0, 0, 0]), px = a === 'middle' ? r.b / 2 : a === 'end' ? r.b - (ix[1] || 0) : (ix[3] || 0);
          var t = svgEl('text', { x: px, y: y + fs, 'text-anchor': a, 'font-size': fs, fill: fm[2], 'font-weight': /<b>/.test(b.html) ? 700 : 400, 'font-family': 'inherit' });
          t.textContent = tx; g.appendChild(t); y += fs * 1.3;
        });
      } else if (LW.formen && LW.formen.pfad) {
        var lwmm = (r.linienbreite || 0) * PT, geo = LW.formen.pfad(r.form, r.b, r.h, lwmm);
        if (r.spiegelV) g.setAttribute('transform', g.getAttribute('transform') + ' translate(0 ' + r.h + ') scale(1 -1)');
        geo.teile.forEach(function (te) {
          var fuell = te.art === 'form' ? r.fuellung : te.art === 'spitze' ? r.linie : null;
          var pa = svgEl('path', { d: te.d, fill: fuell || 'none', stroke: r.linie && r.linienbreite > 0 ? r.linie : 'none', 'stroke-width': Math.max(0.2, lwmm), 'stroke-linejoin': 'round' });
          if (te.regel) pa.setAttribute('fill-rule', te.regel);
          g.appendChild(pa);
        });
      }
      svg.appendChild(g);
    });
    return svg;
  };

  /* ---------- Galerie ---------- */
  function galerie(start) {
    var ui = LW.ui, el = ui.el, O = LW.objekte;
    var g = O.grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var w = { art: (start && start.art) || V[0].id, pal: (start && start.pal) || 'A', form: null, fuell: null, n: null };
    var karten = {}, dlg, anzahlBox, anzahlIn, anzahlWert, formSel, fuellSel, farbBtns = {}, hinweis;
    var raster = el('div', { class: 'lw-sbf-raster', role: 'listbox', 'aria-label': 'Schaubild wählen' });
    function optFuer(v) {
      var o = { pal: w.pal, n: v.id === w.art && w.n != null ? w.n : undefined, form: v.stilbar && w.form ? w.form : undefined, fuell: v.stilbar && w.fuell ? w.fuell : undefined };
      return o;
    }
    function zeichneKarte(v) {
      var k = karten[v.id], E = S.erzeuge(v.id, optFuer(v));
      k.vor.textContent = ''; k.vor.appendChild(S.vorschau(E));
    }
    function alle() { V.forEach(zeichneKarte); }
    function waehleArt(id) {
      w.art = id; w.n = null;
      V.forEach(function (v) { var k = karten[v.id]; k.knopf.setAttribute('aria-selected', v.id === id ? 'true' : 'false'); k.knopf.classList.toggle('lw-sbf-gewaehlt', v.id === id); });
      var v = finde(id), a = v.anzahl;
      anzahlBox.hidden = !a;
      if (a) {
        var o = S.optionen(id, {});
        w.n = o.n;
        if (a.werte) { anzahlIn.min = String(a.werte[0]); anzahlIn.max = String(a.werte[a.werte.length - 1]); anzahlIn.step = '2'; }
        else { anzahlIn.min = String(a.min); anzahlIn.max = String(a.max); anzahlIn.step = '1'; }
        anzahlIn.value = String(o.n); anzahlWert.textContent = o.n + ' ' + a.wort;
      }
      formSel.disabled = fuellSel.disabled = !v.stilbar;
      hinweis.textContent = v.tipp + (v.stilbar ? '' : ' Form und Füllung gelten nur bei Prozess, Zyklus und Hierarchie.');
      zeichneKarte(v);
    }
    V.forEach(function (v) {
      var vor = el('div', { class: 'lw-sbf-vor' });
      var kn = el('button', { type: 'button', class: 'lw-sbf-karte lw-wahlkarte', role: 'option', 'aria-selected': 'false', 'data-art': v.id, title: v.name,
        on: { click: function () { waehleArt(v.id); }, dblclick: function () { einfuegenGewaehlt(); } } },
        [vor, el('span', { class: 'lw-sbf-name', text: v.name }), el('span', { class: 'lw-sbf-kennung', text: v.kennung })]);
      karten[v.id] = { knopf: kn, vor: vor };
      raster.appendChild(kn);
    });
    var farbReihe = el('div', { class: 'lw-sbf-farben', role: 'radiogroup', 'aria-label': 'Farbwelt' });
    PAL_REIHE.forEach(function (id) {
      var p = PAL[id];
      var b = el('button', { type: 'button', class: 'lw-sbf-farbe', role: 'radio', 'aria-checked': 'false', title: p.name, 'aria-label': p.name,
        on: { click: function () { w.pal = id; markiereFarbe(); alle(); } } },
        [el('span', { class: 'lw-sbf-punkte' }, [p.dunkel, p.akzent, p.band, p.hell].map(function (c) { return el('i', { style: { background: c } }); })), el('span', { class: 'lw-sbf-fname', text: p.name })]);
      farbBtns[id] = b; farbReihe.appendChild(b);
    });
    function markiereFarbe() { PAL_REIHE.forEach(function (id) { farbBtns[id].setAttribute('aria-checked', id === w.pal ? 'true' : 'false'); farbBtns[id].classList.toggle('lw-sbf-gewaehlt', id === w.pal); }); }
    anzahlWert = el('span', { class: 'lw-sbf-anzahl-wert' });
    anzahlIn = el('input', { type: 'range', class: 'lw-sbf-regler', 'aria-label': 'Anzahl der Elemente', value: '3', min: '2', max: '6', step: '1',
      on: { input: function () { w.n = +anzahlIn.value; anzahlWert.textContent = w.n + ' ' + (finde(w.art).anzahl.wort); zeichneKarte(finde(w.art)); } } });
    anzahlBox = el('label', { class: 'lw-sbf-feld' }, [el('span', { text: 'Anzahl' }), anzahlIn, anzahlWert]);
    function auswahl(opts, wert) { var s = el('select', { class: 'lw-auswahl' }, opts.map(function (o) { return el('option', { value: o[0], text: o[1] }); })); s.value = wert; return s; }
    formSel = auswahl([['', 'Form: nach Farbwelt'], ['eckig', 'Eckig'], ['rund', 'Abgerundet'], ['pille', 'Pillen']], '');
    fuellSel = auswahl([['', 'Füllung: nach Farbwelt'], ['voll', 'Voll'], ['hell', 'Hell mit Rand'], ['rand', 'Nur Rand (Linien)']], '');
    formSel.setAttribute('aria-label', 'Form der Kästen'); fuellSel.setAttribute('aria-label', 'Füllung der Kästen');
    formSel.addEventListener('change', function () { w.form = formSel.value || null; alle(); });
    fuellSel.addEventListener('change', function () { w.fuell = fuellSel.value || null; alle(); });
    hinweis = el('p', { class: 'lw-text-leise lw-sbf-hinweis', role: 'status' });
    function einfuegenGewaehlt() {
      var v = finde(w.art), o = optFuer(v); o.n = w.n; dlg.schliessen(); return S.einfuegen(w.art, o);
    }
    var inhalt = el('div', { class: 'lw-sbf-galerie' }, [
      el('h3', { class: 'lw-sbf-titel', text: 'Farbwelt' }), farbReihe,
      el('div', { class: 'lw-sbf-optionen' }, [anzahlBox, el('label', { class: 'lw-sbf-feld' }, [el('span', { text: 'Form' }), formSel]), el('label', { class: 'lw-sbf-feld' }, [el('span', { text: 'Füllung' }), fuellSel])]),
      hinweis, el('h3', { class: 'lw-sbf-titel', text: 'Schaubilder' }), raster
    ]);
    dlg = ui.dialog({ titel: 'Schaubild einfügen', breite: 760, klasse: 'lw-dialog--schaubild-dossier', inhalt: inhalt, knoepfe: [{ text: 'Abbrechen', art: 'ghost' }, { text: 'Einfügen', art: 'haupt', id: 'sb-einfuegen', aktion: function () { einfuegenGewaehlt(); return false; } }] });
    markiereFarbe(); alle(); waehleArt(w.art);
    return true;
  }
  S.galerie = galerie;

  LW.befehl('schaubild.dossier', { titel: 'Schaubild aus dem Dossier einfügen (bearbeitbar)', aktiv: function () { var g = LW.objekte ? LW.objekte.grund() : 'Öffne zuerst ein Dokument.'; return g; },
    ausfuehren: function (arg) {
      if (arg && typeof arg === 'object' && arg.art) return S.einfuegen(arg.art, arg);
      if (typeof arg === 'string' && arg) return S.einfuegen(arg, {});
      return galerie();
    } });
})();
