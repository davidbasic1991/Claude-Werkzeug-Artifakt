/* == 17i-bs-lernpfad.js: Bausteine «Lernpfad» (Katalog B2) für LW.varianten (17g-varianten.js). ==
   Muster: scratchpad dossier-plan/b2.html. Bauteile: Lernpfad-Leiste, Wegweiser-Karten, Kopfbänder (7 Typen), Kompetenz-Balken,
   Teil-Übersichtskarte, Teil-Auftakt. Alles nur Absätze (Formatvorlage) und Tabellen OHNE verbundene Zellen; jeder Text ist normaler Text.
   Zusätzliche Schlüssel in s (z. B. s.layout) steuern die Bauform einer Variante; sie bleiben beim Umschalten erhalten. == */
(function () {
  'use strict';
  var LW = window.LW, V = LW.varianten;
  if (!V) return;
  var GR = 'Lernpfad', W = '#FFFFFF';

  function P(s) { return V.palette(s.stil); }
  function ak(s) { return V.farbe(s, s.akzent); }
  function K(s) { return s.groesse === 'kompakt'; }
  function mix(a, b, t) { return V.mischen(a, b, t); }
  function auf(f) { return V.aufFlaeche(f); }
  function dunkel(f) { return auf(f) === W; }
  function span(html, hex, pt) { return '<span data-fmt="1" style="' + (pt ? 'font-size:' + pt + 'pt;' : '') + 'color:' + hex + '">' + html + '</span>'; }
  function Z(html, abw) { var c = { html: html == null ? '' : html }; if (abw) c.abw = abw; return c; }
  function L(b, f) { return { breite: b, farbe: f, stil: 'voll', abstand: 0 }; }
  function tabelle(rolle, name, spalten, zeilen, abw) { return { rolle: rolle, name: name, tabelle: { kopfzeilen: 0, spalten: spalten, abw: abw, zeilen: zeilen } }; }
  function absatz(rolle, name, html, vorlage) { return { rolle: rolle, name: name, absatz: { html: html, vorlage: vorlage } }; }
  function mitte(fl, tx, fett, extra) {
    var a = { fuellung: fl, farbe: tx, fett: !!fett, ausrichtung: 'mitte', senkrecht: 'mitte' };
    Object.keys(extra || {}).forEach(function (k) { a[k] = extra[k]; }); return a;
  }
  function links(fl, tx, fett, extra) { var a = mitte(fl, tx, fett, extra); a.ausrichtung = 'links'; return a; }
  function tabAbw(s, linie, breite, extra) {
    var a = { linie: linie, linienbreite: breite, innenV: K(s) ? 0.8 : 1.5, innenH: 2 };
    Object.keys(extra || {}).forEach(function (k) { a[k] = extra[k]; }); return a;
  }
  /* Rand-/Lückenlinie je Füllung: voll/hell/balken = weisse Lücke, rand = Linie in Farbe */
  function luecke(s, f) { return s.fuellung === 'rand' ? tabAbw(s, mix(f, W, 0.35), 1) : tabAbw(s, W, 2.5); }
  function kg(s, a, b) { return K(s) ? b : a; }
  function sets(o, lst) { return lst.map(function (v) { return { name: v[0], s: v[1] }; }); }

  /* ============ 1. Lernpfad-Leiste ============ */
  var ST_A = [['E', 'Einstieg', 'S. 31'], ['A1', 'Steckbrief', 'S. 37'], ['A2', 'Überblick', 'S. 43'], ['A3', 'Methode wählen', 'S. 47'], ['S', 'Ergebnissicherung', 'S. 49'], ['✓', 'Lerncheck', 'S. 50']];
  var ST_B = [['E', 'Einstieg', 'S. 27'], ['A1', 'Mythen', 'S. 28'], ['A2', 'Expert:innen-puzzle', 'S. 33'], ['S', 'Ergebnissicherung', 'S. 46'], ['✓', 'Lerncheck', 'S. 48']];
  function zust(i, akt) { return i < akt ? 'erledigt' : i === akt ? 'aktuell' : i === akt + 1 ? 'naechstes' : 'offen'; }
  function lpMarke(s, st, z, i) {
    if (s.icon === 'aus') return st[0];
    return z === 'erledigt' ? '✓' : z === 'aktuell' ? '●' : '○';
  }
  function lpFarben(s, z, zeile, dk) {
    var p = P(s), a = ak(s), du = p.auftrag, gr = p.erledigt, F = s.fuellung, fl, tx;
    if (dk) {
      if (zeile === 0) {
        if (z === 'erledigt') return { fl: mix(du, W, 0.25), tx: W };
        if (z === 'aktuell') return { fl: a, tx: auf(a) };
        if (z === 'naechstes') return { fl: W, tx: du };
        return { fl: mix(du, W, 0.12), tx: mix(du, W, 0.55) };
      }
      return { fl: du, tx: z === 'offen' ? mix(du, W, 0.55) : z === 'aktuell' ? mix(a, W, 0.3) : W };
    }
    if (F === 'voll') { fl = { erledigt: gr, aktuell: a, naechstes: p.naechstes, offen: p.spaeter }[z]; return { fl: fl, tx: auf(fl) }; }
    if (F === 'rand') {
      if (zeile === 0) {
        if (z === 'erledigt') return { fl: du, tx: W };
        if (z === 'aktuell') return { fl: a, tx: auf(a) };
        return { fl: W, tx: z === 'offen' ? gr : du };
      }
      return { fl: z === 'aktuell' ? mix(a, W, 0.85) : W, tx: z === 'offen' ? gr : p.text };
    }
    if (zeile === 0) {   // hell, balken
      if (z === 'erledigt') return { fl: du, tx: W };
      if (z === 'aktuell') return { fl: a, tx: auf(a) };
      if (z === 'naechstes') return { fl: mix(a, W, 0.75), tx: du };
      return { fl: p.flaeche, tx: gr };
    }
    return { fl: F === 'balken' ? '' : p.creme, tx: z === 'offen' ? gr : z === 'aktuell' ? a : p.text };
  }
  function lpLabel(s, dk, html) {
    var p = P(s), a = ak(s), fl = dk ? a : s.fuellung === 'rand' ? p.creme : p.auftrag;
    return Z(html, mitte(fl, auf(fl), true));
  }
  function lpWort(z) { return z === 'aktuell' ? '<br><b>Sie sind hier</b>' : z === 'naechstes' ? '<br><b>als Nächstes</b>' : ''; }
  function leisteBau(s) {
    var B = s.layout === 'b' || s.layout === 'b-fuss', st = B ? ST_B : ST_A, akt = 1, n = st.length, p = P(s), dk = s.layout === 'dunkel', teil = B ? 'Teil 2 von 2<br>Di, 01.12.2026' : 'Teil 2 von 5';
    var f = ak(s), tl = luecke(s, f), z0 = [], z1 = [], z2 = [], teile = [];
    if (s.fuellung === 'balken') tl = tabAbw(s, W, 0);
    if (s.layout === 'segment') {
      var zl = [lpLabel(s, dk, teil)];
      st.forEach(function (x, i) {
        var z = zust(i, akt), c = lpFarben(s, z, 1, dk);
        zl.push(Z('<b>' + x[0] + (z === 'erledigt' ? ' ✓' : '') + '</b><br>' + x[1] + '<br>' + x[2] + lpWort(z), mitte(c.fl, c.tx, false)));
      });
      return [tabelle('leiste', 'Lernpfad-Leiste', [1.1].concat(st.map(function () { return 1; })), [zl], tl)];
    }
    if (s.layout === 'kapsel') {
      var zm = [];
      st.forEach(function (x, i) { var z = zust(i, akt), c = lpFarben(s, z, 0, false); zm.push(Z(lpMarke(s, x, z, i), mitte(c.fl, c.tx, true))); });
      return [tabelle('leiste', 'Lernpfad-Leiste', st.map(function () { return 1; }), [zm], tl),
        absatz('leiste-info', 'Leiste: Hinweis', '<b>A1 Steckbrief</b> · Sie sind hier · als Nächstes <b>A2 Überblick, S. 43</b>',
          { groesse: kg(s, 9.5, 8.5), farbe: p.text, davor: 2, danach: 6, flaeche: mix(f, W, 0.9), innen: 4, ecken: V.ecken(s, true) })];
    }
    z0.push(lpLabel(s, dk, teil)); z1.push(Z('', mitte(dk ? ak(s) : s.fuellung === 'rand' ? p.creme : p.auftrag, W, false)));
    z2.push(Z('', z1[0].abw));
    var lf = z1[0].abw.fuellung; z1[0].abw.fuellung = lf; z2[0].abw.fuellung = lf;
    if (dk) { z1[0].abw.fuellung = ak(s); z2[0].abw.fuellung = ak(s); }
    st.forEach(function (x, i) {
      var z = zust(i, akt), c0 = lpFarben(s, z, 0, dk), c1 = lpFarben(s, z, 1, dk), c2 = lpFarben(s, z, 2, dk);
      z0.push(Z(lpMarke(s, x, z, i), mitte(c0.fl, c0.tx, true)));
      z1.push(Z(x[0] === '✓' ? x[1] : (s.icon === 'an' ? x[0] + ' ' : '') + x[1], mitte(c1.fl, c1.tx, true)));
      z2.push(Z(x[2] + lpWort(z), mitte(c2.fl, c2.tx, false)));
    });
    teile.push(tabelle('leiste', 'Lernpfad-Leiste', [1.2].concat(st.map(function () { return 1; })), [z0, z1, z2], dk ? tabAbw(s, du(s), 0) : tl));
    if (s.layout === 'b-fuss') teile.push(absatz('leiste-info', 'Leiste: Fuss', 'Sie sind hier: <b>Teil 2</b> · A1 Mythen &nbsp;&nbsp;|&nbsp;&nbsp; als Nächstes: <b>A2</b> · S. 33 →',
      { groesse: kg(s, 9, 8), farbe: p.text, davor: 2, danach: 6, linieOben: L(0.75, p.linie), innen: 3 }));
    return teile;
  }
  function du(s) { return P(s).auftrag; }
  V.registriere({
    id: 'lp-leiste', name: 'Lernpfad-Leiste', gruppe: GR, beschreibung: 'Stationen E / A1 / A2 / A3 / S / ✓ mit Zustand',
    standard: { akzent: 'wissen', fuellung: 'hell', layout: 'a' }, schalter: ['stil', 'fuellung', 'akzent', 'icon', 'groesse'],
    varianten: sets(0, [
      ['A Original', { stil: 'A', fuellung: 'hell', layout: 'a' }],
      ['B Original (Datum, Fusszeile)', { stil: 'B', fuellung: 'hell', akzent: 'chip', layout: 'b-fuss' }],
      ['C Original (Tabellenzeile)', { stil: 'C', fuellung: 'rand', akzent: 'auftrag', layout: 'segment' }],
      ['Nur Kürzel, Kapsel', { stil: 'A', fuellung: 'hell', icon: 'aus', layout: 'kapsel' }],
      ['Segmente gefüllt', { stil: 'A', fuellung: 'voll', icon: 'aus', layout: 'segment' }],
      ['Dunkel', { stil: 'A', fuellung: 'voll', akzent: 'lerncheck', layout: 'dunkel' }],
      ['Nur Marken-Zeile farbig', { stil: 'B', fuellung: 'balken', akzent: 'chip', layout: 'a' }],
      ['Umrandet, Kürzel', { stil: 'A', fuellung: 'rand', icon: 'aus', layout: 'a' }],
      ['Kompakt', { stil: 'B', fuellung: 'hell', akzent: 'chip', layout: 'b', groesse: 'kompakt' }]
    ]),
    bau: leisteBau
  });

  /* ============ 2. Wegweiser-Karten / Stationszeilen ============ */
  var WEG = [
    { n: 1, t: 'Einstieg', u: 'Welche Methoden kennen Sie schon?', z: 'erledigt' },
    { n: 2, t: 'Steckbrief einer Moderationsmethode', u: '1. Auftrag', w: 'W1: Was Moderation heisst · S. 33<br>W2: Adressatengerecht · S. 35', z: 'jetzt' },
    { n: 3, t: 'Fünf Methoden im Überblick', u: '2. Auftrag', z: 'naechstes' },
    { n: 4, t: 'Die passende Methode auswählen', u: '3. Auftrag, Ergebnissicherung, Lerncheck', z: 'spaeter' }];
  var KREIS = ['①', '②', '③', '④'];
  function wegBau(s) {
    var p = P(s), a = ak(s), F = s.fuellung, zeile = s.layout === 'zeile', kreis = s.layout === 'kreis';
    var col = { erledigt: p.erledigt, jetzt: a, naechstes: p.naechstes, spaeter: p.spaeter };
    var stat = { erledigt: '✓ erledigt', jetzt: '<b>Jetzt</b>', naechstes: '<b>als Nächstes</b>', spaeter: 'später' };
    var rows = WEG.map(function (w) {
      var c = col[w.z], sp = w.z === 'spaeter', jt = w.z === 'jetzt', nf, nt, cf, ct, ln = null;
      if (F === 'voll') { nf = c; nt = auf(c); cf = jt ? W : p.creme; }
      else if (F === 'hell') { nf = mix(c, W, 0.55); nt = p.auftrag; cf = jt ? mix(a, W, 0.88) : p.creme; }
      else if (F === 'rand') { nf = W; nt = jt ? a : sp ? c : p.auftrag; cf = W; }
      else { nf = c; nt = auf(c); cf = ''; }
      ct = sp ? p.erledigt : p.text;
      if (kreis && F !== 'balken') { nf = F === 'voll' ? c : W; nt = F === 'voll' ? auf(c) : (sp ? c : (jt ? a : p.auftrag)); }
      var inh = '<b>' + w.t + '</b>' + (zeile ? '' : '<br>' + w.u + (jt && w.w ? '<br>' + w.w : ''));
      var abw = {};
      if (jt && F === 'rand') abw = { linie: a, linienbreite: 2 };
      var nz = (kreis ? KREIS[w.n - 1] : String(w.n));
      return [Z(nz, mitte(nf, nt, true, abw)), Z(inh, links(cf, ct, false, abw)), Z(stat[w.z], mitte(cf, jt ? a : ct, false, abw))];
    });
    var tl = F === 'rand' ? tabAbw(s, mix(a, W, 0.4), 0.75) : F === 'balken' ? tabAbw(s, p.linie, 0.5, { nurWaagrecht: true }) : (s.stil === 'C' ? tabAbw(s, a, 0.75) : tabAbw(s, W, 3));
    tl.innenV = zeile || K(s) ? 1 : 2.2;
    return [tabelle('wegweiser', 'Wegweiser', [F === 'balken' ? 0.1 : 0.13, 0.67, 0.2], rows, tl)];
  }
  V.registriere({
    id: 'lp-wegweiser', name: 'Wegweiser-Karten', gruppe: GR, beschreibung: 'Stationszeilen in vier Zuständen (erledigt, Jetzt, als Nächstes, später)',
    standard: { akzent: 'auftrag', fuellung: 'voll', layout: 'karte' }, schalter: ['stil', 'fuellung', 'akzent', 'groesse'],
    varianten: sets(0, [
      ['A Original', { stil: 'A', fuellung: 'voll', akzent: 'auftrag', layout: 'karte' }],
      ['B Original', { stil: 'B', fuellung: 'voll', akzent: 'chip', layout: 'karte' }],
      ['C Original (Tabellenzeilen)', { stil: 'C', fuellung: 'hell', akzent: 'auftrag', layout: 'karte' }],
      ['Umrandet, Nummer im Kreis', { stil: 'A', fuellung: 'rand', akzent: 'auftrag', layout: 'kreis' }],
      ['Nur Balken links', { stil: 'B', fuellung: 'balken', akzent: 'chip', layout: 'karte' }],
      ['Kompakt, eine Zeile', { stil: 'B', fuellung: 'hell', akzent: 'chip', layout: 'zeile', groesse: 'kompakt' }],
      ['Hell, Stil B', { stil: 'B', fuellung: 'hell', akzent: 'chip', layout: 'karte' }]
    ]),
    bau: wegBau
  });

  /* ============ 3. Kopfbänder je Abschnittstyp ============ */
  var TYPEN = [
    { id: 'einstieg', name: 'Einstieg', rolle: 'einstieg', lab: 'EINSTIEG', titel: 'Welche Methoden kennen Sie schon?', icon: 'stimmung' },
    { id: 'wissen', name: 'Wissen', rolle: 'wissen', lab: 'WISSEN W1', titel: 'Was Moderation heisst', icon: 'bibliothek' },
    { id: 'auftrag', name: 'Auftrag', rolle: 'auftrag', lab: 'AUFTRAG A1', titel: 'Steckbrief einer Moderationsmethode', icon: 'pinsel' },
    { id: 'ergebnis', name: 'Ergebnissicherung', rolle: 'lerncheck', lab: 'ERGEBNISSICHERUNG', titel: 'Was nehmen wir mit?', icon: 'marker' },
    { id: 'lerncheck', name: 'Lerncheck', rolle: 'lerncheck', lab: 'LERNCHECK TEIL 2', titel: 'Wo stehen Sie?', icon: 'ziel' },
    { id: 'loesung', name: 'Lösung', rolle: 'loesung', lab: 'LÖSUNG 1.1', titel: 'Zum Überprüfen und Nacharbeiten', icon: 'haken' },
    { id: 'nachschlagen', name: 'Nachschlagen', rolle: 'nachschlagen', lab: 'NACHSCHLAGEN', titel: 'Glossar und Quellen', icon: 'suche' }];
  function kopfBau(t, s) {
    var f = ak(s), p = P(s), k = K(s), F = s.fuellung, fl, tx, lab, strich, v;
    if (F === 'voll') { fl = f; tx = auf(f); lab = mix(tx, fl, 0.2); strich = dunkel(f) ? (s.stil === 'C' ? p.einstieg : s.stil === 'B' ? p.chip : p.chip) : p.auftrag; }
    else if (F === 'rand') { fl = W; tx = p.text; lab = f; strich = f; }
    else if (F === 'balken') { fl = p.creme; tx = p.text; lab = f; strich = null; }
    else { fl = mix(f, W, 0.85); tx = p.text; lab = f; strich = f; }
    v = { flaeche: fl, farbe: tx, innen: k ? 4 : 7, ecken: V.ecken(s), davor: 0, danach: 4, groesse: k ? 11 : 13, fett: true, zeilenhoehe: 1.2,
      symbol: s.icon === 'an' ? t.icon : null, symbolFarbe: F === 'voll' ? tx : f };
    if (F === 'rand') { v.linieOben = L(1, f); v.linieLinks = L(1, f); v.linieRechts = L(1, f); v.linieUnten = L(3, f); }
    else if (F === 'balken') { v.linieLinks = L(4, f); }
    else v.linieUnten = L(3, strich);
    var html = span(t.lab, lab, 7.5) + '&nbsp;&nbsp;&nbsp;' + t.titel + (s.layout === 'fortsetzung' ? '&nbsp;&nbsp;' + span('(Fortsetzung)', lab, 8) : '');
    return [absatz('kopfband', 'Kopfband ' + t.name, html, v)];
  }
  TYPEN.forEach(function (t) {
    function eigen(st) { return st === 'A' ? t.rolle : (st === 'B' && t.id === 'ergebnis') ? 'auftrag' : t.rolle; }
    var vr = [
      ['A Original', { stil: 'A', fuellung: 'voll', form: 'rund', akzent: t.rolle }],
      ['B Original (Strich in Etikettfarbe)', { stil: 'B', fuellung: 'voll', form: 'rund', akzent: eigen('B') }],
      ['C Original (einfarbiges Band, eckig)', { stil: 'C', fuellung: 'voll', form: 'eckig', akzent: 'auftrag', icon: 'aus', groesse: 'kompakt' }],
      ['Umrandet', { stil: 'A', fuellung: 'rand', form: 'rund', akzent: t.rolle }],
      ['Nur Balken links', { stil: 'A', fuellung: 'balken', form: 'eckig', akzent: t.rolle }],
      ['Hell gefüllt (B-Farben)', { stil: 'B', fuellung: 'hell', form: 'rund', akzent: eigen('B') }],
      ['Kompakt', { stil: 'A', fuellung: 'voll', form: 'rund', akzent: t.rolle, groesse: 'kompakt' }]];
    if (t.id === 'auftrag') vr.push(['Fortsetzung', { stil: 'A', fuellung: 'voll', form: 'rund', akzent: t.rolle, layout: 'fortsetzung' }]);
    V.registriere({
      id: 'lp-kopf-' + t.id, name: 'Kopfband ' + t.name, gruppe: GR, beschreibung: 'Band mit Symbol, Etikett und Titel; Strich unten in Etikettfarbe',
      standard: { akzent: t.rolle, fuellung: 'voll', form: 'rund' }, varianten: sets(0, vr),
      bau: function (s) { return kopfBau(t, s); }
    });
  });

  /* ============ 4. Kompetenz-Balken ============ */
  var KL = {
    K2: '… den Ablauf einer Moderationsmethode *beschreiben*.',
    K3: '… eine Methode *auswählen* und meine Wahl *begründen*.',
    K4: '… Fallbeispiele zu Rollenbildern *analysieren* und Alternativen *entwickeln*.',
    LZ2: '… anhand des Drei-Kreis-Modells der Sexualität *beschreiben*, wie die betreute Person begleitet werden kann.',
    LZ3: '… eine Form der Entscheidungsfindung *auswählen* und meine Wahl fachlich *begründen*.',
    C2: '… mithilfe der Genderforschung die Begriffe Gender und Geschlecht differenzieren und deren Definitionen *erklären*.',
    C4: '… Fallbeispiele zu Rollenbildern *analysieren* und Alternativen *entwickeln*.',
    M2: '… das Modell zur Konsensfindung *beschreiben*.',
    M3: '… eine Runde zur Konsensfindung *planen*.',
    D2: '… das Modell *beschreiben*.', D3: '… eine Runde *planen*.'
  };
  function verb(html, vc, tc) { return html.replace(/\*([^*]+)\*/g, function (m, w) { return vc === tc ? '<b>' + w + '</b>' : span('<b>' + w + '</b>', vc); }); }
  function kmFarben(s, o) {
    var p = P(s), a = ak(s), kb = o && o.base ? o.base : p.kbalken, F = s.fuellung, base, tx, vc;
    if (F === 'voll') base = kb; else if (F === 'hell') base = s.stil === 'C' ? p.creme : mix(p.kbalken, W, 0.9); else if (F === 'rand') base = W; else base = p.creme;
    tx = auf(base);
    if (F === 'voll' && dunkel(base)) vc = dunkel(a) ? mix(a, W, 0.65) : a;
    else vc = dunkel(a) ? a : p.kbalken;
    if (s.stil === 'C' && F === 'voll' && !dunkel(base)) vc = tx;
    return { base: base, tx: tx, vc: vc, a: a };
  }
  /* zeilen: [[Stufe, Text]]; o: { lz: 'LZ 3', gross, base, stufen } */
  function kmTabelle(s, zeilen, o) {
    o = o || {};
    var c = kmFarben(s, o), p = P(s), F = s.fuellung, pt = o.gross ? 12 : null;
    var rows = zeilen.map(function (z, i) {
      var base = c.base, tx = c.tx, vc = c.vc, chf = c.a;
      if (o.stufen) { base = [p.wissen, p.kbalken, p.auftrag][i % 3]; tx = W; vc = mix(p.chip, W, 0.5); chf = mix(base, W, 0.85); }
      var chtx = o.stufen ? base : auf(chf), t = verb(z[1], vc, tx);
      if (pt) t = span(t, tx, pt);
      var r = [];
      if (o.lz) r.push(Z(i === 0 ? o.lz : '', mitte(F === 'rand' ? p.creme : mix(base, '#000000', 0.15), F === 'rand' ? p.text : W, true)));
      r.push(Z(z[0], mitte(chf, chtx, true)));
      r.push(Z(t, links(base, tx, false)));
      return r;
    });
    var tl = luecke(s, c.a);
    if (s.stil === 'C' && F !== 'rand') tl = tabAbw(s, W, 3);
    tl.innenV = K(s) ? 1 : (o.gross ? 2.5 : 1.6);
    var sp = (o.lz ? [0.11, 0.1, 0.79] : [0.1, 0.9]);
    return tabelle('kompetenz', 'Kompetenz-Balken', sp, rows, tl);
  }
  function kmBau(s) {
    var ls = s.layout, p = P(s), teile = [], a = ak(s);
    function kopf(t) { return absatz('lz-kopf', 'Lernziele: Kopf', t, { groesse: kg(s, 9.5, 8.5), fett: true, farbe: p.text, linieLinks: L(3, a), innen: 3, davor: 0, danach: 4 }); }
    if (ls === 'lz-gross') return [kopf('Heutige Lernziele: Ich kann …'), kmTabelle(s, [['K2', KL.LZ2], ['K3', KL.LZ3]], { gross: true })];
    if (ls === 'lz') return [kmTabelle(s, [['K2', KL.K2], ['K3', KL.K3], ['K4', KL.K4]], { lz: 'LZ 3' })];
    if (ls === 'c') return [kmTabelle(s, [['K2', KL.C2], ['K4', KL.C4]], {})];
    if (ls === 'stufen') return [kmTabelle(s, [['K2', KL.K2], ['K3', KL.K3], ['K4', KL.K4]], { stufen: true })];
    if (ls === 'kapsel') {
      var c = kmFarben(s, {}), rows = [['K2', KL.K2], ['K3', KL.K3], ['K4', KL.K4]];
      return rows.map(function (z, i) {
        return absatz('kapsel-' + z[0], 'Kompetenz ' + z[0], span('<b>' + z[0] + '</b>', c.vc) + '&nbsp;&nbsp;' + verb(z[1], c.vc, c.tx),
          { flaeche: c.base, farbe: c.tx, innen: 6, ecken: V.ecken(s, true), davor: 0, danach: 3, groesse: kg(s, 10, 9), zeilenhoehe: 1.25 });
      });
    }
    return [kmTabelle(s, [['K2', KL.K2], ['K3', KL.K3], ['K4', KL.K4]], {})];
  }
  V.registriere({
    id: 'lp-kompetenz', name: 'Kompetenz-Balken', gruppe: GR, beschreibung: 'K2 / K3 / K4 mit fettem Schlüsselverb',
    standard: { akzent: 'chip', fuellung: 'voll', layout: 'a', form: 'pille' }, schalter: ['stil', 'fuellung', 'akzent', 'groesse'],
    varianten: sets(0, [
      ['A Original', { stil: 'A', fuellung: 'voll', akzent: 'chip' }],
      ['A Lernziele gross (Teil-Titelseite)', { stil: 'A', fuellung: 'voll', akzent: 'chip', layout: 'lz-gross' }],
      ['B Original (mit LZ-Zelle)', { stil: 'B', fuellung: 'voll', akzent: 'chip', layout: 'lz' }],
      ['B ohne LZ', { stil: 'B', fuellung: 'voll', akzent: 'chip' }],
      ['C Original (Tag-Zelle links)', { stil: 'C', fuellung: 'hell', akzent: 'kbalken', layout: 'c' }],
      ['Umrandet', { stil: 'A', fuellung: 'rand', akzent: 'kbalken' }],
      ['Nur Balken links, hell', { stil: 'B', fuellung: 'balken', akzent: 'chip' }],
      ['Stufenfarben K2 hell, K4 dunkel', { stil: 'A', fuellung: 'voll', akzent: 'chip', layout: 'stufen' }],
      ['Kapselform, einzeilig', { stil: 'A', fuellung: 'voll', akzent: 'chip', layout: 'kapsel', form: 'pille' }],
      ['Hell, kompakt', { stil: 'A', fuellung: 'hell', akzent: 'chip', groesse: 'kompakt' }]
    ]),
    bau: kmBau
  });

  /* ============ 5. Teil-Übersichtskarte ============ */
  var TS_A = [['E', 'Einstieg', 'Plenum · 10 Min.', 'S. 17'], ['A1', 'Vor- und Nachteile', 'Tandem · 15 Min.', 'S. 19'], ['A2', 'Fünf Formen', 'Gruppe · 20 Min.', 'S. 22'],
    ['A3', 'Form wählen', 'Einzel · 15 Min.', 'S. 26'], ['S', 'Ergebnissicherung', 'Plenum · 10 Min.', 'S. 28'], ['✓', 'Lerncheck', 'Einzel · 10 Min.', 'S. 30']];
  var TS_B = [['E', 'Einstieg', 'Wo stehen Sie?', 'S. 11'], ['A1', 'Drei-Kreis-Modell', 'Tandem · 15 Min.', 'S. 18'], ['A2', 'Unterstützungs&shy;möglichkeiten', 'Gruppe · 15 Min.', 'S. 21'],
    ['S', 'Ergebnissicherung', 'Plenum', 'S. 22'], ['✓', 'Lerncheck', 'Wo stehen Sie?', 'S. 24']];
  function tsBau(s) {
    var B = s.layout === 'b' || s.layout === 'kompakt' || s.layout === 'tabelle-b', st = B ? TS_B : TS_A, p = P(s), a = ak(s), du = p.auftrag, F = s.fuellung, n = st.length;
    var titel = B ? 'Teil 1 | Ebenen der Sexualität' : 'Teil 1 | Formen der Entscheidungsfindung', datum = B ? 'Di, 24.11.2026' : 'TEIL 1';
    var kz = B ? ['K2', KL.LZ2] : ['K3', KL.K3.replace('eine Methode', 'eine Form der Entscheidungsfindung')];
    var kopfFl = F === 'voll' ? du : F === 'rand' ? W : p.creme, kopfTx = F === 'voll' ? auf(du) : du, chipFl = F === 'voll' ? (s.stil === 'A' ? V.farbe(s, 'lerncheck') : a) : du;
    var tl = F === 'rand' ? tabAbw(s, a, 1.2) : tabAbw(s, W, 0, { innenV: 2 });
    var teile = [];
    if (s.layout === 'kompakt') {
      var cf = F === 'rand' ? W : p.creme;
      return [tabelle('karte-kopf', 'Teil-Karte', [0.12, 0.66, 0.22], [[
        Z('1', mitte(du, W, true)),
        Z('<b>' + titel + '</b><br>' + span('<b>' + kz[0] + '</b>', a) + ' ' + verb(kz[1], a, p.text) + '<br>' + st.map(function (x) { return x[0]; }).join(' · '), links(cf, p.text, false, { senkrecht: 'mitte' })),
        Z(datum, mitte(chipFl, auf(chipFl), true))]], tl)];
    }
    var tabLay = s.layout === 'tabelle' || s.layout === 'tabelle-b';
    teile.push(tabelle('karte-kopf', 'Teil-Karte: Kopf', [0.78, 0.22], [[Z('<b>' + titel + '</b>', links(kopfFl, kopfTx, true, { senkrecht: 'mitte' })), Z(datum, mitte(chipFl, auf(chipFl), true))]], tl));
    var kc = kmFarben(s, { base: p.kbalken });
    var kfl = F === 'voll' && tabLay ? p.flaeche : kc.base, ktx = auf(kfl);
    var kv = dunkel(kfl) ? kc.vc : (s.stil === 'C' ? ktx : p.kbalken);
    teile.push(tabelle('karte-kompetenz', 'Teil-Karte: Kompetenz', [0.1, 0.9], [[Z(kz[0], mitte(tabLay ? p.flaeche : kc.a, auf(tabLay ? p.flaeche : kc.a), true)), Z(verb(kz[1], kv, ktx), links(kfl, ktx, false))]], tl));
    if (tabLay) {
      var kopfZ = ['STATION', 'TITEL', 'SOZIALFORM · ZEIT', 'SEITE'].map(function (x) { return Z(x, links(W, p.erledigt, true)); });
      var rows = [kopfZ].concat(st.map(function (x) {
        return [Z(x[0], mitte(p.flaeche, du, true)), Z(x[1].replace('&shy;', ''), links(W, p.text, false)), Z(x[2], links(W, p.text, false)), Z('<b>' + x[3] + '</b>', links(W, du, true))];
      }));
      teile.push(tabelle('karte-tabelle', 'Teil-Karte: Stationen', [0.7, 2, 1.7, 0.7], rows, tabAbw(s, p.linie, 0.75)));
      return teile;
    }
    var stf = F === 'rand' ? W : p.creme;
    var r0 = st.map(function (x, i) { var last = i === n - 1; return Z(x[0], mitte(last ? du : (F === 'rand' ? p.creme : W), last ? W : du, true)); });
    var r1 = st.map(function (x) { return Z(x[1].replace('&shy;', ''), mitte(stf, p.text, true)); });
    var r2 = st.map(function (x) { return Z(x[2], mitte(stf, p.erledigt, false)); });
    var r3 = st.map(function (x) { return Z(x[3], mitte(stf, a, true)); });
    teile.push(tabelle('karte-stationen', 'Teil-Karte: Stationen', st.map(function () { return 1; }), [r0, r1, r2, r3], tl));
    return teile;
  }
  V.registriere({
    id: 'lp-teilkarte', name: 'Teil-Übersichtskarte', gruppe: GR, beschreibung: 'Teil 1 | Titel, Datum-Chip, Kompetenz, Stationen E / A1 / A2 / A3 / S / ✓',
    standard: { akzent: 'wissen', fuellung: 'hell', layout: 'a' }, schalter: ['stil', 'fuellung', 'akzent', 'groesse'],
    varianten: sets(0, [
      ['A Original', { stil: 'A', fuellung: 'hell', akzent: 'wissen', layout: 'a' }],
      ['B Original (Datum-Chip)', { stil: 'B', fuellung: 'hell', akzent: 'chip', layout: 'b' }],
      ['C Original (eckige Tabelle)', { stil: 'C', fuellung: 'voll', akzent: 'auftrag', layout: 'tabelle' }],
      ['Dunkler Kopf', { stil: 'A', fuellung: 'voll', akzent: 'chip', layout: 'a' }],
      ['Umrandet mit Seitenbalken', { stil: 'B', fuellung: 'rand', akzent: 'chip', layout: 'b' }],
      ['Kompakt, eine Zeile', { stil: 'B', fuellung: 'hell', akzent: 'chip', layout: 'kompakt' }],
      ['Tabelle umrandet', { stil: 'A', fuellung: 'rand', akzent: 'wissen', layout: 'tabelle' }]
    ]),
    bau: tsBau
  });

  /* ============ 6. Teil-Auftakt ============ */
  function kickerV(s, f, extra) { var v = { groesse: 8, fett: true, farbe: f, laufweite: 1.5, davor: 6, danach: 2 }; Object.keys(extra || {}).forEach(function (k) { v[k] = extra[k]; }); return v; }
  function titelV(s, tx, extra) {
    var v = { groesse: kg(s, 23, 19), fett: false, farbe: tx, zeilenhoehe: 1.1, davor: 0, danach: 6 };
    Object.keys(extra || {}).forEach(function (k) { v[k] = extra[k]; }); return v;
  }
  function bildTeil(s, extra) {
    var a = ak(s), v = { flaeche: mix(a, W, 0.82), farbe: mix(a, W, 0.2), innen: kg(s, 30, 18), ecken: V.ecken(s, true), ausrichtung: 'mitte', groesse: 9, davor: 0, danach: 6, fett: false };
    Object.keys(extra || {}).forEach(function (k) { v[k] = extra[k]; });
    return absatz('bild', 'Teilbild', 'Teilbild: Bild einfügen oder diesen Text ersetzen', v);
  }
  function heuteTeile(s) {
    var p = P(s), a = ak(s), r = s.fuellung === 'rand', v = { kasten: 'auftakt-heute', innen: 6, ecken: V.ecken(s), davor: 0, danach: 0, flaeche: r ? W : mix(a, W, 0.9), farbe: p.text, groesse: kg(s, 9.5, 8.5) };
    if (r) { v.linieOben = L(1, a); v.linieUnten = L(1, a); v.linieLinks = L(1, a); v.linieRechts = L(1, a); }
    var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); e.groesse = 7.5; e.fett = true; e.farbe = a; e.laufweite = 1.2; e.symbol = s.icon === 'an' ? 'pfeil-rechts' : null; e.symbolFarbe = a;
    return [absatz('heute-etikett', 'Heute in Teil', 'HEUTE IN TEIL 1', e),
      absatz('heute-text', 'Heute: Text', 'Das <b>Drei-Kreis-Modell</b> nach Sporken', v),
      absatz('heute-text2', 'Heute: Text 2', '<b>Unterstützung</b> der sexuellen Bildung', v)];
  }
  function atBau(s) {
    var p = P(s), a = ak(s), du = p.auftrag, ls = s.layout, t = [];
    function lzk(txt) { return absatz('lz-kopf', 'Lernziele: Kopf', txt || 'Heutige Lernziele: Ich kann …', { groesse: kg(s, 9.5, 8.5), fett: true, farbe: p.text, linieLinks: L(3, a), innen: 3, davor: 2, danach: 4 }); }
    if (ls === 'a') {
      t.push(bildTeil(s), absatz('kicker', 'Überzeile', 'TEIL 3', kickerV(s, a)), absatz('titel', 'Teiltitel', 'Das Modell zur <b>Konsensfindung</b>', titelV(s, du, { linieUnten: L(0.75, p.linie), innen: 4 })),
        lzk(), kmTabelle(s, [['K2', KL.M2], ['K3', KL.M3]], {}));
    } else if (ls === 'b') {
      t.push(bildTeil(s, { ecken: 10 }), absatz('kicker', 'Überzeile', 'TEIL 1 · DI, 24.11.2026', kickerV(s, a)), absatz('titel', 'Teiltitel', 'Ebenen der <b>Sexualität</b>', titelV(s, du, { linieUnten: L(0.75, p.linie), innen: 4 })),
        lzk(), kmTabelle(s, [['K2', KL.K2], ['K3', KL.K3], ['K4', KL.K4]], {})); t = t.concat(heuteTeile(s));
    } else if (ls === 'c') {
      t.push(bildTeil(s, { flaeche: p.einstieg, farbe: W, ecken: 0 }),
        absatz('titel', 'Teiltitel', 'LS 2.07: <b>Gendergerechtes Arbeiten</b>', titelV(s, du, { groesse: kg(s, 16, 14), linieUnten: L(3, p.einstieg), innen: 3, zeilenhoehe: 1.25 })),
        absatz('untertitel', 'Teil-Untertitel', 'Teil 1 | <b>Gender, Stereotypen und Alternativen</b>', titelV(s, du, { groesse: kg(s, 11.5, 10), davor: 4, danach: 4, zeilenhoehe: 1.25 })),
        kmTabelle(s, [['K2', KL.C2], ['K4', KL.C4]], {}));
    } else if (ls === 'quer') {
      var f1 = mix(a, W, 0.82), c = kmFarben(s, {}), tl = tabAbw(s, W, 2.5, { innenV: 3 });
      var rows = [[Z('Teilbild: Bild einfügen oder diesen Text ersetzen', mitte(f1, mix(a, W, 0.2), false)),
        Z(span('TEIL 3', a, 8) + '<br>' + span('Das Modell zur <b>Konsensfindung</b>', du, 18), links(W, du, false, { senkrecht: 'mitte' }))],
        [Z('', mitte(f1, du, false)), Z(span('<b>K2</b>', a) + '&nbsp; ' + verb(KL.D2, c.vc, c.tx), links(c.base, c.tx, false))],
        [Z('', mitte(f1, du, false)), Z(span('<b>K3</b>', a) + '&nbsp; ' + verb(KL.D3, c.vc, c.tx), links(c.base, c.tx, false))]];
      t.push(tabelle('auftakt-quer', 'Teil-Auftakt quer', [0.4, 0.6], rows, tl));
    } else if (ls === 'dunkel') {
      var kv = { kasten: 'auftakt-dunkel', flaeche: du, farbe: W, innen: 8, ecken: V.ecken(s), davor: 0, danach: 0 };
      function d(extra) { var o = {}; Object.keys(kv).forEach(function (k) { o[k] = kv[k]; }); Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); return o; }
      t.push(absatz('ziffer', 'Grosse Ziffer', '3', d({ groesse: 40, fett: true, farbe: mix(du, W, 0.18), ausrichtung: 'links', zeilenhoehe: 0.9 })),
        absatz('kicker', 'Überzeile', 'TEIL 3 · DI, 24.11.2026', d({ groesse: 8, fett: true, farbe: W, laufweite: 1.5 })),
        absatz('titel', 'Teiltitel', 'Das Modell zur<br><b>Konsensfindung</b>', d({ groesse: kg(s, 22, 18), farbe: mix(a, W, 0.6), zeilenhoehe: 1.1, fett: false })),
        kmTabelle(s, [['K2', KL.D2], ['K3', KL.D3]], { base: mix(du, W, 0.14) }));
    } else {
      t.push(absatz('kicker', 'Überzeile', 'TEIL 1 · DI, 24.11.2026', kickerV(s, a, { davor: 0 })), absatz('titel', 'Teiltitel', 'Ebenen der <b>Sexualität</b>', titelV(s, du, { linieUnten: L(0.75, p.linie), innen: 4 })),
        kmTabelle(s, [['K2', KL.D2]], {})); t = t.concat(heuteTeile(s));
    }
    return t;
  }
  V.registriere({
    id: 'lp-auftakt', name: 'Teil-Auftakt', gruppe: GR, beschreibung: 'Titelblock: Bild, Überzeile, Titel, Lernziele',
    standard: { akzent: 'wissen', fuellung: 'voll', layout: 'a' }, schalter: ['stil', 'fuellung', 'akzent', 'icon', 'groesse'],
    varianten: sets(0, [
      ['A Original', { stil: 'A', fuellung: 'voll', akzent: 'wissen', layout: 'a' }],
      ['B Original (mit «Heute in Teil»)', { stil: 'B', fuellung: 'voll', akzent: 'chip', layout: 'b' }],
      ['C Original (eckig, dicke Linie)', { stil: 'C', fuellung: 'hell', akzent: 'kbalken', layout: 'c' }],
      ['Quer, Bild links', { stil: 'A', fuellung: 'rand', akzent: 'wissen', layout: 'quer' }],
      ['Farbfläche mit grosser Ziffer', { stil: 'A', fuellung: 'voll', akzent: 'lerncheck', layout: 'dunkel' }],
      ['Nur Typografie, umrandeter Kasten', { stil: 'A', fuellung: 'rand', akzent: 'wissen', layout: 'typo' }]
    ]),
    bau: atBau
  });
})();
