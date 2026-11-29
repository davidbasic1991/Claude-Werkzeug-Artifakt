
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
      var abw = { linienbreite: 0.75, linie: pal.linie, kopfFuellung: hell ? pal.flaeche : f, kopfText: hell ? pal.text : V.aufFlaeche(f) };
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
