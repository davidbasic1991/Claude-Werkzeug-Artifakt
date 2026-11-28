/* Testpakete für das Paket «editor» (Runde 3). Nicht Teil des Werkzeugs, nicht in REIHENFOLGE.json.
   Nur zum Prüfen, solange 68c-vorlagenpakete-daten.js (Paket «daten») fehlt. Werte nach analyse/5-vorlagen.md (D1 und D3). */
window.LW = window.LW || {};
LW.vorlagenpakete = LW.vorlagenpakete || {};
if (!Array.isArray(LW.vorlagenpakete.daten)) LW.vorlagenpakete.daten = [
  {
    id: 'test-basix', name: 'Test Basix', stamm: 'basix-pro', herkunft: 'original', zusatz: null, fuer: 'dokument',
    beschreibung: 'Testpaket nach D1: Century Gothic, Linie unter Überschrift 1, Zitat auf dunkler Fläche.',
    quelle: 'Designsystem Basix Pro.dotx', abweichung: [],
    farben: { hintergrund: '#FFFFFF', text: '#241812', ueberschrift: '#5B3A29', akzent: '#C49A6C', flaeche: '#F4EEE7', linie: '#DCDAD9' },
    schrift: 'Century Gothic', schriftTitel: null,
    raender: { o: 12.7, r: 12.7, u: 12.7, l: 12.7 },
    vorlagen: {
      standard: { name: 'Standard', groesse: 10, zeilenhoehe: 1.5, davor: 0, danach: 6, ausrichtung: 'block' },
      titel: { name: 'Titel', groesse: 34, fett: false, farbe: '@text', zeilenhoehe: 1.08, davor: 0, danach: 0 },
      untertitel: { name: 'Untertitel', groesse: 14, farbe: '@ueberschrift', zeilenhoehe: 1.3, davor: 8, danach: 0 },
      kicker: { name: 'Kicker', groesse: 11, farbe: '#976B3F', zeilenhoehe: 1.3, danach: 8 },
      u1: { name: 'Überschrift 1', groesse: 22, fett: false, farbe: '@text', zeilenhoehe: 1.05, davor: 36, danach: 0, ebene: 1, nummer: '1' },
      akzentstrich: { name: 'Akzentstrich', groesse: 2, zeilenhoehe: 1, davor: 5, danach: 24, linieUnten: { breite: 3, farbe: '@akzent', abstand: 0 }, einzugRechts: 176 },
      u2: { name: 'Überschrift 2', groesse: 13, fett: true, farbe: '@ueberschrift', zeilenhoehe: 1.25, davor: 16, danach: 4, ebene: 2, nummer: '1.1' },
      u3: { name: 'Überschrift 3', groesse: 11, fett: true, farbe: '@text', zeilenhoehe: 1.25, davor: 12, danach: 3, ebene: 3 },
      zitat: { name: 'Zitat', groesse: 12, kursiv: true, farbe: '@flaeche', zeilenhoehe: 1.5, davor: 18, danach: 18, flaeche: '@text', innen: 8, einzugLinks: 8.5, einzugRechts: 8.5 }
    },
    stil: {
      toene: { haarlinie: '#DCDAD9', hyperlink: '#976B3F' },
      tabelle: { kopf: '@ueberschrift', kopfText: '#FFFFFF', band: '@flaeche', linie: '~haarlinie', linienbreite: 0.5, nurWaagrecht: true },
      liste: { zeichen: ['▪', '–', '›', '▪'], farbe: '@ueberschrift', nummerFett: true },
      kopfFuss: { groesse: 8, farbe: '@ueberschrift', linie: { wo: 'oben', breite: 0.5, farbe: '@akzent' }, seitenzahl: { kasten: '~hyperlink', text: '#FFFFFF', fett: true } },
      kaesten: { hilfe: { flaeche: '#FBF8F3', rand: '@akzent', randStil: 'gestrichelt', randBreite: 0.75, titel: '~hyperlink', text: '@text' },
                 ankerfall: { flaeche: '@flaeche', rand: '@akzent', randStil: 'links', randBreite: 3, titel: '@ueberschrift', text: '@text' } }
    }
  },
  {
    id: 'test-ls101', name: 'Test LS 1.01', stamm: 'ls101', herkunft: 'kontrast', zusatz: 'anderes Design', fuer: 'praesentation',
    beschreibung: 'Testpaket nach D3 mit dunklem Abschnitt und Topbar.',
    abweichung: ['dunkler Abschnittstitel', 'Topbar in Akzentfarbe'],
    farben: { hintergrund: '#F4EEE7', text: '#241812', ueberschrift: '#241812', akzent: '#C49A6C', flaeche: '#FFFFFF', linie: '#DCD0C2' },
    schrift: 'Century Gothic',
    vorlagen: {
      folientitel: { name: 'Folientitel', groesse: 32, fett: true, zeilenhoehe: 1.05, danach: 0, ebene: 1 },
      folientext: { name: 'Folientext', groesse: 15, zeilenhoehe: 1.4, danach: 6 }
    },
    stil: {
      liste: { zeichen: ['▪', '–', '›', '▪'], farbe: '@akzent' },
      folie: { layouts: {
        'titel-inhalt': { elemente: [{ typ: 'form', x: 10.6, y: 40.2, b: 319.6, h: 2, form: 'rechteck', fuellung: '@akzent', linie: null, linienbreite: 0 }] },
        'abschnitt': { hintergrund: '#241812', elemente: [{ typ: 'form', x: 259.7, y: -34.7, b: 108.3, h: 108.3, form: 'ring', fuellung: null, linie: '@akzent', linienbreite: 1.5 }] }
      } }
    },
    master: { hintergrund: '@hintergrund', elemente: [
      { typ: 'form', x: 0, y: 0, b: 338.67, h: 1.8, form: 'rechteck', fuellung: '@akzent', linie: null, linienbreite: 0 },
      { typ: 'form', x: 0, y: 189.1, b: 338.67, h: 1.4, form: 'rechteck', fuellung: '@linie', linie: null, linienbreite: 0 },
      { typ: 'text', x: 229.3, y: 178.5, b: 98.8, h: 8.5, bloecke: [{ vorlage: 'standard', html: 'BKU1 | BaD', ausrichtung: 'rechts' }] }
    ] }
  }
];
