/* == js/53b-nachschlagen.js: Dossier-Bauteile Hälfte A (Opus A, Kürzel vz): Nachschlagen-Bausteine zum Einfügen ==
   Glossar-Tabelle (A2-06, 6 Varianten), Literaturliste (A2-07, 4 Varianten), Sprungkarten «Nachschlagen» (A2-05, 2 Varianten und 2 Abwandlungen).
   Alles sind gewöhnliche, vollständig bearbeitbare Blöcke: Tabellen (Zeilen und Spalten hinzufügen und entfernen, Farben über das Tabellenformat, Zellformat)
   oder Absätze. Die Farben stehen als eigene Werte (abw) an Tabelle und Zellen, also im bestehenden Tabellenformat-Bereich änderbar.
   Befehle: nachschlagen.galerie (Auswahlfenster mit Vorschau), nachschlagen.einfuegen (Argument: Id der Variante), glossar.einfuegen, literatur.einfuegen,
   sprungkarten.einfuegen (je mit Auswahlfenster der Gruppe, oder mit Id). Menüeinträge für das Band: LW.nachschlagen.menue().
   Einfügen: LW.verzeichnis.einfuegenBloecke (53-verzeichnis.js), ein Rückgängig-Schritt. Nicht drin: Rundknopf/Pille als Form (Tabellenzellen sind eckig). */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, D = LW.dossier, el = LW.ui.el, ui = LW.ui;

  /* ---------- Farben (Hex aus dem Katalog der Originale, Abschnitt 1) ---------- */
  var PAL = {   /* eigene Katalogwerte; die Rollen von LW.varianten.palette heissen anders und passen hier nicht */
  var PAL = {
    braunA: '#5a3d29', braunDunkelA: '#391809', braunB: '#7d4b33', braunDunkelB: '#5b3726', braunC: '#5b3a29', braunC2: '#80523a',
    sandHell: '#f7f1ea', sand: '#efe4d2', creme: '#fbf5e9', linieA: '#d8ccbe', linieB: '#e5d7c7', linieV: '#efe4d2',
    orange: '#eca204', wissen: '#8b4303', blau: '#2e4a66', dunkel: '#2c261e', weiss: '#ffffff', text: '#222222', textHell: '#332822',
    quelle: '#faf9f1', quelleRand: '#ece3d3', quelleBalken: '#8a5a3a', karte: '#faf7f2', karteB: '#f7f1ea'
  };
  var P = PAL;

  /* ---------- Bausteine zum Bauen ---------- */
  function zelle(html, abw) { var z = { html: html || '', cs: 1, rs: 1 }; if (abw) z.abw = abw; return z; }
  function tabelle(spalten, kopfzeilen, zeilen, abw, stil) {
    var t = { id: LW.neueId('b'), typ: 'tabelle', kopfzeilen: kopfzeilen, spalten: spalten, zeilen: zeilen };
    if (abw) t.abw = abw;
    if (stil) t.stil = stil;
    return t;
  }
  function absatz(vorlage, html, liste) { var b = LW.neuerBlock(vorlage, html); if (liste) b.liste = liste; return b; }
  function vorlageOk(doc, id) { return doc && doc.vorlagen && doc.vorlagen[id] ? id : 'standard'; }

  /* ---------- Glossar-Tabelle (A2-06) ---------- */
  var GLOSSAR_ZEILEN = [
    ['Autonomie', 'Fähigkeit, selbst über das eigene Leben zu entscheiden.'],
    ['Ressource', 'Mittel oder Stärke, auf die eine Person zurückgreifen kann.'],
    ['Bedürfnis', 'Gefühlter Mangel, der nach Ausgleich verlangt.'],
    ['Rolle', 'Erwartungen an das Verhalten in einer Position.']
  ];
  /* v: kopf (Füllung), linie, begriff (Füllung der Begriffsspalte oder ''), begriffText, band (Streifen), unterstrichen, nurWaagrecht, kopfText, gl (Tabellenstil Begriffsspalte für neue Zeilen) */
  function glossar(v) {
    var tab = { kopf: v.kopf, kopfText: v.kopfText || '#ffffff', linie: v.linie, linienbreite: v.linienbreite || 0.75, innenV: 1.5, innenH: 2 };
    if (v.band) tab.band = v.band;
    if (v.nurWaagrecht) tab.nurWaagrecht = true;
    var zeilen = [[zelle('FACHBEGRIFF'), zelle('DEFINITION')]];
    GLOSSAR_ZEILEN.forEach(function (z) {
      var abw = { fett: true, fuellung: v.begriff || '' };
      if (v.begriffText) abw.farbe = v.begriffText;
      zeilen.push([zelle(v.unterstrichen ? '<u>' + z[0] + '</u>' : z[0], abw), zelle(z[1])]);
    });
    return [tabelle([34, 66], 1, zeilen, tab, v.gl ? 'gl' : null)];
  }

  /* ---------- Literaturliste (A2-07) ---------- */
  function literaturA() {   // Kürzel-Pille links, Titel fett, Untertitel, Seiten
    var tab = { linie: '#ffffff', linienbreite: 2.5, innenV: 1.5, innenH: 2 };
    function z(k, titel, unter, seiten) { return [zelle(k, { fuellung: P.braunA, farbe: '#ffffff', fett: true, ausrichtung: 'mitte', senkrecht: 'mitte' }), zelle('<b>' + titel + '</b><br>' + unter + '<br>' + seiten, { senkrecht: 'mitte' })]; }
    return [tabelle([22, 78], 0, [z('Careum HKB C', 'Handeln in der Praxis', 'Band C (2021)', 'S. 50 bis 52'), z('HT HEP 2', 'Handlungskompetenz', 'Hep Verlag', 'S. 12 bis 18'), z('EuE 1', 'Entwicklung und Erziehung', 'Lehrmittel', 'S. 44')], tab)];
  }
  function literaturB() {   // Quellenkasten: Balken links, helle Fläche
    var tab = { linie: '#ffffff', linienbreite: 3, innenV: 1.5, innenH: 2.5 };
    function z(titel, seiten) { return [zelle('', { fuellung: P.quelleBalken }), zelle('<b>' + titel + '</b><br>' + seiten, { fuellung: P.quelle })]; }
    return [tabelle([2, 98], 0, [z('Careum Verlag, Band HKB A (2021)', 'S. 50 bis 52, S. 61'), z('Hep Verlag, Lehrmittel 2', 'S. 12 bis 18'), z('Entwicklung und Erziehung 1', 'S. 44')], tab)];
  }
  function literaturC(doc) {   // Block aus Absätzen: Überschrift, Fettzeile je Quelle, Aufzählung
    var pk = { art: 'punkt', ebene: 0 };
    return [
      absatz(vorlageOk(doc, 'u2'), 'Literatur'),
      absatz('standard', '<b>Careum Verlag, Band HKB A (2021):</b>'), absatz('standard', 'Kapitel 2, S. 50 bis 52', pk), absatz('standard', 'Kapitel 4, S. 61', pk),
      absatz('standard', '<b>Hep Verlag, Lehrmittel 2:</b>'), absatz('standard', 'S. 12 bis 18', pk), absatz('standard', 'abgerufen am 12.03.2025', pk)
    ];
  }
  function literaturV1() {   // Kürzel in Orange, einspaltig
    var tab = { linie: '#ffffff', linienbreite: 2.5, innenV: 1.5, innenH: 2 };
    function z(k, titel, seiten) { return [zelle(k, { fuellung: P.orange, farbe: P.braunDunkelA, fett: true, ausrichtung: 'mitte', senkrecht: 'mitte' }), zelle('<b>' + titel + '</b><br>' + seiten, { senkrecht: 'mitte' })]; }
    return [tabelle([14, 86], 0, [z('HKB C', 'Handeln in der Praxis', 'S. 50 bis 52'), z('HEP 2', 'Handlungskompetenz', 'S. 12 bis 18'), z('EuE 1', 'Entwicklung und Erziehung', 'S. 44')], tab)];
  }

  /* ---------- Sprungkarten «Nachschlagen» (A2-05): Karte = Zeichen-Zelle, Text-Zelle, Seiten-Zelle; Lücke dazwischen ---------- */
  function karten(v) {
    var tab = { linienbreite: 0, innenV: 3, innenH: 2.5 };
    function karte(zeichen, titel, text, seite) {
      return [
        zelle(zeichen, { fuellung: v.zeichen, farbe: v.zeichenText, fett: true, ausrichtung: 'mitte', senkrecht: 'mitte' }),
        zelle('<b>' + titel + '</b><br>' + text, { fuellung: v.karte, farbe: v.text || '', senkrecht: 'mitte' }),
        zelle(seite, { fuellung: v.karte, farbe: v.seite, fett: true, ausrichtung: 'rechts', senkrecht: 'mitte' })
      ];
    }
    var k1 = karte('A–Z', 'Glossar', 'Fachbegriffe erklärt', 'S. 112'), k2 = karte('Qu', 'Quellen', 'Literatur und Links', 'S. 118');
    return [tabelle([13, 42, 17, 4, 13, 42, 17], 0,
      [k1.concat([zelle('', { fuellung: '' })], k2)], tab)];
  }

  /* ---------- Katalog ---------- */
  var GRUPPEN = [
    { id: 'glossar', name: 'Glossar-Tabelle', befehl: 'glossar.einfuegen' },
    { id: 'literatur', name: 'Literaturliste', befehl: 'literatur.einfuegen' },
    { id: 'sprungkarten', name: 'Sprungkarten «Nachschlagen»', befehl: 'sprungkarten.einfuegen' }
  ];
  var KATALOG = [
    { id: 'glossar-a', gruppe: 'glossar', kennung: 'A2-06 · A', name: 'Glossar A', text: 'Kopf dunkelbraun, Begriffsspalte braun', bauen: function () { return glossar({ kopf: P.braunDunkelA, linie: P.linieA, begriff: P.braunA, begriffText: '#ffffff', gl: true }); } },
    { id: 'glossar-b', gruppe: 'glossar', kennung: 'A2-06 · B', name: 'Glossar B', text: 'Kopf Kaffeebraun, Begriffsspalte Rost', bauen: function () { return glossar({ kopf: P.braunDunkelB, linie: P.linieB, begriff: P.braunB, begriffText: '#ffffff', gl: true }); } },
    { id: 'glossar-c', gruppe: 'glossar', kennung: 'A2-06 · C', name: 'Glossar C, Begriffsspalte braun', text: 'Kopf und Begriffe in Braun', bauen: function () { return glossar({ kopf: P.braunC, linie: P.linieA, begriff: P.braunC2, begriffText: '#ffffff', gl: true }); } },
    { id: 'glossar-c-hell', gruppe: 'glossar', kennung: 'A2-06 · C', name: 'Glossar C, Begriffsspalte hell', text: 'Begriffe auf Sand, dunkle Schrift', bauen: function () { return glossar({ kopf: P.braunC, linie: P.linieA, begriff: P.sandHell, begriffText: P.textHell, gl: true }); } },
    { id: 'glossar-v1', gruppe: 'glossar', kennung: 'A2-06 · V1', name: 'Glossar mit Streifen', text: 'Sandband in jeder zweiten Zeile, Begriff unterstrichen', bauen: function () { return glossar({ kopf: P.braunDunkelA, linie: P.linieV, band: P.creme, begriffText: P.braunDunkelA, unterstrichen: true }); } },
    { id: 'glossar-v2', gruppe: 'glossar', kennung: 'A2-06 · V2', name: 'Glossar nur Linien', text: 'Ohne Flächen, blaue Linien, Begriff fett', bauen: function () { return glossar({ kopf: '#ffffff', kopfText: P.blau, linie: P.blau, linienbreite: 1, nurWaagrecht: true, begriffText: '#000000' }); } },
    { id: 'literatur-a', gruppe: 'literatur', kennung: 'A2-07 · A', name: 'Literatur mit Kürzel-Pille', text: 'Kürzel links, Titel fett, Seiten', bauen: literaturA },
    { id: 'literatur-b', gruppe: 'literatur', kennung: 'A2-07 · B', name: 'Quellenkasten pro Werk', text: 'Balken links, helle Fläche', bauen: literaturB },
    { id: 'literatur-c', gruppe: 'literatur', kennung: 'A2-07 · C', name: 'Literatur-Block', text: 'Überschrift, Fettzeile je Quelle, Aufzählung', bauen: literaturC },
    { id: 'literatur-v1', gruppe: 'literatur', kennung: 'A2-07 · V1', name: 'Kürzel in Orange', text: 'Einspaltig, Kürzel orange', bauen: literaturV1 },
    { id: 'sprung-a', gruppe: 'sprungkarten', kennung: 'A2-05 · A', name: 'Sprungkarten A', text: 'Zwei Karten, Zeichen braun, Seite fett', bauen: function () { return karten({ zeichen: P.braunA, zeichenText: '#ffffff', karte: P.karte, seite: P.braunA }); } },
    { id: 'sprung-b', gruppe: 'sprungkarten', kennung: 'A2-05 · B', name: 'Sprungkarten B', text: 'Zwei Karten, Zeichen Rost', bauen: function () { return karten({ zeichen: P.braunB, zeichenText: '#ffffff', karte: P.karteB, seite: P.braunB }); } },
    { id: 'sprung-v1', gruppe: 'sprungkarten', kennung: 'A2-05 · V1', name: 'Sprungkarten Sand, Orange', text: 'Abwandlung: Sandkarten, orange Zeichen', bauen: function () { return karten({ zeichen: P.orange, zeichenText: P.braunDunkelA, karte: P.sand, seite: P.wissen }); } },
    { id: 'sprung-v2', gruppe: 'sprungkarten', kennung: 'A2-05 · V2', name: 'Sprungkarten dunkel', text: 'Abwandlung: dunkle Karten, helle Schrift', bauen: function () { return karten({ zeichen: P.orange, zeichenText: P.braunDunkelA, karte: P.dunkel, text: '#ffffff', seite: P.orange }); } }
  ];
  function finde(id) { for (var i = 0; i < KATALOG.length; i++) if (KATALOG[i].id === id) return KATALOG[i]; return null; }
  function bauen(id, doc) { var k = finde(id); return k ? k.bauen(doc || LW.zustand.doc) : null; }

  /* ---------- Vorschau-Kachel aus den Blockdaten (nur Anzeige im Auswahlfenster) ---------- */
  function klartext(html) { var t = D && D.textOhne ? D.textOhne(String(html || '').replace(/<br\s*\/?>/gi, ' ')) : String(html || '').replace(/<[^>]*>/g, ' '); return t; }
  function miniTabelle(b) {
    var abw = b.abw || {}, t = el('table', { class: 'lw-ns-mini-tab' }), sum = b.spalten.reduce(function (a, x) { return a + x; }, 0);
    b.zeilen.forEach(function (z, ri) {
      var tr = el('tr'), kopf = ri < (b.kopfzeilen || 0);
      z.forEach(function (c, ci) {
        var ca = c.abw || {}, td = el(kopf ? 'th' : 'td', { text: klartext(c.html) }), s = td.style;
        s.width = (100 * b.spalten[ci] / sum) + '%';
        var f = 'fuellung' in ca ? ca.fuellung : (kopf ? abw.kopf : (abw.band && (ri - (b.kopfzeilen || 0)) % 2 === 1 ? abw.band : ''));
        if (f) s.background = f;
        if (kopf && abw.kopfText) s.color = abw.kopfText;
        if (ca.farbe) s.color = ca.farbe;
        if (ca.fett || kopf) s.fontWeight = '700';
        if (/<u>/.test(c.html || '')) s.textDecoration = 'underline';
        if (ca.ausrichtung === 'mitte') s.textAlign = 'center'; else if (ca.ausrichtung === 'rechts') s.textAlign = 'right';
        s.border = abw.linienbreite === 0 ? 'none' : '1px solid ' + (abw.linie || '#d8d2c8');
        if (abw.nurWaagrecht) { s.borderLeft = 'none'; s.borderRight = 'none'; }
        tr.appendChild(td);
      });
      t.appendChild(tr);
    });
    return t;
  }
  function miniBloecke(bloecke) {
    var w = el('div', { class: 'lw-ns-mini' });
    bloecke.forEach(function (b) {
      if (b.typ === 'tabelle') w.appendChild(miniTabelle(b));
      else w.appendChild(el('div', { class: 'lw-ns-mini-abs' + (b.liste ? ' lw-ns-mini-punkt' : ''), text: klartext(b.html), data: { fett: /^<b>|^Literatur$/.test(b.html || '') || b.vorlage === 'u2' ? '1' : '0' } }));
    });
    return w;
  }

  /* ---------- Einfügen ---------- */
  function grund() {
    var doc = LW.zustand.doc;
    if (!doc) return 'Öffne zuerst ein Dokument.';
    if (doc.art !== 'dokument') return 'Diese Bausteine gibt es nur in Dokumenten, nicht in Präsentationen.';
    if (LW.zustand.modus !== 'bearbeiten') return 'Bausteine lassen sich nur im Modus «Bearbeiten» einfügen.';
    if (doc.nurLesen) return 'Dieses Dokument ist nur zum Lesen offen.';
    return true;
  }
  function einfuegen(id, auswahl) {
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var k = finde(id);
    if (!k) { ui.toast('Diesen Baustein gibt es nicht.', 'hinweis'); return false; }
    if (!LW.verzeichnis || !LW.verzeichnis.einfuegenBloecke) { ui.toast('Einfügen ist hier nicht möglich.', 'fehler'); return false; }
    E.syncAusDom();
    var a = auswahl || E.auswahl();
    return LW.verzeichnis.einfuegenBloecke(k.bauen(LW.zustand.doc), k.name + ' einfügen', 'marke', a);
  }
  function galerie(gruppe, auswahl) {
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    E.syncAusDom();
    var a = auswahl || E.auswahl(), dlg = null;   // die Schreibmarke merken, bevor das Fenster den Fokus nimmt
    var teile = [];
    GRUPPEN.filter(function (x) { return !gruppe || x.id === gruppe; }).forEach(function (gr) {
      teile.push(el('h3', { class: 'lw-ns-gruppe', text: gr.name }));
      var raster = el('div', { class: 'lw-ns-raster' });
      KATALOG.filter(function (k) { return k.gruppe === gr.id; }).forEach(function (k) {
        var kachel = el('button', { class: 'lw-ns-kachel', type: 'button', 'data-baustein': k.id, 'aria-label': k.name + ': ' + k.text }, [
          miniBloecke(k.bauen(LW.zustand.doc)),
          el('span', { class: 'lw-ns-name', text: k.name }), el('span', { class: 'lw-ns-text', text: k.text })
        ]);
        kachel.addEventListener('click', function () { if (dlg) dlg.schliessen(); setTimeout(function () { einfuegen(k.id, a); }, 0); });
        raster.appendChild(kachel);
      });
      teile.push(raster);
    });
    dlg = ui.dialog({ titel: gruppe ? (GRUPPEN.filter(function (x) { return x.id === gruppe; })[0] || {}).name : 'Nachschlagen einfügen', breite: 760, klasse: 'lw-dialog--nachschlagen', inhalt: teile,
      knoepfe: [{ text: 'Schliessen', art: 'ghost', id: 'schliessen' }] });
    return true;
  }
  /* Menüeinträge für ein Band-Menü (Einfügen): LW.nachschlagen.menue() */
  function menue() {
    var e = [{ text: 'Alle Nachschlagen-Bausteine …', aktion: function () { LW.fuehreAus('nachschlagen.galerie'); } }];
    GRUPPEN.forEach(function (gr) { e.push('trenner', { text: gr.name + ' …', aktion: function () { LW.fuehreAus(gr.befehl); } }); });
    return e;
  }

  LW.befehl('nachschlagen.galerie', { titel: 'Nachschlagen einfügen …', aktiv: grund, ausfuehren: function () { return galerie(null); } });
  LW.befehl('nachschlagen.einfuegen', { titel: 'Nachschlagen-Baustein einfügen', aktiv: grund, ausfuehren: function (id) { return typeof id === 'string' ? einfuegen(id) : galerie(null); } });
  GRUPPEN.forEach(function (gr) {
    LW.befehl(gr.befehl, { titel: gr.name + ' einfügen', aktiv: grund, ausfuehren: function (id) { return typeof id === 'string' && finde(id) ? einfuegen(id) : galerie(gr.id); } });
  });

  /* ---------- Neue Tabellenzeilen übernehmen die Zellfarben der Zeile darüber ----------
     «Zeile darüber/darunter einfügen» und Tab in der letzten Zelle (30-tabellen.js) legen leere Zellen an. Hier wird LW.aendern für genau diese
     drei Schritte umhüllt: im selben Schritt (ein Rückgängig) erhält die neue Zeile abw/format der Nachbarzeile. Kopfzeilen dienen nie als Vorlage. */
  (function () {
    var vorher = LW.aendern;
    if (typeof vorher !== 'function' || vorher.vzErbe) return;
    function kopie(o) { try { return JSON.parse(JSON.stringify(o)); } catch (e) { return o; } }
    function erbe(b, i, quelle) {
      var q = b.zeilen[quelle], n = b.zeilen[i];
      if (!q || !n || q.length !== n.length) return;
      for (var c = 0; c < n.length; c++) {
        var qc = q[c], nc = n[c];
        if (!qc || !nc) continue;
        if (qc.abw && !nc.abw) nc.abw = kopie(qc.abw);
        if (qc.format && !nc.format) nc.format = qc.format;
      }
    }
    LW.aendern = function (titel, fn) {
      var unten = titel === 'Zeile darunter einfügen', oben = titel === 'Zeile darüber einfügen', ende = titel === 'Zeile anhängen';
      if (!(unten || oben || ende) || typeof fn !== 'function') return vorher.apply(this, arguments);
      var a = null, args = Array.prototype.slice.call(arguments);
      try { a = E.auswahl().inTabelle || null; } catch (e) { a = null; }
      var blockId = a && a.blockId, zeile = a ? a.zeile : -1;
      args[1] = function () {
        var g0 = blockId && LW.block(blockId), n0 = g0 && g0.block.zeilen ? g0.block.zeilen.length : -1;
        var r = fn.apply(this, arguments);
        try {
          var g = blockId && LW.block(blockId), b = g && g.block;
          if (b && b.typ === 'tabelle' && b.zeilen.length === n0 + 1) {
            var i = ende ? b.zeilen.length - 1 : unten ? zeile + 1 : zeile, kopf = b.kopfzeilen || 0;
            var quelle = oben ? i + 1 : i - 1;
            if (quelle < kopf) quelle = i + 1 < b.zeilen.length && i + 1 >= kopf ? i + 1 : -1;
            if (quelle >= 0 && quelle < b.zeilen.length && quelle !== i) erbe(b, i, quelle);
          }
        } catch (e) { /* Übernahme ist nur Zugabe */ }
        return r;
      };
      return vorher.apply(this, args);
    };
    LW.aendern.vzErbe = true;
  })();

  LW.nachschlagen = { KATALOG: KATALOG, GRUPPEN: GRUPPEN, bauen: bauen, einfuegen: einfuegen, galerie: galerie, menue: menue, finde: finde, PALETTE: P };
})();
