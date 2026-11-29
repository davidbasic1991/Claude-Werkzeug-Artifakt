/* == 17h-bs-kaesten.js: Bausteine «Kästen und Kasteneinsätze» (Katalog B1) für LW.varianten (17g-varianten.js). ==
   Muster: aenderungen/analyse-b/dossier/KATALOG.md, Abschnitt B1; Vorschau-Muster: scratchpad dossier-plan/b1.html.
   Jeder Kasten = Absätze mit eigener Formatvorlage (Etikett, Text …); alles bleibt normal bearbeitbar. == */
(function () {
  'use strict';
  var LW = window.LW, V = LW.varianten;
  if (!V) return;

  /* Gemeinsame Kasten-Hülle: liefert die Vorlagenfelder für Fläche, Linien, Ecken je nach Schalter */
  function huelle(s, akzent, kastenSchluessel) {
    var f = V.farbe(s, akzent), pal = V.palette(s.stil), k = { kasten: kastenSchluessel, innen: s.groesse === 'kompakt' ? 5 : 8, ecken: V.ecken(s), davor: 0, danach: 0 };
    var l = function (b, stil) { return { breite: b, farbe: f, stil: stil || 'voll', abstand: 0 }; };
    if (s.fuellung === 'voll') { k.flaeche = f; k.textFarbe = V.aufFlaeche(f); }
    else if (s.fuellung === 'hell') { k.flaeche = s.stil === 'C' ? pal.flaeche : V.mischen(f, '#FFFFFF', 0.88); k.textFarbe = pal.text; if (s.stil !== 'C') k.linieLinks = l(3); }
    else if (s.fuellung === 'rand') { k.linieOben = l(1); k.linieUnten = l(1); k.linieLinks = l(1); k.linieRechts = l(1); k.textFarbe = pal.text; }
    else { k.linieLinks = l(3); k.ecken = 0; k.textFarbe = pal.text; }
    k.akzentFarbe = s.fuellung === 'voll' ? (s.stil === 'A' ? pal.chip : '#FFFFFF') : f;
    return k;
  }
  function vorlage(h, extra) {
    var v = {}; ['kasten', 'innen', 'ecken', 'flaeche', 'linieOben', 'linieUnten', 'linieLinks', 'linieRechts', 'davor', 'danach'].forEach(function (x) { if (h[x] != null) v[x] = h[x]; });
    v.farbe = h.textFarbe;
    Object.keys(extra || {}).forEach(function (x) { v[x] = extra[x]; });
    return v;
  }
  function etikett(h, s, text, symbol) {
    return { rolle: 'etikett', name: 'Etikett', absatz: { html: text, vorlage: vorlage(h, { groesse: s.groesse === 'kompakt' ? 7.5 : 8.5, fett: true, versal: 'gross', laufweite: 1.2, farbe: h.akzentFarbe,
      symbol: s.icon === 'an' ? symbol : null, symbolFarbe: h.akzentFarbe }) } };
  }
  function text(h, s, html, extra) {
    return { rolle: 'text', name: 'Text', absatz: { html: html, vorlage: vorlage(h, Object.assign({ groesse: s.groesse === 'kompakt' ? 10 : 11 }, extra || {})) } };
  }
  var VARIANTEN_STANDARD = [
    { name: 'A Original', s: { stil: 'A', fuellung: 'hell' } }, { name: 'B Original', s: { stil: 'B', fuellung: 'hell' } }, { name: 'C Original', s: { stil: 'C', fuellung: 'hell', form: 'eckig' } },
    { name: 'Gefüllt dunkel', s: { fuellung: 'voll', akzent: 'auftrag' } }, { name: 'Umrandet', s: { fuellung: 'rand' } }, { name: 'Nur Balken links', s: { fuellung: 'balken' } },
    { name: 'Kompakt', s: { groesse: 'kompakt' } }
  ];

  V.registriere({
    id: 'merken', name: 'Merken', gruppe: 'Kästen', beschreibung: 'Merksatz, Definition, Wichtig',
    standard: { akzent: 'wissen', fuellung: 'hell' }, varianten: VARIANTEN_STANDARD,
    bau: function (s) {
      var h = huelle(s, s.akzent, 'merken');
      return [etikett(h, s, 'Merken', 'marke'), text(h, s, 'Eine Entscheidung ist erst echt, wenn es mindestens zwei Möglichkeiten gibt und die Folgen offen sind.')];
    }
  });
})();
