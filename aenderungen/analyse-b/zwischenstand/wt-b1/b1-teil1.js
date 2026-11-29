/* == 17h-bs-kaesten.js: Bausteine «Kästen und Kasteneinsätze» (Katalog B1) für LW.varianten (17g-varianten.js). ==
   Muster: aenderungen/analyse-b/dossier/KATALOG.md, Abschnitt B1; Vorschau-Muster: scratchpad dossier-plan/b1.html.
   14 Bauteile, 94 Varianten. Jeder Kasten besteht nur aus Absätzen mit eigener Formatvorlage (kasten-Schlüssel) oder aus Tabellen ohne
   Linien mit Zellflächen (Nebeneinander-Anordnungen). Keine verbundenen Zellen (cs/rs), damit Zeilen und Spalten frei änderbar bleiben.
   Die Variante steckt im Schalterwert s.m (Muster); s.l / s.t = Beschriftung / Beispieltext (nur Inhalt, nie Farbe).
   Wichtig: Die Formatvorlagen-Id enthält nur rolle + 6 Schalter. Darum beginnt jede Rolle mit dem Muster (rolle = muster + '-' + teil). == */
(function () {
  'use strict';
  var LW = window.LW, V = LW.varianten;
  if (!V) return;

  /* ---------- Absatz-Hülle: Fläche, Linien, Ecken je nach Schalter ---------- */
  function huelle(s, akzent, key, o) {
    o = o || {};
    var m = o.mode || s.fuellung, f = V.farbe(s, akzent), pal = V.palette(s.stil);
    var k = { kasten: key, innen: s.groesse === 'kompakt' ? 5 : 8, ecken: V.ecken(s, o.gross), davor: 0, danach: 0 };
    var l = function (b, stil) { return { breite: b, farbe: f, stil: stil || 'voll', abstand: 0 }; };
    if (m === 'voll') { k.flaeche = f; k.textFarbe = V.aufFlaeche(f); }
    else if (m === 'hell') { k.flaeche = s.stil === 'C' ? pal.flaeche : V.mischen(f, '#FFFFFF', 0.88); k.textFarbe = pal.text; if (s.stil !== 'C' && !o.keineLinks) k.linieLinks = l(3); }
    else if (m === 'rand') { k.linieOben = l(1); k.linieUnten = l(1); k.linieLinks = l(1); k.linieRechts = l(1); k.textFarbe = pal.text; }
    else { k.linieLinks = l(3); k.ecken = 0; k.textFarbe = pal.text; }
    if (o.gestrichelt && m === 'rand') ['linieOben', 'linieUnten', 'linieLinks', 'linieRechts'].forEach(function (x) { k[x].stil = 'gestrichelt'; });
    if (o.nobox) { ['flaeche', 'linieOben', 'linieUnten', 'linieLinks', 'linieRechts', 'kasten'].forEach(function (x) { delete k[x]; }); k.innen = 0; k.ecken = 0; k.textFarbe = pal.text; }
    k.akzentFarbe = m === 'voll' ? (s.stil === 'A' ? pal.chip : '#FFFFFF') : f;
    k.farbeAkzent = f;
    return k;
  }
  function vorlage(h, extra) {
    var v = {}; ['kasten', 'innen', 'ecken', 'flaeche', 'linieOben', 'linieUnten', 'linieLinks', 'linieRechts', 'davor', 'danach'].forEach(function (x) { if (h[x] != null) v[x] = h[x]; });
    if (h.textFarbe) v.farbe = h.textFarbe;
    Object.keys(extra || {}).forEach(function (x) { if (extra[x] != null) v[x] = extra[x]; });
    if (!v.farbe) v.farbe = '#2A1A10';
    if (v.danach === 0 && v.kasten) v.danach = 8;
    return v;
  }
  function kl(s) { return s.groesse === 'kompakt'; }
  function par(m, r, name, h, extra, html) { return { rolle: m + '-' + r, name: name, absatz: { html: html, vorlage: vorlage(h, extra) } }; }
  function etikett(m, h, s, text, symbol, r) {
    return par(m, r || 'etikett', 'Etikett', h, { groesse: kl(s) ? 7.5 : 8.5, fett: true, versal: 'gross', laufweite: 1.2, farbe: h.akzentFarbe, symbol: s.icon === 'an' ? symbol : null, symbolFarbe: h.akzentFarbe }, text);
  }
  function text(m, h, s, html, extra, r) { return par(m, r || 'text', 'Text', h, Object.assign({ groesse: kl(s) ? 10 : 11 }, extra || {}), html); }

  /* ---------- Tabellen-Hülle ---------- */
  var GAP = 0.07, NB = '&nbsp;';
  function sz(pt, h) { return '<span data-fmt="1" style="font-size:' + pt + 'pt">' + h + '</span>'; }
  function T(s, h) { return sz(kl(s) ? 8.5 : 10, h); }
  function ET(s, h) { return sz(kl(s) ? 6.5 : 7.5, '<b>' + h + '</b>'); }
  function gl(s, g) { return s.icon === 'an' && g ? g + ' ' : ''; }
  function luecke() { return sz(2, NB); }
  function lab(s, akz) { var pal = V.palette(s.stil); return s.fuellung === 'voll' ? (s.stil === 'A' ? pal.chip : '#FFFFFF') : V.farbe(s, akz); }
  /* Zellen-Abweichung je Schalter */
  function zl(s, akz, o) {
    o = o || {};
    var pal = V.palette(s.stil), f = V.farbe(s, akz), m = o.mode || s.fuellung, a = { innenV: kl(s) ? 1 : 1.6, innenH: 2.4, senkrecht: o.senkrecht || 'mitte' };
    if (m === 'voll') { a.fuellung = f; a.farbe = V.aufFlaeche(f); }
    else if (m === 'hell') { a.fuellung = s.stil === 'C' ? pal.flaeche : V.mischen(f, '#FFFFFF', 0.88); a.farbe = pal.text; if (s.stil === 'C') { a.linie = f; a.linienbreite = 1; } }
    else { a.linie = f; a.linienbreite = 1; a.farbe = pal.text; }
    if (o.fuellung) a.fuellung = o.fuellung;
    if (o.farbe) a.farbe = o.farbe;
    if (o.ausr) a.ausrichtung = o.ausr;
    if (o.fett) a.fett = true;
    if (o.linie === 0) { a.linienbreite = 0; delete a.linie; }
    return a;
  }
  function tabAbw(s, extra) {
    var a = { linienbreite: 0 };
    if (s.fuellung === 'balken') a.nurWaagrecht = true;
    Object.keys(extra || {}).forEach(function (k) { a[k] = extra[k]; });
    return a;
  }
  function tabelle(m, r, spalten, zeilen, abw, kopf) { return { rolle: m + '-' + r, name: r === 'tab' ? 'Tabelle' : r, tabelle: { kopfzeilen: kopf || 0, spalten: spalten, abw: abw, zeilen: zeilen } }; }
  function z(html, abw) { var c = { html: html || '' }; if (abw) c.abw = abw; return c; }
  function leer() { return z(''); }
  function leerZeile(n) { var r = [], i; for (i = 0; i < n; i++) r.push(leer()); return r; }
  function haken(s, zeilen) { return zeilen.map(function (t) { return '☐ ' + t; }).join('<br>'); }

  /* ---------- Gemeinsame Bausteine ---------- */
  /* Etikett links, Text rechts (Tabelle mit zwei Zellen) */
  function links(m, s, akz, etik, glyph, html, o) {
    o = o || {};
    var a = zl(s, akz, { farbe: lab(s, akz) }), b = zl(s, akz);
    var t = o.gross ? sz(kl(s) ? 11 : 13, '<b>' + html + '</b>') : T(s, o.fett ? '<b>' + html + '</b>' : html);
    return tabelle(m, 'tab', o.w || [1, 4], [[z(gl(s, glyph) + ET(s, etik), a), z(t, b)]], tabAbw(s));
  }
  /* Kartenraster: n Spalten, Lücken, optional Farbstreifen oben / unten / links */
  function raster(m, s, n, karten, o) {
    o = o || {};
    var cols = [], zeilen = [], i, k, st = o.streifen, kopf = [], mitte = [];
    for (k = 0; k < n; k++) { if (k) cols.push(GAP); if (st === 'links') cols.push(0.06); cols.push(1); }
    function streifen(chunk) {
      var r = []; chunk.forEach(function (c, j) { if (j) r.push(leer()); r.push(z(sz(2, NB), { fuellung: V.farbe(s, c.rolle || s.akzent), innenV: 0.2, linienbreite: 0 })); }); return r;
    }
    for (i = 0; i < karten.length; i += n) {
      var chunk = karten.slice(i, i + n), r = [];
      if (i) zeilen.push(leerZeile(cols.length));
      if (st === 'oben') zeilen.push(streifen(chunk));
      chunk.forEach(function (c, j) {
        if (j) r.push(leer());
        if (st === 'links') r.push(z(sz(2, NB), { fuellung: V.farbe(s, c.rolle || s.akzent), innenV: 0.2, linienbreite: 0 }));
        var a = zl(s, c.akz || s.akzent, { mode: o.mode });
        if (st) { a.linienbreite = (o.mode || s.fuellung) === 'hell' ? 0 : 1; if (a.linienbreite === 0) delete a.linie; }
        r.push(z(c.html, a));
      });
      zeilen.push(r);
      if (st === 'unten') zeilen.push(streifen(chunk));
    }
    return tabelle(m, 'tab', cols, zeilen, tabAbw(s));
  }
  function karte(s, titel, txt, glyph, o) {
    o = o || {};
    var sym = o.sym || 'ueber', t = '<b>' + titel + '</b>', h;
    if (o.num) t = '<b>' + o.num + ' ' + titel + '</b>';
    if (sym === 'ueber' && s.icon === 'an' && glyph && !o.num) h = glyph + '<br>' + t; else h = (o.num ? '' : gl(s, glyph)) + t;
    return { html: T(s, h + '<br>' + txt), rolle: o.rolle, akz: o.akz };
  }
