/* == 17j-bs-felder.js: Bausteine «Felder und Lerncheck» (B3) und «Tabellen» (B4) für LW.varianten (17g-varianten.js). ==
   Muster: aenderungen/analyse-b/dossier/KATALOG.md (B3, B4); Vorschau: scratchpad dossier-plan/b34.html (127 Varianten in 20 Bauteilen).
   Alles besteht nur aus Absätzen (mit Formatvorlage) und Tabellen und bleibt voll bearbeitbar. Zeichen wie ☐ ☑ ○ ● ▾ sind normaler Text.
   Die Unterform eines Bauteils steckt im Schalter-Schlüssel s.v (und wird in der Rolle mitgeführt, damit jede Unterform ihre eigene Formatvorlage hat).
   Keine verbundenen Zellen (cs/rs): Zeilen und Spalten bleiben so frei änderbar. == */
(function () {
  'use strict';
  var LW = window.LW, V = LW.varianten;
  if (!V) return;

  /* ---------- Hilfen ---------- */
  function mix(o, x) { Object.keys(x || {}).forEach(function (k) { o[k] = x[k]; }); return o; }
  function T(s) {
    var P = V.palette(s.stil), f = V.farbe(s, s.akzent), k = s.groesse === 'kompakt';
    return { P: P, f: f, dk: P.auftrag, ac: P.wissen, cr: s.stil === 'C' ? P.flaeche : P.creme, fl: P.flaeche, ln: P.linie, tx: P.text, md: V.mischen(P.auftrag, P.wissen, 0.4),
      r: V.ecken(s), rg: V.ecken(s, 1), k: k, gs: k ? 10 : 11, gk: k ? 9 : 10, weiss: '#FFFFFF', hell: V.mischen(f, '#FFFFFF', 0.9) };
  }
  function L(b, f, st, ab) { return { breite: b, farbe: f, stil: st || 'voll', abstand: ab || 0 }; }
  function rahmen(w, f, st) { var l = L(w, f, st); return { linieOben: l, linieUnten: l, linieLinks: l, linieRechts: l }; }
  function pv(t, o) { return mix({ groesse: t.gs, farbe: t.tx, davor: 0, danach: 0, zeilenhoehe: 1.35 }, o); }
  function R(s, name) { return name + '-' + (s.v || 'x'); }
  function P(rolle, name, html, vorlage) { return { rolle: rolle, name: name, absatz: { html: html, vorlage: vorlage } }; }
  function TB(rolle, name, kopf, spalten, zeilen, abw) { return { rolle: rolle, name: name, tabelle: { kopfzeilen: kopf, spalten: spalten, zeilen: zeilen, abw: abw } }; }
  function c(html, abw) { var o = { html: html || '' }; if (abw) o.abw = abw; return o; }
  function ta(t, o) { return mix({ linie: t.ln, linienbreite: 0.75, innenV: t.k ? 0.8 : 1.6, innenH: 2.2 }, o); }
  function lab(t, s, rolle, text, o, symbol) {
    return P(rolle, 'Etikett', text, pv(t, mix({ groesse: t.k ? 7.5 : 8.5, fett: true, versal: 'gross', laufweite: 1.2, farbe: t.f, danach: 2,
      symbol: symbol && s.icon === 'an' ? symbol : null, symbolFarbe: t.f }, o)));
  }
  function fuell(t, s) {   // Fläche je Füllung
    if (s.fuellung === 'voll') return { flaeche: t.f, farbe: V.aufFlaeche(t.f) };
    if (s.fuellung === 'hell') return { flaeche: s.stil === 'C' ? t.P.flaeche : t.hell };
    return {};
  }
  function box(t, s, key, col) {   // Kasten-Hülle je Füllung (wie 17h)
    col = col || t.f;
    var k = { kasten: key, innen: t.k ? 4 : 6, ecken: t.r, farbe: t.tx };
    if (s.fuellung === 'voll') { k.flaeche = col; k.farbe = V.aufFlaeche(col); }
    else if (s.fuellung === 'hell') { k.flaeche = s.stil === 'C' ? t.P.flaeche : V.mischen(col, '#FFFFFF', 0.88); k.linieLinks = L(3, col); }
    else if (s.fuellung === 'rand') { mix(k, rahmen(1, col)); }
    else { k.linieLinks = L(3, col); k.ecken = 0; }
    return k;
  }
  function tf(t, s, k) { return s.fuellung === 'voll' ? k.farbe : t.f; }   // Titelfarbe im Kasten
  function abc(ex, a, b, cc) {
    return [
      { name: 'A Original', s: mix(mix({ stil: 'A', akzent: 'auftrag', form: 'rund', fuellung: 'rand' }, ex), a || {}) },
      { name: 'B Original', s: mix(mix({ stil: 'B', akzent: 'chip', form: 'rund', fuellung: 'rand' }, ex), b || {}) },
      { name: 'C Original', s: mix(mix({ stil: 'C', akzent: 'auftrag', form: 'eckig', fuellung: 'rand' }, ex), cc || {}) }
    ];
  }
  function nv(name, s) { return { name: name, s: s }; }
  var ALLE = ['stil', 'form', 'fuellung', 'akzent', 'icon', 'groesse'], TAB = ['stil', 'akzent', 'groesse'];
  var GF = 'Felder und Lerncheck', GT = 'Tabellen';
  function reg(id, name, gruppe, beschr, standard, schalter, varianten, bau) {
    V.registriere({ id: id, name: name, gruppe: gruppe, beschreibung: beschr, standard: standard, schalter: schalter, varianten: varianten,
      bau: function (s) { return bau(s, T(s)); } });
  }
  function stufen(s, m) {
    var A = function (r) { return V.farbe({ stil: 'A' }, r); }, B = function (r) { return V.farbe({ stil: 'B' }, r); };
    if (m === 'ampel') return [A('gruen'), A('lerncheck'), V.mischen(A('lerncheck'), B('chip'), 0.6), V.mischen(B('chip'), B('auftrag'), 0.2)];
    if (s.stil === 'B') return [V.farbe(s, 'wissen'), V.farbe(s, 'einstieg'), V.farbe(s, 'chip'), V.farbe(s, 'auftrag')];
    if (s.stil === 'C') return [V.farbe(s, 'lerncheck'), V.farbe(s, 'auftrag'), V.farbe(s, 'wissen'), V.farbe(s, 'einstieg')];
    return [V.farbe(s, 'gruen'), V.farbe(s, 'lerncheck'), V.farbe(s, 'wissen'), V.farbe(s, 'auftrag')];
  }
  function rot() { return V.mischen(V.farbe({ stil: 'B' }, 'chip'), V.farbe({ stil: 'B' }, 'auftrag'), 0.2); }
  var NB = ' ';
  function rep(z, n) { var o = ''; for (var i = 0; i < n; i++) o += z; return o; }

  /* ===================== B3: Felder und Lerncheck ===================== */

  /* 1 Notizlinien */
  reg('notizlinien', 'Notizlinien', GF, 'Linien zum Schreiben', { akzent: 'wissen', fuellung: 'rand' }, ['stil', 'akzent', 'icon', 'groesse'],
    abc({ v: 'lin' }).concat([
      nv('Gepunktet (gestrichelt)', { v: 'punkt', stil: 'A', akzent: 'wissen' }), nv('Kariert', { v: 'kar', stil: 'A', akzent: 'wissen' }),
      nv('Heftrand links', { v: 'rand', stil: 'A', akzent: 'wissen' }), nv('Kompakt, nur Linien', { v: 'kmp', stil: 'A', akzent: 'auftrag' }),
      nv('Neu: eine einzelne Linie', { v: 'eine', stil: 'B', akzent: 'chip' }), nv('Neu: viele Linien (Seite)', { v: 'viele', stil: 'C', akzent: 'auftrag' })]),
    function (s, t) {
      var m = s.v || 'lin', out = [];
      if (m !== 'kmp' && m !== 'eine') out.push(lab(t, s, R(s, 'etikett'), 'Notizen', { danach: 2 }, 'marker'));
      if (m === 'kar') {
        var z = [], i, j;
        for (i = 0; i < 6; i++) { var r = []; for (j = 0; j < 12; j++) r.push(c('')); z.push(r); }
        out.push(TB(R(s, 'raster'), 'Karoraster', 0, rep('1,', 12).split(',').slice(0, 12).map(Number), z, { linie: t.ln, linienbreite: 0.5, innenV: t.k ? 1.4 : 2, innenH: 1 }));
        return out;
      }
      var n = m === 'eine' ? 1 : m === 'viele' ? 12 : 5;
      var lin = { groesse: t.gk, zeilenhoehe: m === 'kmp' ? 1.55 : 1.85, linieUnten: L(m === 'kmp' ? 0.75 : 1, m === 'kmp' ? t.dk : t.ln, m === 'punkt' ? 'gestrichelt' : 'voll') };
      if (m === 'rand') lin.linieLinks = L(2, t.f, 'voll', 8);
      for (var q = 0; q < n; q++) out.push(P(R(s, 'linie'), 'Linie', '', pv(t, lin)));
      return out;
    });

  /* 2 Schreibfeld mit Titel auf dem Rand */
  reg('schreibfeld', 'Schreibfeld mit Titel', GF, 'Titel und Feld zum Ausfüllen', { akzent: 'wissen', fuellung: 'rand' }, ALLE,
    abc({ v: 'rand' }, {}, {}, {}).concat([
      nv('Titel als Kapsel', { v: 'kapsel', stil: 'A', akzent: 'wissen', form: 'pille' }), nv('Balken links, Titel innen', { v: 'balken', stil: 'A', akzent: 'wissen', fuellung: 'balken' }),
      nv('Gestrichelt', { v: 'gestr', stil: 'A', akzent: 'wissen' }), nv('Titelstreifen dunkel', { v: 'dunkel', stil: 'A', akzent: 'auftrag' }),
      nv('Neu: Feld hell gefüllt', { v: 'rand', stil: 'B', akzent: 'chip', fuellung: 'hell' })]),
    function (s, t) {
      var m = s.v || 'rand', key = 'sf-' + m, out = [], bd = t.ln, base = { kasten: key, innen: t.k ? 4 : 5, ecken: t.r }, titel, feld, fl = fuell(t, s);
      if (m === 'rand') { mix(base, rahmen(1, s.fuellung === 'rand' ? t.ln : t.f)); mix(base, s.fuellung === 'rand' ? {} : fl); }
      if (m === 'kapsel') mix(base, rahmen(1, t.ln));
      if (m === 'balken') { base.linieLinks = L(4, t.f, 'voll', 4); base.ecken = 0; }
      if (m === 'gestr') mix(base, rahmen(1, t.f, 'gestrichelt'));
      if (m === 'dunkel') { mix(base, rahmen(1, t.dk)); base.ecken = 0; }
      titel = pv(t, mix(mix({ groesse: t.k ? 7.5 : 8.5, fett: true, versal: 'gross', laufweite: 1.2, farbe: t.md, symbol: s.icon === 'an' ? 'marke' : null, symbolFarbe: t.f }, base), {}));
      if (m === 'kapsel') { titel = pv(t, mix(rahmen(1, t.f), { groesse: t.k ? 7.5 : 8.5, fett: true, versal: 'gross', laufweite: 1.2, farbe: t.f, ecken: 14, innen: 3, einzugRechts: 105, danach: 4,
        symbol: s.icon === 'an' ? 'marke' : null, symbolFarbe: t.f })); }
      if (m === 'balken') titel.farbe = t.f;
      if (m === 'dunkel') { titel.flaeche = t.dk; titel.farbe = '#FFFFFF'; titel.symbolFarbe = '#FFFFFF'; }
      feld = pv(t, mix({ zeilenhoehe: 1.9, groesse: t.gs + 1 }, base));
      if (m === 'kapsel') feld = pv(t, mix({ zeilenhoehe: 1.9, groesse: t.gs + 1, kasten: key, innen: 5, ecken: t.r }, rahmen(1, t.ln)));
      if (m === 'balken') mix(feld, fl);
      if (m === 'balken' && !fl.flaeche) feld.flaeche = t.cr;
      out.push(P(R(s, 'titel'), 'Titel', 'Mein Beleg', titel));
      for (var i = 0; i < 3; i++) out.push(P(R(s, 'feld'), 'Feld', '', feld));
      return out;
    });

  /* 3 Ankreuzkästchen */
  var AKTEXT = ['Ich kann den Begriff mit eigenen Worten erklären.', 'Ich habe ein Beispiel aus meinem Alltag gefunden.', 'Ich habe meine Lösung mit der Musterlösung verglichen.'];
  reg('ankreuz', 'Ankreuzkästchen', GF, 'Fertig-wenn-Liste mit ☐', { akzent: 'gruen', fuellung: 'hell' }, ALLE,
    [nv('A Original (Fertig-wenn-Karte)', { v: 'karte', stil: 'A', akzent: 'gruen', fuellung: 'hell' }), nv('B Original (rostroter Rand)', { v: 'karte', stil: 'B', akzent: 'chip', fuellung: 'rand' }),
      nv('C Original (eckig, grüner Rand)', { v: 'karte', stil: 'C', akzent: 'gruen', fuellung: 'rand', form: 'eckig' }),
      nv('Kreuz statt Haken', { v: 'kreuz', stil: 'A', akzent: 'gruen', fuellung: 'hell' }), nv('Ganze Zeile als Karte', { v: 'zeile', stil: 'A', akzent: 'wissen' }),
      nv('Gross, gefüllt, ohne Rundung', { v: 'gross', stil: 'A', akzent: 'auftrag', fuellung: 'voll', form: 'eckig' }),
      nv('Neu: teils angekreuzt', { v: 'gesetzt', stil: 'B', akzent: 'gruen', fuellung: 'hell' })],
    function (s, t) {
      var m = s.v || 'karte', out = [], zeichen = m === 'kreuz' ? '☒' : '☐', i;
      if (m === 'zeile' || m === 'gross') {
        out.push(P(R(s, 'titel'), 'Titel', 'Fertig, wenn …', pv(t, { fett: true, farbe: t.f, danach: 4, symbol: s.icon === 'an' ? 'haken' : null, symbolFarbe: t.f })));
        for (i = 0; i < 3; i++) {
          var v = m === 'zeile' ? pv(t, mix(rahmen(1, t.ln), { innen: t.k ? 4 : 6, ecken: t.r, danach: 4 })) : pv(t, { flaeche: t.f, farbe: V.aufFlaeche(t.f), innen: t.k ? 5 : 8, ecken: 0, danach: 3, groesse: t.gs + 2 });
          out.push(P(R(s, 'punkt'), 'Punkt', zeichen + NB + ' ' + AKTEXT[i], v));
        }
        return out;
      }
      var k = box(t, s, 'ak-' + m), tit = tf(t, s, k);
      out.push(P(R(s, 'titel'), 'Titel', 'Fertig, wenn …', pv(t, mix(mix({}, k), { fett: true, farbe: tit, symbol: s.icon === 'an' ? 'haken' : null, symbolFarbe: tit }))));
      for (i = 0; i < 3; i++) out.push(P(R(s, 'punkt'), 'Punkt', (m === 'gesetzt' && i < 2 ? '☑' : zeichen) + NB + ' ' + AKTEXT[i], pv(t, k)));
      return out;
    });

  /* 4 Radiokreise */
  var RAD = ['Ich stimme zu.', 'Ich stimme teilweise zu.', 'Ich stimme nicht zu.'];
  reg('radio', 'Radiokreise', GF, 'Einfachauswahl mit ○ / ●', { akzent: 'auftrag', fuellung: 'rand' }, ALLE,
    [nv('A Original (Kreise)', { v: 'plain', stil: 'A', akzent: 'auftrag' }), nv('B Original (Kasten)', { v: 'box', stil: 'B', akzent: 'chip', form: 'rund' }),
      nv('C Original (dünn, eckig)', { v: 'lines', stil: 'C', akzent: 'auftrag', form: 'eckig' }), nv('Gewählt (Punkt)', { v: 'gewaehlt', stil: 'A', akzent: 'auftrag' }),
      nv('Optionen als Karten', { v: 'karten', stil: 'B', akzent: 'chip' }), nv('Segment-Pillen', { v: 'pillen', stil: 'A', akzent: 'auftrag', form: 'pille' }),
      nv('Neu: Ja / Nein', { v: 'janein', stil: 'C', akzent: 'auftrag' })],
    function (s, t) {
      var m = s.v || 'plain', out = [], i, fr = 'Wie sehr stimmst du dieser Aussage zu?';
      var q = pv(t, { fett: true, farbe: t.dk, danach: 4 });
      out.push(P(R(s, 'frage'), 'Frage', fr, q));
      if (m === 'pillen' || m === 'janein') {
        var ws = m === 'pillen' ? RAD : ['Ja', 'Nein'], row = ws.map(function (w, k) {
          return c(w, k === 1 && m === 'pillen' ? { fuellung: t.f, farbe: V.aufFlaeche(t.f), fett: true, ausrichtung: 'mitte' } : { ausrichtung: 'mitte', farbe: t.f, fett: true });
        });
        out.push(TB(R(s, 'segment'), 'Auswahl', 0, ws.map(function () { return 1; }), [row], ta(t, { linie: t.f, linienbreite: 1.25, innenV: t.k ? 1 : 2 })));
        return out;
      }
      var k = box(t, s, 'rd-' + m);
      for (i = 0; i < 3; i++) {
        var sel = (m === 'gewaehlt' || m === 'karten') && i === 1, z = sel ? '●' : '○', v;
        if (m === 'plain' || m === 'gewaehlt') v = pv(t, { danach: 3, fett: sel });
        else if (m === 'box') v = pv(t, mix(box(t, mix(mix({}, s), { fuellung: 'rand' }), 'rd-box'), {}));
        else if (m === 'lines') v = pv(t, { linieUnten: L(0.75, t.ln), innen: 0, danach: 3, davor: 0 });
        else v = pv(t, mix(rahmen(sel ? 1.5 : 1, sel ? t.f : t.ln), { innen: t.k ? 3 : 5, ecken: t.r, danach: 4, flaeche: sel ? t.hell : null, fett: sel }));
        out.push(P(R(s, 'option'), 'Option', z + NB + ' ' + RAD[i], v));
      }
      return out;
    });

  /* 5 Auswahlliste */
  reg('auswahlliste', 'Auswahlliste', GF, 'Textliste: Feld «Bitte wählen» mit Optionen (kein echtes Dropdown)', { akzent: 'auftrag', fuellung: 'rand' }, ALLE,
    [nv('A Original (eckig, Rundung 8)', { v: 'a', stil: 'A', akzent: 'auftrag' }), nv('B Original (Pille)', { v: 'a', stil: 'B', akzent: 'chip', form: 'pille' }),
      nv('C Original (eckig, Sandlinie)', { v: 'a', stil: 'C', akzent: 'auftrag', form: 'eckig' }), nv('Nur Unterstrich', { v: 'strich', stil: 'A', akzent: 'auftrag' }),
      nv('Dunkel gefüllt', { v: 'dunkel', stil: 'A', akzent: 'auftrag' }), nv('Pfeilblock', { v: 'pfeil', stil: 'A', akzent: 'auftrag' }),
      nv('Zugeklappt', { v: 'zu', stil: 'A', akzent: 'auftrag' }), nv('Neu: hell gefüllt', { v: 'hell', stil: 'B', akzent: 'chip', fuellung: 'hell' })],
    function (s, t) {
      var m = s.v || 'a', out = [], i, opts = ['Möglichkeit A', 'Möglichkeit B', 'Möglichkeit C'];
      out.push(lab(t, s, R(s, 'etikett'), 'Meine Wahl', { farbe: t.md, danach: 3 }));
      if (m === 'pfeil') {
        out.push(TB(R(s, 'feld'), 'Feld', 0, [6, 1], [[c('Bitte wählen …', { linie: t.f }), c('▾', { fuellung: t.f, farbe: V.aufFlaeche(t.f), ausrichtung: 'mitte', linie: t.f })]], ta(t, { linie: t.f, linienbreite: 1.5 })));
      } else {
        var f = pv(t, { innen: t.k ? 4 : 6, ecken: s.form === 'eckig' ? 0 : (m === 'a' && s.stil === 'A' && s.form !== 'pille' ? 8 : t.r), danach: 0 });
        if (m === 'strich') { f.linieUnten = L(2, t.f); f.ecken = 0; f.innen = 3; f.danach = 2; }
        else if (m === 'dunkel') { f.flaeche = t.dk; f.farbe = '#FFFFFF'; mix(f, rahmen(1.5, t.dk)); }
        else { mix(f, rahmen(1.5, t.f)); if (m === 'hell' || s.fuellung === 'hell') f.flaeche = t.hell; }
        out.push(P(R(s, 'feld'), 'Feld', '▾ Bitte wählen …', f));
      }
      if (m === 'zu') return out;
      for (i = 0; i < 3; i++) {
        var o = pv(t, { innen: t.k ? 3 : 5, davor: 0, danach: 0, kasten: 'al-' + m, ecken: 0 });
        if (m === 'strich') { o = pv(t, { innen: 0, linieUnten: L(0.75, t.ln), danach: 2 }); }
        else { mix(o, rahmen(1, t.ln)); if (i === 0) { o.flaeche = t.cr; o.fett = true; } }
        out.push(P(R(s, 'option'), 'Option', opts[i], o));
      }
      return out;
    });

  /* 6 Lückensatz */
  function luecke(m, n) {
    if (m === 'durch') return rep('_', n);
    if (m === 'kaesten') return '[' + rep(NB, n) + ']';
    if (m === 'pillen') return '(▾ wählen)';
    return rep('.', n);
  }
  reg('lueckensatz', 'Lückensatz', GF, 'Text mit Lücken zum Ausfüllen', { akzent: 'naechstes', fuellung: 'rand' }, ALLE,
    [nv('B Original (Stift, gepunktet)', { v: 'punkt', stil: 'B', akzent: 'naechstes', fuellung: 'rand', icon: 'an' }), nv('A Original (Creme, Balken)', { v: 'punkt', stil: 'A', akzent: 'wissen', fuellung: 'hell' }),
      nv('C Original (eckig)', { v: 'punkt', stil: 'C', akzent: 'auftrag', fuellung: 'rand', form: 'eckig' }), nv('Durchgezogene Linie', { v: 'durch', stil: 'A', akzent: 'wissen', fuellung: 'hell' }),
      nv('Lücken als Kästchen', { v: 'kaesten', stil: 'A', akzent: 'auftrag', fuellung: 'rand' }), nv('Lücken als Auswahl-Pillen', { v: 'pillen', stil: 'B', akzent: 'chip', fuellung: 'rand' }),
      nv('Mit Wortbank', { v: 'wortbank', stil: 'A', akzent: 'wissen', fuellung: 'hell' }), nv('Neu: drei nummerierte Sätze', { v: 'nummer', stil: 'C', akzent: 'auftrag', fuellung: 'rand', form: 'eckig' })],
    function (s, t) {
      var m = s.v || 'punkt', out = [], k = box(t, s, 'lk-' + m), lm = m === 'wortbank' || m === 'nummer' ? 'durch' : m, n = lm === 'kaesten' ? 14 : 18;
      var sym = { symbol: s.icon === 'an' ? 'marker' : null, symbolFarbe: tf(t, s, k) };
      if (m === 'nummer') {
        out.push(P(R(s, 'satz'), 'Satz', '1. Eine Entscheidung ist erst echt, wenn es mindestens ' + luecke(lm, 12) + ' Möglichkeiten gibt.', pv(t, mix(mix({}, k), sym))));
        out.push(P(R(s, 'satz'), 'Satz', '2. Wer ' + luecke(lm, 12) + ' wählt, nimmt die Folgen in Kauf.', pv(t, k)));
        out.push(P(R(s, 'satz'), 'Satz', '3. Ein guter Kompromiss ist ' + luecke(lm, 12) + ' für alle Beteiligten.', pv(t, k)));
        return out;
      }
      out.push(P(R(s, 'satz'), 'Satz', 'Eine Entscheidung ist erst echt, wenn es mindestens zwei ' + luecke(lm, n) + ' gibt und die Folgen ' + luecke(lm, n) + ' sind.',
        pv(t, mix(mix(mix({}, k), sym), { zeilenhoehe: 1.8 }))));
      if (m === 'wortbank') out.push(P(R(s, 'bank'), 'Wortbank', '<b>Wortbank:</b> Möglichkeiten · offen · Wert · Folge', pv(t, mix(mix({}, k), { groesse: t.gk, fett: false }))));
      return out;
    });

  /* 7 Zuordnungskärtchen A–H */
  var ZK = ['Entscheidung', 'Möglichkeit', 'Folge', 'Wert', 'Ziel', 'Konflikt', 'Kompromiss', 'Verzicht'], BU = 'ABCDEFGH', KR = 'ⒶⒷⒸⒹⒺⒻⒼⒽ';
  reg('zuordnung', 'Zuordnungskärtchen', GF, 'Kärtchen A–H zum Zuordnen oder Ausschneiden', { akzent: 'naechstes', fuellung: 'rand' }, ['stil', 'akzent', 'fuellung', 'groesse'],
    [nv('B Original (Rahmen sandbraun)', { v: 'rand', stil: 'B', akzent: 'naechstes' }), nv('A Original', { v: 'rand', stil: 'A', akzent: 'einstieg' }), nv('C Original (eckig)', { v: 'rand', stil: 'C', akzent: 'einstieg' }),
      nv('Gefüllt, Weiss als Abstand', { v: 'gefuellt', stil: 'A', akzent: 'wissen' }), nv('Buchstabe im Kreis', { v: 'kreis', stil: 'B', akzent: 'naechstes' }),
      nv('Pillen, nur Linien', { v: 'linie', stil: 'A', akzent: 'wissen' }), nv('Dunkel', { v: 'dunkel', stil: 'A', akzent: 'auftrag' }), nv('Neu: leer zum Beschriften', { v: 'leer', stil: 'C', akzent: 'einstieg' })],
    function (s, t) {
      var m = s.v || 'rand', zeilen = [], i, j, a = { innenV: t.k ? 2 : 3.5, innenH: 2.5 };
      for (j = 0; j < 2; j++) {
        var row = [];
        for (i = 0; i < 4; i++) {
          var n = j * 4 + i, h = m === 'kreis' ? '<b>' + KR.charAt(n) + '</b> ' + ZK[n] : m === 'leer' ? '<b>' + BU.charAt(n) + '</b>' : '<b>' + BU.charAt(n) + '</b> ' + ZK[n], ab = {};
          if (m === 'gefuellt') ab = { fuellung: t.hell };
          if (m === 'dunkel') ab = { fuellung: t.dk, farbe: '#FFFFFF' };
          if (m === 'leer') ab = { innenV: 7 };
          row.push(c(h, ab));
        }
        zeilen.push(row);
      }
      var tab = mix(ta(t, { linie: t.f, linienbreite: 1.25 }), a);
      if (m === 'gefuellt' || m === 'dunkel') { tab.linie = '#FFFFFF'; tab.linienbreite = 3; }
      if (m === 'linie') { tab.nurWaagrecht = true; }
      if (m === 'dunkel') tab.linie = '#FFFFFF';
      return [TB(R(s, 'kaertchen'), 'Kärtchen', 0, [1, 1, 1, 1], zeilen, tab)];
    });

  /* 8 Lerncheck: Stufenkarten */
  var ST = ['sicher', 'meistens', 'unsicher', 'noch nicht'], STT = ['Ich kann es erklären.', 'Ich kann es meistens.', 'Ich bin unsicher.', 'Ich brauche noch Hilfe.'];
  reg('lerncheck-stufen', 'Lerncheck-Stufen', GF, 'Vier Stufenkarten: sicher / meistens / unsicher / noch nicht', { akzent: 'auftrag' }, ['stil', 'groesse'],
    [nv('A Original (Farbstreifen, Creme)', { v: 'kopf', stil: 'A' }), nv('B Original (Olive / Sand / Orange / Dunkel)', { v: 'kopf', stil: 'B' }), nv('C Original (Braunstufen)', { v: 'kopf', stil: 'C' }),
      nv('Balken links', { v: 'balken', stil: 'A' }), nv('Umrandet in Stufenfarbe', { v: 'rand', stil: 'B' }), nv('Kompakt, Pillen mit Punkt', { v: 'kompakt', stil: 'A' }),
      nv('Voll gefüllt', { v: 'voll', stil: 'C' }), nv('Ampel (grün / gelb / orange / rot)', { v: 'ampel', stil: 'A' })],
    function (s, t) {
      var m = s.v || 'kopf', col = stufen(s, m), i, row, row2, tab = ta(t, { linie: '#FFFFFF', linienbreite: 3, innenV: t.k ? 1.2 : 2.4, innenH: 2.5 });
      var on = function (x) { return V.aufFlaeche(x); };
      if (m === 'balken') {
        var z = col.map(function (x, k) { return [c('<b>' + ST[k] + '</b>', { fuellung: x, farbe: on(x) }), c(STT[k], { fuellung: t.cr })]; });
        return [TB(R(s, 'karten'), 'Stufen', 0, [1, 4], z, tab)];
      }
      if (m === 'kompakt') {
        row = col.map(function (x, k) { return c('● ' + ST[k], { fuellung: V.mischen(x, '#FFFFFF', 0.85), farbe: x, fett: true, ausrichtung: 'mitte' }); });
        return [TB(R(s, 'pillen'), 'Stufen', 0, [1, 1, 1, 1], [row], mix(tab, { innenV: t.k ? 0.8 : 1.4 }))];
      }
      row = col.map(function (x, k) {
        if (m === 'rand') return c('<b>' + ST[k] + '</b>', { farbe: x, ausrichtung: 'mitte', linie: x });
        return c('<b>' + ST[k] + '</b>', { fuellung: x, farbe: on(x), ausrichtung: 'mitte' });
      });
      row2 = col.map(function (x, k) {
        if (m === 'rand') return c(STT[k], { linie: x });
        if (m === 'voll' || m === 'ampel') return c(STT[k], { fuellung: V.mischen(x, '#FFFFFF', 0.2), farbe: on(V.mischen(x, '#FFFFFF', 0.2)) });
        return c(STT[k], { fuellung: t.cr });
      });
      if (m === 'rand') { tab.linienbreite = 1.5; tab.linie = t.ln; }
      return [TB(R(s, 'karten'), 'Stufen', 1, [1, 1, 1, 1], [row, row2], tab)];
    });

  /* 9 Lerncheck: «Ich kann …»-Tabelle */
  var IK = ['Ich kann den Begriff erklären.', 'Ich kann ein Beispiel nennen.', 'Ich kann die Folgen abschätzen.'];
  reg('ichkann', 'Ich-kann-Tabelle', GF, 'Aussagen mit Kreisen für die Selbsteinschätzung', { akzent: 'auftrag' }, TAB,
    [nv('A Original (Kopf dunkel, Kreise)', { v: 'a', stil: 'A' }), nv('B Original', { v: 'a', stil: 'B' }), nv('C Original (Braunstufen, Kästchen)', { v: 'braun', stil: 'C' }),
      nv('Beiger Kopf, gewählt markiert', { v: 'beige', stil: 'A' }), nv('Kreise in Stufenfarben', { v: 'farbig', stil: 'B' }), nv('Ohne Spaltenlinien, kompakt', { v: 'kmp', stil: 'A' }),
      nv('Neu: Ampelkopf mit Kästchen', { v: 'ampel', stil: 'C' })],
    function (s, t) {
      var m = s.v || 'a', col = stufen(s, m === 'ampel' ? 'ampel' : ''), i, j, zeilen = [], head = [c('Ich kann …')], sym = (m === 'braun' || m === 'ampel') ? '☐' : '○';
      for (i = 0; i < 4; i++) {
        var ab = { ausrichtung: 'mitte', fett: true };
        if (m === 'braun' || m === 'ampel') { ab.fuellung = m === 'ampel' ? col[i] : col[i]; ab.farbe = V.aufFlaeche(col[i]); }
        if (m === 'farbig') { ab.fuellung = col[i]; ab.farbe = V.aufFlaeche(col[i]); }
        head.push(c(ST[i], ab));
      }
      if (m === 'braun' || m === 'ampel' || m === 'farbig') head[0] = c('Ich kann …', { fuellung: t.dk, farbe: '#FFFFFF', fett: true });
      for (j = 0; j < 3; j++) {
        var r = [c(IK[j])];
        for (i = 0; i < 4; i++) {
          var on = (m === 'beige' && i === (j + 1) % 4), ab2 = { ausrichtung: 'mitte' };
          if (m === 'farbig') ab2.farbe = col[i];
          if (on) { ab2.fuellung = t.hell; ab2.fett = true; }
          r.push(c(on ? '●' : sym, ab2));
        }
        zeilen.push(r);
      }
      zeilen.unshift(head);
      var tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 0.8 : 1.8 });
      if (m === 'beige') { tab.kopfFuellung = t.P.flaeche; tab.kopfText = t.dk; }
      if (m === 'kmp') { tab.nurWaagrecht = true; tab.innenV = 0.6; }
      return [TB(R(s, 'tabelle'), 'Ich kann …', 1, [3.2, 1.3, 1.3, 1.3, 1.3], zeilen, tab)];
    });

  /* 10 Lerncheck: drei Notizfelder */
  reg('notizfelder', 'Drei Notizfelder', GF, 'Mein Beleg / Mein nächster Schritt / Offene Fragen', { akzent: 'auftrag' }, TAB,
    [nv('A Original', { v: 'a', stil: 'A' }), nv('B Original (Rundkästen)', { v: 'rund', stil: 'B', akzent: 'chip' }), nv('C Original (hellbeiger Kopf, eckig)', { v: 'c', stil: 'C' }),
      nv('Farbbalken oben', { v: 'balken', stil: 'A', akzent: 'wissen' }), nv('Mit Linien', { v: 'linien', stil: 'A' }), nv('Dunkler Titelstreifen', { v: 'dunkel', stil: 'B', akzent: 'auftrag' }),
      nv('Neu: zwei Felder', { v: 'zwei', stil: 'C' })],
    function (s, t) {
      var m = s.v || 'a', titel = m === 'zwei' ? ['Mein Beleg', 'Mein nächster Schritt'] : ['Mein Beleg', 'Mein nächster Schritt', 'Offene Fragen'], n = titel.length, i, zeilen = [];
      zeilen.push(titel.map(function (x) { return c(x, { fett: true }); }));
      var body = function (h) { var r = []; for (i = 0; i < n; i++) r.push(c('', { innenV: h })); return r; };
      if (m === 'linien') { for (i = 0; i < 3; i++) zeilen.push(body(t.k ? 2.2 : 3)); } else zeilen.push(body(t.k ? 7 : 11));
      var tab = ta(t, { kopfFuellung: t.P.flaeche, kopfText: t.dk });
      if (m === 'rund') { tab.kopfFuellung = t.cr; tab.kopfText = t.f; tab.linie = t.f; tab.linienbreite = 1; }
      if (m === 'c') { tab.kopfFuellung = t.P.flaeche; tab.linie = t.P.linie; }
      if (m === 'balken') { tab.kopfFuellung = t.f; tab.kopfText = V.aufFlaeche(t.f); }
      if (m === 'dunkel') { tab.kopfFuellung = t.dk; tab.kopfText = '#FFFFFF'; }
      if (m === 'linien') tab.nurWaagrecht = true;
      return [TB(R(s, 'felder'), 'Notizfelder', 1, titel.map(function () { return 1; }), zeilen, tab)];
    });

  /* 11 Skala 1–5 */
  reg('skala', 'Skala 1–5', GF, 'Selbsteinschätzung auf einer Skala', { akzent: 'wissen' }, ['stil', 'akzent', 'groesse'],
    [nv('A Original (Karten hell nach dunkel)', { v: 'verlauf', stil: 'A', akzent: 'auftrag' }), nv('B Original (Kreise)', { v: 'kreise', stil: 'B', akzent: 'chip' }),
      nv('C Original (Kacheln)', { v: 'kacheln', stil: 'C', akzent: 'auftrag' }), nv('Punkte (gefüllt = trägt mit)', { v: 'punkte', stil: 'A', akzent: 'wissen' }),
      nv('Zahlenkästchen, 4 gewählt', { v: 'zahl', stil: 'B', akzent: 'chip' }), nv('Verlauf mit Marker', { v: 'marker', stil: 'A', akzent: 'wissen' }),
      nv('Neu: mit Endbeschriftung', { v: 'ende', stil: 'C', akzent: 'wissen' })],
    function (s, t) {
      var m = s.v || 'verlauf', out = [], i, zahl = [], grad = [], tab = ta(t, { linie: '#FFFFFF', linienbreite: 2, innenV: t.k ? 1.2 : 2.4 });
      out.push(lab(t, s, R(s, 'etikett'), 'Wie sicher fühlst du dich? 1 = gar nicht, 5 = sehr sicher', { danach: 3, versal: null, laufweite: 0, fett: true, farbe: t.dk, groesse: t.gk }));
      for (i = 0; i < 5; i++) grad.push(V.mischen('#FFFFFF', t.f, 0.12 + i * 0.22));
      var ctr = function (x, ab) { return c(x, mix({ ausrichtung: 'mitte' }, ab || {})); };
      if (m === 'verlauf' || m === 'marker' || m === 'ende') {
        var r0 = grad.map(function (g, k) { return ctr('<b>' + (k + 1) + '</b>', { fuellung: g, farbe: V.aufFlaeche(g) }); }), z = [r0];
        if (m === 'marker') z.push([ctr(''), ctr(''), ctr(''), ctr('▲', { farbe: t.f }), ctr('')]);
        if (m === 'ende') z.push([c('gar nicht', { ausrichtung: 'links' }), ctr(''), ctr(''), ctr(''), c('sehr', { ausrichtung: 'rechts' })]);
        out.push(TB(R(s, 'skala'), 'Skala', 0, [1, 1, 1, 1, 1], z, tab));
      } else if (m === 'kreise') {
        out.push(TB(R(s, 'skala'), 'Skala', 0, [1, 1, 1, 1, 1], [[1, 2, 3, 4, 5].map(function (n) { return ctr('○ ' + n); })], mix(tab, { linienbreite: 0 })));
      } else if (m === 'kacheln') {
        out.push(TB(R(s, 'skala'), 'Skala', 0, [1, 1, 1, 1, 1], [[1, 2, 3, 4, 5].map(function (n) { return ctr('<b>' + n + '</b>', { fuellung: t.cr }); })], mix(tab, { linie: t.f, linienbreite: 1 })));
      } else if (m === 'punkte') {
        out.push(TB(R(s, 'skala'), 'Skala', 0, [1, 1, 1, 1, 1], [[1, 2, 3, 4, 5].map(function (n) { return ctr(n <= 3 ? '●' : '○', { farbe: t.f }); }),
          [1, 2, 3, 4, 5].map(function (n) { return ctr(String(n), {}); })], mix(tab, { linienbreite: 0 })));
      } else {
        out.push(TB(R(s, 'skala'), 'Skala', 0, [1, 1, 1, 1, 1], [[1, 2, 3, 4, 5].map(function (n) { return n === 4 ? ctr('<b>4</b>', { fuellung: t.f, farbe: V.aufFlaeche(t.f) }) : ctr(String(n)); })],
          mix(tab, { linie: t.f, linienbreite: 1 })));
      }
      return out;
    });

  /* 12 Knöpfe (nur gestaltete Text-Pillen) */
  reg('knoepfe', 'Knöpfe', GF, '«Formular leeren» und «Drucken» als gestaltete Textzeilen', { akzent: 'chip' }, ALLE,
    [nv('B Original (Umriss-Pillen)', { v: 'umriss', stil: 'B', akzent: 'chip', form: 'pille' }), nv('A Original (Umriss, Ecke 6)', { v: 'umriss', stil: 'A', akzent: 'auftrag', form: 'rund' }),
      nv('C Original (eckig)', { v: 'umriss', stil: 'C', akzent: 'auftrag', form: 'eckig' }), nv('Gefüllt dunkel', { v: 'dunkel', stil: 'A', akzent: 'auftrag', form: 'pille' }),
      nv('Hauptknopf gefüllt, zweiter hell', { v: 'haupt', stil: 'B', akzent: 'chip', form: 'pille' }), nv('Text-Links', { v: 'links', stil: 'A', akzent: 'wissen' }),
      nv('Mit Symbol', { v: 'symbol', stil: 'A', akzent: 'auftrag', form: 'pille', icon: 'an' }), nv('Unterkante', { v: 'kante', stil: 'B', akzent: 'chip', form: 'eckig' }),
      nv('Neu: drei Knöpfe', { v: 'drei', stil: 'C', akzent: 'auftrag', form: 'eckig' })],
    function (s, t) {
      var m = s.v || 'umriss', ws = ['Formular leeren', 'Drucken'], out = [], sy = ['papierkorb', 'pdf', 'haken'];
      if (m === 'drei') ws = ['Formular leeren', 'Speichern', 'Drucken'];
      ws.forEach(function (w, i) {
        var v = pv(t, { groesse: t.k ? 9 : 10, fett: true, ausrichtung: 'mitte', innen: t.k ? 3 : 5, ecken: t.rg, einzugRechts: Math.max(40, 120 - Math.round(w.length * 2.4)), davor: 0, danach: 5, farbe: t.f });
        if (m === 'umriss') mix(v, rahmen(1.25, t.f));
        if (m === 'dunkel') { v.flaeche = t.dk; v.farbe = '#FFFFFF'; }
        if (m === 'haupt') { if (i === 0) { v.flaeche = t.f; v.farbe = V.aufFlaeche(t.f); } else { mix(v, rahmen(1, t.ln)); v.flaeche = t.cr; } }
        if (m === 'links') { v.innen = 0; v.ecken = 0; v.ausrichtung = 'links'; v.unterstrichen = true; v.einzugRechts = 0; v.danach = 3; v.davor = 0; delete v.flaeche; }
        if (m === 'symbol') { mix(v, rahmen(1.25, t.f)); v.symbol = s.icon === 'an' ? sy[i] : null; v.symbolFarbe = t.f; }
        if (m === 'kante') { v.linieUnten = L(3, t.f); v.ecken = 0; v.flaeche = t.cr; }
        if (m === 'drei') { mix(v, rahmen(1.25, t.f)); if (i === 1) { v.flaeche = t.f; v.farbe = V.aufFlaeche(t.f); } }
        out.push(P(R(s, 'knopf' + i), 'Knopf', w, v));
      });
      return out;
    });

  /* ===================== B4: Tabellen ===================== */

  function vorsp(t, s) { return s.stil === 'C' ? t.P.flaeche : t.cr; }
  function fol(n, x, y) { var o = []; for (var i = 0; i < n; i++) o.push(c(x + ' ' + (i + 1), y)); return o; }

  /* 13 Arbeitstabelle */
  reg('arbeitstabelle', 'Arbeitstabelle', GT, 'Dunkler Kopf, Vorspalte in Creme', { akzent: 'auftrag' }, TAB,
    [nv('A Original (Kopf dunkel)', { v: 'dunkel', stil: 'A' }), nv('B Original (eckig)', { v: 'dunkel', stil: 'B' }), nv('C Original (Sandlinien)', { v: 'dunkel', stil: 'C' }),
      nv('Kopf hell, Linie unten', { v: 'hell', stil: 'A' }), nv('Vorspalte dunkel gefüllt', { v: 'vordunkel', stil: 'B' }), nv('Nur Haarlinien (Lesetabelle)', { v: 'haar', stil: 'C' }),
      nv('Neu: Akzentkopf, kompakt', { v: 'dunkel', stil: 'A', akzent: 'wissen', groesse: 'kompakt' })],
    function (s, t) {
      var m = s.v || 'dunkel', zeilen = [[c(''), c('Was ich schon weiss'), c('Was ich noch lernen will')]], j, vs = vorsp(t, s);
      for (j = 0; j < 3; j++) {
        var v0 = m === 'vordunkel' ? { fuellung: t.md, farbe: '#FFFFFF', fett: true } : m === 'haar' ? { fett: true, farbe: t.md } : { fuellung: vs, fett: true };
        zeilen.push([c('Aufgabe ' + (j + 1), v0), c(''), c('')]);
      }
      var tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 1 : 2.2 });
      if (m === 'hell') { tab.kopfFuellung = t.cr; tab.kopfText = t.dk; tab.nurWaagrecht = true; tab.linie = t.dk; }
      if (m === 'haar') { tab.kopfFuellung = ''; tab.kopfText = t.dk; tab.nurWaagrecht = true; tab.linienbreite = 0.25; delete tab.kopfFuellung; }
      return [TB(R(s, 'tabelle'), 'Arbeitstabelle', 1, [1.2, 2, 2], zeilen, tab)];
    });

  /* 14 Tabelle mit beigem Kopf (Familie C) */
  reg('beigerkopf', 'Tabelle mit beigem Kopf', GT, 'Beiger Kopf, Sandlinien', { akzent: 'auftrag' }, TAB,
    [nv('C Original (Kopf beige, eckig)', { v: 'c', stil: 'C' }), nv('Linie in Ocker', { v: 'ocker', stil: 'C' }), nv('Vorspalte mit Chip', { v: 'chip', stil: 'C' }),
      nv('Aussenrahmen dick', { v: 'dick', stil: 'C' }), nv('Neu: in Farben A', { v: 'c', stil: 'A' }), nv('Neu: in Farben B, Haarlinien', { v: 'haar', stil: 'B' })],
    function (s, t) {
      var m = s.v || 'c', zeilen = [[c('Thema', { fett: true }), c('Beschreibung', { fett: true }), c('Beispiel', { fett: true })]], j, tx = [['Entscheidung', 'Wahl zwischen Möglichkeiten', 'Lehrstelle wählen'], ['Wert', 'Was mir wichtig ist', 'Ehrlichkeit'], ['Folge', 'Was danach eintritt', 'Mehr Verantwortung']];
      for (j = 0; j < 3; j++) zeilen.push(tx[j].map(function (x, k) { return c(x, m === 'chip' && k === 0 ? { fuellung: t.dk, farbe: '#FFFFFF', fett: true } : (k === 0 ? { fett: true } : null)); }));
      var tab = ta(t, { kopfFuellung: t.P.flaeche, kopfText: t.dk, linie: s.stil === 'C' ? t.P.linie : t.ln });
      if (m === 'ocker') tab.linie = t.ac;
      if (m === 'dick') { tab.linienbreite = 1.75; tab.linie = t.P.linie; }
      if (m === 'haar') { tab.nurWaagrecht = true; tab.linienbreite = 0.25; }
      return [TB(R(s, 'tabelle'), 'Tabelle', 1, [1, 2, 2], zeilen, tab)];
    });

  /* 15 Glossar */
  var GL = [['Entscheidung', 'Wahl zwischen mindestens zwei Möglichkeiten.'], ['Wert', 'Das, was einer Person wichtig ist.'], ['Kompromiss', 'Lösung, bei der alle etwas nachgeben.'], ['Folge', 'Das, was nach einer Handlung eintritt.']];
  reg('glossar', 'Glossar', GT, 'Begriff und Definition', { akzent: 'auftrag' }, TAB,
    [nv('B Original (Vorspalte mittelbraun)', { v: 'b', stil: 'B' }), nv('A Original (dunkler Kopf)', { v: 'a', stil: 'A' }), nv('C Original (Versalien-Kopf)', { v: 'c', stil: 'C' }),
      nv('Vorspalte hell (Creme)', { v: 'hell', stil: 'A' }), nv('Haarlinien, Begriff fett', { v: 'haar', stil: 'B' }), nv('Karten (Begriff über Definition)', { v: 'karten', stil: 'A' }),
      nv('Neu: Glossar mit Beispielspalte', { v: 'bsp', stil: 'C' })],
    function (s, t) {
      var m = s.v || 'b', zeilen = [], kopf = 0, tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 1 : 2 });
      if (m === 'karten') {
        GL.forEach(function (g) { zeilen.push([c(g[0], { fuellung: t.md, farbe: '#FFFFFF', fett: true })]); zeilen.push([c(g[1], { fuellung: t.cr })]); });
        return [TB(R(s, 'tabelle'), 'Glossar', 0, [1], zeilen, mix(tab, { linie: '#FFFFFF', linienbreite: 2 }))];
      }
      if (m === 'a' || m === 'c' || m === 'bsp') { kopf = 1; zeilen.push(m === 'bsp' ? [c('BEGRIFF'), c('DEFINITION'), c('BEISPIEL')] : [c(m === 'c' ? 'BEGRIFF' : 'Begriff'), c(m === 'c' ? 'DEFINITION' : 'Definition')]); }
      GL.forEach(function (g, i) {
        var v0 = m === 'hell' ? { fuellung: t.cr, fett: true } : m === 'haar' ? { fett: true, farbe: t.md } : { fuellung: t.md, farbe: '#FFFFFF', fett: true };
        var r = [c(g[0], v0), c(g[1])];
        if (m === 'bsp') r.push(c(['Lehrstelle wählen', 'Ehrlichkeit', 'Pause teilen', 'Mehr Arbeit'][i]));
        zeilen.push(r);
      });
      if (m === 'haar') { tab.nurWaagrecht = true; tab.linienbreite = 0.25; }
      if (m === 'b') tab.linienbreite = 0.5;
      return [TB(R(s, 'tabelle'), 'Glossar', kopf, m === 'bsp' ? [1.2, 2.4, 1.6] : [1, 3], zeilen, tab)];
    });

  /* 16 Unterrichtsplanung-Tabelle */
  var UP = [['Einstieg', 'Vorwissen aktivieren und Ziel klären.', 'S. 4'], ['Erarbeiten', 'Text lesen und Begriffe im Glossar nachschlagen.', 'S. 5'], ['Sichern', 'Ergebnisse vergleichen und Lerncheck ausfüllen.', 'S. 9']];
  reg('planung', 'Unterrichtsplanung', GT, 'Nummer, Teil, Inhalt, Seite', { akzent: 'auftrag' }, TAB,
    [nv('A Original (Nummernspalte, Seite orange)', { v: 'a', stil: 'A' }), nv('B Original', { v: 'a', stil: 'B' }), nv('C Original (Versalien-Kopf, Teil-Spalte)', { v: 'c', stil: 'C' }),
      nv('Nummer als Kreis, hell', { v: 'kreis', stil: 'A' }), nv('Mit Lernkontroll-Zeile', { v: 'kontrolle', stil: 'B' }), nv('Beiger Kopf', { v: 'beige', stil: 'C' }),
      nv('Neu: ohne Seitenspalte', { v: 'ohne', stil: 'A', akzent: 'wissen' })],
    function (s, t) {
      var m = s.v || 'a', cir = ['①', '②', '③'], zeilen = [], tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 1 : 2 }), seite = V.farbe(s, 'lerncheck');
      var kopf = m === 'c' ? ['NR.', 'TEIL', 'INHALT UND AUFTRAG', 'SEITE'] : ['Nr.', 'Teil', 'Inhalt und Auftrag', 'Seite'];
      if (m === 'ohne') kopf.pop();
      zeilen.push(kopf.map(function (x) { return c(x, { ausrichtung: x === 'Nr.' || x === 'NR.' ? 'mitte' : 'links' }); }));
      UP.forEach(function (u, i) {
        var nr = m === 'kreis' ? c(cir[i], { ausrichtung: 'mitte', farbe: t.f, fett: true }) : c(String(i + 1), { fuellung: t.md, farbe: '#FFFFFF', fett: true, ausrichtung: 'mitte' });
        var tl = m === 'c' ? c(u[0], { fuellung: V.farbe(s, 'wissen'), farbe: '#FFFFFF', fett: true }) : c(u[0], { fett: true });
        var r = [nr, tl, c(u[1])];
        if (m !== 'ohne') r.push(c(u[2], { farbe: seite, fett: true, ausrichtung: 'mitte' }));
        zeilen.push(r);
      });
      if (m === 'kontrolle') zeilen.push([c('✓', { fuellung: V.farbe(s, 'lerncheck'), farbe: V.aufFlaeche(V.farbe(s, 'lerncheck')), ausrichtung: 'mitte', fett: true }), c('Lernkontrolle', { fett: true, fuellung: t.hell }), c('Ich prüfe mein Wissen mit dem Lerncheck.', { fuellung: t.hell }), c('S. 10', { farbe: seite, fett: true, ausrichtung: 'mitte', fuellung: t.hell })]);
      if (m === 'beige') { tab.kopfFuellung = t.P.flaeche; tab.kopfText = t.dk; }
      return [TB(R(s, 'tabelle'), 'Planung', 1, m === 'ohne' ? [0.7, 1.6, 4] : [0.7, 1.6, 4, 1], zeilen, tab)];
    });

  /* 17 Zuordnungs- und Ankreuzmatrix */
  var MS = ['Die Lehrerin sagt: «Mach das jetzt!»', 'Ein Freund fragt: «Kommst du mit?»', 'Die Chefin bittet um Hilfe.', 'Ein Kollege gibt einen Tipp.'];
  reg('matrix', 'Ankreuzmatrix', GT, 'Aussagen × Antworten mit Kreisen oder Kästchen', { akzent: 'auftrag' }, TAB,
    [nv('A Original (Szene × 5 Formen)', { v: 'a', stil: 'A' }), nv('B Original', { v: 'a', stil: 'B' }), nv('C Original (erlaubt / verboten / unsicher)', { v: 'ampel', stil: 'C' }),
      nv('Antworten gesetzt', { v: 'gesetzt', stil: 'A' }), nv('Kreuze in Kästchen', { v: 'kreuz', stil: 'B' }), nv('Beiger Kopf, Haarlinien', { v: 'haar', stil: 'C' }),
      nv('Zeile mit Treffer getönt', { v: 'treffer', stil: 'A' })],
    function (s, t) {
      var m = s.v || 'a', hits = [1, 0, 3, 2], cols, zeilen = [], tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 0.8 : 1.6 });
      var kopf = m === 'ampel' ? ['Aussage', 'erlaubt', 'verboten', 'unsicher'] : ['Szene', 'Tipp', 'Rat', 'Befehl', 'Frage', 'Bitte'], n = kopf.length - 1, ampel = [V.farbe(s, 'gruen'), rot(), V.farbe({ stil: 'A' }, 'lerncheck')];
      var sym = (m === 'ampel' || m === 'kreuz') ? '☐' : '○', set = m === 'kreuz' ? '☒' : '●';
      zeilen.push(kopf.map(function (x, i) { return c(x, m === 'ampel' && i > 0 ? { fuellung: ampel[i - 1], farbe: V.aufFlaeche(ampel[i - 1]), ausrichtung: 'mitte', fett: true } : { ausrichtung: i ? 'mitte' : 'links' }); }));
      MS.forEach(function (x, j) {
        var tr = m === 'treffer', r = [c(x, tr ? { fuellung: t.hell } : null)];
        for (var i = 0; i < n; i++) {
          var hit = (m === 'gesetzt' || m === 'kreuz' || m === 'treffer') && i === hits[j] % n;
          var ab = { ausrichtung: 'mitte' }; if (tr) ab.fuellung = t.hell; if (hit && tr) ab.fett = true;
          r.push(c(hit ? set : sym, ab));
        }
        zeilen.push(r);
      });
      if (m === 'haar') { tab.kopfFuellung = t.P.flaeche; tab.kopfText = t.dk; tab.nurWaagrecht = true; tab.linienbreite = 0.25; }
      var sp = [3]; for (var q = 0; q < n; q++) sp.push(1);
      return [TB(R(s, 'tabelle'), 'Matrix', 1, sp, zeilen, tab)];
    });

  /* 18 Lösungstabelle mit richtig / falsch */
  var LS = [['Eine Entscheidung braucht mindestens zwei Möglichkeiten.', 1], ['Folgen sind immer sofort sichtbar.', 0], ['Werte können einen Konflikt auslösen.', 1], ['Ein Kompromiss ist immer die beste Lösung.', 0]];
  reg('loesung', 'Lösungstabelle', GT, 'Aussagen mit richtig / falsch', { akzent: 'auftrag' }, TAB,
    [nv('B Original (Karten, Urteil rechts)', { v: 'pille', stil: 'B' }), nv('A Original (Tabelle, Pille)', { v: 'pille', stil: 'A', kopf: 1 }), nv('C Original (eckig, Etikett)', { v: 'etikett', stil: 'C' }),
      nv('Umrandete Pille', { v: 'umr', stil: 'A' }), nv('Punkt und Wort', { v: 'punkt', stil: 'B' }), nv('Symbolkreis ✓ / ✕', { v: 'kreis', stil: 'A' }),
      nv('Neu: mit Begründung', { v: 'begr', stil: 'C' })],
    function (s, t) {
      var m = s.v || 'pille', g = V.farbe(s, 'gruen'), r = rot(), zeilen = [], kopf = (s.kopf || m === 'begr') ? 1 : 0, tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 1 : 2 });
      var wort = function (ok) { return m === 'etikett' ? (ok ? 'RICHTIG' : 'FALSCH') : (ok ? 'richtig' : 'falsch'); };
      if (kopf) zeilen.push(m === 'begr' ? [c('Aussage'), c('Urteil', { ausrichtung: 'mitte' }), c('Begründung')] : [c('Aussage'), c('Urteil', { ausrichtung: 'mitte' })]);
      LS.forEach(function (x, i) {
        var ok = !!x[1], col = ok ? g : r, ab;
        if (m === 'umr') ab = { farbe: col, fett: true, ausrichtung: 'mitte', linie: col };
        else if (m === 'punkt') ab = { farbe: col, fett: true, ausrichtung: 'mitte' };
        else if (m === 'kreis') ab = { fuellung: col, farbe: '#FFFFFF', fett: true, ausrichtung: 'mitte' };
        else ab = { fuellung: col, farbe: '#FFFFFF', fett: true, ausrichtung: 'mitte' };
        var txt = m === 'punkt' ? '● ' + wort(ok) : m === 'kreis' ? (ok ? '✓' : '✕') : wort(ok);
        var row = [c(x[0], m === 'pille' && !s.kopf ? { fuellung: t.cr } : null), c(txt, ab)];
        if (m === 'begr') row.push(c(ok ? 'Stimmt, siehe Glossar.' : 'Stimmt nicht, siehe Text.'));
        zeilen.push(row);
      });
      if (m === 'punkt') tab.nurWaagrecht = true;
      return [TB(R(s, 'tabelle'), 'Lösung', kopf, m === 'begr' ? [4, 1.3, 3] : [5, 1.3], zeilen, tab)];
    });

  /* 19 Steckbrief-Tabelle */
  var SB = [['Name', 'Wie heissen Sie?'], ['Beruf', 'Was machen Sie?'], ['Ziel', 'Was wollen Sie erreichen?'], ['Stand', 'Wo stehen Sie heute?']];
  reg('tab-steckbrief', 'Steckbrief-Tabelle', GT, 'Feld und Eintrag', { akzent: 'auftrag' }, TAB,
    [nv('A Original (Feld / Ihr Eintrag)', { v: 'a', stil: 'A' }), nv('B Original (Steckbrief)', { v: 'b', stil: 'B' }), nv('C Original (zwei Spalten)', { v: 'c', stil: 'C' }),
      nv('Karte mit Kopfband, Versalien', { v: 'band', stil: 'A' }), nv('Raster 2 × 2, Beschriftung oben', { v: 'raster', stil: 'B' }), nv('Vorspalte mit Balken links', { v: 'balken', stil: 'A', akzent: 'wissen' }),
      nv('Neu: ohne Füllung, nur Linien', { v: 'linien', stil: 'C' })],
    function (s, t) {
      var m = s.v || 'a', zeilen = [], vs = vorsp(t, s), tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), innenV: t.k ? 1 : 2 }), hdr = V.aufFlaeche(t.f);
      var lbl = function (x, up) { return '<b>' + (up ? x.toUpperCase() : x) + '</b><br>'; };
      if (m === 'raster') {
        zeilen = [[c(lbl('Name', 1) + SB[0][1], { fuellung: t.cr }), c(lbl('Beruf', 1) + SB[1][1], { fuellung: t.cr })], [c(lbl('Ziel', 1) + SB[2][1], { fuellung: t.cr }), c(lbl('Stand', 1) + SB[3][1], { fuellung: t.cr })]];
        return [TB(R(s, 'tabelle'), 'Steckbrief', 0, [1, 1], zeilen, mix(tab, { innenV: t.k ? 2 : 4 }))];
      }
      if (m === 'a') zeilen.push([c('Feld'), c('Ihr Eintrag')]);
      if (m === 'b') zeilen.push([c('Steckbrief'), c('Ihr Eintrag')]);
      if (m === 'band') zeilen.push([c('STECKBRIEF', { fuellung: t.dk, farbe: '#FFFFFF', fett: true }), c('', { fuellung: t.dk })]);
      var kopf = zeilen.length;
      SB.forEach(function (x) {
        var l = m === 'band' ? c(x[0].toUpperCase(), { fuellung: vs, fett: true, farbe: t.md }) : (m === 'a' ? c(lbl(x[0]) + x[1], { fuellung: vs }) : c(x[0], m === 'linien' ? { fett: true } : { fuellung: vs, fett: true }));
        var e = c('', m === 'c' ? { fuellung: t.cr } : null);
        zeilen.push(m === 'balken' ? [c('', { fuellung: t.f }), l, e] : [l, e]);
      });
      if (m === 'balken') { zeilen.forEach(function (z, i) { if (i < kopf) z.unshift(c('', { fuellung: t.f })); }); }
      if (m === 'c') tab.linie = t.P.linie;
      if (m === 'linien') tab.nurWaagrecht = true;
      return [TB(R(s, 'tabelle'), 'Steckbrief', m === 'a' || m === 'b' ? 1 : (m === 'band' ? 1 : 0), m === 'balken' ? [0.15, 1, 2] : [1, 2], zeilen, tab)];
    });

  /* 20 Zebra-Abwandlungen */
  var ZB = [['Entscheidung', 'Wahl zwischen Möglichkeiten', 'Lehrstelle wählen'], ['Wert', 'Was einer Person wichtig ist', 'Ehrlichkeit'], ['Kompromiss', 'Alle geben etwas nach', 'Pause teilen'], ['Folge', 'Was danach eintritt', 'Mehr Arbeit']];
  reg('zebra', 'Zebra-Tabelle', GT, 'Tabelle mit abwechselnd getönten Zeilen', { akzent: 'auftrag' }, TAB,
    [nv('Zebra Creme (Farben A)', { v: 'band', stil: 'A' }), nv('Zebra rosabeige (Farben B)', { v: 'band', stil: 'B' }), nv('Zebra beige, eckig (Farben C)', { v: 'band', stil: 'C' }),
      nv('Vorspalte fett, ohne Linien', { v: 'ohne', stil: 'A' }), nv('Dunkler Kopf, Streifen ab Zeile 1', { v: 'ab1', stil: 'B' }), nv('Neu: Streifen im Akzentton', { v: 'akzent', stil: 'A', akzent: 'wissen' })],
    function (s, t) {
      var m = s.v || 'band', zeilen = [[c('Begriff'), c('Bedeutung'), c('Beispiel')]], band = s.stil === 'B' ? t.fl : t.cr, tab;
      if (m === 'akzent') band = V.mischen(t.f, '#FFFFFF', 0.85);
      if (s.stil === 'C') band = t.P.flaeche;
      ZB.forEach(function (z, i) {
        zeilen.push(z.map(function (x, k) {
          var ab = {}; if (k === 0 && m === 'ohne') ab.fett = true;
          if (m === 'ab1' && i % 2 === 0) ab.fuellung = band;
          return c(x, ab);
        }));
      });
      tab = ta(t, { kopfFuellung: t.f, kopfText: V.aufFlaeche(t.f), band: m === 'ab1' ? '' : band, innenV: t.k ? 1 : 2 });
      if (m === 'ab1') delete tab.band;
      if (m === 'ohne') { tab.linienbreite = 0; }
      return [TB(R(s, 'tabelle'), 'Zebra', 1, [1.2, 2.4, 1.6], zeilen, tab)];
    });
})();
