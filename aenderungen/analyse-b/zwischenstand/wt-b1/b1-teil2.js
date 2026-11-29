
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
      return [etikett('lang', h, s, 'Praxissituation: Rosa ist für Mädchen', 'pin'), text('lang', h, s, PS), text('lang', h, s, '<b>Mia fragt sich:</b>', null, 'frage'), text('lang', h, s, '• Woher haben wir diese Sätze?', { einzugLinks: 10, einzugErste: -10 }, 'punkt')];
    },
    kopfband: function (s) {
      var h = huelle(s, s.akzent, 'px-b', { mode: 'voll' }), b = huelle(s, s.akzent, 'px-b', { mode: 'rand' }), pal = V.palette(s.stil);
      b.flaeche = pal.flaeche; b.linieOben = null;
      return [par('kopfband', 'kopf', 'Kopf', h, { groesse: kl(s) ? 10 : 11, fett: true, symbol: s.icon === 'an' ? 'pin' : null, symbolFarbe: h.textFarbe, danach: 8 }, 'Praxissituation'),
        text('kopfband', b, s, PS, null, 'text'), text('kopfband', b, s, '<b>Mia fragt sich:</b> Was antworte ich Rodrigo morgen?', null, 'frage')];
    }
  }, 'karte');
