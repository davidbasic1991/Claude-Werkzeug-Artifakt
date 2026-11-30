/* == 68d-blattdesigns-daten.js: Blatt-Designs (Arbeitsblatt-Designs, Etappe 2: 07-vektor, 01-bauhaus, 02-retro). Besitzer: Opus B ==
   Vertrag 3, Fassung 3 (VORLAGEN-REGELN.md): LW.blattDesignDaten = [ paket, … ] (vertrag 3, blatt true, fuer 'dokument').
   Anwenden, Wechsel, Galerie und Miniatur macht Opus A (68b/68e, LW.blattDesign); hier stehen nur die Daten und das CSS der Bausteine.
   Grundlage: vorbilder/arbeitsblatt-designs/ (nur gelesen), aenderungen/arbeitsblatt-designs/PLAN.md und ENTSCHEIDUNGEN.md (E1–E22).
   Masse: Schriftgrössen und Linien in pt, Lagen und Grössen in mm. Vorbild: A4 bei 96 dpi (1 px = 0,2646 mm = 0,75 pt).
   Schmuck (E9 M, E12 b, E18 a, E7 b): Musterobjekte in mm auf A4 hoch, jedes mindestens 5 mm vom Blattrand; anker = Ecke/Kante, an der er
   hängt (rückt bei anderem Format mit, 67b-muster.js); schmuckSeite 'erste' = nur Seite 1, 'folge' = nur die übrigen, fehlt = alle.
   Gegenüber dem Vorbild nach innen verschoben (E12 b): Vektor Dreieck unten links (0 → 5 mm); Bauhaus Eckdreieck (0 → 5 mm) und Fussbalken
   (0 → 5 mm vom unteren und linken Rand); Retro Bänder oben/unten (0 → 5 mm, Breite 210 → 200 mm) und Sonne (3,2 → 8,2 mm von oben).
   LW.blattDesignCss(doc[, W]): CSS für stil.bausteine (Nummer, Marken) und die neuen Felder in stil.kaesten (linieOben, linieUnten, balkenOben,
   spalten); nur wenn doc.blattDesign gesetzt ist (Aufruf durch Opus A in 06-modell.js). == */
(function () {
  'use strict';
  var LW = window.LW;
  var TB = 178;   // Textbreite in mm (210 − 2 × 16)

  /* ---------- Hilfen für die Daten ---------- */
  function v(name, w) { var o = { name: name }; Object.keys(w).forEach(function (k) { o[k] = w[k]; }); return o; }
  function rechteck(id, x, y, b, h, farbe, z) { var r = { id: id, typ: 'form', form: 'rechteck', rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, fuellung: farbe, linie: null, linienbreite: 0, text: '' }; return zusatz(r, z); }
  function form(id, f, x, y, b, h, fuellung, linie, lb, z) { var r = { id: id, typ: 'form', form: f, rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, fuellung: fuellung, linie: linie || null, linienbreite: lb || 0, text: '' }; return zusatz(r, z); }
  function zusatz(r, z) { Object.keys(z || {}).forEach(function (k) { r[k] = z[k]; }); return r; }
  var TAB = '<span data-tab="1">\t</span>';

  /* Retro-Sonne (E11 b: Streifen in einem Halbkreis kann eine Form nicht, darum ein Bild). Vorbild: 60 × 30 px, Streifen 4 px Orange/Senf. */
  function sonneSvg() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" viewBox="0 0 60 30"><defs><clipPath id="h"><path d="M0 30A30 30 0 0 1 60 30Z"/></clipPath></defs><g clip-path="url(#h)">';
    for (var y = 0, i = 0; y < 30; y += 4, i++) s += '<rect x="0" y="' + y + '" width="60" height="4" fill="' + (i % 2 ? '#E8A41C' : '#E2622B') + '"/>';
    s += '</g></svg>';
    return 'data:image/svg+xml;base64,' + (typeof btoa === 'function' ? btoa(s) : Buffer.from(s).toString('base64'));
  }

  /* Gemeinsames Musterblatt (E6 c, paket.muster): Kopf, Titel, Einleitung, Infokasten, zwei Aufträge mit Schreiblinien, Selbsteinschätzung.
     Ids und Feldnamen vergibt Opus A beim Einsetzen neu. Der Text ist ein neutraler Platzhalter. */
  function muster(checkFormat) {
    var kaestchen = '☐';
    function zelle(html) { return { html: html, cs: 1, rs: 1 }; }
    function mitte(html) { return { html: html, cs: 1, rs: 1, format: 'blatt-check-mitte' }; }
    /* Schreiblinien: je Linie ein Feld «Schreiblinie» (art 'linie', 09-feld.js) ohne Beschriftung; Farbe und Abstand aus dem Design (LW.blattDesignCss) */
    function linien(pre, n) { var o = []; for (var i = 1; i <= n; i++) o.push({ id: pre + i, typ: 'feld', art: 'linie', name: pre + i, beschriftung: '', zeilen: 1, pflicht: false }); return o; }
    return { bloecke: [
      { id: 'm1', typ: 'absatz', vorlage: 'kopf-blatt', html: '<b>Arbeitsblatt 1</b><br>Thema' + TAB + 'Name' + TAB + 'Datum' + TAB },
      { id: 'm2', typ: 'absatz', vorlage: 'titel', html: 'Titel des Arbeitsblatts' },
      { id: 'm3', typ: 'absatz', vorlage: 'standard', html: 'Eine kurze Einleitung: Worum geht es auf diesem Blatt, und warum ist es wichtig?' },
      { id: 'm4', typ: 'absatz', vorlage: 'u1', html: 'Das Wichtigste in Kürze' },
      { id: 'm5', typ: 'kasten', art: 'info', text: '', eintraege: [{ titel: '', text: 'erster Punkt' }, { titel: '', text: 'zweiter Punkt' }, { titel: '', text: 'dritter Punkt' }, { titel: '', text: 'vierter Punkt' }] },
      { id: 'm6', typ: 'absatz', vorlage: 'auftrag', html: 'Eine Situation beschreiben' + TAB + '<span data-zv="zeitangabe">Einzelarbeit · 10 Min.</span>' },
      { id: 'm7', typ: 'absatz', vorlage: 'standard', html: 'Beschreibe eine Situation aus deinem Alltag. Wie bist du vorgegangen?' },
    ].concat(linien('a1-', 5), [
      { id: 'm9', typ: 'absatz', vorlage: 'auftrag', html: 'Gemeinsam weiterdenken' + TAB + '<span data-zv="zeitangabe">Partnerarbeit · 8 Min.</span>' },
      { id: 'm10', typ: 'absatz', vorlage: 'standard', html: 'Sammelt zu zweit zwei Ideen und haltet sie fest.' },
    ], linien('a2-', 4), [
      { id: 'm12', typ: 'absatz', vorlage: 'selbsteinschaetzung', html: 'Wie sicher bist du?' },
      { id: 'm13', typ: 'tabelle', kopfzeilen: 1, spalten: [10, 2, 2, 2], format: checkFormat, zeilen: [
        [zelle(''), mitte('sicher'), mitte('teilweise'), mitte('noch nicht')],
        [zelle('Ich kann das Wichtigste in eigenen Worten erklären.'), mitte(kaestchen), mitte(kaestchen), mitte(kaestchen)],
        [zelle('Ich kann es in einer Situation anwenden.'), mitte(kaestchen), mitte(kaestchen), mitte(kaestchen)]] }
    ]) };
  }
  function checkFormate(id, werte) {
    var o = {};
    o[id] = { id: id, name: 'Selbsteinschätzung', art: 'tabelle', basis: null, werte: werte };
    o['blatt-check-mitte'] = { id: 'blatt-check-mitte', name: 'Selbsteinschätzung: Kästchen', art: 'zelle', basis: null, werte: { ausrichtung: 'mitte' } };
    return o;
  }
  /* Formatvorlagen, die alle drei Designs haben; je Design überschrieben (Farbe, Schrift, Grösse, Linien) */
  function vorlagen(s, f, w) {
    var t = w.schriftTitel || s;
    var o = {
      standard: v('Standard', { schrift: s, groesse: 10, fett: false, kursiv: false, farbe: f.text, zeilenhoehe: 1.5, davor: 0, danach: 6, ebene: 0, ausrichtung: 'links' }),
      titel: v('Titel', { schrift: t, groesse: 23, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.15, davor: 14, danach: 8, ebene: 0, ausrichtung: 'links' }),
      u1: v('Überschrift 1', { schrift: t, groesse: 12, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 12, danach: 5, ebene: 1, ausrichtung: 'links' }),
      u2: v('Überschrift 2', { schrift: t, groesse: 11, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 10, danach: 4, ebene: 2, ausrichtung: 'links' }),
      u3: v('Überschrift 3', { schrift: s, groesse: 10, fett: true, kursiv: false, farbe: f.text, zeilenhoehe: 1.3, davor: 8, danach: 3, ebene: 3, ausrichtung: 'links' }),
      hinweis: v('Hinweis', { schrift: s, groesse: 8.5, fett: false, kursiv: false, farbe: f.text, zeilenhoehe: 1.4, davor: 0, danach: 6, ebene: 0, ausrichtung: 'links' }),
      'kopf-blatt': v('Kopf des Arbeitsblatts', { schrift: s, groesse: 8.5, fett: false, kursiv: false, farbe: f.text, zeilenhoehe: 1.45, davor: 0, danach: 16, ebene: 0, ausrichtung: 'links',
        tabs: [{ pos: 100, art: 'links', fuell: 'keine' }, { pos: 146, art: 'links', fuell: 'linie' }, { pos: TB, art: 'rechts', fuell: 'linie' }] }),
      auftrag: v('Auftrag', { schrift: t, groesse: 12, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 14, danach: 4, ebene: 0, ausrichtung: 'links', nummer: '1',
        tabs: [{ pos: TB, art: 'rechts', fuell: 'keine' }] }),
      selbsteinschaetzung: v('Selbsteinschätzung', { schrift: t, groesse: 11, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 18, danach: 4, ebene: 0, ausrichtung: 'links' }),
      zeitangabe: v('Zeitangabe', { art: 'zeichen', groesse: 8.5, fett: false, farbe: f.text })
    };
    Object.keys(w.vorlagen || {}).forEach(function (id) { Object.keys(w.vorlagen[id]).forEach(function (k) { o[id][k] = w.vorlagen[id][k]; }); });
    return o;
  }

  /* ---------- 07-vektor: Dunkelblau, Amber, Koralle; eckige Nummern, Eckwinkel, Dreieck ---------- */
  var FV = { hintergrund: '#FFFFFF', text: '#1B232B', ueberschrift: '#0F3D5E', akzent: '#E8A317', flaeche: '#F2F5F8', linie: '#5C6F80' };
  var vektor = {
    vertrag: 3, blatt: true, id: 'blatt-vektor', fassung: 1, name: 'Vektor', fuer: 'dokument',
    beschreibung: 'Geometrisch: Dunkelblau mit Amber und Koralle, eckige Auftragsnummern, Eckwinkel und ein Dreieck als Schmuck.',
    farben: FV, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 15, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FV, { vorlagen: {
      auftrag: { linieOben: { breite: 1.5, farbe: '#0F3D5E', abstand: 6 } },
      selbsteinschaetzung: { linieOben: { breite: 6, farbe: '#E8A317', abstand: 5 } }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#F2F5F8', rand: '#0F3D5E', randStil: 'links', randBreite: 7.5, spalten: 2 } },
      bausteine: {
        nummer: { form: 'quadrat', flaeche: '#0F3D5E', text: '#FFFFFF', rand: null, ring: null },
        marken: { titel: { form: 'balken', farbe: '#E8A317', breite: 17, hoehe: 1.6, lage: 'unten', rand: null, linie: null } }
      },
      kopfFuss: { groesse: 7.5, farbe: '#1B232B' }
    },
    objektformate: checkFormate('blatt-check-vektor', { linie: '#0F3D5E', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#0F3D5E' }),
    schmuck: [
      rechteck('bs-v-1', 5.3, 5.3, 5.8, 0.6, '#0F3D5E', { anker: 'ol' }), rechteck('bs-v-2', 5.3, 5.3, 0.6, 5.8, '#0F3D5E', { anker: 'ol' }),
      rechteck('bs-v-3', 198.9, 5.3, 5.8, 0.6, '#0F3D5E', { anker: 'or' }), rechteck('bs-v-4', 204.1, 5.3, 0.6, 5.8, '#0F3D5E', { anker: 'or' }),
      rechteck('bs-v-5', 198.9, 291.1, 5.8, 0.6, '#0F3D5E', { anker: 'ur' }), rechteck('bs-v-6', 204.1, 285.9, 0.6, 5.8, '#0F3D5E', { anker: 'ur' }),
      form('bs-v-7', 'dreieck-rechtwinklig', 5, 281.4, 10.6, 10.6, '#E0604E', null, 0, { anker: 'ul', schmuckSeite: 'erste' })
    ],
    muster: muster('blatt-check-vektor')
  };

  /* ---------- 01-bauhaus: Schwarz, Rot, Blau, Gelb; Jost statt Futura (E15 c); Quadrat-Nummer rot (E10 a) ---------- */
  var FB = { hintergrund: '#FFFFFF', text: '#161616', ueberschrift: '#161616', akzent: '#C52D19', flaeche: '#F4F4F4', linie: '#6F6F6F' };
  var bauhaus = {
    vertrag: 3, blatt: true, id: 'blatt-bauhaus', fassung: 1, name: 'Bauhaus', fuer: 'dokument',
    beschreibung: 'Raster und Grundfarben: schwarze Balken, rotes Quadrat, gelber Kreis, blaues Band; Titel in einer geometrischen Schrift.',
    farben: FB, schrift: 'Century Gothic', schriftTitel: 'Jost', raender: { o: 15, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FB, { schriftTitel: 'Jost', vorlagen: {
      titel: { groesse: 28, laufweite: -0.3 },
      'kopf-blatt': { linieUnten: { breite: 3.75, farbe: '#161616', abstand: 6 }, linieLinks: { breite: 2.25, farbe: '#161616', abstand: 6 } },
      auftrag: { linieUnten: { breite: 1.1, farbe: '#161616', abstand: 2 } },
      selbsteinschaetzung: { versal: 'gross', laufweite: 0.6, linieOben: { breite: 6, farbe: '#161616', abstand: 5 } },
      zeitangabe: { fett: true }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FFFFFF', rand: '#161616', randStil: 'keiner', randBreite: 0, linieOben: { farbe: '#161616', breite: 1.9 }, linieUnten: { farbe: '#161616', breite: 1.9 }, spalten: 2 } },
      bausteine: {
        nummer: { form: 'quadrat', flaeche: '#C52D19', text: '#FFFFFF', rand: null, ring: null },
        marken: {
          titel: { form: 'quadrat', farbe: '#C52D19', breite: 3.7, hoehe: 3.7, lage: 'rechts', rand: null, linie: { farbe: '#161616', breite: 1.5 } },
          u1: { form: 'kreis', farbe: '#F2B705', breite: 4, hoehe: 4, lage: 'links', rand: { farbe: '#161616', breite: 1.5 }, linie: null }
        }
      },
      kopfFuss: { groesse: 7.5, farbe: '#161616' }
    },
    objektformate: checkFormate('blatt-check-bauhaus', { linie: '#161616', linienbreite: 1, nurWaagrecht: false, kopfText: '#161616' }),
    schmuck: [
      form('bs-b-1', 'dreieck-rechtwinklig', 5, 5, 9, 9, '#C52D19', null, 0, { anker: 'ol', spiegelV: true, schmuckSeite: 'erste' }),
      form('bs-b-2', 'kreis', 198.9, 5.8, 5.3, 5.3, '#F2B705', '#161616', 1.5, { anker: 'or' }),
      rechteck('bs-b-3', 5, 289.6, 16.4, 2.4, '#1F4E9C', { anker: 'ul' }),
      rechteck('bs-b-4', 21.4, 289.6, 46.6, 2.4, '#161616', { anker: 'ul' })
    ],
    muster: muster('blatt-check-bauhaus')
  };

  /* ---------- 02-retro: Petrol, Senf, Orange, Braun; Streifenbänder, Sonne (Bild, E11 b), runde Nummer mit Ring ---------- */
  var FR = { hintergrund: '#FFFFFF', text: '#222222', ueberschrift: '#1F5C5C', akzent: '#B44521', flaeche: '#FBF3E4', linie: '#8A7560' };
  var BAND = ['#1F5C5C', '#E8A41C', '#E2622B', '#5A2E1A'];
  function band(pre, y, farben, anker) {
    return farben.map(function (c, i) { return rechteck(pre + i, 5, LW.rund ? LW.rund(y + i * 0.8) : Math.round((y + i * 0.8) * 100) / 100, 200, 0.8, c, { anker: anker, vollBreite: true }); });
  }
  var retro = {
    vertrag: 3, blatt: true, id: 'blatt-retro', fassung: 1, name: 'Retro', fuer: 'dokument',
    beschreibung: '70er-Jahre: Petrol, Senf, Orange und Braun, Streifenbänder oben und unten, eine Sonne, runde Nummern mit Ring.',
    farben: FR, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 18, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FR, { vorlagen: {
      u1: { farbe: '#5A2E1A' }, u2: { farbe: '#5A2E1A' }, auftrag: { farbe: '#5A2E1A' },
      selbsteinschaetzung: { farbe: '#1F5C5C' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FBF3E4', rand: '#B44521', randStil: 'links', randBreite: 3.75, spalten: 2 } },
      bausteine: { nummer: { form: 'kreis', flaeche: '#1F5C5C', text: '#FFFFFF', rand: null, ring: { farbe: '#E2622B', breite: 1.1, abstand: 1.5 } } },
      kopfFuss: { groesse: 7.5, farbe: '#222222' }
    },
    objektformate: checkFormate('blatt-check-retro', { linie: '#1F5C5C', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#1F5C5C' }),
    schmuck: band('bs-r-o', 5, BAND, 'o').concat(band('bs-r-u', 288.8, BAND.slice().reverse(), 'u'), [
      { id: 'bs-r-s', typ: 'bild', rolle: 'frei', bloecke: [], x: 185.2, y: 8.2, b: 15.9, h: 7.9, datenUrl: sonneSvg(), alt: '', dekorativ: true, anker: 'or', schmuckSeite: 'erste' }
    ]),
    muster: muster('blatt-check-retro')
  };

  LW.blattDesignDaten = [vektor, bauhaus, retro];

  /* ---------- Bausteine im Einfügepanel (Kategorie «Arbeitsblatt», E16 a: nur bestehende Blöcke) ----------
     Jeder Baustein ist ein Ausschnitt aus dem Musterblatt des aktuellen Designs; eingefügt über LW.bausteine.einfuegen (57-bausteine.js:
     neue Ids, eindeutige Feldnamen, ein Rückgängig-Schritt). Ohne Blatt-Design ist der Eintrag gesperrt (die Formatvorlagen fehlen dann). */
  var TEILE = [
    { id: 'kopf', name: 'Kopf mit Name und Datum', ids: ['m1'], such: 'kopf name datum arbeitsblatt' },
    { id: 'info', name: 'Infokasten', ids: ['m4', 'm5'], such: 'info kasten liste' },
    { id: 'auftrag', name: 'Auftrag mit Nummer', ids: ['m6', 'm7', 'a1-1', 'a1-2', 'a1-3', 'a1-4'], such: 'auftrag nummer zeit aufgabe' },
    { id: 'linien', name: 'Schreiblinien', ids: ['a1-1', 'a1-2', 'a1-3', 'a1-4'], such: 'schreiblinien linien antwort' },
    { id: 'check', name: 'Selbsteinschätzung', ids: ['m12', 'm13'], such: 'selbsteinschätzung sicher teilweise noch nicht' }
  ];
  var MB = 'bloecke';   // Feld von paket.muster (Vertrag 3, Fassung 3), kein Rahmen: nicht über LW.rahmenBloecke
  function aktuellesPaket() {
    var d = LW.zustand && LW.zustand.doc, id = d && d.blattDesign && d.blattDesign.id;
    for (var i = 0; i < LW.blattDesignDaten.length; i++) if (LW.blattDesignDaten[i].id === id) return LW.blattDesignDaten[i];
    return null;
  }
  if (LW.einfuegePanel && LW.einfuegePanel.registriere) TEILE.forEach(function (t) {
    LW.einfuegePanel.registriere('arbeitsblatt', {
      id: 'blatt-' + t.id, name: t.name, symbol: 'bibliothek', suchwoerter: t.such,
      aktiv: function () { return aktuellesPaket() ? true : 'Nur in einem Dokument mit Blatt-Design (Gestaltung > Blatt-Design).'; },
      einfuegen: function () {
        var p = aktuellesPaket(); if (!p || !LW.bausteine) return false;
        var bl = JSON.parse(JSON.stringify(p.muster[MB].filter(function (b) { return t.ids.indexOf(b.id) >= 0; })));
        return LW.bausteine.einfuegen({ name: t.name, bloecke: bl });
      }
    });
  });

  /* ---------- CSS der Bausteine (Vertrag 3, Fassung 3: LW.blattDesignCss) ---------- */
  function farbe(doc, w) { return w == null ? null : (LW.farbe ? LW.farbe(doc, w, null) : (/^#[0-9a-f]{6}$/i.test(w) ? w : null)); }
  function zahl(w, min, max) { w = +w; return isFinite(w) ? Math.max(min, Math.min(max, w)) : null; }
  function vorlageSel(id) { return 'p.lw-b[data-vorlage="' + String(id).replace(/[^a-zA-Z0-9_-]/g, '') + '"]'; }
  /* Nummer der Vorlage 'auftrag' (gezählte Überschrift, 06-modell.js:696 setzt content) als Form */
  function nummerCss(doc, W, n) {
    if (!n || typeof n !== 'object') return '';
    var fl = farbe(doc, n.flaeche), tx = farbe(doc, n.text), rund = n.form === 'kreis' ? '50%' : n.form === 'bogen' ? '50% 50% 0 0' : '0';
    var c = 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:1.75em;height:1.75em;padding:0 .35em;margin-right:.6em;vertical-align:.05em;' +
      'content:attr(data-unr);border-radius:' + rund + ';font-size:.9em;line-height:1;';
    if (fl) c += 'background:' + fl + ';';
    if (tx) c += 'color:' + tx + ';';
    var r = n.rand && typeof n.rand === 'object' ? n.rand : null, rb = r ? zahl(r.breite, 0, 4) : 0;
    if (r && rb && farbe(doc, r.farbe)) c += 'border:' + rb + 'pt solid ' + farbe(doc, r.farbe) + ';';
    var g = n.ring && typeof n.ring === 'object' ? n.ring : null, gb = g ? zahl(g.breite, 0, 4) : 0, ga = g ? zahl(g.abstand, 0, 4) : 0;
    if (g && gb && farbe(doc, g.farbe)) c += 'box-shadow:0 0 0 ' + (ga || 0) + 'pt #FFFFFF,0 0 0 ' + ((ga || 0) + gb) + 'pt ' + farbe(doc, g.farbe) + ';margin-left:' + ((ga || 0) + gb) + 'pt;';
    return W + ' ' + vorlageSel('auftrag') + '[data-unr]:not([data-liste])::before{' + c + '}\n';
  }
  /* Marken an Vorlagen (Titelbalken, Quadrat mit Linie, Kreis vor der Überschrift) */
  function markenCss(doc, W, marken) {
    var css = '';
    Object.keys(marken || {}).forEach(function (id) {
      var m = marken[id]; if (!m || typeof m !== 'object') return;
      var fl = farbe(doc, m.farbe), b = zahl(m.breite, 0.5, 60) || 4, h = zahl(m.hoehe, 0.3, 20) || 1.5;
      var rund = m.form === 'kreis' ? 'border-radius:50%;' : '';
      var rand = m.rand && farbe(doc, m.rand.farbe) && zahl(m.rand.breite, 0, 4) ? 'border:' + zahl(m.rand.breite, 0, 4) + 'pt solid ' + farbe(doc, m.rand.farbe) + ';' : '';
      var box = 'content:"";box-sizing:border-box;width:' + b + 'mm;height:' + h + 'mm;' + (fl ? 'background:' + fl + ';' : '') + rund + rand;
      var S = W + ' ' + vorlageSel(id);
      if (m.lage === 'unten') css += S + '::after{' + box + 'display:block;margin-top:2mm}\n';
      else if (m.lage === 'links') css += S + ':not([data-unr])::before{' + box + 'display:inline-block;vertical-align:-.1em;margin-right:2.5mm}\n';
      else {
        var l = m.linie && typeof m.linie === 'object' ? m.linie : null, lb = l ? zahl(l.breite, 0, 4) : 0, lf = l ? farbe(doc, l.farbe) : null;
        /* rechts neben dem Text: Quadrat (als linker Rand) auf einer Linie (unterer Rand) bis zum rechten Rand; nur Flächen und Ränder, damit das PDF sie zeichnen kann */
        css += S + '{display:flex;align-items:flex-end;gap:4mm}\n';
        if (lb && lf) css += S + '::after{content:"";box-sizing:border-box;flex:1 1 auto;min-width:' + (b + 4) + 'mm;height:' + h + 'mm;margin-bottom:.3em;border-left:' + b + 'mm solid ' + (fl || 'transparent') + ';border-bottom:' + lb + 'pt solid ' + lf + '}\n';
        else css += S + '::after{' + box + 'flex:none;margin-bottom:.3em}\n';
      }
    });
    return css;
  }
  /* Neue Felder in stil.kaesten[art]: linieOben, linieUnten, balkenOben, spalten */
  function kaestenCss(doc, W, ka) {
    var css = '';
    Object.keys(ka || {}).forEach(function (art) {
      var k = ka[art]; if (!k || typeof k !== 'object') return;
      var S = art === '*' ? W + ' .lw-kasten' : W + ' .lw-kasten[data-art="' + String(art).replace(/[^a-zA-Z0-9_-]/g, '') + '"]', c = '';
      [['linieOben', 'top'], ['linieUnten', 'bottom']].forEach(function (p) {
        var l = k[p[0]]; if (!l || typeof l !== 'object') return;
        var b = zahl(l.breite, 0, 8), f = farbe(doc, l.farbe);
        if (b && f) c += 'border-' + p[1] + ':' + b + 'pt solid ' + f + ';';
      });
      var bo = k.balkenOben && typeof k.balkenOben === 'object' ? k.balkenOben : null, bh = bo ? zahl(bo.hoehe, 0, 12) : 0, bf = bo ? farbe(doc, bo.farbe) : null;
      if (bh && bf) c += 'border-top:' + bh + 'pt solid ' + bf + ';';
      if (k.randStil === 'keiner' && (k.linieOben || k.linieUnten)) c += 'border-left:0;border-right:0;border-radius:0;padding-left:0;padding-right:0;';
      if (c) css += S + '{' + c + '}\n';
      if (+k.spalten === 2) css += S + ' .lw-kasten-liste{columns:2;column-gap:7mm}\n' + S + ' .lw-kasten-eintrag{break-inside:avoid}\n';
    });
    return css;
  }
  LW.blattDesignCss = function (doc, W) {
    if (!doc || !doc.blattDesign || !doc.stil || typeof doc.stil !== 'object') return '';
    W = W || '.lw-seite';
    var bs = doc.stil.bausteine && typeof doc.stil.bausteine === 'object' ? doc.stil.bausteine : {};
    /* Schreiblinien (Feld «Schreiblinie») in der Linienfarbe des Designs, Abstand wie im Vorbild (29 px ≈ 7,7 mm) */
    var lf = farbe(doc, '@linie') || farbe(doc, doc.farben && doc.farben.linie);
    var sl = lf ? W + ' .lw-feld[data-art="linie"] .lw-feld-flaeche{border-bottom-color:' + lf + ';border-bottom-width:.3mm}\n' + W + ' .lw-feld[data-art="linie"]{min-height:7.7mm;align-items:flex-end}\n' : '';
    return nummerCss(doc, W, bs.nummer) + markenCss(doc, W, bs.marken) + kaestenCss(doc, W, doc.stil.kaesten) + sl;
  };
})();
