/* == 10h-dreifachklick.js: Dreifachklick im Text markiert den ganzen Textblock (Entscheid David 29.11.2026). ==
   Bisher markierte der Browser beim Dreifachklick den Absatz. Jetzt: der ganze Text des Rahmens; ist der Rahmen Teil einer
   verketteten Story, der ganze Text der Story (vom ersten bis zum letzten Rahmen, soweit der Browser die Auswahl über
   mehrere Rahmen zulässt; sonst der ganze Rahmen). Hörer auf window in der Capture-Phase (Befund Gesten-Test: Ereignisse
   kommen nicht überall an). == */
(function () {
  'use strict';
  var LW = window.LW;

  function rahmenEl(t) { return t && t.closest ? t.closest('.lw-rahmen[contenteditable="true"][data-rahmen]') : null; }
  function storyRahmenEls(rEl) {
    var doc = LW.zustand && LW.zustand.doc, id = rEl.getAttribute('data-rahmen'), r = null;
    if (!doc || !LW.story) return [rEl];
    (doc.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(function (x) { if (x.id === id) r = x; }); });
    if (!r || !r.story || !LW.story.ist(doc, r)) return [rEl];
    var els = LW.story.rahmenListe(doc, r.story).map(function (w) { return document.querySelector('.lw-rahmen[contenteditable="true"][data-rahmen="' + w.rahmen.id + '"]'); }).filter(Boolean);
    return els.length ? els : [rEl];
  }
  function markiere(els) {
    var sel = window.getSelection(); if (!sel) return false;
    var erst = els[0], letzt = els[els.length - 1], rg = document.createRange();
    rg.setStart(erst, 0); rg.setEnd(letzt, letzt.childNodes.length);
    sel.removeAllRanges(); sel.addRange(rg);
    return true;
  }
  function text(x) { return String(x.textContent || '').replace(/\s+/g, ' ').trim(); }
  function umfasst(els) {
    var t = String(window.getSelection() || '').replace(/\s+/g, ' ').trim(), a = text(els[0]).slice(0, 12), z = text(els[els.length - 1]).slice(-12);
    return t.length >= text(els[0]).length && t.indexOf(a) === 0 && t.slice(-z.length) === z;
  }
  function beiKlick(e) {
    if (e.detail !== 3 || e.button !== 0) return;
    if (!LW.zustand || LW.zustand.ansicht !== 'editor') return;
    var rEl = rahmenEl(e.target); if (!rEl) return;
    var els = storyRahmenEls(rEl);
    markiere(els);
    // Der Browser lässt eine Auswahl über mehrere bearbeitbare Rahmen oft nicht zu (er kürzt sie oder greift daneben).
    // Prüfen: Enthält die Auswahl den Text des ersten und des letzten Rahmens? Sonst den geklickten Rahmen ganz markieren.
    if (els.length > 1 && !umfasst(els)) markiere([rEl]);
    LW.melde && LW.melde('auswahl');
  }
  window.addEventListener('click', beiKlick, true);
  LW.dreifachklick = { markiere: function (rahmenId) {
    var rEl = document.querySelector('.lw-rahmen[contenteditable="true"][data-rahmen="' + rahmenId + '"]'); if (!rEl) return false;
    return markiere(storyRahmenEls(rEl));
  } };
})();
