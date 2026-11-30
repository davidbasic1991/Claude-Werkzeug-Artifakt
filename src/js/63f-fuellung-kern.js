/* == 63f-fuellung-kern.js: Farbkern, Abstufungen, Verlaeufe, Strukturen und Fuellungs-Rendering (Farbeimer). ==
   Eigenstaendiges ES5-Modul (var/function, kein ss-Ersatz-beta, keine neuen Bibliotheken).
   - Erweitert LW.farbe um Rollen mit Abstufung: '@akzent/40' (+40 % heller), '@akzent/-25' (25 % dunkler).
   - Office-Abstufungsregel (OOXML lumMod/lumOff in HSL), nachgemessen an PowerPoint Office Theme.thmx.
   - PhotoCraft-Farbumrechnung Hex / RGB / HSB (photocraft/crates/color/src/convert.rs:220-259).
   - WCAG-Kontrastpruefung fuer «Nur hoher Kontrast».
   - Selbst gezeichnete Strukturen (16 Word w:shd-Muster) fuer CSS, SVG und Canvas.
   - Einheitliches Rendering fuer Rahmen, Formen (SVG + Canvas), Zellen und Absaetze. */
(function (root) {
  'use strict';
  var LW = root.LW = root.LW || {};
  var F = LW.fuellung = {};
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- Hilfen ---------- */
  function klemme(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function runde255(v) { return Math.round(klemme(v, 0, 1) * 255); }
  function hex2(n) { var s = klemme(Math.round(n), 0, 255).toString(16).toUpperCase(); return s.length < 2 ? '0' + s : s; }
  function euclidMod(a, m) { var r = a % m; return r < 0 ? r + m : r; }

  /* ---------- PhotoCraft Hex / RGB / HSB (crates/color/src/convert.rs:220-259, color_picker_ui.rs:123-138) ---------- */
  function parseHex(s) {
    if (typeof s !== 'string') return null;
    var h = s.replace(/^\s+|\s+$/g, '');
    if (h.charAt(0) === '#') h = h.slice(1);
    if (h.length === 3 && /^[0-9a-fA-F]{3}$/.test(h)) {
      h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    }
    if (h.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [
      parseInt(h.slice(0, 2), 16) / 255,
      parseInt(h.slice(2, 4), 16) / 255,
      parseInt(h.slice(4, 6), 16) / 255
    ];
  }
  function parseHex255(s) {
    var c = parseHex(s);
    return c ? [Math.round(c[0] * 255), Math.round(c[1] * 255), Math.round(c[2] * 255)] : null;
  }
  function formatHex(rgb) {
    return '#' + hex2(runde255(rgb[0])) + hex2(runde255(rgb[1])) + hex2(runde255(rgb[2]));
  }
  function formatHex255(r, g, b) {
    return '#' + hex2(r) + hex2(g) + hex2(b);
  }
  function rgbZuHsbSextant(rgb) {
    var r = rgb[0], g = rgb[1], b = rgb[2];
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d <= 0) h = 0;
    else if (mx === r) h = euclidMod((g - b) / d, 6);
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return [h, mx > 0 ? d / mx : 0, mx];
  }
  function rgbAusHueSextant(sextant, chroma, offset) {
    var x = chroma * (1 - Math.abs(euclidMod(sextant, 2) - 1));
    var s = Math.floor(sextant), r = 0, g = 0, b = 0;
    if (s === 0) { r = chroma; g = x; }
    else if (s === 1) { r = x; g = chroma; }
    else if (s === 2) { g = chroma; b = x; }
    else if (s === 3) { g = x; b = chroma; }
    else if (s === 4) { r = x; b = chroma; }
    else { r = chroma; b = x; }
    return [r + offset, g + offset, b + offset];
  }
  /* HSB: h in 0..360, s in 0..1, v in 0..1; RGB: 0..1 */
  function rgbZuHsb(rgb) {
    var q = rgbZuHsbSextant(rgb);
    return [60 * q[0], q[1], q[2]];
  }
  function hsbZuRgb(hsb) {
    var h = hsb[0], s = klemme(hsb[1], 0, 1), v = klemme(hsb[2], 0, 1);
    var chroma = v * s;
    return rgbAusHueSextant(euclidMod(h, 360) / 60, chroma, v - chroma);
  }
  F.parseHex = parseHex;
  F.parseHex255 = parseHex255;
  F.formatHex = formatHex;
  F.formatHex255 = formatHex255;
  F.rgbZuHsb = rgbZuHsb;
  F.hsbZuRgb = hsbZuRgb;

  /* ---------- HSL & Office-Abstufungen (OOXML lumMod / lumOff) ---------- */
  function rgbZuHsl(rgb) {
    var r = rgb[0], g = rgb[1], b = rgb[2];
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    var l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
    if (d > 0) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hueKanal(p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  }
  function hslZuRgb(hsl) {
    var h = hsl[0], s = hsl[1], l = hsl[2];
    if (s <= 0) return [l, l, l];
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    return [hueKanal(p, q, h + 1 / 3), hueKanal(p, q, h), hueKanal(p, q, h - 1 / 3)];
  }
  /* Abstufung nach Office OOXML: prozent > 0 = heller (lumMod = 1 - p, lumOff = p), prozent < 0 = dunkler (lumMod = 1 + p) */
  function abstufen(hex, prozent) {
    var rgb = parseHex(hex);
    if (!rgb) return null;
    var p = +prozent;
    if (!isFinite(p) || p === 0) return formatHex(rgb);
    p = klemme(p, -100, 100);
    var hsl = rgbZuHsl(rgb), l = hsl[2];
    if (p > 0) {
      var f = p / 100;
      l = l * (1 - f) + f;
    } else {
      l = l * (1 + p / 100);
    }
    hsl[2] = klemme(l, 0, 1);
    return formatHex(hslZuRgb(hsl));
  }
  /* Die 5 Abstufungsreihen je Grundfarbe, nachgemessen an PowerPoint (Office Theme.thmx + office-fuellfarbe-menue.png) */
  function abstufungsSchritte(hex) {
    var rgb = parseHex(hex);
    if (!rgb) return [80, 60, 40, -25, -50];
    var l = rgbZuHsl(rgb)[2];
    if (l >= 0.999) return [-5, -15, -25, -35, -50];
    if (l <= 0.001) return [50, 35, 25, 15, 5];
    if (l >= 0.8) return [-10, -25, -50, -75, -90];
    if (l <= 0.2) return [90, 75, 50, 25, 10];
    return [80, 60, 40, -25, -50];
  }
  F.abstufen = abstufen;
  F.abstufungsSchritte = abstufungsSchritte;

  /* ---------- WCAG 2.1 Kontrast (fuer «Nur hoher Kontrast») ---------- */
  function relLumKanal(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function relLuminanz(hex) {
    var rgb = parseHex(hex);
    if (!rgb) return 0;
    return 0.2126 * relLumKanal(rgb[0]) + 0.7152 * relLumKanal(rgb[1]) + 0.0722 * relLumKanal(rgb[2]);
  }
  function kontrast(hexA, hexB) {
    var l1 = relLuminanz(hexA), l2 = relLuminanz(hexB);
    var hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }
  function hoherKontrast(hex, gegenHex, schwelle) {
    if (!hex || !gegenHex) return true;
    return kontrast(hex, gegenHex) >= (schwelle || 4.5);
  }
  F.kontrast = kontrast;
  F.hoherKontrast = hoherKontrast;

  /* ---------- Erweiterung LW.farbe um '@rolle/abstufung' (z. B. '@akzent/40', '@akzent/-25') ---------- */
  var ROLLE_RE = /^@([\w-]+)(?:\/([+-]?\d{1,3}))?$/;
  function loeseFarbe(doc, wert, vorgabe) {
    if (typeof wert === 'string' && wert.charAt(0) === '~') {
      var toene = doc && doc.stil && doc.stil.toene;
      wert = toene && typeof toene === 'object' && Object.prototype.hasOwnProperty.call(toene, wert.slice(1)) ? toene[wert.slice(1)] : null;
    }
    if (typeof wert === 'string' && wert.charAt(0) === '@') {
      var m = ROLLE_RE.exec(wert);
      if (m) {
        var rolle = m[1], stufe = m[2] !== undefined ? parseInt(m[2], 10) : 0;
        var f = (doc && doc.farben) || {};
        var basis = f[rolle] || (LW.FARBEN_VORGABE && LW.FARBEN_VORGABE[rolle]) || null;
        if (basis && /^#[0-9a-fA-F]{6}$/.test(basis)) {
          wert = stufe ? abstufen(basis, stufe) : basis.toUpperCase();
        } else {
          wert = null;
        }
      } else {
        wert = null;
      }
    }
    return typeof wert === 'string' && /^#[0-9a-fA-F]{6}$/.test(wert) ? wert.toUpperCase() : (vorgabe === undefined ? null : vorgabe);
  }
  /* Bestehendes LW.farbe ersetzen, aber 100 % abwaertskompatibel fuer #RRGGBB, @rolle und ~ton */
  LW.farbe = loeseFarbe;
  LW.stilFarbe = function (doc, wert, ersatz) { return loeseFarbe(doc, wert, ersatz); };

  function istFarbwert(v) {
    if (typeof v !== 'string') return false;
    return /^#[0-9a-fA-F]{6}$/.test(v) || ROLLE_RE.test(v) || /^~[\w-]{1,40}$/.test(v);
  }
  F.istFarbwert = istFarbwert;
  F.loeseFarbe = loeseFarbe;

  /* ---------- Designfarben & Standardfarben ---------- */
  var STANDARDFARBEN = [
    ['#C00000', 'Dunkelrot'],
    ['#FF0000', 'Rot'],
    ['#FFC000', 'Orange'],
    ['#FFFF00', 'Gelb'],
    ['#92D050', 'Hellgrün'],
    ['#00B050', 'Grün'],
    ['#00B0F0', 'Hellblau'],
    ['#0070C0', 'Blau'],
    ['#002060', 'Dunkelblau'],
    ['#7030A0', 'Violett']
  ];
  F.STANDARDFARBEN = STANDARDFARBEN;

  var ROLLEN_FOLGE = ['hintergrund', 'text', 'flaeche', 'ueberschrift', 'akzent', 'linie'];
  function rollenName(id) {
    var liste = LW.FARBROLLEN || [];
    for (var i = 0; i < liste.length; i++) if (liste[i][0] === id) return liste[i][1];
    return id;
  }
  function stufeText(basisName, prozent) {
    if (!prozent) return basisName;
    if (prozent > 0) return basisName + ', ' + prozent + ' % heller';
    return basisName + ', ' + Math.abs(prozent) + ' % dunkler';
  }
  /* Liefert { spalten: [{ rolle, name, wert, hex }], zeilen: [[{ wert, hex, name, rolle, stufe }, ...], ...] } (5 Abstufungszeilen) */
  function designReihen(doc) {
    var rollen = [];
    ROLLEN_FOLGE.forEach(function (r) { rollen.push(r); });
    (LW.FARBROLLEN || []).forEach(function (x) { if (rollen.indexOf(x[0]) < 0) rollen.push(x[0]); });
    var spalten = [], schritte = [];
    rollen.forEach(function (r) {
      var hex = loeseFarbe(doc, '@' + r, '#808080');
      var name = rollenName(r);
      spalten.push({ rolle: r, name: name, wert: '@' + r, hex: hex, stufe: 0 });
      schritte.push(abstufungsSchritte(hex));
    });
    var zeilen = [[], [], [], [], []];
    for (var z = 0; z < 5; z++) {
      for (var c = 0; c < spalten.length; c++) {
        var st = schritte[c][z];
        var w = '@' + spalten[c].rolle + '/' + st;
        zeilen[z].push({
          rolle: spalten[c].rolle,
          wert: w,
          hex: abstufen(spalten[c].hex, st),
          name: stufeText(spalten[c].name, st),
          stufe: st
        });
      }
    }
    return { spalten: spalten, zeilen: zeilen };
  }
  F.designReihen = designReihen;
  F.stufeText = stufeText;

  /* ---------- Strukturen (16 Word w:shd Muster, selbst gezeichnet, keine fremden Bilder) ---------- */
  var STRUKTUREN = [
    { id: 'pct5', name: 'Punkte 5 %', gr: 8, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 1, 1); g.fillRect(4, 4, 1, 1); }, svg: '<rect x="0" y="0" width="1" height="1" fill="%FG%"/><rect x="4" y="4" width="1" height="1" fill="%FG%"/>' },
    { id: 'pct10', name: 'Punkte 10 %', gr: 6, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 1, 1); g.fillRect(3, 3, 1, 1); }, svg: '<rect x="0" y="0" width="1" height="1" fill="%FG%"/><rect x="3" y="3" width="1" height="1" fill="%FG%"/>' },
    { id: 'pct20', name: 'Punkte 20 %', gr: 4, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 1, 1); g.fillRect(2, 2, 1, 1); }, svg: '<rect x="0" y="0" width="1" height="1" fill="%FG%"/><rect x="2" y="2" width="1" height="1" fill="%FG%"/>' },
    { id: 'pct25', name: 'Punkte 25 %', gr: 4, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 2, 1); g.fillRect(2, 2, 2, 1); }, svg: '<rect x="0" y="0" width="2" height="1" fill="%FG%"/><rect x="2" y="2" width="2" height="1" fill="%FG%"/>' },
    { id: 'pct50', name: 'Schachbrett 50 %', gr: 4, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 2, 2); g.fillRect(2, 2, 2, 2); }, svg: '<rect x="0" y="0" width="2" height="2" fill="%FG%"/><rect x="2" y="2" width="2" height="2" fill="%FG%"/>' },
    { id: 'horzStripe', name: 'Waagrechte Streifen', gr: 8, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 8, 3); }, svg: '<rect x="0" y="0" width="8" height="3" fill="%FG%"/>' },
    { id: 'vertStripe', name: 'Senkrechte Streifen', gr: 8, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 3, 8); }, svg: '<rect x="0" y="0" width="3" height="8" fill="%FG%"/>' },
    { id: 'diagStripe', name: 'Schräge Streifen (links)', gr: 8, mal: function (g, fg) { g.strokeStyle = fg; g.lineWidth = 2; g.beginPath(); g.moveTo(-2, 6); g.lineTo(6, -2); g.moveTo(0, 8); g.lineTo(8, 0); g.moveTo(2, 10); g.lineTo(10, 2); g.stroke(); }, svg: '<path d="M-2,6 L6,-2 M0,8 L8,0 M2,10 L10,2" stroke="%FG%" stroke-width="2"/>' },
    { id: 'reverseDiagStripe', name: 'Schräge Streifen (rechts)', gr: 8, mal: function (g, fg) { g.strokeStyle = fg; g.lineWidth = 2; g.beginPath(); g.moveTo(-2, 2); g.lineTo(6, 10); g.moveTo(0, 0); g.lineTo(8, 8); g.moveTo(2, -2); g.lineTo(10, 6); g.stroke(); }, svg: '<path d="M-2,2 L6,10 M0,0 L8,8 M2,-2 L10,6" stroke="%FG%" stroke-width="2"/>' },
    { id: 'horzCross', name: 'Raster', gr: 8, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 8, 2); g.fillRect(0, 0, 2, 8); }, svg: '<rect x="0" y="0" width="8" height="2" fill="%FG%"/><rect x="0" y="0" width="2" height="8" fill="%FG%"/>' },
    { id: 'diagCross', name: 'Karos (diagonal)', gr: 8, mal: function (g, fg) { g.strokeStyle = fg; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 8); g.lineTo(8, 0); g.moveTo(0, 0); g.lineTo(8, 8); g.stroke(); }, svg: '<path d="M0,8 L8,0 M0,0 L8,8" stroke="%FG%" stroke-width="1.6"/>' },
    { id: 'thinHorzStripe', name: 'Feine Linien waagrecht', gr: 6, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 6, 1); }, svg: '<rect x="0" y="0" width="6" height="1" fill="%FG%"/>' },
    { id: 'thinVertStripe', name: 'Feine Linien senkrecht', gr: 6, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 1, 6); }, svg: '<rect x="0" y="0" width="1" height="6" fill="%FG%"/>' },
    { id: 'thinDiagStripe', name: 'Feine Linien schräg', gr: 6, mal: function (g, fg) { g.strokeStyle = fg; g.lineWidth = 1; g.beginPath(); g.moveTo(-1, 5); g.lineTo(5, -1); g.moveTo(0, 6); g.lineTo(6, 0); g.moveTo(1, 7); g.lineTo(7, 1); g.stroke(); }, svg: '<path d="M-1,5 L5,-1 M0,6 L6,0 M1,7 L7,1" stroke="%FG%" stroke-width="1"/>' },
    { id: 'thinHorzCross', name: 'Feines Raster', gr: 8, mal: function (g, fg) { g.fillStyle = fg; g.fillRect(0, 0, 8, 1); g.fillRect(0, 0, 1, 8); }, svg: '<rect x="0" y="0" width="8" height="1" fill="%FG%"/><rect x="0" y="0" width="1" height="8" fill="%FG%"/>' },
    { id: 'thinDiagCross', name: 'Feine Karos', gr: 8, mal: function (g, fg) { g.strokeStyle = fg; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 8); g.lineTo(8, 0); g.moveTo(0, 0); g.lineTo(8, 8); g.stroke(); }, svg: '<path d="M0,8 L8,0 M0,0 L8,8" stroke="%FG%" stroke-width="1"/>' }
  ];
  var STRUKTUR_MAP = {};
  STRUKTUREN.forEach(function (s) { STRUKTUR_MAP[s.id] = s; });
  F.STRUKTUREN = STRUKTUREN;
  F.strukturDef = function (id) { return STRUKTUR_MAP[id] || STRUKTUREN[0]; };

  function strukturSvg(id, fgHex, bgHex) {
    var d = F.strukturDef(id), gr = d.gr;
    var fg = fgHex || '#2C100E', bg = bgHex || '#FFFFFF';
    var innen = d.svg.replace(/%FG%/g, fg);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + gr + '" height="' + gr + '" viewBox="0 0 ' + gr + ' ' + gr + '">' +
      '<rect width="' + gr + '" height="' + gr + '" fill="' + bg + '"/>' + innen + '</svg>';
  }
  function strukturDataUrl(id, fgHex, bgHex) {
    return 'url("data:image/svg+xml;utf8,' + encodeURIComponent(strukturSvg(id, fgHex, bgHex)) + '")';
  }
  function strukturCanvasMuster(ctx, id, fgHex, bgHex) {
    if (typeof document === 'undefined') return fgHex || '#2C100E';
    var d = F.strukturDef(id), c = document.createElement('canvas');
    c.width = d.gr; c.height = d.gr;
    var g = c.getContext('2d');
    g.fillStyle = bgHex || '#FFFFFF';
    g.fillRect(0, 0, d.gr, d.gr);
    d.mal(g, fgHex || '#2C100E');
    return ctx.createPattern(c, 'repeat');
  }
  F.strukturSvg = strukturSvg;
  F.strukturDataUrl = strukturDataUrl;
  F.strukturCanvasMuster = strukturCanvasMuster;

  /* ---------- Fertige Verlaeufe aus den Designfarben ---------- */
  function verlaufVorlagen() {
    return [
      { name: 'Hell nach rechts', art: 'verlauf', form: 'linear', winkel: 90, stopps: [{ pos: 0, farbe: '@akzent/80', deckkraft: 1 }, { pos: 100, farbe: '@akzent/40', deckkraft: 1 }] },
      { name: 'Hell nach unten', art: 'verlauf', form: 'linear', winkel: 180, stopps: [{ pos: 0, farbe: '@hintergrund', deckkraft: 1 }, { pos: 100, farbe: '@akzent/60', deckkraft: 1 }] },
      { name: 'Hell diagonal', art: 'verlauf', form: 'linear', winkel: 135, stopps: [{ pos: 0, farbe: '@akzent/80', deckkraft: 1 }, { pos: 100, farbe: '@akzent', deckkraft: 1 }] },
      { name: 'Hell aus der Mitte', art: 'verlauf', form: 'radial', winkel: 0, stopps: [{ pos: 0, farbe: '@akzent/80', deckkraft: 1 }, { pos: 100, farbe: '@akzent/40', deckkraft: 1 }] },
      { name: 'Dunkel nach unten', art: 'verlauf', form: 'linear', winkel: 180, stopps: [{ pos: 0, farbe: '@akzent', deckkraft: 1 }, { pos: 100, farbe: '@akzent/-50', deckkraft: 1 }] },
      { name: 'Dunkel diagonal', art: 'verlauf', form: 'linear', winkel: 135, stopps: [{ pos: 0, farbe: '@akzent/40', deckkraft: 1 }, { pos: 50, farbe: '@akzent', deckkraft: 1 }, { pos: 100, farbe: '@akzent/-50', deckkraft: 1 }] },
      { name: 'Sanfte Fläche', art: 'verlauf', form: 'linear', winkel: 180, stopps: [{ pos: 0, farbe: '@flaeche', deckkraft: 1 }, { pos: 100, farbe: '@flaeche/-25', deckkraft: 1 }] },
      { name: 'Dunkel aus der Mitte', art: 'verlauf', form: 'radial', winkel: 0, stopps: [{ pos: 0, farbe: '@akzent', deckkraft: 1 }, { pos: 100, farbe: '@akzent/-50', deckkraft: 1 }] }
    ];
  }
  F.verlaufVorlagen = verlaufVorlagen;

  /* ---------- Normierung & Erste Farbe ---------- */
  function normArt(art) {
    if (!art || typeof art !== 'object') return null;
    if (art.art === 'verlauf') {
      var form = art.form === 'radial' ? 'radial' : 'linear';
      var winkel = isFinite(+art.winkel) ? euclidMod(Math.round(+art.winkel), 360) : 180;
      var roh = Array.isArray(art.stopps) ? art.stopps : [];
      var stopps = [];
      for (var i = 0; i < roh.length; i++) {
        var st = roh[i];
        if (!st || typeof st !== 'object') continue;
        var fb = istFarbwert(st.farbe) ? st.farbe : '#9A4A22';
        var pos = isFinite(+st.pos) ? klemme(Math.round(+st.pos * 10) / 10, 0, 100) : (i === 0 ? 0 : 100);
        var dk = st.deckkraft == null ? 1 : (isFinite(+st.deckkraft) ? klemme(Math.round(+st.deckkraft * 100) / 100, 0, 1) : 1);
        stopps.push({ pos: pos, farbe: fb, deckkraft: dk });
      }
      if (stopps.length < 2) {
        stopps = [{ pos: 0, farbe: '@akzent/80', deckkraft: 1 }, { pos: 100, farbe: '@akzent', deckkraft: 1 }];
      }
      stopps.sort(function (a, b) { return a.pos - b.pos; });
      return { art: 'verlauf', form: form, winkel: winkel, stopps: stopps };
    }
    if (art.art === 'bild') {
      if (!art.medienId || typeof art.medienId !== 'string') return null;
      return { art: 'bild', medienId: art.medienId, einpassen: art.einpassen === 'kacheln' ? 'kacheln' : 'strecken' };
    }
    if (art.art === 'struktur') {
      var m = STRUKTUR_MAP[art.muster] ? art.muster : 'pct20';
      var fg = istFarbwert(art.farbe) ? art.farbe : '@akzent';
      var bg = istFarbwert(art.hintergrund) ? art.hintergrund : '@hintergrund';
      return { art: 'struktur', muster: m, farbe: fg, hintergrund: bg };
    }
    return null;
  }
  F.normArt = normArt;

  function rgbaStr(hex, alpha) {
    var rgb = parseHex255(hex);
    if (!rgb) return 'transparent';
    var a = alpha == null ? 1 : klemme(+alpha, 0, 1);
    if (a >= 0.999) return formatHex255(rgb[0], rgb[1], rgb[2]);
    return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (Math.round(a * 1000) / 1000) + ')';
  }
  F.rgbaStr = rgbaStr;

  function ersteFarbe(doc, wert, art) {
    var a = normArt(art);
    if (a) {
      if (a.art === 'verlauf') return loeseFarbe(doc, a.stopps[0].farbe, '#9A4A22');
      if (a.art === 'struktur') return loeseFarbe(doc, a.farbe, '#9A4A22');
      if (a.art === 'bild') return null;
    }
    return wert ? loeseFarbe(doc, wert, null) : null;
  }
  F.ersteFarbe = ersteFarbe;

  /* Fuer Zauberstab-Objekte (59b-zauberstab-objekte.js): vergleicht bei Verlauf/Bild/Struktur die Art und die erste Farbe */
  function zauberstabWert(doc, wert, art) {
    var a = normArt(art);
    if (a) {
      return { _farbeimer: true, art: a.art, farbe: ersteFarbe(doc, wert, a) };
    }
    var h = wert ? loeseFarbe(doc, wert, null) : null;
    return { _farbeimer: true, art: h ? 'farbe' : 'keine', farbe: h };
  }
  F.zauberstabWert = zauberstabWert;

  /* ---------- CSS-Erzeugung fuer DOM (Rahmen, Zellen, Absaetze, Vorschau) ---------- */
  function verlaufCss(doc, art) {
    var teile = art.stopps.map(function (st) {
      var h = loeseFarbe(doc, st.farbe, '#9A4A22');
      return rgbaStr(h, st.deckkraft) + ' ' + st.pos + '%';
    });
    if (art.form === 'radial') return 'radial-gradient(circle at 50% 50%, ' + teile.join(', ') + ')';
    return 'linear-gradient(' + art.winkel + 'deg, ' + teile.join(', ') + ')';
  }
  function css(doc, wert, art) {
    var a = normArt(art);
    if (a) {
      if (a.art === 'verlauf') {
        return { backgroundColor: '', backgroundImage: verlaufCss(doc, a), backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' };
      }
      if (a.art === 'struktur') {
        var fg = loeseFarbe(doc, a.farbe, '#2C100E'), bg = loeseFarbe(doc, a.hintergrund, '#FFFFFF');
        var gr = F.strukturDef(a.muster).gr;
        return { backgroundColor: bg, backgroundImage: strukturDataUrl(a.muster, fg, bg), backgroundSize: gr + 'px ' + gr + 'px', backgroundRepeat: 'repeat', backgroundPosition: '0 0' };
      }
      if (a.art === 'bild') {
        return {
          backgroundColor: '',
          backgroundImage: '',
          backgroundSize: a.einpassen === 'kacheln' ? 'auto' : '100% 100%',
          backgroundRepeat: a.einpassen === 'kacheln' ? 'repeat' : 'no-repeat',
          backgroundPosition: a.einpassen === 'kacheln' ? '0 0' : 'center',
          medienId: a.medienId
        };
      }
    }
    var h = wert ? loeseFarbe(doc, wert, null) : null;
    if (h) return { backgroundColor: h, backgroundImage: '', backgroundSize: '', backgroundRepeat: '', backgroundPosition: '' };
    return { backgroundColor: '', backgroundImage: '', backgroundSize: '', backgroundRepeat: '', backgroundPosition: '' };
  }
  F.verlaufCss = verlaufCss;
  F.css = css;

  /* Wendet eine Fuellung auf ein DOM-Element an (inkl. asynchronem Laden von Bild-Medien) */
  function anElement(el, doc, wert, art, opt) {
    if (!el || !el.style) return;
    var s = el.style, c = css(doc, wert, art);
    s.backgroundColor = c.backgroundColor || (opt && opt.transparent ? 'transparent' : '');
    s.backgroundImage = c.backgroundImage || '';
    s.backgroundSize = c.backgroundSize || '';
    s.backgroundRepeat = c.backgroundRepeat || '';
    s.backgroundPosition = c.backgroundPosition || '';
    if (c.medienId) {
      el.setAttribute('data-fuell-bild', c.medienId);
      if (LW.medien && LW.medien.url) {
        LW.medien.url(c.medienId).then(function (u) {
          if (el.getAttribute('data-fuell-bild') === c.medienId) {
            el.style.backgroundImage = 'url("' + u + '")';
          }
        }).catch(function () { /* Bild fehlt */ });
      }
    } else if (el.hasAttribute && el.hasAttribute('data-fuell-bild')) {
      el.removeAttribute('data-fuell-bild');
    }
  }
  F.anElement = anElement;

  /* ---------- SVG-Definition fuer Formen (62-formen.js) ---------- */
  var svgSeq = 0;
  function svgDef(svg, doc, wert, art, b, h) {
    var a = normArt(art);
    if (!a) return wert ? loeseFarbe(doc, wert, null) : null;
    var defs = svg.querySelector('defs');
    if (!defs) {
      defs = document.createElementNS(NS, 'defs');
      svg.insertBefore(defs, svg.firstChild);
    }
    var id = 'lw-fl-' + (++svgSeq);
    if (a.art === 'verlauf') {
      var grad;
      if (a.form === 'radial') {
        grad = document.createElementNS(NS, 'radialGradient');
        grad.setAttribute('id', id);
        grad.setAttribute('cx', '50%'); grad.setAttribute('cy', '50%'); grad.setAttribute('r', '50%');
      } else {
        grad = document.createElementNS(NS, 'linearGradient');
        grad.setAttribute('id', id);
        var rad = (a.winkel - 90) * Math.PI / 180;
        var dx = Math.cos(rad) * 50, dy = Math.sin(rad) * 50;
        grad.setAttribute('x1', (50 - dx).toFixed(1) + '%');
        grad.setAttribute('y1', (50 - dy).toFixed(1) + '%');
        grad.setAttribute('x2', (50 + dx).toFixed(1) + '%');
        grad.setAttribute('y2', (50 + dy).toFixed(1) + '%');
      }
      a.stopps.forEach(function (st) {
        var sEl = document.createElementNS(NS, 'stop');
        sEl.setAttribute('offset', st.pos + '%');
        sEl.setAttribute('stop-color', loeseFarbe(doc, st.farbe, '#9A4A22'));
        if (st.deckkraft < 0.999) sEl.setAttribute('stop-opacity', String(st.deckkraft));
        grad.appendChild(sEl);
      });
      defs.appendChild(grad);
      return 'url(#' + id + ')';
    }
    if (a.art === 'struktur') {
      var d = F.strukturDef(a.muster), fg = loeseFarbe(doc, a.farbe, '#2C100E'), bg = loeseFarbe(doc, a.hintergrund, '#FFFFFF');
      var pat = document.createElementNS(NS, 'pattern');
      var sc = 25.4 / 96; // 1 px in mm fuer SVG viewBox in mm
      pat.setAttribute('id', id);
      pat.setAttribute('patternUnits', 'userSpaceOnUse');
      pat.setAttribute('width', String((d.gr * sc).toFixed(3)));
      pat.setAttribute('height', String((d.gr * sc).toFixed(3)));
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('transform', 'scale(' + sc.toFixed(5) + ')');
      g.innerHTML = '<rect width="' + d.gr + '" height="' + d.gr + '" fill="' + bg + '"/>' + d.svg.replace(/%FG%/g, fg);
      pat.appendChild(g);
      defs.appendChild(pat);
      return 'url(#' + id + ')';
    }
    if (a.art === 'bild') {
      var patB = document.createElementNS(NS, 'pattern');
      patB.setAttribute('id', id);
      var img = document.createElementNS(NS, 'image');
      if (a.einpassen === 'kacheln') {
        patB.setAttribute('patternUnits', 'userSpaceOnUse');
        patB.setAttribute('width', String(Math.max(4, Math.min(b || 20, 20))));
        patB.setAttribute('height', String(Math.max(4, Math.min(h || 20, 20))));
        img.setAttribute('width', patB.getAttribute('width'));
        img.setAttribute('height', patB.getAttribute('height'));
        img.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      } else {
        patB.setAttribute('patternUnits', 'objectBoundingBox');
        patB.setAttribute('width', '1'); patB.setAttribute('height', '1');
        img.setAttribute('width', String(b || 50));
        img.setAttribute('height', String(h || 32));
        img.setAttribute('preserveAspectRatio', 'none');
      }
      patB.appendChild(img);
      defs.appendChild(patB);
      if (LW.medien && LW.medien.url) {
        LW.medien.url(a.medienId).then(function (u) {
          img.setAttribute('href', u);
          img.setAttributeNS('http://www.w3.org/1999/xlink', 'href', u);
        }).catch(function () { /* Bild fehlt */ });
      }
      return 'url(#' + id + ')';
    }
    return null;
  }
  F.svgDef = svgDef;

  /* ---------- Canvas-Fuellstil fuer 62-formen.js male() und PDF ---------- */
  function canvasStil(ctx, doc, wert, art, b, h, bildCache) {
    var a = normArt(art);
    if (!a) return wert ? loeseFarbe(doc, wert, null) : null;
    if (a.art === 'verlauf') {
      var grd;
      if (a.form === 'radial') {
        var rMax = Math.max(b, h) / 2;
        grd = ctx.createRadialGradient(b / 2, h / 2, 0, b / 2, h / 2, rMax > 0 ? rMax : 1);
      } else {
        var rad = (a.winkel - 90) * Math.PI / 180;
        var dx = Math.cos(rad) * b / 2, dy = Math.sin(rad) * h / 2;
        grd = ctx.createLinearGradient(b / 2 - dx, h / 2 - dy, b / 2 + dx, h / 2 + dy);
      }
      a.stopps.forEach(function (st) {
        grd.addColorStop(klemme(st.pos / 100, 0, 1), rgbaStr(loeseFarbe(doc, st.farbe, '#9A4A22'), st.deckkraft));
      });
      return grd;
    }
    if (a.art === 'struktur') {
      var fg = loeseFarbe(doc, a.farbe, '#2C100E'), bg = loeseFarbe(doc, a.hintergrund, '#FFFFFF');
      return strukturCanvasMuster(ctx, a.muster, fg, bg);
    }
    if (a.art === 'bild' && bildCache && bildCache[a.medienId]) {
      var im = bildCache[a.medienId];
      if (a.einpassen === 'kacheln') return ctx.createPattern(im, 'repeat');
      if (typeof document !== 'undefined') {
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(b * 4)); c.height = Math.max(1, Math.round(h * 4));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        return ctx.createPattern(c, 'no-repeat');
      }
    }
    return ersteFarbe(doc, wert, a);
  }
  F.canvasStil = canvasStil;

  /* ---------- Speicher fuer Zuletzt verwendet & Letzte Fuellung (wie 04-ablage.js) ---------- */
  var KEY_ZULETZT = 'fuellung-zuletzt';
  var KEY_LETZTE = 'fuellung-letzte';
  var MAX_ZULETZT = 10;
  var speicherFallback = {};

  function merke(k, v) {
    speicherFallback[k] = v;
    if (LW.ablage && LW.ablage.merke) { LW.ablage.merke(k, v); return; }
    try { if (typeof localStorage !== 'undefined') localStorage.setItem('lw1-ui:' + k, JSON.stringify(v)); } catch (e) { /* egal */ }
  }
  function gemerkt(k, vorgabe) {
    if (LW.ablage && LW.ablage.gemerkt) return LW.ablage.gemerkt(k, vorgabe);
    try {
      if (typeof localStorage !== 'undefined') {
        var t = localStorage.getItem('lw1-ui:' + k);
        if (t != null) return JSON.parse(t);
      }
    } catch (e) { /* egal */ }
    return Object.prototype.hasOwnProperty.call(speicherFallback, k) ? speicherFallback[k] : vorgabe;
  }
  function zuletztLesen() {
    var l = gemerkt(KEY_ZULETZT, []);
    if (!Array.isArray(l)) return [];
    return l.filter(istFarbwert).slice(0, MAX_ZULETZT);
  }
  function zuletztMerken(wert) {
    if (!istFarbwert(wert)) return zuletztLesen();
    var w = wert.charAt(0) === '#' ? wert.toUpperCase() : wert;
    var l = zuletztLesen().filter(function (x) { return x !== w; });
    l.unshift(w);
    if (l.length > MAX_ZULETZT) l = l.slice(0, MAX_ZULETZT);
    merke(KEY_ZULETZT, l);
    return l;
  }
  function letzteLesen() {
    var e = gemerkt(KEY_LETZTE, null);
    if (e && typeof e === 'object' && ('wert' in e || 'art' in e)) return e;
    return { wert: '@akzent', art: null };
  }
  function letzteMerken(eintrag) {
    var sauber = { wert: eintrag && eintrag.wert ? eintrag.wert : null, art: eintrag && eintrag.art ? normArt(eintrag.art) : null };
    merke(KEY_LETZTE, sauber);
    if (sauber.wert && !sauber.art) zuletztMerken(sauber.wert);
    if (LW.melde) LW.melde('fuellung-letzte', sauber);
    return sauber;
  }
  F.zuletztLesen = zuletztLesen;
  F.zuletztMerken = zuletztMerken;
  F.letzteLesen = letzteLesen;
  F.letzteMerken = letzteMerken;

  if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : global);
