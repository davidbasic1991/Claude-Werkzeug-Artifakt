/* == 07b-abschnitte.js: Abschnitte als Marke im Text (K-13a) ==
   LW.abschnitte(doc) -> [{ nr, vonSeite, bisSeite, angaben }] (Seiten-Indizes, nr ab 0).
   Ein Abschnitt beginnt
   - im Flussdokument (Hauptstory, doc.fluss 'an') bei einem Absatz mit block.abschnitt (Objekt mit Angaben, {} = nur Zählung);
     die Marke wirkt wie «Seitenumbruch davor» (10d-fluss.js LW.umbruch), der Absatz steht also immer oben auf einer Seite;
   - sonst bei einer Seite mit seite.abschnitt === true (setzt der Seriendruck je Kopie, 37-serie.js).
   Je Abschnitt zählen Seiten, Fussnoten und Abbildungen neu (07-dossier.js D.index). Angaben: kopf, fuss (Zeilen wie doc.kopfzeile, fehlt = erbt vom vorigen Abschnitt; K-13b), Ränder folgen mit K-13c. imText: Marke im Text (änderbar). */
(function () {
  'use strict';
  var LW = window.LW;
  function hauptRahmen(s) { return (s.rahmen || []).filter(function (r) { return r.rolle === 'haupt'; })[0] || null; }
  /* Beginnt auf Seite s ein Abschnitt? Liefert die Angaben ({} ohne eigene) oder null */
  function beginn(doc, s, si) {
    if (si === 0) return null;
    if (s.abschnitt === true) return {};
    var h = hauptRahmen(s);
    if (!h || !h.story || !doc.stories || !doc.stories[h.story]) return null;
    var bl = h.bloecke, b = bl && bl[0];
    return b && b.abschnitt && typeof b.abschnitt === 'object' ? b.abschnitt : null;
  }
  function imText(s) { return s.abschnitt !== true; }
  LW.abschnitte = function (doc) {
    var aus = [];
    if (!doc || !doc.seiten || !doc.seiten.length) return aus;
    var akt = { nr: 0, vonSeite: 0, bisSeite: 0, angaben: {}, imText: false };
    doc.seiten.forEach(function (s, si) {
      var a = beginn(doc, s, si);
      if (a) { akt.bisSeite = si - 1; aus.push(akt); akt = { nr: akt.nr + 1, vonSeite: si, bisSeite: si, angaben: a, imText: imText(s) }; }
    });
    akt.bisSeite = doc.seiten.length - 1; aus.push(akt);
    return aus;
  };
  /* K-13b: Angaben eines Abschnitts, die sich ändern lassen (nur Abschnitte ab 2 mit Marke im Text; der Abschnitt 1 hat keine Marke, seine Angaben
     stehen im Dokument; Seriendruck-Abschnitte nicht). Das Ergebnis ist das Objekt block.abschnitt: nur innerhalb von LW.aendern beschreiben. */
  LW.abschnittAngaben = function (doc, nr) {
    var a = LW.abschnitte(doc)[nr];
    return a && nr > 0 && a.imText ? a.angaben : null;
  };
  /* Nummer des Abschnitts je Seite: [0, 0, 1, …] */
  LW.abschnittJeSeite = function (doc) {
    var m = [];
    LW.abschnitte(doc).forEach(function (a) { for (var i = a.vonSeite; i <= a.bisSeite; i++) m[i] = a.nr; });
    return m;
  };

  /* ---------- Befehl: Abschnittsumbruch davor (Absatz mit der Schreibmarke beginnt einen neuen Abschnitt) ---------- */
  function absatzId() {
    var E = LW.editor, a = E && E.auswahl ? E.auswahl() : null;
    return a && a.blockIds && a.blockIds.length ? a.blockIds[0] : null;
  }
  function grund() {
    var doc = LW.zustand.doc;
    if (!doc) return 'Öffne zuerst ein Dokument.';
    if (LW.zustand.modus !== 'bearbeiten' || LW.gesperrt()) return LW.gesperrt() || 'Nur im Modus «Bearbeiten» möglich.';
    if (doc.art !== 'dokument') return 'Abschnitte gibt es nur in Dokumenten.';
    if (doc.fluss !== 'an') return 'Abschnitte im Text gibt es im Textfluss. Schalte zuerst den Textfluss ein.';
    var id = absatzId(), f = id && LW.block(id);
    if (!f || !f.block || f.block.typ !== 'absatz') return 'Setze zuerst die Schreibmarke in einen Absatz.';
    if (!f.rahmen || !f.rahmen.story || !LW.story.hauptstory(doc) || f.rahmen.story !== LW.story.hauptstory(doc).id) return 'Abschnitte gibt es nur im Haupttext.';
    return true;
  }
  LW.befehl('absatz.abschnitt', { titel: 'Abschnittsumbruch davor', aktiv: grund, ausfuehren: function () {
    var g = grund(); if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; }
    LW.editor.syncAusDom();
    var id = absatzId(), b = LW.block(id).block, an = !b.abschnitt;
    return LW.aendern(an ? 'Abschnittsumbruch davor' : 'Abschnittsumbruch entfernen', function () {
      var x = LW.block(id).block;
      if (an) x.abschnitt = {}; else delete x.abschnitt;
    }) !== false;
  } });
  if (LW.editor && LW.editor.kontext) LW.editor.kontext(function (a) {
    var doc = LW.zustand.doc, id = a && a.blockIds && a.blockIds.length ? a.blockIds[0] : null, f = id && LW.block(id);
    if (!doc || doc.fluss !== 'an' || !f || !f.block || f.block.typ !== 'absatz' || !f.rahmen || !f.rahmen.story) return [];
    return [{ text: f.block.abschnitt ? 'Abschnittsumbruch entfernen' : 'Abschnittsumbruch davor', aktion: function () { LW.fuehreAus('absatz.abschnitt'); } }];
  });
})();
