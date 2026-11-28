/* == 06-modell.js: Dokument anlegen, Formatvorlagen, Layouts, Listen-Nummern, Migration. Besitzer: Leitung == */
(function () {
  'use strict';
  var LW = window.LW;
  LW.MODELL_V = 2;   // 2 (Etappe 2): feste Blöcke (bild, feld), Medien in der Ablage, doc.sprache, doc.serie

  LW.FORMATE = {
    dokument: { b: 210, h: 297 },
    praesentation: { b: 338.67, h: 190.5 }
  };
  /* Eingebaute Layouts: Platzhalter-Rechtecke in mm. Folienmaster (Etappe 4) legt später doc.layouts darüber. */
  LW.LAYOUTS = {
    'text': { name: 'Textseite', fuer: 'dokument', rahmen: [{ rolle: 'haupt', platzhalter: null, vorlage: 'standard' }] },
    'titel': { name: 'Titelfolie', fuer: 'praesentation', rahmen: [
      { rolle: 'titel', platzhalter: 'titel', x: 25, y: 58, b: 288.67, h: 42, vorlage: 'folientitel' },
      { rolle: 'inhalt', platzhalter: 'inhalt', x: 25, y: 106, b: 288.67, h: 34, vorlage: 'folientext' }] },
    'titel-inhalt': { name: 'Titel und Inhalt', fuer: 'praesentation', rahmen: [
      { rolle: 'titel', platzhalter: 'titel', x: 20, y: 12, b: 298.67, h: 28, vorlage: 'folientitel' },
      { rolle: 'inhalt', platzhalter: 'inhalt', x: 20, y: 46, b: 298.67, h: 130, vorlage: 'folientext' }] },
    'nur-titel': { name: 'Nur Titel', fuer: 'praesentation', rahmen: [
      { rolle: 'titel', platzhalter: 'titel', x: 20, y: 12, b: 298.67, h: 28, vorlage: 'folientitel' }] },
    'zwei-inhalte': { name: 'Zwei Inhalte', fuer: 'praesentation', rahmen: [
      { rolle: 'titel', platzhalter: 'titel', x: 20, y: 12, b: 298.67, h: 28, vorlage: 'folientitel' },
      { rolle: 'inhalt', platzhalter: 'inhalt', x: 20, y: 46, b: 144.33, h: 130, vorlage: 'folientext' },
      { rolle: 'inhalt', platzhalter: 'inhalt2', x: 174.33, y: 46, b: 144.33, h: 130, vorlage: 'folientext' }] },
    'abschnitt': { name: 'Abschnittstitel', fuer: 'praesentation', rahmen: [
      { rolle: 'titel', platzhalter: 'titel', x: 25, y: 74, b: 288.67, h: 42, vorlage: 'folientitel' }] },
    'leer': { name: 'Leer', fuer: 'praesentation', rahmen: [] }
  };
  /* Etappe 4: Layout einer Präsentation = eingebautes Layout, auf das Folienformat umgerechnet, mit den Platzhaltern aus doc.layouts[id]
     darüber (das setzt der Folienmaster). Rückgabe: { id, name, fuer, rahmen: [{ rolle, platzhalter, x, y, b, h, vorlage }] } in mm des Dokuments. */
  LW.layout = function (doc, id) {
    var basis = LW.LAYOUTS[id]; if (!basis) return null;
    var fx = 1, fy = 1, std = LW.FORMATE.praesentation;
    if (basis.fuer === 'praesentation' && doc && doc.format) { fx = doc.format.b / std.b; fy = doc.format.h / std.h; }
    var eigen = (doc && doc.layouts && doc.layouts[id]) || {};
    return { id: id, name: basis.name, fuer: basis.fuer, rahmen: basis.rahmen.map(function (r) {
      var o = { rolle: r.rolle, platzhalter: r.platzhalter, vorlage: r.vorlage };
      var e = r.platzhalter && eigen[r.platzhalter];
      if (e) { o.x = +e.x; o.y = +e.y; o.b = +e.b; o.h = +e.h; }
      else if (r.x != null) { o.x = rund(r.x * fx); o.y = rund(r.y * fy); o.b = rund(r.b * fx); o.h = rund(r.h * fy); }
      return o;
    }) };
  };
  function rund(z) { return Math.round(z * 100) / 100; }
  LW.rund = rund;
  LW.layoutListe = function (doc) {
    var art = doc ? doc.art : 'praesentation';
    return Object.keys(LW.LAYOUTS).filter(function (k) { return LW.LAYOUTS[k].fuer === art; }).map(function (k) { return { id: k, name: LW.LAYOUTS[k].name }; });
  };
  /* Layout auf eine Folie legen: Platzhalter werden gesetzt, Inhalt bleibt. Freie Rahmen und Objekte bleiben, wo sie sind.
     Platzhalter, die das neue Layout nicht kennt: leer -> weg, mit Inhalt -> bleiben als freier Rahmen. Nur innerhalb von LW.aendern. */
  LW.layoutAnwenden = function (doc, seite, layoutId) {
    var lay = LW.layout(doc, layoutId); if (!lay) return false;
    var alt = seite.rahmen, benutzt = {}, neu = [];
    function leer(r) { return r.typ === 'text' && !(r.bloecke || []).some(function (b) { return b.typ !== 'absatz' || LW.textAus(b.html || '').trim(); }); }
    lay.rahmen.forEach(function (lr) {
      var q = alt.filter(function (x) { return !benutzt[x.id] && x.platzhalter === lr.platzhalter; })[0] ||
              alt.filter(function (x) { return !benutzt[x.id] && x.platzhalter && x.rolle === lr.rolle; })[0];
      if (q) { benutzt[q.id] = 1; q.platzhalter = lr.platzhalter; q.rolle = lr.rolle; q.x = lr.x; q.y = lr.y; q.b = lr.b; q.h = lr.h; neu.push(q); }
      else neu.push({ id: LW.neueId('r'), typ: 'text', platzhalter: lr.platzhalter, rolle: lr.rolle, x: lr.x, y: lr.y, b: lr.b, h: lr.h, bloecke: [LW.neuerBlock(lr.vorlage)] });
    });
    alt.forEach(function (x) {
      if (benutzt[x.id]) return;
      if (x.platzhalter) { if (leer(x)) return; x.platzhalter = null; x.rolle = 'frei'; }
      neu.push(x);
    });
    seite.rahmen = neu; seite.layout = layoutId;
    return true;
  };
  /* Folien- oder Seitenformat ändern: alle Rahmen (auch Master und eigene Layout-Platzhalter) werden im gleichen Verhältnis umgerechnet. Nur innerhalb von LW.aendern. */
  LW.formatSetzen = function (doc, b, h) {
    b = +b; h = +h;
    if (!(b >= 50 && b <= 1500 && h >= 50 && h <= 1500)) throw new Error('Das Format muss zwischen 50 und 1500 mm liegen.');
    var fx = b / doc.format.b, fy = h / doc.format.h;
    function um(r) { if (!r) return; r.x = rund(r.x * fx); r.y = rund(r.y * fy); r.b = rund(r.b * fx); r.h = rund(r.h * fy); }
    doc.seiten.forEach(function (s) { (s.rahmen || []).forEach(um); });
    if (doc.master) (doc.master.elemente || []).forEach(um);
    if (doc.layouts) Object.keys(doc.layouts).forEach(function (k) { Object.keys(doc.layouts[k] || {}).forEach(function (p) { um(doc.layouts[k][p]); }); });
    doc.format.b = rund(b); doc.format.h = rund(h);
    if (doc.art === 'dokument') LW.raenderAnwenden(doc);
  };
  /* Farben: Ein Wert ist entweder fest ('#RRGGBB') oder eine Rolle des Designs ('@akzent'). doc.farben = { hintergrund, text, ueberschrift, akzent, flaeche, linie }
     (setzt «Designs»). LW.farbe löst auf; ohne Design gelten die Vorgaben. */
  LW.FARBEN_VORGABE = { hintergrund: '#FFFFFF', text: '#2C100E', ueberschrift: '#2C100E', akzent: '#9A4A22', flaeche: '#F3E9E1', linie: '#8A6F63' };
  LW.FARBROLLEN = [['akzent', 'Akzent'], ['flaeche', 'Fläche'], ['linie', 'Linie'], ['text', 'Text'], ['ueberschrift', 'Überschrift'], ['hintergrund', 'Hintergrund']];
  LW.farbe = function (doc, wert, vorgabe) {
    if (typeof wert === 'string' && wert.charAt(0) === '@') {
      var rolle = wert.slice(1), f = (doc && doc.farben) || {};
      wert = f[rolle] || LW.FARBEN_VORGABE[rolle];
    }
    return typeof wert === 'string' && /^#[0-9a-fA-F]{6}$/.test(wert) ? wert.toUpperCase() : (vorgabe === undefined ? null : vorgabe);
  };
  /* Hintergrund einer Seite oder Folie: Master vor Design vor Weiss */
  LW.hintergrund = function (doc) {
    return LW.farbe(doc, doc && doc.master && doc.master.hintergrund, null) || LW.farbe(doc, '@hintergrund', '#FFFFFF');
  };

  function vorlage(id, name, groesse, extra) {
    var v = { id: id, name: name, art: 'absatz', schrift: 'Inter', groesse: groesse, fett: false, kursiv: false, farbe: '#2C100E', zeilenhoehe: 1.4, davor: 0, danach: 6, ebene: 0, fest: true };
    Object.keys(extra || {}).forEach(function (k) { v[k] = extra[k]; });
    return v;
  }
  LW.standardVorlagen = function () {
    var l = [
      vorlage('titel', 'Titel', 26, { fett: true, zeilenhoehe: 1.15, danach: 12 }),
      vorlage('u1', 'Überschrift 1', 18, { fett: true, zeilenhoehe: 1.2, davor: 12, danach: 6, ebene: 1 }),
      vorlage('u2', 'Überschrift 2', 14, { fett: true, zeilenhoehe: 1.25, davor: 10, danach: 4, ebene: 2 }),
      vorlage('u3', 'Überschrift 3', 12, { fett: true, zeilenhoehe: 1.3, davor: 8, danach: 3, ebene: 3 }),
      vorlage('standard', 'Standard', 11, {}),
      vorlage('hinweis', 'Hinweis', 10, { farbe: '#764A21' }),
      vorlage('zitat', 'Zitat', 11, { kursiv: true }),
      vorlage('folientitel', 'Folientitel', 32, { fett: true, zeilenhoehe: 1.1, danach: 0, ebene: 1 }),
      vorlage('folientext', 'Folientext', 20, { zeilenhoehe: 1.3, danach: 8 })
    ];
    var o = {};
    l.forEach(function (v) { o[v.id] = v; });
    return o;
  };

  LW.neuerBlock = function (vorlageId, html) {
    return { id: LW.neueId('b'), typ: 'absatz', vorlage: vorlageId || 'standard', html: html || '', liste: null, ausrichtung: null };
  };
  LW.neueSeite = function (doc, layoutId) {
    layoutId = LW.LAYOUTS[layoutId] ? layoutId : (doc.art === 'praesentation' ? 'titel-inhalt' : 'text');
    var lay = LW.layout(doc, layoutId);
    var s = { id: LW.neueId('s'), layout: layoutId, rahmen: [], notizen: '' };
    lay.rahmen.forEach(function (r) {
      var x = r.x, y = r.y, b = r.b, h = r.h;
      if (r.rolle === 'haupt') {
        x = doc.raender.l; y = doc.raender.o;
        b = doc.format.b - doc.raender.l - doc.raender.r; h = doc.format.h - doc.raender.o - doc.raender.u;
      }
      s.rahmen.push({ id: LW.neueId('r'), typ: 'text', platzhalter: r.platzhalter, rolle: r.rolle, x: x, y: y, b: b, h: h, bloecke: [LW.neuerBlock(r.vorlage)] });
    });
    return s;
  };
  LW.neuesDokument = function (titel, art) {
    art = art === 'praesentation' ? 'praesentation' : 'dokument';
    var doc = {
      id: LW.neueId('d'), titel: titel || 'Ohne Titel', art: art,
      format: JSON.parse(JSON.stringify(LW.FORMATE[art])),
      raender: { o: 20, r: 20, u: 20, l: 25 },
      vorlagen: LW.standardVorlagen(), seiten: [],
      sprache: 'de-CH', erstellt: LW.jetzt(), geaendert: LW.jetzt(), v: LW.MODELL_V
    };
    doc.seiten.push(LW.neueSeite(doc, art === 'praesentation' ? 'titel' : 'text'));
    return doc;
  };
  /* Alle Medien-IDs, die ein Dokument braucht (Bilder in Blöcken und Rahmen) */
  LW.medienIds = function (doc) {
    var ids = {};
    function rahmen(r) {
      if (r.medienId) ids[r.medienId] = 1;
      if (r.posterId) ids[r.posterId] = 1;   // Vorschaubild von Video und Audio (Etappe 5)
      (r.bloecke || []).forEach(function (b) { if (b && b.medienId) ids[b.medienId] = 1; });
    }
    (doc.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(rahmen); if (s.aufnahme && s.aufnahme.medienId) ids[s.aufnahme.medienId] = 1; });   // Sprachaufnahme je Folie (Etappe 5)
    if (doc.master) (doc.master.elemente || []).forEach(rahmen);
    if (doc.lernpfad && doc.lernpfad.medien) Object.keys(doc.lernpfad.medien).forEach(function (n) { ids[doc.lernpfad.medien[n]] = 1; });   // Bilder und Symbole eines Lernpfad-Dossiers (59-lernpfad.js)
    return Object.keys(ids);
  };
  /* Animationen einer kopierten Seite auf die neuen IDs umhängen (Etappe 5, AUFBAU §17). rahmenKarte / blockKarte: { alteId: neueId }.
     Wer Seiten oder Rahmen kopiert und neue IDs vergibt, ruft das auf; Einträge ohne Ziel auf der Seite fallen weg. */
  LW.animationenNachfuehren = function (seite, rahmenKarte, blockKarte) {
    if (!seite || !Array.isArray(seite.animationen)) return;
    var da = {}, bl = {};
    (seite.rahmen || []).forEach(function (r) { da[r.id] = 1; (r.bloecke || []).forEach(function (b) { bl[b.id] = 1; }); });
    seite.animationen = seite.animationen.map(function (a) {
      var n = Object.assign({}, a, { id: LW.neueId('a') });
      if (rahmenKarte && rahmenKarte[n.ziel]) n.ziel = rahmenKarte[n.ziel];
      if (n.absatz && blockKarte && blockKarte[n.absatz]) n.absatz = blockKarte[n.absatz];
      return n;
    }).filter(function (a) { return da[a.ziel] && (!a.absatz || bl[a.absatz]); });
  };
  /* Freier Textrahmen auf einer Seite oder Folie (Masse in mm) */
  LW.neuerRahmen = function (x, y, b, h, bloecke) {
    return { id: LW.neueId('r'), typ: 'text', platzhalter: null, rolle: 'frei', x: x, y: y, b: b, h: h, bloecke: bloecke || [LW.neuerBlock('standard')] };
  };
  /* Bildblock. Die Bilddaten liegen in der Ablage (LW.medien), im Dokument steht nur die ID. b = Breite in mm, v = Höhe durch Breite. */
  LW.neuerBildblock = function (medium, breiteMm) {
    return { id: LW.neueId('b'), typ: 'bild', medienId: medium.id, alt: '', dekorativ: false, b: breiteMm, v: medium.hpx && medium.bpx ? medium.hpx / medium.bpx : 0.75, ausrichtung: null };
  };

  /* Standardvorlage für neue Absätze in einem Rahmen */
  LW.rahmenVorlage = function (rahmen) {
    return rahmen.rolle === 'titel' ? 'folientitel' : rahmen.rolle === 'inhalt' ? 'folientext' : 'standard';
  };
  /* Satzspiegel der A4-Seiten an geänderte Ränder anpassen */
  LW.raenderAnwenden = function (doc) {
    doc.seiten.forEach(function (s) {
      s.rahmen.forEach(function (r) {
        if (r.rolle !== 'haupt') return;
        r.x = doc.raender.l; r.y = doc.raender.o;
        r.b = doc.format.b - doc.raender.l - doc.raender.r; r.h = doc.format.h - doc.raender.o - doc.raender.u;
      });
    });
  };

  /* Migration: läuft bei jedem Laden. Neuere Modellversion als der Code kennt: nur lesen. */
  LW.migriere = function (doc) {
    if (!doc || typeof doc !== 'object') throw new Error('Die Datei enthält kein Dokument.');
    if (!doc.v) doc.v = 1;
    if (doc.v > LW.MODELL_V) { doc.nurLesen = true; return doc; }
    // v1: fehlende Felder mit Vorgaben füllen, nichts wegwerfen
    doc.vorlagen = doc.vorlagen || LW.standardVorlagen();
    var std = LW.standardVorlagen();
    Object.keys(std).forEach(function (k) { if (!doc.vorlagen[k]) doc.vorlagen[k] = std[k]; });
    doc.raender = doc.raender || { o: 20, r: 20, u: 20, l: 25 };
    doc.format = doc.format || JSON.parse(JSON.stringify(LW.FORMATE[doc.art] || LW.FORMATE.dokument));
    (doc.seiten || (doc.seiten = [])).forEach(function (s) {
      if (s.notizen == null) s.notizen = '';
      (s.rahmen || (s.rahmen = [])).forEach(function (r) {
        if (!r.typ) r.typ = 'text';
        if (r.platzhalter === undefined) r.platzhalter = (r.rolle === 'titel' || r.rolle === 'inhalt') ? r.rolle : null;
        if (r.typ === 'text' && !r.bloecke) r.bloecke = [];
      });
    });
    // v2: neue Blocktypen und Felder kommen dazu; alte Dokumente brauchen nur die Vorgaben
    if (!doc.sprache) doc.sprache = 'de-CH';
    if (doc.v < 2) doc.v = 2;
    return doc;
  };

  /* ---------- Listen: Zeichen und Nummern (gleiche Regel für Bildschirm und Export) ---------- */
  var PUNKTE = ['•', '–', '◦', '▪'];
  function nummerText(n, ebene) {
    if (ebene === 1) { var s = ''; while (n > 0) { n -= 1; s = String.fromCharCode(97 + (n % 26)) + s; n = Math.floor(n / 26); } return s + ')'; }
    return n + '.';
  }
  /* liste: Array von { liste: {art, ebene} | null } in Reihenfolge; index: Position. */
  LW.listenZeichen = function (eintraege, index) {
    var e = eintraege[index];
    if (!e || !e.liste) return '';
    var ebene = e.liste.ebene || 0;
    if (e.liste.art !== 'nummer') return PUNKTE[ebene % PUNKTE.length];
    var n = 1;
    for (var i = index - 1; i >= 0; i--) {
      var v = eintraege[i];
      if (!v || !v.liste) break;
      var ve = v.liste.ebene || 0;
      if (ve < ebene) break;
      if (ve === ebene) { if (v.liste.art === 'nummer') n += 1; else break; }
    }
    return nummerText(n, ebene);
  };
  LW.listenNummer = function (block) {
    var f = LW.block(block.id);
    if (!f) return '';
    var l = f.rahmen.bloecke.map(function (b) { return { liste: b.typ === 'absatz' ? b.liste : null }; });
    return LW.listenZeichen(l, f.index);
  };

  /* ---------- Formatvorlagen als CSS ---------- */
  LW.vorlagenCss = function (doc) {
    var css = '';
    Object.keys(doc.vorlagen).forEach(function (id) {
      var v = doc.vorlagen[id];
      css += '.lw-seite [data-vorlage="' + id.replace(/[^a-zA-Z0-9_-]/g, '') + '"]{' +
        'font-family:"' + String(v.schrift || 'Inter').replace(/[^a-zA-Z0-9 _-]/g, '') + '",system-ui,sans-serif;' +
        'font-size:' + (+v.groesse || 11) + 'pt;font-weight:' + (v.fett ? 700 : 400) + ';font-style:' + (v.kursiv ? 'italic' : 'normal') + ';' +
        'color:' + (/^#[0-9a-fA-F]{3,8}$/.test(v.farbe) ? v.farbe : '#2C100E') + ';line-height:' + (+v.zeilenhoehe || 1.4) + ';' +
        'margin-top:' + (+v.davor || 0) + 'pt;margin-bottom:' + (+v.danach || 0) + 'pt}\n';
    });
    css += '.lw-seite [data-aus="mitte"]{text-align:center}.lw-seite [data-aus="rechts"]{text-align:right}.lw-seite [data-aus="block"]{text-align:justify}\n';
    css += '.lw-seite p.lw-b[data-liste]::before{content:attr(data-nr) !important;counter-increment:none !important}\n';
    css += '.lw-seite p.lw-b:first-child{margin-top:0}\n';
    return css;
  };
})();
