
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
        par('pille', 'pille', 'Ziel', p, { groesse: kl(s) ? 9 : 10, fett: true, einzugRechts: 200, innen: 4, danach: 8, davor: 4 }, 'Ziel: eine Methode wählen')];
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
      return [tabelle('band', 'tab', [1], [[z(T(s, '<b>Schritte und Notizen</b>'))]].concat(ST.map(function (x, i) { return [z(T(s, (i + 1) + '. <b>' + x[0] + '</b>' + x[1]), { innenV: 2.4 })]; })), { linie: pal.linie, linienbreite: 0.75, kopfFuellung: f, kopfText: V.aufFlaeche(f) }, 1)];
    },
    eckig: function (s) {
      var a = zl(s, s.akzent, { ausr: 'mitte', fett: true, lienie: 0 }), b = { senkrecht: 'mitte', innenV: 1.4 };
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
