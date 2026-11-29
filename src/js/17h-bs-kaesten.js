/* == 17h-bs-kaesten.js: Bausteine «Kästen und Kasteneinsätze» (Katalog B1) für LW.varianten (17g-varianten.js). ==
   Muster: aenderungen/analyse-b/dossier/KATALOG.md, Abschnitt B1; Vorschau-Muster: scratchpad dossier-plan/b1.html.
   20 Bauteile (14 + Quelle, Kopfzeile-Kasten, Agenda, Kette, Liste, Reflexion). Jeder Kasten besteht nur aus Absätzen mit eigener Formatvorlage (kasten-Schlüssel) oder aus Tabellen ohne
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
  function sz(pt, h) { return '<span data-fmt="1" style="font-family:Century Gothic;font-size:' + pt + 'pt">' + h + '</span>'; }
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

  function reg(def, muster, fallback) {
    def.bau = function (s) { var f = muster[s.m || fallback]; return f ? f(s) : muster[fallback](s); };
    def.varianten = def.v.map(function (x) { var o = { name: x[0], s: x[2] || {} }; o.s.m = x[1]; return o; });
    delete def.v;
    V.registriere(def);
  }
  var NUM = ['❶', '❷', '❸', '❹'], NUMO = ['①', '②', '③', '④'];

  /* ===== 1 Wissen-Kasten (Merken, Definition, Wichtig, Grundsatz) ===== */
  var WT = {
    merken: 'Eine Entscheidung ist erst echt, wenn es mindestens zwei Möglichkeiten gibt und die Folgen offen sind.',
    definition: 'Die sexuelle Identität beschreibt, wie sich eine Person als sexuelles Wesen wahrnimmt und wie sie von anderen gesehen werden möchte.',
    grundsatz: 'Nur so hat die betreute Person den Raum, eigene Entscheidungen zu treffen.'
  };
  reg({
    id: 'merken', name: 'Wissen-Kasten', gruppe: 'Kästen: Wissen', beschreibung: 'Merken, Definition, Wichtig, Grundsatz',
    standard: { akzent: 'wissen', fuellung: 'hell' },
    v: [['A Original (Merksatz, ohne Box)', 'satz', { stil: 'A', fuellung: 'hell' }], ['B Original (Definition)', 'links', { stil: 'B', fuellung: 'hell', l: 'Definition', t: 'definition' }],
      ['C Original (eckig, Linie)', 'links', { stil: 'C', fuellung: 'hell', form: 'eckig' }], ['Umrandet', 'links', { fuellung: 'rand' }],
      ['Gefüllt dunkel (Wichtig)', 'links', { fuellung: 'voll', akzent: 'auftrag', l: 'Wichtig' }], ['Nur Balken links (Grundsatz)', 'stapel', { fuellung: 'balken', akzent: 'auftrag', l: 'Grundsatz', t: 'grundsatz' }],
      ['Etikett oben, kompakt', 'inline', { fuellung: 'hell', groesse: 'kompakt', akzent: 'einstieg' }]]
  }, {
    satz: function (s) { var h = huelle(s, s.akzent, 'mk-satz', { nobox: true }); return [par('satz', 'text', 'Text', h, { groesse: kl(s) ? 10 : 11, fett: true, ausrichtung: 'mitte', farbe: h.farbeAkzent, symbol: s.icon === 'an' ? 'ziel' : null, symbolFarbe: h.farbeAkzent, danach: 8 }, WT.merken)]; },
    stapel: function (s) { var h = huelle(s, s.akzent, 'mk-st'); return [etikett('stapel', h, s, s.l || 'Merken', 'marke'), text('stapel', h, s, WT[s.t || 'merken'])]; },
    links: function (s) { return [links('links', s, s.akzent, s.l || 'Merken', '✎', WT[s.t || 'merken'])]; },
    inline: function (s) { var h = huelle(s, s.akzent, 'mk-in', { gross: true }); return [text('inline', h, s, '<b>MERKEN</b>  ' + WT.merken)]; }
  }, 'stapel');

  /* ===== 2 Kernfrage ===== */
  var KF1 = 'Wann ist etwas eine echte Entscheidung?', KF2 = 'Aus welchen vier Bausteinen setzt sich die sexuelle Identität zusammen?';
  reg({
    id: 'kernfrage', name: 'Kernfrage', gruppe: 'Kästen: Wissen', beschreibung: 'Frage mit Etikett',
    standard: { akzent: 'wissen', fuellung: 'hell' },
    v: [['A Original (weisse Leiste)', 'links', { stil: 'A', fuellung: 'rand', akzent: 'einstieg', t: '1' }], ['B Original (Verlauf rosa)', 'links', { stil: 'B', fuellung: 'hell', akzent: 'chip', t: '2' }],
      ['C Original (eckig)', 'links', { stil: 'C', fuellung: 'hell', form: 'eckig', t: '2' }], ['Frage gross, Etikett oben', 'oben', { fuellung: 'hell', akzent: 'chip', t: '2' }],
      ['Dunkel gefüllt', 'links', { fuellung: 'voll', akzent: 'auftrag', t: '1' }], ['Nur Linie links', 'oben', { fuellung: 'balken', akzent: 'auftrag', t: '1' }]]
  }, {
    links: function (s) { return [links('links', s, s.akzent, 'Kernfrage', '?', s.t === '2' ? KF2 : KF1, { w: [1, 2.6], fett: true })]; },
    oben: function (s) { var h = huelle(s, s.akzent, 'kf-o'); return [etikett('oben', h, s, 'Kernfrage', 'hilfe'), text('oben', h, s, s.t === '2' ? KF2 : KF1, { fett: true, groesse: kl(s) ? 11 : 14 })]; }
  }, 'links');

  /* ===== 3 Fazit-Streifen ===== */
  var FZ = 'Nur so hat die betreute Person den Raum, ihre Entscheidung selbst zu treffen.';
  reg({
    id: 'fazit', name: 'Fazit-Streifen', gruppe: 'Kästen: Wissen', beschreibung: 'Zentrierter Merk- oder Kernsatz',
    standard: { akzent: 'wissen', fuellung: 'hell' },
    v: [['A (Merksatz zentriert)', 'satz', { stil: 'A' }], ['B Original (Pille)', 'band', { stil: 'B', fuellung: 'hell', form: 'pille', akzent: 'wissen' }],
      ['C (eckiges Band)', 'band', { stil: 'C', fuellung: 'hell', form: 'eckig' }], ['Dunkles Band', 'band', { fuellung: 'voll', akzent: 'auftrag', form: 'rund' }],
      ['Nur Linien oben/unten', 'linien', { fuellung: 'balken', akzent: 'wissen' }], ['Fazit-Kasten mit Quelle', 'quelle', { stil: 'B', fuellung: 'hell', akzent: 'loesung', form: 'rund' }]]
  }, {
    satz: function (s) { var h = huelle(s, s.akzent, 'fz-satz', { nobox: true }); return [par('satz', 'text', 'Text', h, { groesse: kl(s) ? 10 : 11, fett: true, ausrichtung: 'mitte', farbe: h.farbeAkzent, symbol: s.icon === 'an' ? 'funken' : null, symbolFarbe: h.farbeAkzent, danach: 8 }, FZ)]; },
    band: function (s) { var h = huelle(s, s.akzent, 'fz-band', { gross: true, keineLinks: true }); return [text('band', h, s, FZ, { fett: true, ausrichtung: 'mitte', symbol: s.icon === 'an' ? 'funken' : null, symbolFarbe: h.akzentFarbe })]; },
    linien: function (s) { var f = V.farbe(s, s.akzent), l = { breite: 1, farbe: f, stil: 'voll', abstand: 0 }, h = { linieOben: l, linieUnten: l, innen: kl(s) ? 5 : 8, textFarbe: V.palette(s.stil).text, kasten: 'fz-li' }; return [text('linien', h, s, FZ, { fett: true, ausrichtung: 'mitte' })]; },
    quelle: function (s) { var h = huelle(s, s.akzent, 'fz-q', { keineLinks: true }); return [text('quelle', h, s, 'Mitbestimmen heisst nicht automatisch mitentscheiden.', { fett: true, ausrichtung: 'mitte' }), text('quelle', h, s, '(Careum HKB C, S. 140)', { groesse: 8.5, ausrichtung: 'mitte' }, 'quelle')]; }
  }, 'satz');

  /* ===== 4 Rückblick + Heute ===== */
  var RB = ['Wissen: Was Moderation heisst', 'Auftrag: Steckbrief erstellt'], HE = ['Konsens finden', 'Runde planen'];
  function punkte(a) { return a.map(function (t) { return '• ' + t; }).join('<br>'); }
  reg({
    id: 'rueckblick', name: 'Rückblick + Heute', gruppe: 'Kästen: Wissen', beschreibung: 'Zwei Karten: Rückblick und Heute in Teil n',
    standard: { akzent: 'auftrag', fuellung: 'voll' },
    v: [['A Original (dunkel + creme)', 'zwei', { stil: 'A' }], ['B (terrakotta + hell)', 'zwei', { stil: 'B', akzent: 'chip' }], ['C (eckig, Band)', 'zwei', { stil: 'C', form: 'eckig' }],
      ['Untereinander, kompakt', 'unter', { groesse: 'kompakt' }], ['Beide nur umrandet', 'zwei', { fuellung: 'rand' }], ['Eine Karte, Trennlinie', 'eine', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'einstieg' }]]
  }, {
    zwei: function (s) {
      var pal = V.palette(s.stil), f = V.farbe(s, s.akzent), a = zl(s, s.akzent), b = zl(s, s.akzent);
      if (s.fuellung === 'voll') b = zl(s, s.akzent, { mode: 'rand', fuellung: s.stil === 'C' ? pal.flaeche : pal.creme });
      return [tabelle('zwei', 'tab', [1, GAP, 1], [[z(gl(s, '↰') + ET(s, 'RÜCKBLICK') + '<br>' + T(s, punkte(RB)), a), leer(), z(gl(s, '→') + ET(s, 'HEUTE IN TEIL 3') + '<br>' + T(s, punkte(HE)), b)]], tabAbw(s))];
    },
    unter: function (s) {
      var h1 = huelle(s, s.akzent, 'rb-a'), h2 = huelle(s, s.akzent, 'rb-b', { mode: 'rand' });
      return [etikett('unter', h1, s, 'Rückblick', 'pfeil-links', 'rb-etikett'), text('unter', h1, s, 'Fünf Formen der Entscheidung.', null, 'rb-text'),
        etikett('unter', h2, s, 'Heute', 'pfeil-rechts', 'he-etikett'), text('unter', h2, s, 'Die passende Form wählen.', null, 'he-text')].map(function (t, i) { if (i === 2) t.absatz.vorlage.davor = 6; return t; });
    },
    eine: function (s) {
      var pal = V.palette(s.stil), f = V.farbe(s, s.akzent), a = zl(s, s.akzent, { mode: 'rand', fuellung: pal.flaeche }), b = zl(s, s.akzent, { mode: 'rand', fuellung: '#FFFFFF' });
      return [tabelle('eine', 'tab', [1, 1.3], [[z(ET(s, 'RÜCKBLICK') + '<br>' + T(s, '• Steckbrief erstellt'), a), z(ET(s, 'HEUTE') + '<br>' + T(s, '• Methode wählen'), b)]], tabAbw(s))];
    }
  }, 'zwei');

  /* ===== 5 Praxissituation / Fall ===== */
  var PS = 'Im Januar gehört der Bauteppich seit Wochen der «PawPatrol-Gang». Luigi holt die rosa Schaufel aus der Bauki­ste. «Rosa ist für Mädchen!», ruft Rodrigo.'.replace('­', '');
  reg({
    id: 'praxis', name: 'Praxissituation / Fall', gruppe: 'Kästen: Wissen', beschreibung: 'Situation, Fall, Praxisauftrag',
    standard: { akzent: 'naechstes', fuellung: 'rand' },
    v: [['A Original (Fall-Karte, Rand ocker)', 'karte', { stil: 'A', fuellung: 'rand', akzent: 'naechstes', l: 'Der neue Fall' }], ['B (Karte mit Etikett)', 'etik', { stil: 'B', fuellung: 'hell', akzent: 'chip', form: 'rund' }],
      ['C Original (Praxissituation-Kasten)', 'lang', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'wissen' }], ['Nur Balken links', 'karte', { fuellung: 'balken', akzent: 'wissen', l: 'Praxissituation' }],
      ['Gefüllt dunkel', 'karte', { fuellung: 'voll', akzent: 'auftrag', l: 'Praxissituation' }], ['Kopfband, Fragen unten', 'kopfband', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'auftrag' }]]
  }, {
    karte: function (s) { var h = huelle(s, s.akzent, 'px-k'); return [par('karte', 'titel', 'Titel', h, { groesse: kl(s) ? 10 : 11, fett: true, farbe: s.fuellung === 'voll' ? h.textFarbe : h.farbeAkzent, symbol: s.icon === 'an' ? (s.l === 'Der neue Fall' ? 'seite' : 'pin') : null, symbolFarbe: s.fuellung === 'voll' ? h.akzentFarbe : h.farbeAkzent, danach: 8 }, s.l || 'Der neue Fall'), text('karte', h, s, PS)]; },
    etik: function (s) { var h = huelle(s, s.akzent, 'px-e'); return [etikett('etik', h, s, 'Praxissituation', 'pin'), text('etik', h, s, PS)]; },
    lang: function (s) {
      var h = huelle(s, s.akzent, 'px-l');
      return [etikett('lang', h, s, 'Praxissituation: Rosa ist für Mädchen', 'pin'), text('lang', h, s, PS), text('lang', h, s, '<b>Mia fragt sich:</b>', null, 'frage'), text('lang', h, s, '• Woher haben wir diese Sätze?', null, 'punkt')];
    },
    kopfband: function (s) {
      var h = huelle(s, s.akzent, 'px-b', { mode: 'voll' }), b = huelle(s, s.akzent, 'px-b', { mode: 'rand' }), pal = V.palette(s.stil);
      b.flaeche = pal.flaeche; b.linieOben = null;
      return [par('kopfband', 'kopf', 'Kopf', h, { groesse: kl(s) ? 10 : 11, fett: true, symbol: s.icon === 'an' ? 'pin' : null, symbolFarbe: h.textFarbe, danach: 8 }, 'Praxissituation'),
        text('kopfband', b, s, PS, null, 'text'), text('kopfband', b, s, '<b>Mia fragt sich:</b> Was antworte ich Rodrigo morgen?', null, 'frage')];
    }
  }, 'karte');

  /* ===== 6 Infokarten (2er, 3er, 2x2) ===== */
  var IK4 = [['Zeitlich', 'Hat einen Anfang und ein Ende.', '◷'], ['Persönlich', 'Betrifft die Person selbst.', '☺'], ['Abwägen', 'Mindestens zwei Optionen.', '⚖'], ['Folgen', 'Das Ergebnis ist offen.', '⚑']];
  var IK3 = [['Fühlen', 'Wie man sich fühlt.', '♡'], ['Körper', 'Was man sieht.', '☺'], ['Orientierung', 'Auf wen man sich richtet.', '◎']];
  var IK2 = [['Sex', 'Männliche oder weibliche Körpermerkmale.', '☺'], ['Gender', 'Gesellschaftliche Erwartungen und Normen.', '☻']];
  var IK2b = [['Fachbegriff', 'Wird im Team einheitlich verwendet.', '▤'], ['Beispiel', 'Aus dem Alltag in der Gruppe.', '⌂']];
  var IK2c = [['Einzel', 'Eine Person entscheidet allein.', '☺'], ['Mehrheit', 'Die meisten stimmen zu.', '☻']];
  var IK2d = [['Kompromiss', 'Alle geben etwas nach.', '⚖'], ['Konsens', 'Alle sind einverstanden.', '♡']];
  var IK4n = [['Vorbereiten', 'Ziel klären.'], ['Durchführen', 'Runde leiten.'], ['Abschliessen', 'Ergebnis sichern.'], ['Auswerten', 'Rückmeldung geben.']];
  function ikk(s, liste, o) { return liste.map(function (x, i) { return karte(s, x[0], x[1], x[2], Object.assign({ num: o && o.num ? NUM[i] : null }, o || {})); }); }
  reg({
    id: 'infokarten', name: 'Infokarten', gruppe: 'Kästen: Karten', beschreibung: '2er, 3er und 2x2 Wissenskarten',
    standard: { akzent: 'wissen', fuellung: 'rand' },
    v: [['A Original 2x2 (Symbol über Titel)', 'a4', { stil: 'A', fuellung: 'rand', akzent: 'naechstes' }], ['B Original 2er (Symbol links)', 'b2', { stil: 'B', fuellung: 'rand', akzent: 'chip' }],
      ['B Original 3er (Symbol über Titel)', 'b3', { stil: 'B', fuellung: 'rand', akzent: 'chip' }], ['C (eckig, Linien)', 'c2', { stil: 'C', fuellung: 'rand', form: 'eckig', akzent: 'naechstes' }],
      ['Nummerierte Karten 2x2', 'num', { stil: 'B', fuellung: 'rand', akzent: 'loesung' }], ['Karten gefüllt, ohne Rand', 'voll2', { fuellung: 'hell', akzent: 'einstieg' }], ['Nur Titelzeile unterstrichen', 'linie2', { fuellung: 'balken', akzent: 'naechstes' }]]
  }, {
    a4: function (s) { return [raster('a4', s, 2, ikk(s, IK4, { sym: 'ueber' }))]; },
    b2: function (s) { return [raster('b2', s, 2, ikk(s, IK2, { sym: 'links' }))]; },
    b3: function (s) { return [raster('b3', s, 3, ikk(s, IK3, { sym: 'ueber' }))]; },
    c2: function (s) { return [raster('c2', s, 2, ikk(s, IK2b, { sym: 'links' }))]; },
    num: function (s) { return [raster('num', s, 2, IK4n.map(function (x, i) { return karte(s, x[0], x[1], '', { num: NUM[i], sym: 'links' }); }))]; },
    voll2: function (s) { return [raster('voll2', s, 2, ikk(s, IK2c, { sym: 'links' }))]; },
    linie2: function (s) { return [raster('linie2', s, 2, ikk(s, IK2d, { sym: 'links' }))]; }
  }, 'a4');

  /* ===== 7 Wissenskarten mit Farbstreifen ===== */
  function farben(s) { return s.stil === 'B' ? ['wissen', 'chip', 'kbalken'] : ['auftrag', 'einstieg', 'wissen']; }
  var FS1 = [['Vorbereiten', 'Ziel und Rahmen klären.'], ['Durchführen', 'Alle kommen zu Wort.'], ['Abschliessen', 'Ergebnis festhalten.']];
  var FS2 = [['Körper', 'Männlich oder weiblich.'], ['Gefühl', 'Wie man sich fühlt.'], ['Rolle', 'Was man erwartet.']];
  var FS3 = [['Sicher', 'Ohne Hilfsmittel.'], ['Meistens', 'Mit Nachschauen.'], ['Noch nicht', 'Weiter üben.']];
  var FS4 = [['Wichtige Entscheidung', 'Hat grosse Folgen.'], ['Dringende', 'Muss schnell sein.']];
  var FS5 = [['Sachdimension', 'Worum geht es?'], ['Zeitdimension', 'Bis wann?']];
  var FS6 = [['Sozialdimension', 'Wer ist beteiligt?'], ['Komplexe', 'Viele Faktoren.']];
  function fsk(s, liste, num) { var f = farben(s); return liste.map(function (x, i) { return karte(s, x[0], x[1], '', { num: num ? NUM[i] : '●', sym: 'links', rolle: f[i % 3] }); }); }
  reg({
    id: 'farbstreifen', name: 'Wissenskarten mit Farbstreifen', gruppe: 'Kästen: Karten', beschreibung: 'Karten mit Streifen oben, links oder unten',
    standard: { akzent: 'wissen', fuellung: 'rand' },
    v: [['A Original (Streifen oben, 3 Farben)', 'oben', { stil: 'A' }], ['B (Streifen oliv/terrakotta)', 'oben2', { stil: 'B' }], ['C (eckig, Streifen oben)', 'oben3', { stil: 'C', form: 'eckig' }],
      ['Streifen links', 'links', { stil: 'A' }], ['Streifen unten', 'unten', { stil: 'A' }], ['Ganze Karte getönt', 'tont', { stil: 'B', fuellung: 'hell' }]]
  }, {
    oben: function (s) { return [raster('oben', s, 3, fsk(s, FS1, true), { streifen: 'oben' })]; },
    oben2: function (s) { return [raster('oben2', s, 3, fsk(s, FS2, true), { streifen: 'oben' })]; },
    oben3: function (s) { return [raster('oben3', s, 3, fsk(s, FS3, false), { streifen: 'oben' })]; },
    links: function (s) { return [raster('links', s, 2, fsk(s, FS4, false), { streifen: 'links' })]; },
    unten: function (s) { return [raster('unten', s, 2, fsk(s, FS5, false), { streifen: 'unten' })]; },
    tont: function (s) { return [raster('tont', s, 2, fsk(s, FS6, false), { streifen: 'oben', mode: 'hell' })]; }
  }, 'oben');

  /* ===== 8 Steckbrief ===== */
  function sbText(s) { return T(s, ET(s, 'WAS ES IST') + '<br>Kurze Runde, jede Person sagt einen Satz.<br><br>' + ET(s, 'SO LÄUFT ES AB') + '<br>Reihum, ohne Kommentar.<br><br>' + ET(s, 'DAFÜR EIGNET ES SICH') + '<br>Stimmungsbild einholen.'); }
  reg({
    id: 'steckbrief', name: 'Steckbrief', gruppe: 'Kästen: Karten', beschreibung: 'Methodenkarte oder Steckbrief-Tabelle',
    standard: { akzent: 'auftrag', fuellung: 'voll' },
    v: [['A Original (Karte mit Kopfband)', 'karte', { stil: 'A' }], ['A Tabelle (Kopf dunkel)', 'tabelle', { stil: 'A' }], ['B (Kopfband terrakotta)', 'karte', { stil: 'B', akzent: 'chip', l: 'Sprechstein' }],
      ['C Tabelle (Kopf beige, eckig)', 'tabelle', { stil: 'C', fuellung: 'hell', form: 'eckig' }], ['Kopf hell, nur Linien', 'karte', { fuellung: 'balken', akzent: 'wissen', l: '3-Minuten-Rede' }],
      ['Balken links, eckig', 'karte', { fuellung: 'hell', form: 'eckig', akzent: 'wissen', l: 'Flipchart' }], ['Steckbrief als Zeilenliste', 'liste', { fuellung: 'balken', akzent: 'auftrag' }]]
  }, {
    karte: function (s) {
      var h = zl(s, s.akzent, { fett: true }), b = zl(s, s.akzent, { mode: s.fuellung === 'rand' ? 'rand' : 'hell', fuellung: '#FFFFFF' });
      if (s.fuellung !== 'rand' && s.stil !== 'C') delete b.linie, b.linienbreite = 0;
      return [tabelle('karte', 'tab', [1], [[z(gl(s, '☼') + T(s, '<b>' + (s.l || 'Blitzlicht') + '</b>'), h)], [z(sbText(s), b)]], tabAbw(s))];
    },
    tabelle: function (s) {
      var pal = V.palette(s.stil), f = V.farbe(s, s.akzent), hell = s.fuellung === 'hell', a = { fuellung: pal.creme };
      var abw = { linienbreite: 0.75, linie: pal.linie, kopf: hell ? pal.flaeche : f, kopfFuellung: hell ? pal.flaeche : f, kopfText: hell ? pal.text : V.aufFlaeche(f) };
      return [tabelle('tabelle', 'tab', [1, 2], [[z(T(s, '<b>Steckbrief</b>')), z(T(s, '<b>Ihr Eintrag</b>'))],
        [z(T(s, '<b>Ablauf</b><br>' + sz(7, 'Was tut die Leitung?')), { fuellung: pal.creme, ausrichtung: 'mitte' }), leer()], [z(T(s, '<b>Wirkung</b><br>' + sz(7, 'Was bewirkt die Methode?')), { fuellung: pal.creme, ausrichtung: 'mitte' }), leer()]], abw, 1)];
    },
    liste: function (s) {
      var f = V.farbe(s, s.akzent), pal = V.palette(s.stil), abw = { linienbreite: 0.75, linie: pal.linie, nurWaagrecht: true };
      var rs = [['Name', 'Blitzlicht'], ['Dauer', '5 Min.'], ['Eignung', 'Stimmungsbild']];
      return [tabelle('liste', 'tab', [1, 3], rs.map(function (r, i) { return [z(T(s, '<b>' + r[0] + '</b>'), { farbe: f }), z(T(s, r[1]))]; }), abw)];
    }
  }, 'karte');

  /* ===== 9 Begriffe-Pillen ===== */
  var BG = ['Umarmen', 'Orgasmus', 'Liebe', 'Zärtlichkeit', 'Partner:innenschaft', 'Selbstbefriedigung'];
  reg({
    id: 'begriffe', name: 'Begriffe-Pillen', gruppe: 'Kästen: Karten', beschreibung: 'Begriffe als Etiketten zum Zuordnen',
    standard: { akzent: 'naechstes', fuellung: 'rand' },
    v: [['A Original (weiss, Rand Karamell, fett)', 'raster', { stil: 'A', t: 'fett' }], ['B Original (Rand terrakotta, dünn)', 'raster', { stil: 'B', akzent: 'chip' }], ['C (eckige Etiketten)', 'raster', { stil: 'C', form: 'eckig', akzent: 'naechstes' }],
      ['Gefüllt beige', 'raster', { fuellung: 'hell', akzent: 'einstieg', t: 'fett' }], ['Gefüllt dunkel, weisse Schrift', 'raster', { fuellung: 'voll', akzent: 'auftrag', t: 'fett' }],
      ['Mit Ankreuzkästchen vorn', 'raster', { stil: 'C', form: 'eckig', akzent: 'naechstes', t: 'check' }], ['Kompakt, klein', 'raster', { groesse: 'kompakt', t: 'fett' }]]
  }, {
    raster: function (s) {
      var cols = [1, GAP, 1, GAP, 1], zeilen = [], i, j;
      for (i = 0; i < 6; i += 3) {
        if (i) zeilen.push(leerZeile(5));
        var r = [];
        for (j = i; j < i + 3; j++) { if (j > i) r.push(leer()); r.push(z(T(s, (s.t === 'check' ? '☐ ' : '') + (s.t === 'fett' ? '<b>' + BG[j] + '</b>' : BG[j])), zl(s, s.akzent, { ausr: 'mitte' }))); }
        zeilen.push(r);
      }
      return [tabelle('raster', 'tab', cols, zeilen, tabAbw(s))];
    }
  }, 'raster');

  /* ===== 10 Worum es geht / Ziel ===== */
  reg({
    id: 'ziel', name: 'Worum es geht / Ziel', gruppe: 'Kästen: Auftrag', beschreibung: 'Einstiegskasten, Lernziel-Band',
    standard: { akzent: 'wissen', fuellung: 'balken' },
    v: [['A Original (creme, Balken links, eckig)', 'zwei', { stil: 'A', fuellung: 'hell', form: 'eckig' }], ['B Original (Lernziel-Band)', 'lz', { stil: 'B', fuellung: 'voll', akzent: 'chip' }],
      ['C Original (K2-Zeile, hell, eckig)', 'k', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'einstieg', l: 'K2' }], ['A Band (K3, Schlüsselverb)', 'k', { stil: 'A', fuellung: 'voll', akzent: 'wissen', l: 'K3' }],
      ['Umrandet', 'zwei', { fuellung: 'rand' }], ['Ziel als Pille', 'pille', { fuellung: 'hell', akzent: 'wissen' }], ['Dunkel gefüllt', 'zwei', { fuellung: 'voll', akzent: 'auftrag', form: 'eckig' }]]
  }, {
    zwei: function (s) {
      var h = huelle(s, s.akzent, 'zl-z');
      return [text('zwei', h, s, '<b>Worum es geht:</b> Sie lernen fünf Formen der Entscheidung kennen.'), text('zwei', h, s, '<b>Ziel:</b> Sie wählen für ein Beispiel die passende Form.', null, 'ziel')];
    },
    lz: function (s) {
      var a = zl(s, s.akzent, { farbe: lab(s, s.akzent), fett: true, ausr: 'mitte' });
      return [tabelle('lz', 'tab', [0.2, 0.15, 1.6], [[z(T(s, 'LZ 3'), a), z(T(s, 'K2'), a), z(T(s, '… anhand des Drei-Kreis-Modells <b>beschreiben</b>, wie die betreute Person begleitet werden kann.'), zl(s, s.akzent))]], tabAbw(s))];
    },
    k: function (s) {
      var a = zl(s, s.akzent, { fett: true, ausr: 'mitte', farbe: s.fuellung === 'voll' ? lab(s, s.akzent) : null });
      return [tabelle('k', 'tab', [0.2, 1.8], [[z(T(s, s.l || 'K2'), a), z(T(s, '… mithilfe der Genderforschung die Begriffe Gender und Geschlecht differenzieren und deren Definitionen <b>erklären</b>.'), zl(s, s.akzent))]], tabAbw(s))];
    },
    pille: function (s) {
      var h = huelle(s, s.akzent, 'zl-p1'), p = huelle(s, s.akzent, 'zl-p2', { mode: 'voll', gross: true });
      return [text('pille', h, s, '<b>Worum es geht:</b>', null, 'kopf'), text('pille', h, s, 'Methoden der Moderation.', null, 'text'),
        par('pille', 'pille', 'Ziel', p, { groesse: kl(s) ? 9 : 10, fett: true, einzugRechts: 70, innen: 4, danach: 8, davor: 4 }, 'Ziel: eine Methode wählen')];
    }
  }, 'zwei');

  /* ===== 11 Info-Leiste Zeit / Sozialform / Material ===== */
  reg({
    id: 'info', name: 'Info-Leiste', gruppe: 'Kästen: Auftrag', beschreibung: 'Zeit, Sozialform, Material',
    standard: { akzent: 'einstieg', fuellung: 'rand' },
    v: [['A Original (Chips mit Symbolen)', 'leiste', { stil: 'A', fuellung: 'rand', akzent: 'einstieg' }], ['B Original (3 Felder mit Etikett)', 'felder', { stil: 'B', fuellung: 'rand', akzent: 'einstieg' }],
      ['C Original (beige Streifen, fett)', 'leiste', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'einstieg', t: 'fett' }], ['Pillen einzeln', 'einzeln', { fuellung: 'hell', akzent: 'einstieg' }],
      ['Eine Textzeile', 'zeile', { fuellung: 'balken', akzent: 'naechstes' }], ['Dunkle Leiste', 'leiste', { fuellung: 'voll', akzent: 'auftrag' }], ['Senkrecht (schmal)', 'senkrecht', { fuellung: 'hell', akzent: 'einstieg' }]]
  }, {
    leiste: function (s) {
      var a = zl(s, s.akzent), b = function (t) { return T(s, s.t === 'fett' ? '<b>' + t + '</b>' : t); };
      return [tabelle('leiste', 'tab', [1, 1.7, 2.3], [[z(gl(s, '◷') + b('15 Min.'), a), z(gl(s, '☺') + b('Einzel, Tandem'), a), z(gl(s, '▤') + b('Notizblatt, Eckenschilder'), a)]], tabAbw(s))];
    },
    felder: function (s) {
      var a = zl(s, s.akzent, { farbe: lab(s, s.akzent) }), b = zl(s, s.akzent);
      return [tabelle('felder', 'tab', [1, 1.5, 2.3], [[z(ET(s, 'ZEIT'), a), z(ET(s, 'SOZIALFORM'), a), z(ET(s, 'MATERIAL'), a)], [z(T(s, '15 Min.'), b), z(T(s, 'Tandem'), b), z(T(s, 'Erklärvideo, Wissen W1'), b)]], tabAbw(s))];
    },
    einzeln: function (s) {
      var a = zl(s, s.akzent, { ausr: 'mitte' });
      return [tabelle('einzeln', 'tab', [1, GAP, 1, GAP, 1.3], [[z(gl(s, '◷') + T(s, '15 Min.'), a), leer(), z(gl(s, '☺') + T(s, 'Tandem'), a), leer(), z(gl(s, '▤') + T(s, 'Wissen W1'), a)]], tabAbw(s))];
    },
    zeile: function (s) {
      var f = V.farbe(s, s.akzent), l = { breite: 1, farbe: f, stil: 'voll', abstand: 0 }, h = { linieOben: l, linieUnten: l, innen: kl(s) ? 4 : 6, textFarbe: V.palette(s.stil).text, kasten: 'in-z' };
      return [text('zeile', h, s, '<b>15 Min.</b> · Tandem · Erklärvideo, Wissen W1')];
    },
    senkrecht: function (s) {
      var a = zl(s, s.akzent);
      return [tabelle('senkrecht', 'tab', [1], [[z(gl(s, '◷') + ET(s, 'ZEIT') + '<br>' + T(s, '15 Min.'), a)], [z(gl(s, '☺') + ET(s, 'SOZIALFORM') + '<br>' + T(s, 'Tandem'), a)], [z(gl(s, '▤') + ET(s, 'MATERIAL') + '<br>' + T(s, 'Wissen W1'), a)]], tabAbw(s))];
    }
  }, 'leiste');

  /* ===== 12 Schritte mit Zahlenkreisen ===== */
  var ST = [['Schauen', ' Sie das Erklärvideo zum Drei-Kreis-Modell.'], ['Ordnen', ' Sie die Einträge den drei Bereichen zu.'], ['Vergleichen', ' Sie Ihre Zuordnung im Plenum.']];
  function stufen(m, s, zeichen) {
    var f = V.farbe(s, s.akzent), pal = V.palette(s.stil), h = huelle(s, s.akzent, 'st-t', { nobox: true }), out = [];
    var kopf = { linieLinks: s.stil === 'A' ? { breite: 3, farbe: f, stil: 'voll', abstand: 0 } : null, innen: s.stil === 'A' ? 4 : 0, kasten: 'st-t' };
    out.push(par(m, 'titel', 'Titel', kopf, { groesse: kl(s) ? 10 : 11, fett: true, farbe: s.stil === 'A' ? pal.text : f, danach: 4 }, 'Schritte'));
    ST.forEach(function (x, i) { out.push(par(m, 'schritt', 'Schritt', h, { groesse: kl(s) ? 10 : 11, farbe: pal.text, einzugLinks: 18, einzugErste: -18, danach: 5 }, zeichen[i] + ' <b>' + x[0] + '</b>' + x[1])); });
    return out;
  }
  reg({
    id: 'schritte', name: 'Schritte-Liste', gruppe: 'Kästen: Auftrag', beschreibung: 'Handlungsschritte mit Zahlenkreisen',
    standard: { akzent: 'wissen', fuellung: 'balken' },
    v: [['A Original (Kreis, Titel mit Balken)', 'kreis', { stil: 'A', akzent: 'wissen' }], ['B Original (Kreis, Zwischentitel)', 'kreis', { stil: 'B', akzent: 'chip' }], ['C Original (Band «Schritte und Notizen»)', 'band', { stil: 'C', fuellung: 'voll', akzent: 'auftrag', form: 'eckig' }],
      ['Kreis nur umrandet', 'kreisO', { stil: 'A' }], ['Eckige Zahlen', 'eckig', { fuellung: 'voll', akzent: 'auftrag', form: 'eckig' }], ['Schritt-Karten', 'karten', { stil: 'B', fuellung: 'rand', akzent: 'chip' }], ['Zahl gross, ohne Kreis, Linie', 'gross', { fuellung: 'balken', akzent: 'wissen' }]]
  }, {
    kreis: function (s) { return stufen('kreis', s, NUM); },
    kreisO: function (s) { return stufen('kreisO', s, NUMO); },
    band: function (s) {
      var pal = V.palette(s.stil), f = V.farbe(s, s.akzent);
      return [tabelle('band', 'tab', [1], [[z(T(s, '<b>Schritte und Notizen</b>'))]].concat(ST.map(function (x, i) { return [z(T(s, (i + 1) + '. <b>' + x[0] + '</b>' + x[1]), { innenV: 2.4 })]; })), { linie: pal.linie, linienbreite: 0.75, kopf: f, kopfFuellung: f, kopfText: V.aufFlaeche(f) }, 1)];
    },
    eckig: function (s) {
      var a = zl(s, s.akzent, { ausr: 'mitte', fett: true, linie: 0 }), b = { senkrecht: 'mitte', innenV: 1.4 };
      var zeilen = [];
      ST.forEach(function (x, i) { if (i) zeilen.push(leerZeile(3)); zeilen.push([z(T(s, '<b>' + (i + 1) + '</b>'), a), leer(), z(T(s, '<b>' + x[0] + '</b>' + x[1]), b)]); });
      return [tabelle('eckig', 'tab', [0.12, 0.04, 1.8], zeilen, tabAbw(s, { linienbreite: 0, nurWaagrecht: false }))];
    },
    karten: function (s) {
      var zeilen = [];
      ST.forEach(function (x, i) { if (i) zeilen.push(leerZeile(2)); zeilen.push([z(T(s, '<b>' + (i + 1) + '</b>'), zl(s, s.akzent, { mode: 'rand', ausr: 'mitte' })), z(T(s, '<b>' + x[0] + '</b>' + x[1]), zl(s, s.akzent, { mode: 'rand' }))]); });
      return [tabelle('karten', 'tab', [0.12, 1.9], zeilen, tabAbw(s, { nurWaagrecht: false }))];
    },
    gross: function (s) {
      var f = V.farbe(s, s.akzent), pal = V.palette(s.stil);
      return [tabelle('gross', 'tab', [0.1, 1.9], ST.map(function (x, i) { return [z(sz(18, '<b>' + (i + 1) + '</b>'), { farbe: f, ausrichtung: 'mitte' }), z(T(s, '<b>' + x[0] + '</b>' + x[1]), {})]; }), { linie: f, linienbreite: 0.5, nurWaagrecht: true })];
    }
  }, 'kreis');

  /* ===== 13 Fertig, wenn + Schneller fertig? + Hilfe ===== */
  var FW = ['Vier Entscheidungen stehen mit «wen» und «für wen».', 'Bei allen fünf Begriffen steht ein Kreuz.'];
  function fwKopf(s, t, g) { return gl(s, g) + ET(s, t); }
  function hilfeAbs(m, s, akz, txt, gestr) {
    var h = huelle(s, akz, m + '-h', { mode: s.fuellung === 'voll' ? 'voll' : 'rand', gestrichelt: gestr });
    if (s.fuellung === 'balken') h = huelle(s, akz, m + '-h', { mode: 'balken' });
    h.davor = 6;
    return [etikett(m, h, s, 'Hilfe', 'hilfe', 'h-etikett'), text(m, h, s, txt, null, 'h-text')].map(function (t) { t.absatz.vorlage.davor = t.rolle.indexOf('etikett') > 0 ? 6 : 0; return t; });
  }
  function fwZellen(s, a1, a2, fwTxt, scTxt, hiTxt) {
    var za = zl(s, a1), zb = zl(s, a2);
    return [z(fwKopf(s, 'Fertig, wenn', '✓') + '<br>' + T(s, haken(s, fwTxt)), za), leer(), z(fwKopf(s, 'Schneller fertig?', '✦') + '<br>' + T(s, scTxt) + (hiTxt ? '<br>' + sz(3, NB) + '<br>' + fwKopf(s, 'Hilfe', '?') + '<br>' + T(s, hiTxt) : ''), zb)];
  }
  reg({
    id: 'fertig', name: 'Fertig wenn / Schneller fertig? / Hilfe', gruppe: 'Kästen: Auftrag', beschreibung: 'Selbstkontrolle, Zusatzaufgabe und Hilfe',
    standard: { akzent: 'gruen', fuellung: 'rand' },
    v: [['A Original (Fertig + Schneller nebeneinander, Hilfe gestrichelt unten)', 'a', { stil: 'A', fuellung: 'rand' }], ['B Original (Hilfe im Schneller-Feld)', 'b', { stil: 'B', fuellung: 'rand' }],
      ['C Original (eckig: grün, blau, gestrichelt)', 'b', { stil: 'C', fuellung: 'rand', form: 'eckig' }], ['Untereinander, schmal', 'unter', { stil: 'B', fuellung: 'hell' }],
      ['Alle drei nur umrandet', 'unter', { stil: 'A', fuellung: 'rand' }], ['Fertig-wenn mit «Noch offen»-Feld', 'offen', { stil: 'A', fuellung: 'hell' }], ['Eine Zeile je Kasten (Streifen)', 'streifen', { stil: 'C', fuellung: 'balken', form: 'eckig' }]]
  }, {
    a: function (s) {
      return [tabelle('a', 'tab', [1.25, GAP, 1], [fwZellen(s, 'gruen', 'blau', FW, '<b>Notieren</b> Sie, welche Entscheidung am meisten Streit ausgelöst hat.')], tabAbw(s))].concat(hilfeAbs('a', s, 'naechstes', 'Denken Sie an Teamsitzungen und den Menüplan.', true));
    },
    b: function (s) {
      return [tabelle('b', 'tab', [1, GAP, 1.2], [fwZellen(s, 'gruen', 'blau', ['Ihre Vermutung steht in jeder Zeile.', 'Jede Erklärung hat ein Beispiel.'], '<b>Stellen</b> Sie Ihrem Tandem eine eigene Frage.', 'Lesen Sie die Stelle noch einmal.')], tabAbw(s))];
    },
    unter: function (s) {
      var a = huelle(s, 'gruen', 'fw-u1'), b = huelle(s, 'blau', 'fw-u2'), c = huelle(s, 'naechstes', 'fw-u3');
      var t = [etikett('unter', a, s, 'Fertig, wenn', 'haken', 'f-etikett'), text('unter', a, s, haken(s, ['Die Tabelle ist ausgefüllt.']), null, 'f-text'),
        etikett('unter', b, s, 'Schneller fertig?', 'funken', 's-etikett'), text('unter', b, s, '<b>Ergänzen</b> Sie ein eigenes Beispiel.', null, 's-text'),
        etikett('unter', c, s, 'Hilfe', 'hilfe', 'h-etikett'), text('unter', c, s, 'Schauen Sie in Wissen W2.', null, 'h-text')];
      t.forEach(function (x, i) { if (i === 2 || i === 4) x.absatz.vorlage.davor = 6; });
      return t;
    },
    offen: function (s) {
      var za = zl(s, 'gruen'), p = V.palette(s.stil);
      return [tabelle('offen', 'tab', [1], [[z(fwKopf(s, 'Fertig, wenn', '✓') + '<br>' + T(s, haken(s, ['Vier Entscheidungen stehen mit «wen».', 'Alle Begriffe haben ein Kreuz.'])), za)],
        [z(sz(7, 'Noch offen'), zl(s, 'gruen', { mode: 'hell' }))], [z(sz(14, NB), { fuellung: '#FFFFFF', linie: V.farbe(s, 'gruen'), linienbreite: 0.75 })]], tabAbw(s))];
    },
    streifen: function (s) {
      var arr = [['Fertig, wenn', 'haken', 'gruen', 'Tabelle ausgefüllt'], ['Schneller fertig?', 'funken', 'blau', 'Eigenes Beispiel'], ['Hilfe', 'hilfe', 'naechstes', 'Wissen W2, S. 30']];
      return arr.map(function (x, i) {
        var h = huelle(s, x[2], 'fw-s' + i), t = text('streifen', h, s, '<b>' + x[0] + '</b>  ' + x[3], { symbol: s.icon === 'an' ? x[1] : null, symbolFarbe: V.farbe(s, x[2]) }, 'zeile' + i);
        t.absatz.vorlage.danach = 5; return t;
      });
    }
  }, 'a');

  /* ===== 14 Weiter-Pille ===== */
  function pille(m, s, akz, html, o) {
    o = o || {};
    var h = huelle(s, akz, 'wp-' + m, { mode: o.mode || s.fuellung, gross: true, keineLinks: true }), ex = { groesse: kl(s) ? 9 : 10, fett: true, ausrichtung: 'mitte', innen: 4, danach: 8, davor: 4, ecken: o.ecken != null ? o.ecken : h.ecken };
    var ez = Math.max(10, Math.min(110, Math.round(140 - (html.replace(/<[^>]+>/g, '').length * 2.1 + 14)))); if (o.rechts) ex.einzugLinks = ez; else ex.einzugRechts = ez;
    if (o.nobox) { h = huelle(s, akz, 'wp-' + m, { nobox: true }); ex.farbe = h.farbeAkzent; ex.linieUnten = { breite: 1, farbe: h.farbeAkzent, stil: 'voll', abstand: 0 }; ex.kasten = 'wp-' + m; ex.innen = 3; ex.ecken = 0; ex.ausrichtung = 'rechts'; delete ex.einzugLinks; delete ex.einzugRechts; }
    if (o.sym) { ex.symbol = s.icon === 'an' ? o.sym : null; ex.symbolFarbe = o.nobox ? h.farbeAkzent : (h.textFarbe || '#2A1A10'); }
    return [par(m, 'pille', 'Pille', h, ex, html)];
  }
  reg({
    id: 'weiter', name: 'Weiter-Pille', gruppe: 'Kästen: Auftrag', beschreibung: 'Hinweis auf die nächste Seite oder die Lösung',
    standard: { akzent: 'wissen', fuellung: 'voll' },
    v: [['A Original (voll, rechts)', 'rechts', { stil: 'A', fuellung: 'voll', akzent: 'wissen' }], ['A Original hell (creme, links)', 'links', { stil: 'A', fuellung: 'hell', akzent: 'wissen' }],
      ['B Original (rostbraun, rechts)', 'rechts', { stil: 'B', fuellung: 'voll', akzent: 'chip', l: 'B' }], ['B Original weich (rosa, mit Haken)', 'haken', { stil: 'B', fuellung: 'hell', akzent: 'chip' }],
      ['C (eckig, Rand)', 'c', { stil: 'C', fuellung: 'rand', form: 'eckig', akzent: 'auftrag' }], ['Nur umrandet', 'rand', { stil: 'A', fuellung: 'rand', akzent: 'wissen' }],
      ['Pfeil im Kreis', 'kreis', { stil: 'B', fuellung: 'voll', akzent: 'auftrag', form: 'pille' }], ['Textlink mit Linie', 'link', { stil: 'C', fuellung: 'balken', akzent: 'wissen' }]]
  }, {
    rechts: function (s) { return pille('rechts', s, s.akzent, s.l === 'B' ? 'Weiter mit Wissen W2, S. 30' : 'Weiter mit Wissen W2, S. 35', { rechts: true, sym: 'pfeil-rechts' }); },
    links: function (s) { return pille('links', s, s.akzent, 'Weiter auf der nächsten Seite (Seite 38)', { breite: true, sym: 'pfeil-rechts' }); },
    haken: function (s) { return pille('haken', s, s.akzent, 'Lösung: Anhang, S. <b>54</b>', { sym: 'haken' }); },
    c: function (s) { return pille('c', s, s.akzent, 'Weiter auf Seite 11', { rechts: true, sym: 'pfeil-rechts' }); },
    rand: function (s) { return pille('rand', s, s.akzent, 'Weiter mit Auftrag A2, S. 6', { sym: 'pfeil-rechts' }); },
    kreis: function (s) { return pille('kreis', s, s.akzent, 'Weiter mit Auftrag A2  ➜', { rechts: true }); },
    link: function (s) { return pille('link', s, s.akzent, 'Weiter auf der nächsten Seite', { nobox: true, sym: 'pfeil-rechts' }); }
  }, 'rechts');
  /* ===================================================================================================================
     Ersatz für den alten, festen Kasten (59-kasten-daten.js): sechs weitere Bauteile, voll bearbeitbar
     (Quelle, Kopfzeile-Kasten, Agenda, Kette, Liste, Reflexion). Gleiche Bauweise wie oben.
     =================================================================================================================== */
  function sf(s, h) { return s.fuellung === 'voll' ? h.textFarbe : V.farbe(s, s.akzent); }   /* Symbolfarbe auf der Kastenfläche */
  function wiederhole(t, n) { var r = '', i; for (i = 0; i < n; i++) r += t; return r; }
  function raum(s, n) { return sz(kl(s) ? 8 : 10, NB + wiederhole('<br>' + NB, n || 3)); }   /* leerer Schreibraum in einer Zelle */
  function listPar(m, s, h, items, art, extra, r) {
    return items.map(function (t, i) {
      var p = par(m, (r || 'punkt') + (i === items.length - 1 ? '-ende' : ''), 'Listenpunkt', h, Object.assign({ groesse: kl(s) ? 10 : 11, danach: i === items.length - 1 ? 8 : 2 }, extra || {}), t);
      p.absatz.liste = { art: art, ebene: 0 }; return p;
    });
  }
  /* Kopf-/Körper-Hüllen für Zweiteiler (Kopfband + Inhalt): Füllung bestimmt beide Teile */
  function paar(s, akz, key) {
    var m = s.fuellung, km = m === 'voll' ? 'voll' : m === 'hell' ? 'hell' : m === 'rand' ? 'rand' : 'balken', bm = m === 'voll' ? 'hell' : m === 'balken' ? 'balken' : 'rand';
    var k = huelle(s, akz, key + '-k', { mode: km }), b = huelle(s, akz, key + '-b', { mode: bm });
    if (m === 'voll') b.flaeche = s.stil === 'C' ? V.palette(s.stil).flaeche : V.palette(s.stil).creme;
    return { k: k, b: b };
  }

  /* ===== 15 Quelle ===== */
  var QU = 'Careum HKB C, S. 49 bis 53';
  function qh(s, key, o) {
    if (s.fuellung === 'balken') { var n = huelle(s, s.akzent, key, { nobox: true }); n.zusatz = { linieOben: { breite: 0.75, farbe: V.palette(s.stil).linie, stil: 'voll', abstand: 3 } }; return n; }
    var h = huelle(s, s.akzent, key, o); h.innen = kl(s) ? 3 : 5; return h;
  }
  function qPar(m, s, h, html, extra, r) {
    var pal = V.palette(s.stil), voll = s.fuellung === 'voll';
    return par(m, r || 'text', 'Quelle', h, Object.assign({ groesse: kl(s) ? 7.5 : 8.5, kursiv: true, farbe: voll ? h.textFarbe : V.mischen(pal.text, '#FFFFFF', 0.3),
      symbol: s.icon === 'an' ? 'bibliothek' : null, symbolFarbe: sf(s, h), danach: 8 }, h.zusatz || {}, extra || {}), html);
  }
  reg({
    id: 'quelle', name: 'Quelle', gruppe: 'Kästen: Wissen', beschreibung: 'Quellenangabe, kursiv und klein mit Symbol; Literaturhinweis',
    standard: { akzent: 'wissen', fuellung: 'balken' },
    v: [['A Original (Quellenzeile, kursiv)', 'zeile', { stil: 'A', fuellung: 'balken', akzent: 'auftrag' }], ['B Original (Quellenkasten)', 'kasten', { stil: 'B', fuellung: 'hell', akzent: 'chip' }],
      ['C Original (rechtsbündig, eckig)', 'rechts', { stil: 'C', fuellung: 'balken', form: 'eckig', akzent: 'wissen' }], ['Quelle in Klammern im Text', 'klammer', { fuellung: 'balken', akzent: 'auftrag' }],
      ['Literaturhinweis mit Punktliste', 'literatur', { fuellung: 'rand', akzent: 'wissen' }], ['Kürzel-Etikett vor dem Titel', 'kuerzel', { fuellung: 'voll', akzent: 'auftrag' }],
      ['Quellenzeile gefüllt, kompakt', 'zeile', { fuellung: 'voll', akzent: 'auftrag', groesse: 'kompakt' }]]
  }, {
    zeile: function (s) { return [qPar('zeile', s, qh(s, 'qu-z'), 'Quellen: ' + QU)]; },
    rechts: function (s) { var h = qh(s, 'qu-r'); return [qPar('rechts', s, h, 'Quelle: Careum HKB C, S. 52', { ausrichtung: 'rechts', farbe: s.fuellung === 'voll' ? h.textFarbe : V.farbe(s, s.akzent) })]; },
    klammer: function (s) {
      var h = qh(s, 'qu-k');
      return [par('klammer', 'text', 'Text mit Quelle', h, { groesse: kl(s) ? 10 : 11, farbe: s.fuellung === 'voll' ? h.textFarbe : V.palette(s.stil).text, danach: 8 },
        'Eine Entscheidung ist erst echt, wenn die Folgen offen sind (<b>Careum HKB C</b>, S. 49) und mehrere Wege bleiben (<b>HT HEP 2</b>, S. 12).')];
    },
    kasten: function (s) {
      var h = huelle(s, s.akzent, 'qu-ka');
      return [etikett('kasten', h, s, 'Quellen', 'bibliothek'), qPar('kasten', s, h, 'Careum HKB C, S. 49 bis 53', null, 'z1'), qPar('kasten', s, h, 'HT HEP 2, S. 12 bis 15; EuE 1, S. 4', { symbol: null }, 'z2')];
    },
    literatur: function (s) {
      var h = qh(s, 'qu-l', { mode: s.fuellung });
      var kopf = par('literatur', 'kopf', 'Quelle', h, { groesse: kl(s) ? 9 : 10.5, fett: true, farbe: s.fuellung === 'voll' ? h.textFarbe : V.palette(s.stil).text, symbol: s.icon === 'an' ? 'bibliothek' : null, symbolFarbe: sf(s, h), danach: 1, davor: 0 }, 'Careum Verlag, Band HKB C (2021):');
      return [kopf].concat(listPar('literatur', s, h, ['S. 49 bis 53', 'S. 61 und 62'], 'punkt', { groesse: kl(s) ? 8.5 : 9.5, farbe: s.fuellung === 'voll' ? h.textFarbe : V.palette(s.stil).text }));
    },
    kuerzel: function (s) {
      var a = zl(s, s.akzent, { mode: s.fuellung === 'rand' ? 'rand' : 'voll', ausr: 'mitte', fett: true, linie: 0 }), b = zl(s, s.akzent, { mode: s.fuellung === 'voll' ? 'hell' : s.fuellung === 'hell' ? 'rand' : s.fuellung });
      var z1 = [z(ET(s, 'HKB C'), a), leer(), z(T(s, '<b>Entscheiden in der Betreuung</b><br>S. 49 bis 53'), b)];
      var z2 = [z(ET(s, 'HT HEP 2'), a), leer(), z(T(s, '<b>Begleiten statt Führen</b><br>S. 12 bis 15'), b)];
      return [tabelle('kuerzel', 'tab', [0.45, 0.05, 2], [z1, leerZeile(3), z2], tabAbw(s, { nurWaagrecht: false }))];
    }
  }, 'zeile');

  /* ===== 16 Kopfzeile-Kasten ===== */
  var KKT = ['Die Bezugsperson klärt die Situation.', 'Sie zeigt mögliche Wege auf.', 'Die Person entscheidet selbst.'];
  function kfarben(s, f) {
    var pal = V.palette(s.stil), m = s.fuellung;
    var fl = m === 'voll' ? f : m === 'hell' ? (s.stil === 'C' ? pal.flaeche : V.mischen(f, '#FFFFFF', 0.8)) : '#FFFFFF';
    return { fl: fl, tx: m === 'voll' ? V.aufFlaeche(f) : pal.text };
  }
  reg({
    id: 'kopfkasten', name: 'Kopfzeile-Kasten', gruppe: 'Kästen: Wissen', beschreibung: 'Kasten mit Kopfband und Inhalt',
    standard: { akzent: 'auftrag', fuellung: 'voll' },
    v: [['A Original (Tabelle, Kopf dunkel)', 'tab', { stil: 'A', fuellung: 'voll', akzent: 'auftrag' }], ['B Original (Kopfband, Inhalt rosa)', 'band', { stil: 'B', fuellung: 'voll', akzent: 'chip' }],
      ['C Original (eckig, Kopf beige)', 'tab', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'einstieg' }], ['Drei Spalten mit Kopfband', 'drei', { fuellung: 'voll', akzent: 'wissen' }],
      ['Reiter über dem Kasten', 'reiter', { fuellung: 'voll', akzent: 'auftrag' }], ['Kopf mit Überzeile', 'zweizeilig', { fuellung: 'hell', akzent: 'wissen' }], ['Nur umrandet', 'band', { fuellung: 'rand', akzent: 'wissen' }]]
  }, {
    tab: function (s) {
      var f = V.farbe(s, s.akzent), pal = V.palette(s.stil), c = kfarben(s, f);
      var body = zl(s, s.akzent, { mode: s.fuellung === 'voll' ? 'hell' : 'rand', senkrecht: 'oben', fuellung: s.fuellung === 'voll' ? (s.stil === 'C' ? pal.flaeche : pal.creme) : null });
      return [tabelle('tab', 'tab', [1], [[z(gl(s, '▣') + T(s, '<b>Kopfzeile des Kastens</b>'), { fett: true })], [z(T(s, KKT.join('<br>')), body)]],
        { linie: f, linienbreite: 0.75, kopf: c.fl, kopfFuellung: c.fl, kopfText: c.tx, nurWaagrecht: s.fuellung === 'balken' }, 1)];
    },
    band: function (s) {
      var p = paar(s, s.akzent, 'kk');
      return [par('band', 'kopf', 'Kopfzeile', p.k, { groesse: kl(s) ? 10 : 11.5, fett: true, farbe: p.k.textFarbe, symbol: s.icon === 'an' ? 'seite' : null, symbolFarbe: sf(s, p.k), danach: 0 }, 'Kopfzeile des Kastens'),
        text('band', p.b, s, KKT.join('<br>'), { danach: 8 }, 'inhalt')];
    },
    drei: function (s) {
      var f = V.farbe(s, s.akzent), c = kfarben(s, f), a = zl(s, s.akzent, { mode: s.fuellung === 'voll' ? 'hell' : 'rand', senkrecht: 'oben' });
      var kz = ['Wer', 'Was', 'Bis wann'];
      return [tabelle('drei', 'tab', [1, 1.6, 0.8], [kz.map(function (t) { return z(T(s, '<b>' + t + '</b>'), {}); }),
        [z(T(s, 'Bezugsperson'), a), z(T(s, 'Situation klären und Wege aufzeigen'), a), z(T(s, 'Mittwoch'), a)], [z(T(s, 'Klientin'), a), z(T(s, 'Entscheidung treffen'), a), z(T(s, 'Freitag'), a)]],
        { linie: f, linienbreite: 0.75, kopf: c.fl, kopfFuellung: c.fl, kopfText: c.tx }, 1)];
    },
    reiter: function (s) {
      var p = paar(s, s.akzent, 'kr');
      p.k.ecken = V.ecken(s, true);
      return [par('reiter', 'reiter', 'Reiter', p.k, { groesse: kl(s) ? 8 : 9, fett: true, farbe: p.k.textFarbe, einzugRechts: 105, innen: 3, davor: 0, danach: 0, symbol: s.icon === 'an' ? 'seite' : null, symbolFarbe: sf(s, p.k) }, 'Kopfzeile'),
        par('reiter', 'inhalt', 'Inhalt', p.b, { groesse: kl(s) ? 10 : 11, danach: 8 }, KKT.join('<br>'))];
    },
    zweizeilig: function (s) {
      var p = paar(s, s.akzent, 'kz');
      return [par('zweizeilig', 'ueber', 'Überzeile', p.k, { groesse: kl(s) ? 7 : 8, fett: true, versal: 'gross', laufweite: 1.2, farbe: s.fuellung === 'voll' ? p.k.textFarbe : V.farbe(s, s.akzent), danach: 0 }, 'Wissen W2'),
        par('zweizeilig', 'titel', 'Kopfzeile', p.k, { groesse: kl(s) ? 11 : 13, fett: true, farbe: p.k.textFarbe, symbol: s.icon === 'an' ? 'marke' : null, symbolFarbe: sf(s, p.k), danach: 0, davor: 0 }, 'Was Entscheidungen ausmacht'),
        text('zweizeilig', p.b, s, KKT.join('<br>'), { danach: 8 }, 'inhalt')];
    }
  }, 'tab');

  /* ===== 17 Agenda ===== */
  var AG = [['09:00', 'Begrüssung und Einstieg', 'Ankommen, Ziele klären'], ['09:20', 'Input: Moderation', 'Wissen W1'], ['10:15', 'Pause', ''], ['10:30', 'Gruppenarbeit', 'Steckbrief erstellen'], ['11:30', 'Fazit und Ausblick', 'Lerncheck']];
  function agTitel(s, x) { return T(s, '<b>' + x[1] + '</b>' + (x[2] ? '<br>' + x[2] : '')); }
  reg({
    id: 'agenda', name: 'Agenda', gruppe: 'Kästen: Auftrag', beschreibung: 'Ablauf mit Zeit und Titel je Zeile',
    standard: { akzent: 'wissen', fuellung: 'hell' },
    v: [['A Original (Zeit links, Haarlinien)', 'liste', { stil: 'A', fuellung: 'balken', akzent: 'wissen' }], ['B Original (Kopfzeile Zeit / Thema / Form)', 'kopf', { stil: 'B', fuellung: 'voll', akzent: 'auftrag' }],
      ['C Original (eckig, Zeit gefüllt)', 'liste', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'auftrag' }], ['Zeit als Etikett, Zeilen als Karten', 'chips', { fuellung: 'voll', akzent: 'wissen' }],
      ['Zeitstrahl (3 Stationen)', 'strahl', { fuellung: 'balken', akzent: 'wissen' }], ['Eine Zeile pro Absatz', 'zeilen', { fuellung: 'hell', akzent: 'wissen' }]]
  }, {
    liste: function (s) {
      var pal = V.palette(s.stil), f = V.farbe(s, s.akzent);
      var zt = s.fuellung === 'balken' ? { farbe: f, fett: true, ausrichtung: 'links', senkrecht: 'oben' } : zl(s, s.akzent, { ausr: 'mitte', fett: true, senkrecht: 'oben' });
      return [tabelle('liste', 'tab', [0.4, 2], AG.map(function (x) { return [z(T(s, '<b>' + x[0] + '</b>'), zt), z(agTitel(s, x), { senkrecht: 'oben' })]; }),
        { linie: pal.linie, linienbreite: 0.75, nurWaagrecht: true })];
    },
    kopf: function (s) {
      var f = V.farbe(s, s.akzent), c = kfarben(s, f), pal = V.palette(s.stil);
      var zeilen = [['<b>Zeit</b>', '<b>Thema</b>', '<b>Form</b>']].concat(AG.map(function (x) { return [x[0], x[1], x[2] || '–']; }));
      return [tabelle('kopf', 'tab', [0.45, 1.6, 1], zeilen.map(function (r, i) { return r.map(function (t, j) { return z(T(s, i && j === 0 ? '<b>' + t + '</b>' : t), i && j === 0 ? { farbe: f } : {}); }); }),
        { linie: pal.linie, linienbreite: 0.75, nurWaagrecht: true, kopf: c.fl, kopfFuellung: c.fl, kopfText: c.tx }, 1)];
    },
    chips: function (s) {
      var a = zl(s, s.akzent, { mode: s.fuellung === 'rand' ? 'rand' : 'voll', ausr: 'mitte', fett: true, linie: 0 }), b = zl(s, s.akzent, { mode: s.fuellung === 'voll' ? 'hell' : s.fuellung === 'hell' ? 'rand' : s.fuellung });
      var zeilen = [];
      AG.slice(0, 4).forEach(function (x, i) { if (i) zeilen.push(leerZeile(3)); zeilen.push([z(T(s, '<b>' + x[0] + '</b>'), a), leer(), z(agTitel(s, x), b)]); });
      return [tabelle('chips', 'tab', [0.4, 0.05, 2], zeilen, tabAbw(s, { nurWaagrecht: false }))];
    },
    strahl: function (s) {
      var f = V.farbe(s, s.akzent), pal = V.palette(s.stil), d = AG.slice(0, 3), l = '<span data-fmt="1" style="color:' + f + '">';
      var punkt = function (i) { return z(sz(kl(s) ? 11 : 13, l + (i === 2 ? '●' : '○') + wiederhole('─', 9) + '</span>'), { senkrecht: 'unten', innenV: 0.4 }); };
      return [tabelle('strahl', 'tab', [1, 1, 1], [d.map(function (x, i) { return punkt(i); }), d.map(function (x) { return z(T(s, '<b>' + x[0] + '</b>'), s.fuellung === 'balken' ? { farbe: f, innenV: 0.4 } : zl(s, s.akzent, { ausr: 'mitte', fett: true })); }),
        d.map(function (x, i) { return z(T(s, '<b>' + x[1] + '</b><br>' + x[2]), { senkrecht: 'oben', farbe: i === 2 ? f : pal.text }); })], tabAbw(s, { nurWaagrecht: false }))];
    },
    zeilen: function (s) {
      var h = huelle(s, s.akzent, 'ag-z');
      return [etikett('zeilen', h, s, 'Agenda', 'uhr')].concat(AG.map(function (x, i) {
        return par('zeilen', 'zeile', 'Agenda-Zeile', h, { groesse: kl(s) ? 10 : 11, farbe: h.textFarbe, danach: i === AG.length - 1 ? 8 : 2 }, '<b>' + x[0] + '</b>  ' + x[1]);
      }));
    }
  }, 'liste');

  /* ===== 18 Kette (Prozesskette mit Pfeilen) ===== */
  var KE3 = [['Situation klären', 'Was ist passiert?'], ['Möglichkeiten sammeln', 'Welche Wege gibt es?'], ['Entscheiden', 'Wer entscheidet wie?']];
  var KE4 = [['Wer ist betroffen?', 'Personen nennen'], ['Was ist das Ziel?', 'Wunsch klären'], ['Welche Wege gibt es?', 'Optionen sammeln'], ['Was folgt daraus?', 'Folgen abwägen']];
  var KE6 = [['Ankommen', 'Stimmung'], ['Ziel', 'Auftrag klären'], ['Sammeln', 'Ideen'], ['Ordnen', 'Gruppieren'], ['Bewerten', 'Punkte'], ['Abschluss', 'Ergebnis']];
  function pfeil(s, sym) { return z(sz(kl(s) ? 12 : 16, '<b>' + (sym || '➜') + '</b>'), { farbe: V.farbe(s, 'wissen'), ausrichtung: 'mitte', senkrecht: 'mitte', innenH: 0.4, linienbreite: 0 }); }
  function kkarte(s, x, i, num, liste) {
    var t = (num ? NUM[i] + ' ' : '') + '<b>' + x[0] + '</b>' + (liste ? '<br>• ' + x[1] + '<br>• …' : '<br>' + x[1]);
    return z(T(s, t), zl(s, s.akzent, { senkrecht: 'oben' }));
  }
  function kettenzeile(s, items, num, liste, sym) { var r = []; items.forEach(function (x, i) { if (i) r.push(pfeil(s, sym)); r.push(kkarte(s, x, i, num, liste)); }); return r; }
  function kettenSpalten(n) { var c = [], i; for (i = 0; i < n; i++) { if (i) c.push(0.22); c.push(1); } return c; }
  reg({
    id: 'kette', name: 'Kette', gruppe: 'Kästen: Auftrag', beschreibung: 'Prozesskette: Schritte mit Pfeilen dazwischen',
    standard: { akzent: 'naechstes', fuellung: 'rand' },
    v: [['A Original (3 Schritte, Nummern, Pfeil)', 'quer', { stil: 'A', fuellung: 'rand', akzent: 'naechstes', t: '3' }], ['B Original (3 Fragen mit Aufzählung)', 'quer', { stil: 'B', fuellung: 'rand', akzent: 'chip', t: 'f' }],
      ['C Original (4-Fragen-Kette, eckig)', 'quer', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'auftrag', t: '4' }], ['Senkrecht mit Pfeilen nach unten', 'hoch', { fuellung: 'hell', akzent: 'wissen' }],
      ['Sechs Phasen in zwei Reihen', 'phasen', { fuellung: 'voll', akzent: 'auftrag' }], ['Eine Zeile mit Pfeilen', 'zeile', { fuellung: 'hell', akzent: 'wissen' }]]
  }, {
    quer: function (s) {
      var d = s.t === '4' ? KE4 : KE3;
      return [tabelle('quer', 'tab', kettenSpalten(d.length), [kettenzeile(s, d, s.t === '3', s.t === 'f')], tabAbw(s, { nurWaagrecht: false }))];
    },
    hoch: function (s) {
      var zeilen = [];
      KE3.forEach(function (x, i) { if (i) zeilen.push([pfeil(s, '↓')]); zeilen.push([kkarte(s, x, i, true, false)]); });
      return [tabelle('hoch', 'tab', [1], zeilen, tabAbw(s, { nurWaagrecht: false }))];
    },
    phasen: function (s) {
      var a = KE6.slice(0, 3), b = KE6.slice(3);
      var r1 = kettenzeile(s, a, false, false), r2 = kettenzeile(s, b, false, false);
      var k = function (r, off) { return r.map(function (c, j) { if (j % 2) return c; var i = off + j / 2; return z(T(s, '<b>' + (i + 1) + ' ' + KE6[i][0] + '</b><br>' + KE6[i][1]), zl(s, s.akzent, { senkrecht: 'oben' })); }); };
      return [tabelle('phasen', 'tab', kettenSpalten(3), [k(r1, 0), leerZeile(5), k(r2, 3)], tabAbw(s, { nurWaagrecht: false }))];
    },
    zeile: function (s) {
      var h = huelle(s, s.akzent, 'ke-z', { gross: true });
      return [par('zeile', 'text', 'Kette', h, { groesse: kl(s) ? 10 : 11, fett: true, ausrichtung: 'mitte', farbe: h.textFarbe, symbol: s.icon === 'an' ? 'pfeil-rechts' : null, symbolFarbe: sf(s, h), danach: 8 },
        'Situation klären  ➜  Möglichkeiten sammeln  ➜  Entscheiden')];
    }
  }, 'quer');

  /* ===== 19 Liste (Kasten mit Aufzählung, echte Listen-Absätze) ===== */
  var LI = ['Die Person wird gefragt.', 'Mehrere Möglichkeiten stehen offen.', 'Die Folgen sind nicht bekannt.'];
  reg({
    id: 'liste', name: 'Liste', gruppe: 'Kästen: Wissen', beschreibung: 'Kasten mit Aufzählung oder Nummern (echte Listen)',
    standard: { akzent: 'wissen', fuellung: 'hell' },
    v: [['A Original (Punkte, Etikett)', 'etikett', { stil: 'A', fuellung: 'hell', akzent: 'wissen', t: 'p' }], ['B Original (Nummern, Etikett)', 'etikett', { stil: 'B', fuellung: 'hell', akzent: 'chip', t: 'n' }],
      ['C Original (eckig, umrandet)', 'etikett', { stil: 'C', fuellung: 'rand', form: 'eckig', akzent: 'auftrag', t: 'p' }], ['Kopfband mit Punkten', 'band', { fuellung: 'voll', akzent: 'auftrag', t: 'p' }],
      ['Kopfband mit Nummern, umrandet', 'band', { fuellung: 'rand', akzent: 'wissen', t: 'n' }], ['Ohne Titel, Linie links', 'ohne', { fuellung: 'balken', akzent: 'auftrag', t: 'p' }], ['Gefüllt mit Nummern', 'etikett', { fuellung: 'voll', akzent: 'wissen', t: 'n' }]]
  }, {
    etikett: function (s) {
      var h = huelle(s, s.akzent, 'li-e'), art = s.t === 'n' ? 'nummer' : 'punkt';
      return [etikett('etikett', h, s, s.t === 'n' ? 'Reihenfolge' : 'Merkmale', s.t === 'n' ? 'liste-nummer' : 'liste-punkt', 'titel')].concat(listPar('etikett', s, h, LI, art));
    },
    band: function (s) {
      var p = paar(s, s.akzent, 'li-b'), art = s.t === 'n' ? 'nummer' : 'punkt';
      return [par('band', 'kopf', 'Titel', p.k, { groesse: kl(s) ? 10 : 11.5, fett: true, farbe: p.k.textFarbe, symbol: s.icon === 'an' ? (art === 'nummer' ? 'liste-nummer' : 'liste-punkt') : null, symbolFarbe: sf(s, p.k), danach: 0 }, 'Was eine echte Entscheidung ausmacht')]
        .concat(listPar('band', s, p.b, LI, art));
    },
    ohne: function (s) { var h = huelle(s, s.akzent, 'li-o'); return listPar('ohne', s, h, LI, s.t === 'n' ? 'nummer' : 'punkt'); }
  }, 'etikett');

  /* ===== 20 Reflexion (Fragen mit Schreibraum / Notizlinien) ===== */
  var RF = ['Was nehme ich aus dieser Seite mit?', 'Wo habe ich in meiner Arbeit eine ähnliche Situation erlebt?'];
  var RK = ['Wichtigste Erkenntnisse', 'Das möchte ich vertiefen', 'Offene Fragen'];
  function frage(m, s, h, html, r) { return text(m, h, s, html, { fett: true, groesse: kl(s) ? 10 : 11, danach: 6 }, r || 'frage'); }
  /* Karten nebeneinander: Kopfzelle je Füllung, darunter weisser Schreibraum mit Rand */
  function kartenReihe(m, s, karten) {
    var kopf = [], leib = [], f = V.farbe(s, s.akzent), cols = [];
    karten.forEach(function (k, i) {
      if (i) { kopf.push(leer()); leib.push(leer()); cols.push(GAP); }
      cols.push(1);
      kopf.push(z(T(s, k[0]), zl(s, s.akzent, { senkrecht: 'oben' })));
      leib.push(z(raum(s, k[1]), { fuellung: '#FFFFFF', linie: f, linienbreite: 1, senkrecht: 'oben' }));
    });
    return tabelle(m, 'tab', cols, [kopf, leib], tabAbw(s, { nurWaagrecht: false }));
  }
  reg({
    id: 'reflexion', name: 'Reflexion', gruppe: 'Kästen: Auftrag', beschreibung: 'Reflexionsfragen mit Schreibraum und Notizlinien',
    standard: { akzent: 'wissen', fuellung: 'hell' },
    v: [['A Original (drei Notizfelder)', 'karten3', { stil: 'A', fuellung: 'rand', akzent: 'naechstes' }], ['B Original (Frage mit Schreibfeld)', 'feld', { stil: 'B', fuellung: 'balken', akzent: 'chip' }],
      ['C Original (Raster, Kopf beige, eckig)', 'raster', { stil: 'C', fuellung: 'hell', form: 'eckig', akzent: 'einstieg' }], ['Frage mit Notizlinien', 'linien', { stil: 'C', fuellung: 'balken', akzent: 'auftrag' }],
      ['Nummerierte Fragen mit Raum', 'nummeriert', { stil: 'C', fuellung: 'voll', form: 'eckig', akzent: 'auftrag' }], ['Rückmeldekarten (Stern, Stern, Wunsch)', 'rueck', { stil: 'A', fuellung: 'rand', akzent: 'wissen' }]]
  }, {
    karten3: function (s) { return [kartenReihe('karten3', s, RK.map(function (x) { return ['<b>' + x + '</b>', 5]; }))]; },
    feld: function (s) {
      var h = huelle(s, s.akzent, 'rf-f'), f = V.farbe(s, s.akzent);
      return [etikett('feld', h, s, 'Reflexion', 'stimmung', 'etikett'), frage('feld', s, h, RF[0]),
        tabelle('feld', 'tab', [1], [[z(raum(s, 4), { fuellung: '#FFFFFF', linie: f, linienbreite: 0.75, senkrecht: 'oben' })]], tabAbw(s, { nurWaagrecht: false }))];
    },
    raster: function (s) {
      var f = V.farbe(s, s.akzent), c = kfarben(s, f);
      return [tabelle('raster', 'tab', [1, 1, 1], [RK.map(function (t) { return z(T(s, '<b>' + t + '</b>'), {}); }), RK.map(function () { return z(raum(s, 6), { fuellung: '#FFFFFF', senkrecht: 'oben' }); })],
        { linie: f, linienbreite: 0.75, kopf: c.fl, kopfFuellung: c.fl, kopfText: V.palette(s.stil).text }, 1)];
    },
    linien: function (s) {
      var h = huelle(s, s.akzent, 'rf-l'), pal = V.palette(s.stil), zeilen = [], i;
      for (i = 0; i < 6; i++) zeilen.push([z(sz(kl(s) ? 11 : 14, NB), {})]);
      return [frage('linien', s, h, RF[0] + '<br>' + RF[1], 'frage'), tabelle('linien', 'tab', [1], zeilen, { linie: pal.linie, linienbreite: 1, nurWaagrecht: true })];
    },
    nummeriert: function (s) {
      var a = zl(s, s.akzent, { ausr: 'mitte', fett: true, senkrecht: 'oben' }), b = zl(s, s.akzent, { mode: 'rand', senkrecht: 'oben' }), zeilen = [];
      RF.concat(['Was möchte ich ausprobieren?']).forEach(function (t, i) { if (i) zeilen.push(leerZeile(3)); zeilen.push([z(T(s, '<b>' + (i + 1) + '</b>'), a), leer(), z(T(s, t + '<br>' + raum(s, 2)), b)]); });
      return [tabelle('nummeriert', 'tab', [0.12, 0.03, 1.9], zeilen, tabAbw(s, { nurWaagrecht: false }))];
    },
    rueck: function (s) { return [kartenReihe('rueck', s, [['<b><i>★ Stern 1</i></b><br><i>Ich habe wahrgenommen …</i>', 4], ['<b><i>★ Stern 2</i></b><br><i>Ich habe wahrgenommen …</i>', 4], ['<b><i>➜ Wunsch</i></b><br><i>Ich wünsche mir …</i>', 4]])]; }
  }, 'karten3');
})();
