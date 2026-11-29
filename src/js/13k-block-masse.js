/* == 13k-block-masse.js: Tabelle, Kasten und Lernpfad-Baustein im Text skalieren (Auftrag David 29.11.2026). ==
   Freiwilliges Feld am Block: masse = { b, h } in mm (Vertrag mit Opus B für den Word-Export, siehe STAND.md).
   - b: Breite, höchstens die Spaltenbreite, mindestens 30 mm; der Block steht links wie bisher.
   - h: Mindesthöhe; der Inhalt wird nie abgeschnitten. Tabelle: die Höhe verteilt der Browser gleichmässig auf die Zeilen.
   - Fehlt masse, bleibt alles wie bisher. orig = Grösse vor der ersten Änderung (für % und «Auf Originalgrösse zurücksetzen»;
     zurück auf das Original heisst: masse und orig fallen weg, der Block hat wieder seine natürliche Grösse).
   Bedienung wie bei den anderen Objekten: acht Griffe (Tabelle und Lernpfad-Baustein, wenn die Schreibmarke darin steht oder sie als Ganzes gewählt sind; Kasten, wenn er als Ganzes
   gewählt ist), Ecke frei (mit Umschalt oder «Seitenverhältnis sperren» fest), Seite nur eine Richtung, ⌥ doppelt (von der Mitte),
   Esc bricht ab, ein Rückgängig-Schritt, Mass-Schild (13j-mass-schild.js), Felder unter Eigenschaften (17-panel.js).
   LW.blockMasse = { wende(el, block), passt(block), quelle(block), setze(blockId, b, h, titel) }. */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, el = LW.ui.el;
  var TYPEN = { tabelle: 1, kasten: 1, lp: 1 };
  var GRIFFE = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
  var MIN_B = 30, MIN_H = 5;

  function passt(block) { return !!(block && TYPEN[block.typ]); }
  function rund(x) { return Math.round(x * 10) / 10; }

  /* ---------- Anzeige: aus 10-editor.js zeichneBlock ---------- */
  function wende(e, block) {
    if (!e || !passt(block)) return e;
    var m = block.masse;
    if (!m || typeof m !== 'object') return e;
    e.setAttribute('data-masse', '');
    if (block.typ !== 'tabelle') e.style.boxSizing = 'border-box';   // Breite und Höhe inklusive Innenabstand
    if (m.b > 0) { e.style.width = m.b + 'mm'; e.style.maxWidth = '100%'; }
    if (m.h > 0) {
      if (block.typ === 'tabelle') e.style.height = m.h + 'mm';   // Tabellenhöhe wirkt als Mindesthöhe, verteilt auf die Zeilen
      else e.style.minHeight = m.h + 'mm';
    }
    return e;
  }

  /* ---------- Hilfen: Element, Seite, Masse in mm ---------- */
  function blockEl(id) { return document.querySelector('#lw-seiten .lw-seite [data-block="' + id + '"]'); }
  function seiteVon(e) { return e ? e.closest('.lw-seite') : null; }
  function pxProMm(sEl) { var d = LW.zustand.doc; return d && d.format && d.format.b ? sEl.getBoundingClientRect().width / d.format.b : 0; }
  function spalteMm(e, pp) {   // Innenbreite des Textrahmens (die Spalte), in mm
    var r = e.closest('.lw-rahmen'); if (!r || !pp) return 0;
    var cs = getComputedStyle(r), w = r.getBoundingClientRect().width - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    return w / pp;
  }
  function gedreht(e) {   // Block in einem gedrehten Textrahmen: keine Griffe, keine Masse (die Lage wäre schräg)
    var r = e && e.closest ? e.closest('.lw-rahmen') : null;
    return !!(r && /rotate\(\s*-?[1-9]|rotate\(\s*-?0\.\d*[1-9]/.test(r.style.transform || ''));
  }
  function masseVon(e, pp) { var r = e.getBoundingClientRect(); return { b: r.width / pp, h: r.height / pp }; }
  function natuerlich(e, pp) {   // Grösse ohne masse (für das Original und die kleinste Höhe)
    var w = e.style.width, mw = e.style.maxWidth, h = e.style.height, mh = e.style.minHeight;
    e.style.width = ''; e.style.maxWidth = ''; e.style.height = ''; e.style.minHeight = '';
    var m = masseVon(e, pp);
    e.style.width = w; e.style.maxWidth = mw; e.style.height = h; e.style.minHeight = mh;
    return m;
  }
  function hoeheFuer(e, pp, b) {   // kleinste Höhe des Inhalts bei Breite b (mm)
    var w = e.style.width, h = e.style.height, mh = e.style.minHeight;
    e.style.width = b + 'mm'; e.style.height = ''; e.style.minHeight = '';
    var r = e.getBoundingClientRect().height / pp;
    e.style.width = w; e.style.height = h; e.style.minHeight = mh;
    return r;
  }

  /* ---------- Ändern: EIN Rückgängig-Schritt ---------- */
  function setze(blockId, b, h, titel) {
    var f = LW.block(blockId); if (!f || !passt(f.block)) return false;
    if (LW.objekte && LW.objekte.grund) { var g = LW.objekte.grund(); if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; } }
    var e = blockEl(blockId), sEl = seiteVon(e), pp = sEl ? pxProMm(sEl) : 0;
    var nat = e && pp ? natuerlich(e, pp) : null, maxB = e && pp ? spalteMm(e, pp) : 0;
    b = +b; h = +h; if (!(b > 0) || !(h > 0) || !isFinite(b) || !isFinite(h)) return false;
    if (e && gedreht(e)) return false;
    if (maxB > 0) b = Math.min(b, maxB);
    b = rund(Math.max(MIN_B, b));
    if (e && pp) h = Math.max(h, hoeheFuer(e, pp, b));   // nie kleiner als der Inhalt: Modell = Anzeige (auch für den Word-Export)
    h = rund(Math.max(MIN_H, Math.min(3000, h)));
    var orig = f.block.orig || (nat ? { b: rund(nat.b), h: rund(nat.h) } : null);
    var origB = orig ? (maxB > 0 ? Math.min(orig.b, maxB) : orig.b) : 0;   // Original in einer schmaleren Spalte: auf die Spalte gekappt
    var zurOrig = orig && Math.abs(b - rund(origB)) < 0.15 && (Math.abs(h - orig.h) < 0.15 || (e && pp && h <= hoeheFuer(e, pp, b) + 0.15));
    var sid = f.seite.id, typ = f.block.typ;
    var ok = LW.aendern(titel || 'Grösse ändern', function (doc) {
      var ziel = null;
      doc.seiten.forEach(function (s) { (s.rahmen || []).forEach(function (r) { LW.rahmenBloecke(r, doc).forEach(function (x) { if (x && x.id === blockId) ziel = x; }); }); });
      if (!ziel) throw new Error('Diesen Inhalt gibt es nicht mehr.');
      if (zurOrig) { delete ziel.masse; delete ziel.orig; return; }
      if (!ziel.orig && orig) ziel.orig = { b: orig.b, h: orig.h };
      ziel.masse = { b: b, h: h };
    }, { seiten: [sid] });
    if (ok) nachher(blockId, typ);
    return ok;
  }
  /* Nach einer Änderung bleibt der Block gewählt: Schreibmarke (Tabelle, Baustein) stellt der Editor wieder her; ist sie weg, wird der Block
     als Ganzes gewählt (Kasten immer, Baustein wenn nötig), damit man gleich weiterziehen oder tippen kann. Bausteine zeichnen teils nachträglich. */
  function nachher(blockId, typ) {
    function pruef() { if (gewaehltesId() !== blockId && typ !== 'tabelle') waehleGanz(blockId); }
    pruef(); setTimeout(pruef, 80);
  }
  /* Der Block bleibt als Ganzes gewählt (wie 59-lp-einfuegen.js waehle), damit gleich weitergezogen oder getippt werden kann */
  function waehleGanz(blockId) {
    var e = blockEl(blockId); if (!e || !e.parentNode) return;
    var rEl = e.parentNode; if (rEl.focus) rEl.focus({ preventScroll: true });
    var i = Array.prototype.indexOf.call(rEl.childNodes, e), r = document.createRange();
    r.setStart(rEl, i); r.setEnd(rEl, i + 1);
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    plane();
  }
  function sperre(blockId, an) {
    var f = LW.block(blockId); if (!f) return false;
    var ok = LW.aendern(an ? 'Seitenverhältnis sperren' : 'Seitenverhältnis freigeben', function (doc) {
      doc.seiten.forEach(function (s) { (s.rahmen || []).forEach(function (r) { LW.rahmenBloecke(r, doc).forEach(function (x) { if (x && x.id === blockId) { if (an) x.sperreV = true; else delete x.sperreV; } }); }); });
    }, { seiten: [f.seite.id] });
    if (ok) nachher(blockId, f.block.typ);
    return ok;
  }
  /* Quelle für den Panelteil «Grösse» (13j-mass-schild.js) */
  function quelle(block) {
    var e = blockEl(block.id), sEl = seiteVon(e), pp = sEl ? pxProMm(sEl) : 0;
    if (!e || !pp || gedreht(e)) return null;
    var j = masseVon(e, pp), nat = natuerlich(e, pp);
    return {
      id: block.id, b: rund(j.b), h: rund(j.h), orig: block.orig || { b: rund(nat.b), h: rund(nat.h) }, sperreV: block.sperreV, immerFest: false,
      setze: function (b, h, titel) { return setze(block.id, b, h, titel); },
      sperre: function (an) { return sperre(block.id, an); }
    };
  }

  /* ---------- Griffe ---------- */
  var gr = null;    // { id, el, sEl }
  var zug = null;
  function gewaehltesId() {
    if (LW.zustand.ansicht !== 'editor' || LW.zustand.modus !== 'bearbeiten') return null;
    if (LW.objekte && LW.objekte.gewaehlteRahmen && LW.objekte.gewaehlteRahmen().length) return null;
    if (LW.objekte && LW.objekte.grund && LW.objekte.grund() !== true) return null;
    var fid = E.festGewaehlt ? E.festGewaehlt() : null, f = fid ? LW.block(fid) : null;
    if (f && passt(f.block) && f.block.typ !== 'tabelle') return fid;
    var sel = window.getSelection(); if (!sel || !sel.rangeCount) return null;
    var n = sel.anchorNode; if (n && n.nodeType !== 1) n = n.parentNode;
    var t = n && n.closest ? n.closest('#lw-seiten table.lw-tabelle[data-block], #lw-seiten .lw-b[data-typ="lp"][data-block]') : null;
    if (!t) return null;
    var ft = LW.block(t.getAttribute('data-block'));
    return ft && passt(ft.block) ? ft.block.id : null;
  }
  function raeume() { if (zug) return; if (gr && gr.el.parentNode) gr.el.remove(); gr = null; }
  function lage(e, sEl, pp) {
    var s = sEl.getBoundingClientRect(), r = e.getBoundingClientRect();
    return { x: (r.left - s.left) / pp, y: (r.top - s.top) / pp, b: r.width / pp, h: r.height / pp };
  }
  function setzeLage(l) { var st = gr.el.style; st.left = l.x + 'mm'; st.top = l.y + 'mm'; st.width = l.b + 'mm'; st.height = l.h + 'mm'; }
  function aktualisiere() {
    if (zug) return;
    var id = gewaehltesId(), e = id ? blockEl(id) : null, sEl = seiteVon(e), pp = sEl ? pxProMm(sEl) : 0;
    if (!e || !pp || gedreht(e)) { raeume(); return; }
    if (!gr || gr.id !== id || gr.sEl !== sEl || !gr.el.parentNode) {
      raeume();
      var box = el('div', { class: 'lw-blockgriffe lw-beigabe', contenteditable: 'false', 'aria-hidden': 'true', data: { block: id } });
      GRIFFE.forEach(function (g) { box.appendChild(el('span', { class: 'lw-blockgriff', data: { griff: g }, 'aria-hidden': 'true' })); });
      box.addEventListener('mousedown', mausAb);
      sEl.appendChild(box);
      gr = { id: id, el: box, sEl: sEl };
    }
    setzeLage(lage(e, sEl, pp));
  }
  var uhr = 0;
  function plane() { clearTimeout(uhr); uhr = setTimeout(aktualisiere, 30); }

  function rechne(z, dx, dy, umschalt, alt) {
    var g = z.griff, f = alt ? 2 : 1, sx = g.indexOf('e') >= 0 ? 1 : g.indexOf('w') >= 0 ? -1 : 0, sy = g.indexOf('s') >= 0 ? 1 : g.indexOf('n') >= 0 ? -1 : 0;
    var b = z.b0, h = z.h0;
    if (sx) b = z.b0 + sx * dx * f;
    if (sy) h = z.h0 + sy * dy * f;
    var fest = sx && sy && (umschalt || z.block.sperreV === true);
    if (fest) {   // Faktor begrenzen (Spalte, Mindestbreite), dann b und h daraus: das Verhältnis bleibt auch am Rand
      var s = Math.max(b / z.b0, h / z.h0);
      s = Math.max(MIN_B / z.b0, Math.min(z.maxB / z.b0, s));
      b = z.b0 * s; h = z.h0 * s;
    }
    b = Math.min(z.maxB, Math.max(MIN_B, b));
    var hMin = z.hBei(b);
    h = Math.max(hMin, MIN_H, h);   // nie kleiner als der Inhalt (dann geht die Höhe vor dem Verhältnis)
    return { b: rund(b), h: rund(h) };
  }
  function mausAb(ev) {
    var g = ev.target.closest ? ev.target.closest('.lw-blockgriff') : null;
    if (!g || ev.button !== 0 || !gr || zug) return;
    ev.preventDefault(); ev.stopPropagation();
    var f = LW.block(gr.id), e = blockEl(gr.id), sEl = gr.sEl, pp = pxProMm(sEl); if (!f || !e || !pp) return;
    var j = masseVon(e, pp), cache = {};
    zug = { id: gr.id, griff: g.getAttribute('data-griff'), block: f.block, e: e, pp: pp, sEl: sEl, b0: j.b, h0: j.h, maxB: Math.max(MIN_B, spalteMm(e, pp)),
      x0: ev.clientX, y0: ev.clientY, stil0: e.getAttribute('style'), jetzt: null, orig: f.block.orig || (function () { var n = natuerlich(e, pp); return { b: n.b, h: n.h }; })(),
      hBei: function (b) { var k = Math.round(b * 10); if (!(k in cache)) cache[k] = hoeheFuer(e, pp, b); return cache[k]; } };
    document.body.classList.add('lw-blockgriff-zieht');
    document.addEventListener('mousemove', bewegt, true);
    document.addEventListener('mouseup', los, true);
    document.addEventListener('keydown', taste, true);
  }
  function vorschau(z, m) {
    z.e.style.width = m.b + 'mm'; z.e.style.maxWidth = '100%';
    if (z.block.typ === 'tabelle') z.e.style.height = m.h + 'mm'; else { z.e.style.minHeight = m.h + 'mm'; z.e.style.boxSizing = 'border-box'; }
    setzeLage(lage(z.e, z.sEl, z.pp));
  }
  function bewegt(ev) {
    var z = zug; if (!z) return;
    ev.preventDefault();
    var m = rechne(z, (ev.clientX - z.x0) / z.pp, (ev.clientY - z.y0) / z.pp, ev.shiftKey, ev.altKey);
    z.jetzt = m; vorschau(z, m);
    if (LW.massSchild) LW.massSchild.zeige(ev.clientX, ev.clientY, m, z.orig);
    LW.melde('objekt-masse', { blockId: z.id, b: m.b, h: m.h, zieht: true });
  }
  function ende() {
    document.removeEventListener('mousemove', bewegt, true);
    document.removeEventListener('mouseup', los, true);
    document.removeEventListener('keydown', taste, true);
    document.body.classList.remove('lw-blockgriff-zieht');
    if (LW.massSchild) LW.massSchild.weg();
    var z = zug; zug = null;
    if (z) { if (z.stil0 == null) z.e.removeAttribute('style'); else z.e.setAttribute('style', z.stil0); }
    return z;
  }
  function taste(ev) {
    if (ev.key !== 'Escape' || !zug) return;
    ev.preventDefault(); ev.stopPropagation();
    var z = ende(); LW.melde('objekt-masse', { blockId: z.id, abbruch: true }); aktualisiere();
  }
  function los(ev) {
    if (!zug) return;
    ev.preventDefault();
    var z = ende(), m = z.jetzt;
    LW.melde('objekt-masse', { blockId: z.id, abbruch: true });
    if (!m || (Math.abs(m.b - z.b0) < 0.15 && Math.abs(m.h - z.h0) < 0.15)) { aktualisiere(); return; }
    setze(z.id, m.b, m.h, 'Grösse ändern');
  }

  ['auswahl', 'zoom', 'modus', 'ansicht', 'objekt-auswahl'].forEach(function (n) { LW.an(n, plane); });
  LW.an('doc-geladen', function () { if (zug) ende(); raeume(); });
  LW.an('doc-geaendert', function () { if (zug) { ende(); } raeume(); plane(); });
  document.addEventListener('selectionchange', function () { if (!zug) plane(); });
  window.addEventListener('resize', plane);
  window.addEventListener('blur', function () { if (zug) { var z = ende(); LW.melde('objekt-masse', { blockId: z.id, abbruch: true }); aktualisiere(); } });   // Fensterwechsel mit gedrückter Maus: Zug abbrechen

  LW.blockMasse = { wende: wende, passt: passt, quelle: quelle, setze: setze, TYPEN: TYPEN };
})();
