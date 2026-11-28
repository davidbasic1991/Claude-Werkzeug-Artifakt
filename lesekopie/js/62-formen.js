/* == 62-formen.js: Formen, Linien, Pfeile (P7). Besitzer: Paket B ==
   Rahmentyp 'form' nach AUFBAU §16: { form, fuellung, linie, linienbreite (pt), text, textfarbe, textgroesse (pt), fett }, 21 Formnamen.
   LW.formen.pfad(form, b, h, linienbreite) liefert die Geometrie (SVG-Pfaddaten in mm) für die Anzeige (SVG) und für male() (Path2D auf Leinwand).
   Befehle: form.einfuegen (arg: Formname, sonst Galerie), form.eigenschaften (Dialog). Nicht gebaut: Punkte der Form ziehen, Verlauf, Schatten, Text neben der Mitte. */
(function () {
  'use strict';
  var LW = window.LW, el = LW.ui.el, ui = LW.ui, O = LW.objekte;
  var F = LW.formen = {};
  var PT = 25.4 / 72;                    // 1 pt in mm
  var NS = 'http://www.w3.org/2000/svg';
  var PAD = 1.5;                         // Innenabstand des Textes in mm

  /* id, Name, Gruppe, Startgrösse (mm) auf einer A4-Seite; auf Folien ×1.6 */
  var FORMEN = [
    ['rechteck', 'Rechteck', 'Grundformen', 50, 32], ['rund-rechteck', 'Abgerundetes Rechteck', 'Grundformen', 50, 32],
    ['ellipse', 'Ellipse', 'Grundformen', 50, 34], ['dreieck', 'Dreieck', 'Grundformen', 44, 38], ['raute', 'Raute', 'Grundformen', 48, 36],
    ['fuenfeck', 'Fünfeck', 'Grundformen', 42, 40], ['sechseck', 'Sechseck', 'Grundformen', 48, 38],
    ['trapez', 'Trapez', 'Grundformen', 50, 32], ['parallelogramm', 'Parallelogramm', 'Grundformen', 50, 32],
    ['pfeil-rechts', 'Pfeil nach rechts', 'Pfeile', 56, 28], ['pfeil-links', 'Pfeil nach links', 'Pfeile', 56, 28],
    ['pfeil-oben', 'Pfeil nach oben', 'Pfeile', 28, 56], ['pfeil-unten', 'Pfeil nach unten', 'Pfeile', 28, 56],
    ['doppelpfeil', 'Doppelpfeil', 'Pfeile', 60, 28],
    ['sprechblase', 'Sprechblase', 'Sprechblase und Weiteres', 56, 40], ['stern', 'Stern', 'Sprechblase und Weiteres', 42, 40],
    ['herz', 'Herz', 'Sprechblase und Weiteres', 42, 38], ['wolke', 'Wolke', 'Sprechblase und Weiteres', 54, 36],
    ['kreuz', 'Kreuz', 'Sprechblase und Weiteres', 36, 36],
    ['linie', 'Linie', 'Linien', 60, 6], ['pfeil-linie', 'Linie mit Pfeil', 'Linien', 60, 8]
  ].map(function (x) { return { id: x[0], name: x[1], gruppe: x[2], b: x[3], h: x[4] }; });
  F.FORMEN = FORMEN;
  F.GRUPPEN = ['Grundformen', 'Pfeile', 'Sprechblase und Weiteres', 'Linien'];
  function def(id) { for (var i = 0; i < FORMEN.length; i++) if (FORMEN[i].id === id) return FORMEN[i]; return null; }
  F.def = def;
  function istLinie(id) { return id === 'linie' || id === 'pfeil-linie'; }
  F.istLinie = istLinie;

  /* ---------- Geometrie ----------
     pfad(form, b, h, lw) -> { teile: [{ d, art: 'form' | 'linie' | 'spitze' }], text: { x, y, b, h } | null }, alles in mm, innerhalb 0..b, 0..h
     (die halbe Linienbreite ist schon abgezogen, damit die Linie nicht am Rand abgeschnitten wird). */
  function pfad(form, b, h, lw) {
    var lwmm = (+lw || 0) * PT, ins = lwmm / 2;
    var bi = Math.max(0.2, b - 2 * ins), hi = Math.max(0.2, h - 2 * ins);
    function X(u) { return ins + u * bi; }
    function Y(v) { return ins + v * hi; }
    function n(z) { return Math.round(z * 1000) / 1000; }
    function poly(p) { return 'M' + p.map(function (q) { return n(X(q[0])) + ' ' + n(Y(q[1])); }).join('L') + 'Z'; }
    function spiegelX(p) { return p.map(function (q) { return [1 - q[0], q[1]]; }); }
    function spiegelY(p) { return p.map(function (q) { return [q[0], 1 - q[1]]; }); }
    function arc(rx, ry, ex, ey) { return 'A' + n(rx * bi) + ' ' + n(ry * hi) + ' 0 0 1 ' + n(X(ex)) + ' ' + n(Y(ey)); }
    function M(u, v) { return 'M' + n(X(u)) + ' ' + n(Y(v)); }
    function L(u, v) { return 'L' + n(X(u)) + ' ' + n(Y(v)); }
    var d = null, t = [0, 0, 1, 1], teile = null, p, u, v;
    switch (form) {
      case 'rund-rechteck':
        var rr = Math.min(bi, hi) * 0.2, ru = rr / bi, rv = rr / hi;
        d = M(ru, 0) + L(1 - ru, 0) + arc(ru, rv, 1, rv) + L(1, 1 - rv) + arc(ru, rv, 1 - ru, 1) + L(ru, 1) + arc(ru, rv, 0, 1 - rv) + L(0, rv) + arc(ru, rv, ru, 0) + 'Z';
        t = [0.06, 0.06, 0.94, 0.94]; break;
      case 'ellipse':
        d = M(0, 0.5) + arc(0.5, 0.5, 1, 0.5) + arc(0.5, 0.5, 0, 0.5) + 'Z'; t = [0.146, 0.146, 0.854, 0.854]; break;
      case 'dreieck': d = poly([[0.5, 0], [1, 1], [0, 1]]); t = [0.25, 0.45, 0.75, 0.95]; break;
      case 'raute': d = poly([[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]]); t = [0.25, 0.25, 0.75, 0.75]; break;
      case 'fuenfeck': d = poly([[0.5, 0], [1, 0.38], [0.81, 1], [0.19, 1], [0, 0.38]]); t = [0.15, 0.2, 0.85, 1]; break;
      case 'sechseck': d = poly([[0.25, 0], [0.75, 0], [1, 0.5], [0.75, 1], [0.25, 1], [0, 0.5]]); t = [0.15, 0.08, 0.85, 0.92]; break;
      case 'trapez': d = poly([[0.2, 0], [0.8, 0], [1, 1], [0, 1]]); t = [0.2, 0.05, 0.8, 0.95]; break;
      case 'parallelogramm': d = poly([[0.25, 0], [1, 0], [0.75, 1], [0, 1]]); t = [0.2, 0.05, 0.8, 0.95]; break;
      case 'stern':
        p = []; for (var k = 0; k < 10; k++) { var w = (-90 + 36 * k) * Math.PI / 180, r = k % 2 ? 0.382 : 1; p.push([r * Math.cos(w), r * Math.sin(w)]); }
        var x0 = Math.min.apply(null, p.map(function (q) { return q[0]; })), x1 = Math.max.apply(null, p.map(function (q) { return q[0]; }));
        var y0 = Math.min.apply(null, p.map(function (q) { return q[1]; })), y1 = Math.max.apply(null, p.map(function (q) { return q[1]; }));
        d = poly(p.map(function (q) { return [(q[0] - x0) / (x1 - x0), (q[1] - y0) / (y1 - y0)]; })); t = [0.3, 0.38, 0.7, 0.75]; break;
      case 'pfeil-rechts': case 'pfeil-links':
        u = Math.min(bi * 0.55, hi * 0.6) / bi; p = [[0, 0.25], [1 - u, 0.25], [1 - u, 0], [1, 0.5], [1 - u, 1], [1 - u, 0.75], [0, 0.75]];
        if (form === 'pfeil-links') { p = spiegelX(p); t = [u, 0.25, 1, 0.75]; } else t = [0, 0.25, 1 - u, 0.75];
        d = poly(p); break;
      case 'pfeil-oben': case 'pfeil-unten':
        v = Math.min(hi * 0.55, bi * 0.6) / hi; p = [[0.25, 0], [0.25, 1 - v], [0, 1 - v], [0.5, 1], [1, 1 - v], [0.75, 1 - v], [0.75, 0]];
        if (form === 'pfeil-oben') { p = spiegelY(p); t = [0.25, v, 0.75, 1]; } else t = [0.25, 0, 0.75, 1 - v];
        d = poly(p); break;
      case 'doppelpfeil':
        u = Math.min(bi * 0.3, hi * 0.6) / bi;
        d = poly([[0, 0.5], [u, 0], [u, 0.25], [1 - u, 0.25], [1 - u, 0], [1, 0.5], [1 - u, 1], [1 - u, 0.75], [u, 0.75], [u, 1]]); t = [u, 0.25, 1 - u, 0.75]; break;
      case 'sprechblase':
        var bh = 0.78, r2 = Math.min(bi, bh * hi) * 0.15, a = r2 / bi, c = r2 / hi;
        d = M(a, 0) + L(1 - a, 0) + arc(a, c, 1, c) + L(1, bh - c) + arc(a, c, 1 - a, bh) + L(0.45, bh) + L(0.2, 1) + L(0.3, bh) + L(a, bh) + arc(a, c, 0, bh - c) + L(0, c) + arc(a, c, a, 0) + 'Z';
        t = [0.04, 0.05, 0.96, bh - 0.05]; break;
      case 'kreuz':
        d = poly([[1 / 3, 0], [2 / 3, 0], [2 / 3, 1 / 3], [1, 1 / 3], [1, 2 / 3], [2 / 3, 2 / 3], [2 / 3, 1], [1 / 3, 1], [1 / 3, 2 / 3], [0, 2 / 3], [0, 1 / 3], [1 / 3, 1 / 3]]);
        t = [1 / 3, 1 / 3, 2 / 3, 2 / 3]; break;
      case 'herz':
        function K(a1, b1, a2, b2, e1, e2) { return 'C' + n(X(a1)) + ' ' + n(Y(b1)) + ' ' + n(X(a2)) + ' ' + n(Y(b2)) + ' ' + n(X(e1)) + ' ' + n(Y(e2)); }
        d = M(0.5, 0.28) + K(0.5, 0.28, 0.45, 0, 0.25, 0) + K(0.1, 0, 0, 0.12, 0, 0.3) + K(0, 0.6, 0.5, 1, 0.5, 1) + K(0.5, 1, 1, 0.6, 1, 0.3) + K(1, 0.12, 0.9, 0, 0.75, 0) + K(0.55, 0, 0.5, 0.28, 0.5, 0.28) + 'Z';
        t = [0.2, 0.15, 0.8, 0.65]; break;
      case 'wolke':
        d = M(0.25, 0.85) + arc(0.2, 0.2, 0.12, 0.5) + arc(0.2, 0.2, 0.3, 0.22) + arc(0.22, 0.22, 0.62, 0.15) + arc(0.2, 0.2, 0.88, 0.35) + arc(0.3, 0.3, 0.8, 0.85) + 'Z';
        t = [0.2, 0.25, 0.8, 0.8]; break;
      case 'linie':
        teile = [{ d: M(0, 0.5) + L(1, 0.5), art: 'linie' }]; t = null; break;
      case 'pfeil-linie':
        var hd = Math.min(bi * 0.5, Math.max(3, lwmm * 4)), hh = Math.min(hi / 2, Math.max(1.8, lwmm * 2.2)), spitzeX = X(1), my = Y(0.5);
        teile = [{ d: 'M' + n(X(0)) + ' ' + n(my) + 'L' + n(spitzeX - hd * 0.8) + ' ' + n(my), art: 'linie' },
          { d: 'M' + n(spitzeX) + ' ' + n(my) + 'L' + n(spitzeX - hd) + ' ' + n(my - hh) + 'L' + n(spitzeX - hd) + ' ' + n(my + hh) + 'Z', art: 'spitze' }];
        t = null; break;
      default:   // rechteck
        d = poly([[0, 0], [1, 0], [1, 1], [0, 1]]); t = [0.02, 0.02, 0.98, 0.98];
    }
    if (!teile) teile = [{ d: d, art: 'form' }];
    return { teile: teile, text: t ? { x: X(t[0]), y: Y(t[1]), b: (t[2] - t[0]) * bi, h: (t[3] - t[1]) * hi } : null };
  }
  F.pfad = pfad;

  /* ---------- Werte eines Formrahmens ---------- */
  function werte(r, doc) {
    var lin = istLinie(r.form);
    var lw = +r.linienbreite; if (!isFinite(lw) || lw < 0) lw = 0;
    var strich = LW.farbe(doc, r.linie, lin ? '#2C100E' : null);
    if (lin && lw <= 0) lw = 1;   // eine Linie ohne Breite gibt es nicht
    if (!strich) lw = 0;
    var sz = +r.textgroesse; if (!isFinite(sz) || sz < 1) sz = 14;
    return { form: def(r.form) ? r.form : 'rechteck', lin: lin, lw: lw, strich: strich, fuell: lin ? null : LW.farbe(doc, r.fuellung, null),
      text: lin ? '' : String(r.text || ''), tfarbe: LW.farbe(doc, r.textfarbe, '#2C100E'), tgr: sz, fett: !!r.fett };
  }
  function ladeSchrift() {
    if (document.fonts && document.fonts.load) { try { document.fonts.load('400 12px Inter'); document.fonts.load('700 12px Inter'); } catch (e) { /* egal */ } }
  }

  /* ---------- Anzeige (SVG + Text) ---------- */
  function svgPfade(g, w, b, h, farben) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + (Math.round(b * 1000) / 1000) + ' ' + (Math.round(h * 1000) / 1000));
    svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    g.teile.forEach(function (teil) {
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', teil.d);
      var fuell = teil.art === 'form' ? w.fuell : teil.art === 'spitze' ? w.strich : null;
      p.setAttribute('fill', fuell || 'none');
      if (w.strich && w.lw > 0) {
        p.setAttribute('stroke', w.strich); p.setAttribute('stroke-width', String(Math.round(w.lw * 96 / 72 * 100) / 100));
        p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('stroke-linecap', 'butt'); p.setAttribute('vector-effect', 'non-scaling-stroke');
      } else p.setAttribute('stroke', 'none');
      svg.appendChild(p);
    });
    return svg;
  }
  function zeichne(r, k) {
    var doc = (k && k.doc) || LW.zustand.doc, w = werte(r, doc), g = pfad(w.form, r.b, r.h, w.lw);
    ladeSchrift();
    var wrap = el('div', { class: 'lw-form', data: { form: w.form }, role: 'img',
      'aria-label': (r.alt ? r.alt : (def(w.form).name + (w.text ? ': ' + w.text.replace(/\n/g, ' ') : ''))) });
    wrap.appendChild(svgPfade(g, w, r.b, r.h));
    if (w.text && g.text) {
      var tx = el('div', { class: 'lw-form-text', 'aria-hidden': 'true', style: {
        left: (g.text.x / r.b * 100) + '%', top: (g.text.y / r.h * 100) + '%', width: (g.text.b / r.b * 100) + '%', height: (g.text.h / r.h * 100) + '%',
        fontSize: w.tgr + 'pt', fontWeight: w.fett ? '700' : '400', color: w.tfarbe } });
      tx.textContent = w.text; wrap.appendChild(tx);
    }
    return wrap;
  }

  /* ---------- Leinwand (für Exporte) ---------- */
  function umbrechen(ctx, text, breite) {
    var out = [];
    String(text).split('\n').forEach(function (absatz) {
      if (absatz === '') { out.push(''); return; }
      var zeile = '';
      absatz.split(/\s+/).filter(Boolean).forEach(function (wort) {
        var probe = zeile ? zeile + ' ' + wort : wort;
        if (ctx.measureText(probe).width <= breite) { zeile = probe; return; }
        if (zeile) { out.push(zeile); zeile = ''; }
        if (ctx.measureText(wort).width <= breite) { zeile = wort; return; }
        for (var i = 0; i < wort.length; i++) {   // zu langes Wort: nach Zeichen brechen
          var z2 = zeile + wort.charAt(i);
          if (zeile && ctx.measureText(z2).width > breite) { out.push(zeile); zeile = wort.charAt(i); } else zeile = z2;
        }
      });
      out.push(zeile);
    });
    return out;
  }
  function male(r, doc, ctx, b, h) {
    var w = werte(r, doc), g = pfad(w.form, b, h, w.lw);
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
    g.teile.forEach(function (teil) {
      var p = new Path2D(teil.d), fuell = teil.art === 'form' ? w.fuell : teil.art === 'spitze' ? w.strich : null;
      if (fuell) { ctx.fillStyle = fuell; ctx.fill(p); }
      if (w.strich && w.lw > 0) { ctx.strokeStyle = w.strich; ctx.lineWidth = w.lw * PT; ctx.stroke(p); }
    });
    if (w.text && g.text) {
      var t = g.text, gr = w.tgr * PT, zh = gr * 1.25;
      ctx.beginPath(); ctx.rect(t.x, t.y, t.b, t.h); ctx.clip();
      ctx.font = (w.fett ? '700 ' : '400 ') + gr + 'px Inter, sans-serif';
      ctx.fillStyle = w.tfarbe; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var zeilen = umbrechen(ctx, w.text, Math.max(1, t.b - 2 * PAD)), y0 = t.y + (t.h - zeilen.length * zh) / 2;
      zeilen.forEach(function (z, i) { ctx.fillText(z, t.x + t.b / 2, y0 + (i + 0.5) * zh); });
    }
    ctx.restore();
  }

  LW.rahmentyp('form', {
    name: 'Form', minB: 2, minH: 2, zeichne: zeichne, male: male,
    text: function (r) { return istLinie(r.form) ? '' : String(r.text || ''); }
  });

  /* ---------- Kontrast (WCAG 2) ---------- */
  function leuchte(hex) {
    var c = [1, 3, 5].map(function (i) { var v = parseInt(hex.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  F.kontrast = function (a, b) { var l1 = leuchte(a), l2 = leuchte(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };

  /* ---------- Einfügen ---------- */
  function einfuegen(id) {
    var d = def(id); if (!d) { ui.toast('Diese Form kenne ich nicht.', 'hinweis'); return false; }
    var doc = LW.zustand.doc, k = doc && doc.art === 'praesentation' ? 1.6 : 1;
    var lin = istLinie(id);
    var r = { id: LW.neueId('r'), typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], b: Math.round(d.b * k), h: Math.round(d.h * k),
      form: id, fuellung: lin ? null : '@akzent', linie: '@akzent', linienbreite: lin ? 2.5 : 1, text: '', textfarbe: '#FFFFFF', textgroesse: k > 1 ? 20 : 14, fett: false };
    return O.einfuegen(r, { titel: d.name + ' einfügen' });
  }
  F.einfuegen = einfuegen;

  function symbolBild(id, b, h) {
    var g = pfad(id, b, h, 1.2), w = { fuell: 'currentColor', strich: 'currentColor', lw: 1.2 };
    var s = svgPfade(g, w, b, h); s.setAttribute('class', 'lw-formen-bild'); 
    Array.prototype.forEach.call(s.querySelectorAll('path'), function (p) { if (p.getAttribute('fill') !== 'none') p.setAttribute('fill-opacity', '0.22'); });
    return s;
  }
  function galerie() {
    var g = O.grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var knoepfe = [], dlg;
    var inhalt = el('div', { class: 'lw-formen-galerie' }, F.GRUPPEN.map(function (gr) {
      var raster = el('div', { class: 'lw-formen-raster', role: 'group', 'aria-label': gr });
      FORMEN.filter(function (f) { return f.gruppe === gr; }).forEach(function (f) {
        var b = el('button', { type: 'button', class: 'lw-formen-knopf lw-w', title: f.name, 'aria-label': f.name, data: { form: f.id }, on: { click: function () { dlg.schliessen(); einfuegen(f.id); } } }, [symbolBild(f.id, 30, 22)]);
        knoepfe.push(b); raster.appendChild(b);
      });
      return el('div', { class: 'lw-feldgruppe' }, [el('h3', { text: gr }), raster]);
    }));
    inhalt.addEventListener('keydown', function (e) {
      var i = knoepfe.indexOf(document.activeElement); if (i < 0) return;
      var ziel = null;
      if (e.key === 'ArrowRight') ziel = knoepfe[Math.min(knoepfe.length - 1, i + 1)];
      else if (e.key === 'ArrowLeft') ziel = knoepfe[Math.max(0, i - 1)];
      else if (e.key === 'Home') ziel = knoepfe[0];
      else if (e.key === 'End') ziel = knoepfe[knoepfe.length - 1];
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {   // nächste Zeile, möglichst gleiche Spalte
        var a = knoepfe[i].getBoundingClientRect(), best = null, bd = 1e9, ax = a.left + a.width / 2, ay = a.top + a.height / 2;
        knoepfe.forEach(function (k) {
          var r = k.getBoundingClientRect(), cy = r.top + r.height / 2, cx = r.left + r.width / 2, dy = cy - ay;
          if (e.key === 'ArrowDown' ? dy < a.height / 2 : dy > -a.height / 2) return;
          var dist = Math.abs(dy) * 4 + Math.abs(cx - ax); if (dist < bd) { bd = dist; best = k; }
        });
        ziel = best;
      }
      if (ziel) { e.preventDefault(); ziel.focus(); }
    });
    dlg = ui.dialog({ titel: 'Form einfügen', breite: 460, klasse: 'lw-dialog--formen', inhalt: inhalt, knoepfe: [{ text: 'Schliessen', art: 'ghost' }] });
    return true;
  }

  /* ---------- Farbwahl ---------- */
  var NEUTRAL = ['#FFFFFF', '#E4E2DF', '#A8A39E', '#6B6761', '#3A3733', '#000000'];
  var AKZENT = ['#1F5F8B', '#3E7CB1', '#2E7D6B', '#6B8E23', '#5B4B8A', '#8A5A9A'];
  F.PALETTE = NEUTRAL.concat(AKZENT);
  /* Gibt { el, hole(), gesetzt(), setze(wert) } zurück. wert: undefined = verschiedene Werte (nichts gewählt), null = keine. */
  function farbwahl(titel, start, mitKeine, doc, beiAenderung) {
    var wert = start, beruehrt = false, knoepfe = [];
    var beschr = el('span', { class: 'lw-text-leise lw-farbwahl-wert', 'aria-live': 'polite' });
    function rollenName(w) { for (var i = 0; i < LW.FARBROLLEN.length; i++) if ('@' + LW.FARBROLLEN[i][0] === w) return LW.FARBROLLEN[i][1]; return null; }
    function zeige() {
      knoepfe.forEach(function (k) { k.b.setAttribute('aria-pressed', k.w === wert && wert !== undefined ? 'true' : 'false'); });
      beschr.textContent = wert === undefined ? 'Verschiedene Werte' : wert === null ? 'Keine' : (rollenName(wert) ? rollenName(wert) + ' (folgt dem Design)' : wert);
    }
    function knopf(w, name, farbe) {
      var b = el('button', { type: 'button', class: 'lw-farbknopf' + (farbe ? '' : ' lw-farbknopf--keine'), title: name, 'aria-label': titel + ': ' + name, 'aria-pressed': 'false',
        style: farbe ? { background: farbe } : {}, on: { click: function () { wert = w; beruehrt = true; zeige(); if (beiAenderung) beiAenderung(); } } });
      if (!farbe) b.textContent = '×';
      knoepfe.push({ b: b, w: w }); return b;
    }
    var rollen = LW.FARBROLLEN.map(function (x) { return knopf('@' + x[0], x[1], LW.farbe(doc, '@' + x[0], '#FFFFFF')); });
    var feste = F.PALETTE.map(function (c) { return knopf(c, c, c); });
    var reihe1 = el('div', { class: 'lw-farbreihe', role: 'group', 'aria-label': titel + ': Farben des Designs' }, (mitKeine ? [knopf(null, 'keine', null)] : []).concat(rollen));
    var reihe2 = el('div', { class: 'lw-farbreihe', role: 'group', 'aria-label': titel + ': feste Farben' }, feste);
    var e = el('div', { class: 'lw-feld lw-farbwahl' }, [el('span', { text: titel }), reihe1, reihe2, beschr]);
    zeige();
    return { el: e, hole: function () { return wert; }, beruehrt: function () { return beruehrt; } };
  }

  /* ---------- Dialog «Form bearbeiten» ---------- */
  function gleich(liste, k) { var a = liste[0][k]; return liste.every(function (r) { return JSON.stringify(r[k]) === JSON.stringify(a); }) ? a : undefined; }
  function eigenschaften() {
    var g = O.grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var liste = O.gewaehlteRahmen().filter(function (r) { return r.typ === 'form'; });
    if (!liste.length) { ui.toast('Wähle zuerst eine Form: Klicke sie an.', 'hinweis'); return false; }
    var doc = LW.zustand.doc, ids = liste.map(function (r) { return r.id; }), einzeln = liste.length === 1;
    var formStart = gleich(liste, 'form'), beruehrt = {};
    var selForm = el('select', { class: 'lw-auswahl', 'data-feld': 'form', on: { change: function () { beruehrt.form = true; passeAn(); pruefeKontrast(); } } },
      (formStart === undefined ? [el('option', { value: '', text: 'Verschiedene Formen' })] : []).concat(F.GRUPPEN.map(function (gr) {
        return el('optgroup', { label: gr }, FORMEN.filter(function (f) { return f.gruppe === gr; }).map(function (f) { return el('option', { value: f.id, text: f.name }); }));
      })));
    selForm.value = formStart === undefined ? '' : formStart;
    var txt = el('textarea', { class: 'lw-eingabe', rows: '3', 'data-feld': 'text', 'aria-label': 'Text in der Form', on: { input: function () { beruehrt.text = true; pruefeKontrast(); } } });
    txt.value = einzeln ? String(liste[0].text || '') : '';
    var lw0 = gleich(liste, 'linienbreite'), tg0 = gleich(liste, 'textgroesse');
    var lwIn = el('input', { class: 'lw-eingabe lw-eingabe--zahl', type: 'number', min: '0', max: '30', step: '0.25', 'data-feld': 'linienbreite', on: { input: function () { beruehrt.linienbreite = true; } } });
    lwIn.value = lw0 === undefined ? '' : String(+lw0 || 0);
    var tgIn = el('input', { class: 'lw-eingabe lw-eingabe--zahl', type: 'number', min: '6', max: '120', step: '1', 'data-feld': 'textgroesse', on: { input: function () { beruehrt.textgroesse = true; } } });
    tgIn.value = tg0 === undefined ? '' : String(+tg0 || 14);
    var fett0 = gleich(liste, 'fett');
    var fett = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'fett', on: { change: function () { beruehrt.fett = true; } } });
    fett.checked = fett0 === true; if (fett0 === undefined) fett.indeterminate = true;
    var wFuell = farbwahl('Füllung', gleich(liste, 'fuellung'), true, doc, pruefeKontrast);
    var wLinie = farbwahl('Linienfarbe', gleich(liste, 'linie'), true, doc, function () {});
    var wText = farbwahl('Textfarbe', gleich(liste, 'textfarbe'), false, doc, pruefeKontrast);
    var warn = el('div', { class: 'lw-hinweis lw-hinweis--hinweis', role: 'status', hidden: true }, [el('span', { class: 'lw-hinweis-text' })]);
    var gTextBlock = el('div', { class: 'lw-feld-spalte' }, [
      el('label', { class: 'lw-feld' }, [el('span', { text: 'Text' }), txt]), wText.el,
      el('div', { class: 'lw-feld-reihe' }, [el('label', { class: 'lw-feld' }, [el('span', { text: 'Textgrösse (pt)' }), tgIn]),
        el('label', { class: 'lw-schalter-zeile' }, [fett, 'Fett'])])]);
    var gFuell = el('div', { class: 'lw-feld-spalte' }, [wFuell.el]);
    function passeAn() {   // Linien haben keine Füllung und keinen Text
      var f = selForm.value || formStart, lin = f ? istLinie(f) : false;
      gTextBlock.hidden = lin || (!selForm.value && liste.some(function (r) { return istLinie(r.form); })); gFuell.hidden = lin;
      txt.disabled = !einzeln;
      txt.title = einzeln ? '' : 'Der Text lässt sich nur für eine einzelne Form ändern.';
      if (!einzeln) txt.placeholder = 'Nur bei einer einzelnen Form';
    }
    function pruefeKontrast() {
      var f = selForm.value || formStart; var hat = einzeln ? !!txt.value.trim() : liste.some(function (r) { return String(r.text || '').trim(); });
      if ((f && istLinie(f)) || !hat) { warn.hidden = true; return; }
      var fw = wFuell.beruehrt() ? wFuell.hole() : gleich(liste, 'fuellung'), tw = wText.beruehrt() ? wText.hole() : gleich(liste, 'textfarbe');
      if (fw === undefined || tw === undefined) { warn.hidden = true; return; }
      var fc = fw ? LW.farbe(doc, fw, null) : LW.hintergrund(doc), tc = LW.farbe(doc, tw, '#2C100E');
      if (!fc || !tc) { warn.hidden = true; return; }
      var q = F.kontrast(fc, tc);
      if (q < 4.5) {
        warn.querySelector('.lw-hinweis-text').textContent = 'Der Kontrast zwischen Text und Füllung ist zu schwach (' + (Math.round(q * 10) / 10).toString().replace('.', ',') + ' zu 1, nötig sind 4,5 zu 1). Wähle eine hellere oder dunklere Textfarbe.';
        warn.hidden = false;
      } else warn.hidden = true;
    }
    var inhalt = el('div', { class: 'lw-feldgruppe lw-formen-dialog' }, [
      el('p', { class: 'lw-text-leise', text: einzeln ? 'Eigenschaften der Form.' : 'Die Werte gelten für alle ' + liste.length + ' gewählten Formen. Was du nicht änderst, bleibt wie es ist.' }),
      el('label', { class: 'lw-feld' }, [el('span', { text: 'Form' }), selForm]),
      gTextBlock, gFuell, wLinie.el,
      el('label', { class: 'lw-feld' }, [el('span', { text: 'Linienbreite (pt, 0 = keine Linie)' }), lwIn]),
      warn
    ]);
    passeAn(); pruefeKontrast();
    ui.dialog({ titel: 'Form bearbeiten', breite: 480, klasse: 'lw-dialog--form', inhalt: inhalt, knoepfe: [
      { text: 'Abbrechen', art: 'ghost' },
      { text: 'Übernehmen', art: 'haupt', aktion: function () {
        var ae = {};
        if (beruehrt.form && selForm.value) ae.form = selForm.value;
        if (beruehrt.text && einzeln) ae.text = txt.value.replace(/\r/g, '');
        if (wFuell.beruehrt()) ae.fuellung = wFuell.hole();
        if (wLinie.beruehrt()) ae.linie = wLinie.hole();
        if (wText.beruehrt()) ae.textfarbe = wText.hole();
        if (beruehrt.linienbreite) { var z = parseFloat(String(lwIn.value).replace(',', '.')); if (isFinite(z)) ae.linienbreite = Math.max(0, Math.min(30, z)); }
        if (beruehrt.textgroesse) { var s = parseFloat(String(tgIn.value).replace(',', '.')); if (isFinite(s)) ae.textgroesse = Math.max(6, Math.min(120, s)); }
        if (beruehrt.fett) ae.fett = !!fett.checked;
        var namen = Object.keys(ae);
        if (!namen.length) return true;
        O.aendere('Form ändern', function (rl) {
          rl.forEach(function (r) {
            if (r.typ !== 'form') return;
            var zuLinie = istLinie(ae.form || r.form);
            namen.forEach(function (k) { if (zuLinie && (k === 'fuellung' || k === 'text' || k === 'textfarbe' || k === 'textgroesse' || k === 'fett')) return; r[k] = ae[k]; });
            if (ae.form && istLinie(ae.form) && !(+r.linienbreite > 0)) r.linienbreite = 2.5;
          });
        }, ids);
        return true;
      } }
    ] });
    return true;
  }

  /* ---------- Befehle und Anschluss ---------- */
  function aktivEinfuegen() { return O.grund(); }
  function aktivEigenschaften() {
    var g = O.grund(); if (g !== true) return g;
    return O.gewaehlteRahmen().some(function (r) { return r.typ === 'form'; }) ? true : 'Wähle zuerst eine Form: Klicke sie an.';
  }
  LW.befehl('form.einfuegen', { titel: 'Form, Linie oder Pfeil einfügen', funktion: 'P7', aktiv: aktivEinfuegen, ausfuehren: function (arg) {
    if (typeof arg === 'string' && arg) return !!einfuegen(arg);
    return galerie();
  } });
  LW.befehl('form.eigenschaften', { titel: 'Form bearbeiten (Text, Farben, Linie)', aktiv: aktivEigenschaften, ausfuehren: eigenschaften });
  LW.an('objekt-doppelklick', function (e) {
    if (!e || e.typ !== 'form') return;
    if (O.gewaehlt().indexOf(e.rahmenId) < 0) O.waehle([e.rahmenId]);
    LW.fuehreAus('form.eigenschaften');
  });
  O.kontext(function (liste) {
    return liste.some(function (r) { return r.typ === 'form'; }) ? [{ text: 'Form bearbeiten …', aktion: function () { LW.fuehreAus('form.eigenschaften'); } }] : [];
  });
  LW.funktionEcht('P7', 'form.einfuegen');
})();
