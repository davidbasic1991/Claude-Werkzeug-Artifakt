/* == 60b-bildstil.js: Bildstil (Katalog B5): Maske (abgerundet, Kreis, Bogen oben), runde Ecken, Rahmenlinie, weicher Schatten, Titelbild-Karte, Bildunterschrift-Stil. ==
   Feld: bildstil am Bildblock (typ 'bild' im Text) und am freien Bildrahmen (typ 'bild'; rahmen.stil gehört 13c-rahmenstil.js und bleibt unberührt).
     bildstil = { maske: 'keine' | 'rund' | 'kreis' | 'bogen', ecken: mm (0..20, gilt bei 'rund'), linie: { breite: pt 0.5..6, farbe: '#RRGGBB', stil: 'voll' | 'gestrichelt' | 'gepunktet' },
                  schatten: true, karte: true (nur Bild im Text: Beschriftung als Karte mit gestricheltem Rand unter dem Bild), unterschrift: 'fein' (nur Bild im Text) }
   Ohne Feld oder mit leerem Wert ist die Darstellung genau wie vorher. Gezeichnet wird am <img> (CSS), der Bildinhalt bleibt unverändert; rückgängig über B.aendere (ein Schritt je Änderung).
   LW.bildstil.panelTeil(blockOderRahmen) -> DOM für das rechte Panel. LW.bildstil.css(bildstil) -> { cssName: wert }. ES5. */
(function () {
  'use strict';
  var LW = window.LW, el = LW.ui.el, ui = LW.ui, B = LW.bilder, O = LW.objekte;
  var S = LW.bildstil = {};
  var BRAUN = '#5B3726', SAND = '#C49A6C';

  function hexOk(s) { return typeof s === 'string' && /^#[0-9a-fA-F]{6}$/.test(s); }
  function zahl(v, d, lo, hi) { var n = parseFloat(String(v).replace(',', '.')); if (!isFinite(n)) n = d; return Math.max(lo, Math.min(hi, n)); }

  /* Bereinigter Stil oder null (nichts zu zeichnen) */
  S.norm = function (st) {
    if (!st || typeof st !== 'object') return null;
    var o = {};
    if (st.maske === 'rund' || st.maske === 'kreis' || st.maske === 'bogen') o.maske = st.maske;
    if (o.maske === 'rund') o.ecken = zahl(st.ecken, 4, 0, 20);
    var l = st.linie;
    if (l && typeof l === 'object' && +l.breite > 0) o.linie = { breite: zahl(l.breite, 1, 0.25, 6), farbe: hexOk(l.farbe) ? l.farbe.toUpperCase() : BRAUN, stil: l.stil === 'gestrichelt' || l.stil === 'gepunktet' ? l.stil : 'voll' };
    if (st.schatten) o.schatten = true;
    if (st.karte) o.karte = true;
    if (st.unterschrift === 'fein') o.unterschrift = 'fein';
    return Object.keys(o).length ? o : null;
  };
  S.css = function (st) {
    var n = S.norm(st), c = {};
    if (!n) return c;
    if (n.maske === 'rund' && n.ecken > 0) c.borderRadius = n.ecken + 'mm';
    else if (n.maske === 'kreis') c.borderRadius = '50%';
    else if (n.maske === 'bogen') c.borderRadius = '9999px 9999px 0 0';   // die Browser kürzen beide Radien auf die halbe Breite: ein Halbkreis oben
    if (n.linie) { c.border = (n.linie.breite * 25.4 / 72).toFixed(3) + 'mm ' + (n.linie.stil === 'gestrichelt' ? 'dashed' : n.linie.stil === 'gepunktet' ? 'dotted' : 'solid') + ' ' + n.linie.farbe; c.boxSizing = 'border-box'; }
    if (n.schatten) c.boxShadow = '0 .6mm 2.2mm rgba(91,55,38,.34)';
    return c;
  };
  function setze(img, st) {
    var c = S.css(st);
    ['borderRadius', 'border', 'boxSizing', 'boxShadow'].forEach(function (k) { if (c[k]) img.style[k] = c[k]; });
  }

  /* ---------- Zeichnen: die beiden Bildarten aus 08-medien.js und 13-objekte.js erweitern ---------- */
  var bt = LW.blocktypen && LW.blocktypen.bild;
  if (bt && bt.zeichne) {
    var bz = bt.zeichne;
    bt.zeichne = function (block, kontext) {
      var f = bz.call(this, block, kontext), n = S.norm(block && block.bildstil);
      if (!f || !n) return f;
      var img = f.querySelector('img'); if (img) setze(img, n);
      var fc = f.querySelector('figcaption');
      if (n.karte && fc) { f.setAttribute('data-bs-karte', '1'); fc.style.maxWidth = ''; fc.style.width = (+block.b || 60) + 'mm'; }
      if (n.unterschrift === 'fein' && fc) f.setAttribute('data-bs-fein', '1');
      return f;
    };
  }
  var rt = LW.rahmentypen && LW.rahmentypen.bild;
  if (rt && rt.zeichne) {
    var rz = rt.zeichne;
    rt.zeichne = function (r, kontext) {
      var img = rz.call(this, r, kontext), n = S.norm(r && r.bildstil);
      if (img && n) setze(img, n);
      return img;
    };
  }

  /* ---------- Ändern ---------- */
  function zielVon(obj) {
    if (!obj) return null;
    var frei = obj.x != null && obj.b != null && obj.h != null && obj.v == null;
    return B.ziel(frei ? { rahmenId: obj.id } : { blockId: obj.id });
  }
  /* w: Teile des neuen Stils (z. B. { maske: 'kreis' }); null-Werte nehmen eine Gruppe zurück. Ein Rückgängig-Schritt. */
  S.setze = function (obj, w, titel) {
    var z = zielVon(obj); if (!z || z.fremd) return false;
    var g = O.grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    return B.aendere(z, titel || 'Bildstil ändern', function (o) {
      var s = {}, alt = o.bildstil && typeof o.bildstil === 'object' ? o.bildstil : {};
      Object.keys(alt).forEach(function (k) { s[k] = alt[k]; });
      Object.keys(w).forEach(function (k) { if (w[k] == null || w[k] === false) delete s[k]; else s[k] = w[k]; });
      var n = S.norm(s);
      if (n) o.bildstil = n; else delete o.bildstil;
    });
  };
  S.entfernen = function (obj) { var z = zielVon(obj); if (!z) return false; return B.aendere(z, 'Bildstil entfernen', function (o) { delete o.bildstil; }); };

  /* ---------- Panelteil ---------- */
  function wahl(name, optionen, wert, bei) {
    var s = el('select', { class: 'lw-auswahl', 'aria-label': name });
    optionen.forEach(function (o) { var op = el('option', { value: o[0], text: o[1] }); if (o[0] === wert) op.selected = true; s.appendChild(op); });
    s.addEventListener('change', function () { bei(s.value); });
    return el('label', { class: 'lw-feld' }, [el('span', { text: name }), s]);
  }
  S.panelTeil = function (obj) {
    var z = zielVon(obj); if (!z) return null;
    if (z.fremd) return null;
    var frei = z.art === 'frei', o = frei ? z.rahmen : z.block, n = S.norm(o.bildstil) || {};
    var teile = [el('strong', { class: 'lw-bs-titel', text: 'Bildstil' })];
    teile.push(wahl('Form', [['keine', 'Rechteck'], ['rund', 'Abgerundet'], ['kreis', 'Kreis'], ['bogen', 'Bogen oben']], n.maske || 'keine', function (v) {
      var w = { maske: v === 'keine' ? null : v };
      if (v === 'rund') w.ecken = n.ecken != null ? n.ecken : 4;
      S.setze(o, w, 'Bildform ändern');
    }));
    if (n.maske === 'rund') {
      var ec = el('input', { class: 'lw-eingabe lw-eingabe--zahl', type: 'number', min: '0', max: '20', step: '0.5', value: String(n.ecken != null ? n.ecken : 4), 'aria-label': 'Ecken (mm)', inputmode: 'decimal' });
      ec.addEventListener('change', function () { S.setze(o, { maske: 'rund', ecken: zahl(ec.value, 4, 0, 20) }, 'Eckenradius des Bildes ändern'); });
      teile.push(el('label', { class: 'lw-feld' }, [el('span', { text: 'Ecken (mm)' }), ec]));
    }
    var l = n.linie || null;
    teile.push(wahl('Rahmenlinie', [['0', 'Keine'], ['1', '1 pt'], ['2', '2 pt'], ['3', '3 pt']], l ? String(Math.round(l.breite)) : '0', function (v) {
      var b = +v;
      S.setze(o, { linie: b > 0 ? { breite: b, farbe: l ? l.farbe : BRAUN, stil: l ? l.stil : 'voll' } : null }, 'Rahmenlinie des Bildes ändern');
    }));
    if (l) {
      var fr = el('div', { class: 'lw-farbreihe', role: 'group', 'aria-label': 'Farbe der Rahmenlinie' });
      [BRAUN, SAND].forEach(function (f) {
        fr.appendChild(el('button', { type: 'button', class: 'lw-farbknopf', title: f, 'aria-label': 'Linienfarbe ' + f, 'aria-pressed': l.farbe === f ? 'true' : 'false', style: { background: f },
          on: { click: function () { S.setze(o, { linie: { breite: l.breite, farbe: f, stil: l.stil } }, 'Farbe der Rahmenlinie ändern'); } } }));
      });
      var eigen = el('input', { type: 'color', class: 'lw-rs-eigen', value: l.farbe.toLowerCase(), 'aria-label': 'Linienfarbe: eigene Farbe wählen', title: 'Eigene Farbe' });
      eigen.addEventListener('change', function () { S.setze(o, { linie: { breite: l.breite, farbe: eigen.value.toUpperCase(), stil: l.stil } }, 'Farbe der Rahmenlinie ändern'); });
      fr.appendChild(eigen);
      teile.push(fr);
      teile.push(wahl('Linienart', [['voll', 'Durchgezogen'], ['gestrichelt', 'Gestrichelt'], ['gepunktet', 'Gepunktet']], l.stil, function (v) {
        S.setze(o, { linie: { breite: l.breite, farbe: l.farbe, stil: v } }, 'Linienart des Bildes ändern');
      }));
    }
    function schalter(text, wert, bei) {
      var c = el('input', { type: 'checkbox', class: 'lw-schalter' }); c.checked = !!wert;
      c.addEventListener('change', function () { bei(c.checked); });
      return el('label', { class: 'lw-schalter-zeile' }, [c, text]);
    }
    teile.push(schalter('Weicher Schatten', n.schatten, function (v) { S.setze(o, { schatten: v }, 'Schatten des Bildes ändern'); }));
    if (!frei) {
      var hatText = typeof o.beschriftung === 'string' && o.beschriftung.trim();
      teile.push(schalter('Karte unter dem Bild (gestrichelt, abgerundet)', n.karte, function (v) { S.setze(o, { karte: v }, 'Bildkarte ändern'); }));
      teile.push(schalter('Bildunterschrift fein (kursiv, braun)', n.unterschrift === 'fein', function (v) { S.setze(o, { unterschrift: v ? 'fein' : null }, 'Bildunterschrift-Stil ändern'); }));
      if (!hatText && (n.karte || n.unterschrift)) teile.push(el('p', { class: 'lw-text-leise', text: 'Karte und Unterschrift zeigen sich, sobald das Bild eine Beschriftung hat (Rechtsklick auf das Bild, Beschriftung).' }));
    }
    if (n.maske === 'kreis') teile.push(el('p', { class: 'lw-text-leise', text: 'Ein Kreis entsteht bei quadratischem Bild (zuvor zuschneiden), sonst eine Ellipse.' }));
    if (Object.keys(n).length) teile.push(ui.knopf('Bildstil entfernen', 'ghost', function () { S.entfernen(o); }));
    return el('div', { class: 'lw-bs-panel lw-rs-panel', data: { bildstil: 'panel' } }, teile);
  };
})();
