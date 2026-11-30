/* == 63g-farbfenster.js: Wiederverwendbares Farbfenster nach Vorbild PhotoCraft (Farbeimer). ==
   Schnittstelle:
     LW.farbfenster.oeffne({ wert, titel, mitAlpha, alpha, beiVorschau, beiWahl, beiAbbruch })
   Vorbild: PhotoCraft ColorPickerDialog (crates/ui-egui/src/dialogs/color_picker_ui.rs,
   color_picker_drag_tests.rs, crates/color/src/convert.rs).
   - 2D-SV-Farbfeld, Hue-Schieberegler, optional Deckkraft (Alpha).
   - Eingaben: Hex, RGB (0..255), HSB (0..360 / 0..100 / 0..100).
   - Vergleich «Neu / Bisher», zuletzt verwendete Farben, Pipette (EyeDropper oder App-intern).
   - Ziehbares Fenster ueber die ganze Kopfleiste, Glas-Design, kein input type=color. */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el, F = LW.fuellung;
  var FF = LW.farbfenster = {};
  var offen = null;

  function klemme(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* Berechnete CSS-Farbe (rgb/rgba/hex) in #RRGGBB umrechnen; transparent -> null */
  function cssFarbeZuHex(str) {
    if (!str || str === 'transparent' || str === 'none') return null;
    if (str.charAt(0) === '#') {
      var p = F.parseHex255(str);
      return p ? F.formatHex255(p[0], p[1], p[2]) : null;
    }
    var m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/.exec(str);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) <= 0.01) return null;
    return F.formatHex255(parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10));
  }

  /* Farbe an Bildschirmkoordinate (cx, cy) innerhalb der App aufnehmen (Bild, Canvas, SVG, DOM) */
  function farbeAnPunkt(cx, cy) {
    var ziel = document.elementFromPoint(cx, cy);
    if (!ziel) return null;
    if (ziel.tagName === 'IMG' && ziel.naturalWidth > 0 && ziel.naturalHeight > 0) {
      try {
        var r = ziel.getBoundingClientRect();
        var sx = Math.floor(klemme((cx - r.left) / r.width, 0, 0.999) * ziel.naturalWidth);
        var sy = Math.floor(klemme((cy - r.top) / r.height, 0, 0.999) * ziel.naturalHeight);
        var c = document.createElement('canvas'); c.width = 1; c.height = 1;
        var g = c.getContext('2d');
        g.drawImage(ziel, sx, sy, 1, 1, 0, 0, 1, 1);
        var px = g.getImageData(0, 0, 1, 1).data;
        if (px[3] > 0) return F.formatHex255(px[0], px[1], px[2]);
      } catch (e) { /* weiter zum DOM */ }
    }
    if (ziel.tagName === 'CANVAS') {
      try {
        var rc = ziel.getBoundingClientRect();
        var gx = Math.floor(klemme((cx - rc.left) / rc.width, 0, 0.999) * ziel.width);
        var gy = Math.floor(klemme((cy - rc.top) / rc.height, 0, 0.999) * ziel.height);
        var px2 = ziel.getContext('2d').getImageData(gx, gy, 1, 1).data;
        if (px2[3] > 0) return F.formatHex255(px2[0], px2[1], px2[2]);
      } catch (e2) { /* weiter */ }
    }
    var n = ziel;
    while (n && n.nodeType === 1) {
      var cs = getComputedStyle(n);
      if (n.namespaceURI === 'http://www.w3.org/2000/svg') {
        var fl = cssFarbeZuHex(cs.fill);
        if (fl) return fl;
        var st = cssFarbeZuHex(cs.stroke);
        if (st) return st;
      }
      var bg = cssFarbeZuHex(cs.backgroundColor);
      if (bg) return bg;
      if (n === ziel) {
        var tc = cssFarbeZuHex(cs.color);
        if (tc && n.textContent && n.textContent.trim()) return tc;
      }
      n = n.parentElement;
    }
    return '#FFFFFF';
  }
  FF.farbeAnPunkt = farbeAnPunkt;

  /* ---------- Seitenbild für die App-interne Pipette ----------
     Das DOM allein kennt nur Flächenfarben. Dünne Linien, Rahmenkanten, Schmuck und Text trifft die Pipette erst im gerechneten Bild
     der Seite: Klon der Seite in einem SVG mit foreignObject, mit allen Stilregeln, den Merkmalen der Elternelemente (Designfarben,
     data-Attribute) und den benutzten Schriften als data:-Adresse. Wie 59-lp-pdf.js, aber ohne die Seite zu verändern.
     Lässt der Browser das Bild nicht auslesen (Safari: foreignObject macht die Leinwand unlesbar), bleibt farbeAnPunkt (DOM). */
  /* Bildgrösse = Seite in Bildschirmpixeln (Zoom und Retina), damit Linien dort liegen, wo der Bildschirm sie zeigt; mindestens 2-fach */
  function rasterSkala(s) {
    var q = s.getBoundingClientRect(), b = s.offsetWidth || 1;
    return Math.max(2, Math.min(4, q.width / b * (window.devicePixelRatio || 1)));   // höchstens 4-fach: A4 ≈ 14 Mio. Bildpunkte
  }
  var schriftCache = {};   // URL -> Promise(data:-Adresse)
  function xmlAttr(v) { return String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function alsDataUrl(url) {
    if (!schriftCache[url]) {
      schriftCache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) {
        return new Promise(function (ok, fehl) { var fr = new FileReader(); fr.onload = function () { ok(fr.result); }; fr.onerror = fehl; fr.readAsDataURL(b); });
      });
      schriftCache[url].catch(function () { delete schriftCache[url]; });
    }
    return schriftCache[url];
  }
  function seiteUnter(cx, cy) {
    var e = document.elementFromPoint(cx, cy);
    return e && e.closest ? e.closest('.lw-seite') : null;
  }
  function seitenRaster(s) {
    var regeln = [], faces = [], fam = {};
    var alle = [s].concat(Array.prototype.slice.call(s.querySelectorAll('*')));
    alle.forEach(function (e) { getComputedStyle(e).fontFamily.split(',').forEach(function (f) { fam[f.replace(/["']/g, '').trim().toLowerCase()] = 1; }); });
    Array.prototype.forEach.call(document.styleSheets, function (sh) {
      var rs; try { rs = sh.cssRules; } catch (e) { return; }   // fremdes Blatt
      Array.prototype.forEach.call(rs, function (r) {
        if (r.type !== 5 && r.type !== 3) { regeln.push(r.cssText); return; }   // alle Regeln (auch @media, @supports, @container, @layer), ohne @import
        if (r.type !== 5) return;                                                               // @font-face: nur benutzte Familien
        if (!fam[String(r.style.fontFamily).replace(/["']/g, '').trim().toLowerCase()]) return;
        var m = /url\(["']?([^"')]+)["']?\)/.exec(r.style.getPropertyValue('src'));
        if (!m) return;
        faces.push(alsDataUrl(new URL(m[1], sh.href || location.href).href).then(function (d) {
          return r.cssText.replace(/url\([^)]*\)/, 'url(' + d + ')').replace(/font-display:\s*\w+;?/, '');   // ohne «swap»: sonst zeichnet das Bild die Ersatzschrift
        }, function () { return ''; }));
      });
    });
    return Promise.all(faces).then(function (fl) {
      var klon = s.cloneNode(true), kalle = [klon].concat(Array.prototype.slice.call(klon.querySelectorAll('*')));
      alle.forEach(function (e, i) {
        try {
          if (e.tagName === 'IMG' && e.naturalWidth > 0 && !/^data:/.test(e.currentSrc || e.src)) {
            var c = document.createElement('canvas'); c.width = e.naturalWidth; c.height = e.naturalHeight;
            c.getContext('2d').drawImage(e, 0, 0); kalle[i].setAttribute('src', c.toDataURL());
          } else if (e.tagName === 'CANVAS') {
            var im = document.createElement('img'); im.setAttribute('src', e.toDataURL());
            im.setAttribute('style', e.getAttribute('style') || ''); im.className = e.className; kalle[i].parentNode.replaceChild(im, kalle[i]);
          }
        } catch (x) { /* Bild ohne Zugriff: bleibt leer */ }
      });
      var b = s.offsetWidth, h = s.offsetHeight, sk = rasterSkala(s);
      var neutral = ';display:block!important;position:relative!important;left:0!important;top:0!important;margin:0!important;padding:0!important;border:0!important;' +
        'transform:none!important;zoom:1!important;width:' + b + 'px!important;height:' + h + 'px!important;min-width:0!important;min-height:0!important;' +
        'overflow:visible!important;background:none!important;box-shadow:none!important;backdrop-filter:none!important;filter:none!important;';
      klon.setAttribute('style', (klon.getAttribute('style') || '') + ';position:absolute!important;left:0!important;top:0!important;margin:0!important;transform:none!important;zoom:1!important;');
      var auf = '', zu = '';
      for (var p = s.parentElement; p; p = p.parentElement) {   // Elternkette bis <html>: Klassen, data-Attribute, CSS-Variablen bleiben, die Box wird neutral
        var tag = p.tagName.toLowerCase(), at = '';
        Array.prototype.forEach.call(p.attributes, function (a) { if (a.name !== 'style' && /^[a-z][\w:.-]*$/i.test(a.name)) at += ' ' + a.name + '="' + xmlAttr(a.value) + '"'; });
        auf = '<' + tag + at + ' style="' + xmlAttr((p.getAttribute('style') || '') + neutral) + '">' + auf;
        zu += '</' + tag + '>';
      }
      var css = fl.join('\n') + '\n' + regeln.join('\n').replace(/:root\b/g, 'html');
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + b + '" height="' + h + '"><foreignObject x="0" y="0" width="100%" height="100%">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:' + b + 'px;height:' + h + 'px;position:relative;overflow:hidden">' +
        '<style><![CDATA[' + css.replace(/\]\]>/g, '') + ']]></style>' + auf +
        new XMLSerializer().serializeToString(klon).replace(/^<([a-z0-9]+) xmlns="http:\/\/www\.w3\.org\/1999\/xhtml"/i, '<$1') +
        zu + '</div></foreignObject></svg>';
      return new Promise(function (ok, fehl) {
        var img = new Image();
        img.onload = function () {
          try {
            var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(b * sk)); cv.height = Math.max(1, Math.round(h * sk));
            var g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, cv.width, cv.height);
            g.getImageData(0, 0, 1, 1);   // wirft, wenn der Browser das Bild nicht auslesen lässt
            ok({ seite: s, g: g, b: cv.width, h: cv.height });
          } catch (e) { fehl(e); }
        };
        img.onerror = function () { fehl(new Error('Seitenbild nicht lesbar')); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });
    });
  }
  /* Farbe aus dem Seitenbild; null, wenn der Punkt dort durchsichtig ist */
  function rasterFarbe(r, cx, cy) {
    var q = r.seite.getBoundingClientRect();
    if (!(q.width > 0 && q.height > 0) || cx < q.left || cy < q.top || cx >= q.right || cy >= q.bottom) return null;
    var x = Math.floor((cx - q.left) / q.width * r.b), y = Math.floor((cy - q.top) / q.height * r.h);
    var d = r.g.getImageData(klemme(x, 0, r.b - 1), klemme(y, 0, r.h - 1), 1, 1).data;
    return d[3] > 0 ? F.formatHex255(d[0], d[1], d[2]) : null;
  }
  FF.seitenRaster = seitenRaster;
  FF.rasterFarbe = rasterFarbe;

  /* Pipette starten: wo der Browser EyeDropper kennt, diesen nehmen; sonst App-interne Pipette */
  function startePipette(beiFarbe, beiEnde) {
    if (typeof window.EyeDropper === 'function') {
      try {
        var ed = new window.EyeDropper();
        ed.open().then(function (res) {
          if (res && res.sRGBHex) {
            var p = F.parseHex255(res.sRGBHex);
            if (p) beiFarbe(F.formatHex255(p[0], p[1], p[2]), 'eyedropper');
          }
          if (beiEnde) beiEnde();
        }).catch(function () { if (beiEnde) beiEnde(); });
        return { art: 'eyedropper' };
      } catch (e) { /* Rueckfall auf App-Pipette */ }
    }
    /* App-interne Pipette mit Live-Lupe */
    document.body.classList.add('lw-ff-pipette-aktiv');
    var lupe = el('div', { class: 'lw-ff-lupe', 'aria-live': 'polite' }, [
      el('span', { class: 'lw-ff-lupe-punkt' }),
      el('span', { class: 'lw-ff-lupe-text', text: 'Farbe auf dem Blatt anklicken (Esc bricht ab)' })
    ]);
    document.body.appendChild(lupe);
    var punkt = lupe.querySelector('.lw-ff-lupe-punkt');
    var text = lupe.querySelector('.lw-ff-lupe-text');
    var letzteHex = null;
    var geklickt = false;
    var raster = [];   // [{ seite, p: Promise, r: Ergebnis | null, fehler }] je Seite, nur solange die Pipette läuft

    function rasterVon(s) {
      for (var i = 0; i < raster.length; i++) if (raster[i].seite === s) return raster[i];
      var e = { seite: s, r: null, fehler: false };
      var p0;
      try { p0 = seitenRaster(s); } catch (x) { p0 = Promise.reject(x); }   // wirft es sofort (z. B. Schrift-Adresse), gilt die Seite als ohne Bild
      e.p = p0.then(function (r) { e.r = r; return r; }, function () { e.fehler = true; return null; });
      raster.push(e);
      return e;
    }
    /* Bilder und Leinwände liest farbeAnPunkt genau; sonst das Seitenbild; wo keines da ist (Safari, ausserhalb der Seite), das DOM */
    function farbeHier(cx, cy) {
      var ziel = document.elementFromPoint(cx, cy), s = seiteUnter(cx, cy);
      if (s && ziel && ziel.tagName !== 'IMG' && ziel.tagName !== 'CANVAS') {
        var e = rasterVon(s);
        if (e.r) { var hx = rasterFarbe(e.r, cx + 0.25, cy + 0.25); if (hx) return hx; }   // +¼ px: so deckt sich das Seitenbild am besten mit dem Bildschirm (gemessen)
      }
      return farbeAnPunkt(cx, cy);
    }

    var beendet = false;
    function aufraeumen() {
      if (beendet) return;   // Esc während des Wartens auf das Seitenbild: nur einmal aufräumen
      beendet = true;
      document.body.classList.remove('lw-ff-pipette-aktiv');
      document.removeEventListener('mousemove', beiMove, true);
      document.removeEventListener('mousedown', beiKlick, true);
      document.removeEventListener('keydown', beiTaste, true);
      if (lupe.parentNode) lupe.parentNode.removeChild(lupe);
      if (beiEnde) beiEnde();
    }
    function beiMove(ev) {
      lupe.style.left = Math.min(window.innerWidth - 180, ev.clientX + 16) + 'px';
      lupe.style.top = Math.max(8, ev.clientY - 36) + 'px';
      var hex = farbeHier(ev.clientX, ev.clientY);
      if (hex) {
        letzteHex = hex;
        punkt.style.backgroundColor = hex;
        text.textContent = hex;
      }
    }
    function beiKlick(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (geklickt) return;   // während des Wartens auf das Seitenbild zählt nur der erste Klick
      geklickt = true;
      var cx = ev.clientX, cy = ev.clientY, s = seiteUnter(cx, cy);
      var warte = s ? rasterVon(s).p : Promise.resolve(null);
      // Seitenbild noch in Arbeit: kurz darauf warten (höchstens 3 s), dann am Klickpunkt lesen
      Promise.race([warte, new Promise(function (ok) { setTimeout(ok, 3000); })]).then(function () {
        if (beendet) return;   // inzwischen mit Esc abgebrochen
        var hex = farbeHier(cx, cy) || letzteHex;
        aufraeumen();
        if (hex) beiFarbe(hex, 'intern');
      });
    }
    function beiTaste(ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); aufraeumen(); }
    }
    document.addEventListener('mousemove', beiMove, true);
    document.addEventListener('mousedown', beiKlick, true);
    document.addEventListener('keydown', beiTaste, true);
    return { art: 'intern', abbrechen: aufraeumen };
  }
  FF.startePipette = startePipette;
  FF.pipetteArt = function () { return typeof window.EyeDropper === 'function' ? 'eyedropper' : 'intern'; };

  function schliesse(mitAbbruch) {
    if (!offen) return;
    var o = offen;
    offen = null;
    document.removeEventListener('keydown', o.beiKey, true);
    if (o.huelle && o.huelle.parentNode) o.huelle.parentNode.removeChild(o.huelle);
    if (mitAbbruch && o.beiAbbruch) o.beiAbbruch();
  }
  FF.schliesse = function () { schliesse(true); };

  FF.oeffne = function (opt) {
    opt = opt || {};
    if (offen) schliesse(true);

    var doc = LW.zustand && LW.zustand.doc;
    var startHex = LW.farbe(doc, opt.wert, null) || '#9A4A22';
    var startRgb = F.parseHex(startHex) || [0.6, 0.29, 0.13];
    var startHsb = F.rgbZuHsb(startRgb);
    var mitAlpha = !!opt.mitAlpha;
    var alpha = opt.alpha != null && isFinite(+opt.alpha) ? klemme(+opt.alpha, 0, 1) : 1;

    var zustand = { h: startHsb[0], s: startHsb[1], b: startHsb[2], alpha: alpha };

    function aktuellesHex() { return F.formatHex(F.hsbZuRgb([zustand.h, zustand.s, zustand.b])); }

    /* Fenster-DOM */
    var huelle = el('div', { class: 'lw-ff-huelle' });
    var fenster = el('div', {
      class: 'lw-ff-fenster',
      role: 'dialog',
      'aria-modal': 'false',
      'aria-label': opt.titel || 'Weitere Füllfarben'
    });

    var schliessKnopf = el('button', { type: 'button', class: 'lw-ff-zu', 'aria-label': 'Schliessen', text: '×' });
    var kopf = el('div', { class: 'lw-ff-kopf' }, [
      el('h2', { class: 'lw-ff-titel', text: opt.titel || 'Weitere Füllfarben' }),
      schliessKnopf
    ]);

    /* 2D SV-Feld */
    var svCanvas = el('canvas', { class: 'lw-ff-sv', width: '220', height: '200' });
    var svPunkt = el('span', { class: 'lw-ff-sv-punkt' });
    var svWrap = el('div', { class: 'lw-ff-sv-wrap', tabindex: '0', role: 'slider', 'aria-label': 'Sättigung und Helligkeit wählen' }, [svCanvas, svPunkt]);

    /* Hue-Regler */
    var hueCanvas = el('canvas', { class: 'lw-ff-hue', width: '24', height: '200' });
    var hueZeiger = el('span', { class: 'lw-ff-hue-zeiger' });
    var hueWrap = el('div', { class: 'lw-ff-hue-wrap', tabindex: '0', role: 'slider', 'aria-label': 'Farbton (0 bis 360 Grad)', 'aria-valuemin': '0', 'aria-valuemax': '360' }, [hueCanvas, hueZeiger]);

    /* Vergleich Neu / Bisher */
    var probeNeu = el('button', { type: 'button', class: 'lw-ff-probe', 'aria-label': 'Neue Farbe' }, [el('span', { text: 'Neu' })]);
    var probeAlt = el('button', { type: 'button', class: 'lw-ff-probe', 'aria-label': 'Bisherige Farbe wiederherstellen' }, [el('span', { text: 'Bisher' })]);
    probeAlt.style.backgroundColor = startHex;
    var vergleich = el('div', { class: 'lw-ff-vergleich' }, [probeNeu, probeAlt]);

    /* Eingabefelder */
    var inpHex = el('input', { type: 'text', class: 'lw-ff-eingabe lw-ff-eingabe--hex', maxlength: '7', 'aria-label': 'Hex-Farbwert', data: { feld: 'hex' } });
    var inpR = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '255', 'aria-label': 'Rot (0 bis 255)', data: { feld: 'r' } });
    var inpG = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '255', 'aria-label': 'Grün (0 bis 255)', data: { feld: 'g' } });
    var inpB = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '255', 'aria-label': 'Blau (0 bis 255)', data: { feld: 'b' } });
    var inpH = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '360', 'aria-label': 'Farbton in Grad (0 bis 360)', data: { feld: 'h' } });
    var inpS = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '100', 'aria-label': 'Sättigung in Prozent (0 bis 100)', data: { feld: 's' } });
    var inpV = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '100', 'aria-label': 'Helligkeit in Prozent (0 bis 100)', data: { feld: 'v' } });

    function feld(kurz, inp) { return el('div', { class: 'lw-ff-feld' }, [el('label', { text: kurz }), inp]); }

    var seite = el('div', { class: 'lw-ff-seite' }, [
      vergleich,
      el('div', { class: 'lw-ff-zeile' }, [el('label', { text: '#' }), inpHex]),
      el('div', { class: 'lw-ff-zeile--3' }, [feld('R', inpR), feld('G', inpG), feld('B', inpB)]),
      el('div', { class: 'lw-ff-zeile--3' }, [feld('H°', inpH), feld('S %', inpS), feld('B %', inpV)])
    ]);

    var haupt = el('div', { class: 'lw-ff-haupt' }, [svWrap, hueWrap, seite]);
    var koerperKinder = [haupt];

    /* Optional Deckkraft (Alpha) */
    var alphaVerlauf = null, alphaZeiger = null, inpAlpha = null;
    if (mitAlpha) {
      alphaVerlauf = el('span', { class: 'lw-ff-alpha-verlauf' });
      alphaZeiger = el('span', { class: 'lw-ff-alpha-zeiger' });
      var alphaSpur = el('div', { class: 'lw-ff-alpha-spur', tabindex: '0', role: 'slider', 'aria-label': 'Deckkraft in Prozent', 'aria-valuemin': '0', 'aria-valuemax': '100' }, [alphaVerlauf, alphaZeiger]);
      inpAlpha = el('input', { type: 'number', class: 'lw-ff-eingabe', min: '0', max: '100', 'aria-label': 'Deckkraft in Prozent', data: { feld: 'alpha' } });
      koerperKinder.push(el('div', { class: 'lw-ff-alpha' }, [el('label', { text: 'Deckkraft' }), alphaSpur, inpAlpha]));

      function alphaAusEvent(ev) {
        var r = alphaSpur.getBoundingClientRect();
        zustand.alpha = klemme((ev.clientX - r.left) / r.width, 0, 1);
        aktualisiere(true);
      }
      alphaSpur.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        if (alphaSpur.setPointerCapture) alphaSpur.setPointerCapture(ev.pointerId);
        alphaAusEvent(ev);
        function move(e2) { alphaAusEvent(e2); }
        function up() { alphaSpur.removeEventListener('pointermove', move); alphaSpur.removeEventListener('pointerup', up); }
        alphaSpur.addEventListener('pointermove', move);
        alphaSpur.addEventListener('pointerup', up);
      });
      inpAlpha.addEventListener('input', function () {
        var v = parseFloat(inpAlpha.value);
        if (isFinite(v)) { zustand.alpha = klemme(v / 100, 0, 1); aktualisiere(true, 'alpha'); }
      });
    }

    /* Zuletzt verwendete Farben */
    var zuletzt = F.zuletztLesen();
    if (zuletzt.length) {
      var zLeiste = el('div', { class: 'lw-ff-zuletzt' }, [el('span', { class: 'lw-ff-zuletzt-titel', text: 'Zuletzt:' })]);
      zuletzt.forEach(function (w) {
        var hx = LW.farbe(doc, w, null);
        if (!hx) return;
        var b = el('button', { type: 'button', class: 'lw-ff-muster', style: { backgroundColor: hx }, 'aria-label': 'Zuletzt verwendet: ' + hx, title: hx });
        b.addEventListener('click', function () { setzeAusHex(hx, true); });
        zLeiste.appendChild(b);
      });
      koerperKinder.push(zLeiste);
    }

    var koerper = el('div', { class: 'lw-ff-koerper' }, koerperKinder);

    /* Fusszeile: Pipette links, Abbrechen + Uebernehmen rechts */
    var pipKnopf = ui.knopf('Pipette', 'ghost', function () {
      fenster.style.opacity = '0.35';
      fenster.style.pointerEvents = 'none';
      startePipette(function (hex) {
        setzeAusHex(hex, true);
      }, function () {
        fenster.style.opacity = '';
        fenster.style.pointerEvents = '';
      });
    });
    pipKnopf.setAttribute('data-rolle', 'pipette');

    var abbKnopf = ui.knopf('Abbrechen', 'ghost', function () { schliesse(true); });
    var okKnopf = ui.knopf('Übernehmen', 'haupt', function () {
      var hx = aktuellesHex();
      F.zuletztMerken(hx);
      var cb = opt.beiWahl;
      schliesse(false);
      if (cb) cb(hx, zustand.alpha);
    });
    var fuss = el('div', { class: 'lw-ff-fuss' }, [pipKnopf, el('div', { class: 'lw-ff-aktionen' }, [abbKnopf, okKnopf])]);

    fenster.appendChild(kopf);
    fenster.appendChild(koerper);
    fenster.appendChild(fuss);
    huelle.appendChild(fenster);
    document.body.appendChild(huelle);

    /* Positionieren (zentriert, aber im sichtbaren Bereich) */
    var fw = fenster.offsetWidth || 448, fh = fenster.offsetHeight || 390;
    fenster.style.left = Math.max(12, Math.round((window.innerWidth - fw) / 2)) + 'px';
    fenster.style.top = Math.max(12, Math.round((window.innerHeight - fh) / 2)) + 'px';

    /* Ziehen ueber die ganze Kopfleiste (wie PhotoCraft color_picker_drag_tests.rs) */
    kopf.addEventListener('mousedown', function (ev) {
      if (ev.target === schliessKnopf || schliessKnopf.contains(ev.target)) return;
      ev.preventDefault();
      var r = fenster.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top;
      function move(e2) {
        var nx = klemme(e2.clientX - dx, 6, Math.max(6, window.innerWidth - fenster.offsetWidth - 6));
        var ny = klemme(e2.clientY - dy, 6, Math.max(6, window.innerHeight - fenster.offsetHeight - 6));
        fenster.style.left = nx + 'px';
        fenster.style.top = ny + 'px';
      }
      function up() { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });

    /* Hue-Regenbogen einmal zeichnen */
    (function zeichneHue() {
      var g = hueCanvas.getContext('2d'), grd = g.createLinearGradient(0, 0, 0, hueCanvas.height);
      var punkte = ['#FF0000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF', '#FF0000'];
      for (var i = 0; i < punkte.length; i++) grd.addColorStop(i / 6, punkte[i]);
      g.fillStyle = grd;
      g.fillRect(0, 0, hueCanvas.width, hueCanvas.height);
    })();

    function zeichneSV() {
      var g = svCanvas.getContext('2d'), w = svCanvas.width, h = svCanvas.height;
      var voll = F.formatHex(F.hsbZuRgb([zustand.h, 1, 1]));
      g.fillStyle = voll;
      g.fillRect(0, 0, w, h);
      var weiss = g.createLinearGradient(0, 0, w, 0);
      weiss.addColorStop(0, '#FFFFFF');
      weiss.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = weiss;
      g.fillRect(0, 0, w, h);
      var schwarz = g.createLinearGradient(0, 0, 0, h);
      schwarz.addColorStop(0, 'rgba(0,0,0,0)');
      schwarz.addColorStop(1, '#000000');
      g.fillStyle = schwarz;
      g.fillRect(0, 0, w, h);
    }

    function aktualisiere(meldeVorschau, quelle) {
      var rgb = F.hsbZuRgb([zustand.h, zustand.s, zustand.b]);
      var hex = F.formatHex(rgb);
      zeichneSV();
      svPunkt.style.left = (zustand.s * 100).toFixed(2) + '%';
      svPunkt.style.top = ((1 - zustand.b) * 100).toFixed(2) + '%';
      hueZeiger.style.top = ((zustand.h / 360) * 100).toFixed(2) + '%';
      hueWrap.setAttribute('aria-valuenow', String(Math.round(zustand.h)));
      probeNeu.style.backgroundColor = mitAlpha ? F.rgbaStr(hex, zustand.alpha) : hex;

      if (quelle !== 'hex') inpHex.value = hex;
      if (quelle !== 'rgb') {
        inpR.value = String(Math.round(rgb[0] * 255));
        inpG.value = String(Math.round(rgb[1] * 255));
        inpB.value = String(Math.round(rgb[2] * 255));
      }
      if (quelle !== 'hsb') {
        inpH.value = String(Math.round(zustand.h));
        inpS.value = String(Math.round(zustand.s * 100));
        inpV.value = String(Math.round(zustand.b * 100));
      }
      if (mitAlpha && alphaVerlauf && alphaZeiger) {
        alphaVerlauf.style.background = 'linear-gradient(90deg, transparent, ' + hex + ')';
        alphaZeiger.style.left = (zustand.alpha * 100).toFixed(2) + '%';
        if (quelle !== 'alpha' && inpAlpha) inpAlpha.value = String(Math.round(zustand.alpha * 100));
      }
      if (meldeVorschau && opt.beiVorschau) opt.beiVorschau(hex, zustand.alpha);
    }

    function setzeAusHex(hex, meldeVorschau) {
      var rgb = F.parseHex(hex);
      if (!rgb) return;
      var hsb = F.rgbZuHsb(rgb);
      zustand.h = hsb[0]; zustand.s = hsb[1]; zustand.b = hsb[2];
      aktualisiere(meldeVorschau);
    }

    /* Zeiger-Interaktion auf SV-Feld */
    function svAusEvent(ev) {
      var r = svWrap.getBoundingClientRect();
      zustand.s = klemme((ev.clientX - r.left) / r.width, 0, 1);
      zustand.b = klemme(1 - (ev.clientY - r.top) / r.height, 0, 1);
      aktualisiere(true);
    }
    svWrap.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      if (svWrap.setPointerCapture) svWrap.setPointerCapture(ev.pointerId);
      svAusEvent(ev);
      function move(e2) { svAusEvent(e2); }
      function up() { svWrap.removeEventListener('pointermove', move); svWrap.removeEventListener('pointerup', up); }
      svWrap.addEventListener('pointermove', move);
      svWrap.addEventListener('pointerup', up);
    });
    svWrap.addEventListener('keydown', function (ev) {
      var d = ev.shiftKey ? 0.1 : 0.02;
      if (ev.key === 'ArrowRight') { zustand.s = klemme(zustand.s + d, 0, 1); ev.preventDefault(); aktualisiere(true); }
      else if (ev.key === 'ArrowLeft') { zustand.s = klemme(zustand.s - d, 0, 1); ev.preventDefault(); aktualisiere(true); }
      else if (ev.key === 'ArrowUp') { zustand.b = klemme(zustand.b + d, 0, 1); ev.preventDefault(); aktualisiere(true); }
      else if (ev.key === 'ArrowDown') { zustand.b = klemme(zustand.b - d, 0, 1); ev.preventDefault(); aktualisiere(true); }
    });

    /* Zeiger-Interaktion auf Hue-Balken */
    function hueAusEvent(ev) {
      var r = hueWrap.getBoundingClientRect();
      zustand.h = klemme(((ev.clientY - r.top) / r.height) * 360, 0, 359.99);
      aktualisiere(true);
    }
    hueWrap.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      if (hueWrap.setPointerCapture) hueWrap.setPointerCapture(ev.pointerId);
      hueAusEvent(ev);
      function move(e2) { hueAusEvent(e2); }
      function up() { hueWrap.removeEventListener('pointermove', move); hueWrap.removeEventListener('pointerup', up); }
      hueWrap.addEventListener('pointermove', move);
      hueWrap.addEventListener('pointerup', up);
    });
    hueWrap.addEventListener('keydown', function (ev) {
      var d = ev.shiftKey ? 15 : 2;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') { zustand.h = (zustand.h + d) % 360; ev.preventDefault(); aktualisiere(true); }
      else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') { zustand.h = (zustand.h - d + 360) % 360; ev.preventDefault(); aktualisiere(true); }
    });

    /* Klick auf Bisher setzt zurueck */
    probeAlt.addEventListener('click', function () { setzeAusHex(startHex, true); });
    schliessKnopf.addEventListener('click', function () { schliesse(true); });

    /* Eingaben: Hex, RGB, HSB */
    inpHex.addEventListener('input', function () {
      var rgb = F.parseHex(inpHex.value);
      if (!rgb) return;
      var hsb = F.rgbZuHsb(rgb);
      zustand.h = hsb[0]; zustand.s = hsb[1]; zustand.b = hsb[2];
      aktualisiere(true, 'hex');
    });
    function ausRgb() {
      var r = parseInt(inpR.value, 10), g = parseInt(inpG.value, 10), b = parseInt(inpB.value, 10);
      if (!isFinite(r) || !isFinite(g) || !isFinite(b)) return;
      var hsb = F.rgbZuHsb([klemme(r, 0, 255) / 255, klemme(g, 0, 255) / 255, klemme(b, 0, 255) / 255]);
      zustand.h = hsb[0]; zustand.s = hsb[1]; zustand.b = hsb[2];
      aktualisiere(true, 'rgb');
    }
    [inpR, inpG, inpB].forEach(function (x) { x.addEventListener('input', ausRgb); });
    function ausHsb() {
      var h = parseFloat(inpH.value), s = parseFloat(inpS.value), v = parseFloat(inpV.value);
      if (!isFinite(h) || !isFinite(s) || !isFinite(v)) return;
      zustand.h = klemme(h, 0, 360) % 360;
      zustand.s = klemme(s, 0, 100) / 100;
      zustand.b = klemme(v, 0, 100) / 100;
      aktualisiere(true, 'hsb');
    }
    [inpH, inpS, inpV].forEach(function (x) { x.addEventListener('input', ausHsb); });

    function beiKey(ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); schliesse(true); }
      else if (ev.key === 'Enter' && fenster.contains(document.activeElement) && document.activeElement.tagName !== 'BUTTON') {
        ev.preventDefault(); okKnopf.click();
      }
    }
    document.addEventListener('keydown', beiKey, true);

    offen = { huelle: huelle, fenster: fenster, beiAbbruch: opt.beiAbbruch, beiKey: beiKey };
    aktualisiere(false);
    inpHex.focus();
    return { schliesse: function () { schliesse(true); }, fenster: fenster };
  };
})();
