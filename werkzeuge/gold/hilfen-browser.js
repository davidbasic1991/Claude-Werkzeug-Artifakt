/* hilfen-browser.js: Hilfen, die im Werkzeug laufen (per Playwright eingespielt): Projektdatei öffnen, Zeichnung messen.
   Gebraucht von invarianten.js (Selbsttest im Browser, Regel I6) und seitenbilder.js (NK-04). Ändert das Werkzeug nicht. */
(function () {
  'use strict';
  var H = window.GOLDH = {};
  function warte(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* Projektdatei wie «Projektdatei übernehmen» öffnen (34-fassungen.js: pruefeProjekt, medienAblegen, ablage.speichern, oeffne).
     Das Dokument bekommt dabei eine neue Dokument-Id und neue Medien-Ids; Seiten-, Rahmen- und Block-Ids bleiben. */
  H.oeffne = async function (text) {
    var doc = LW.projektPruefen(text);
    await LW.projektMedienAblegen(doc);
    await LW.ablage.speichern(doc);
    var r = await LW.oeffne(doc.id);
    if (!r || !LW.zustand.doc) throw new Error('LW.oeffne lieferte kein Dokument');
    LW.setzeModus('bearbeiten');
    await H.ruhe();
    return LW.zustand.doc;
  };
  /* wartet, bis Zeichnen und «Seite zu voll»-Messung fertig sind */
  H.ruhe = async function () {
    await warte(300);
    await new Promise(function (r) { if (LW.editor.ueberlaufFertig) LW.editor.ueberlaufFertig(r); else r(); });
    await warte(200);
  };
  /* Zeichnung des offenen Dokuments messen (Regel I6): je Seite und Rahmen die Länge des gezeichneten Texts und Höhen. Ferne Seiten
     (lw-fern) werden wie in 10-editor.js (misseSeite) nur für die Messung kurz sichtbar gestellt. */
  H.messeRender = async function () {
    LW.editor.syncAusDom(); await H.ruhe();
    var doc = LW.zustand.doc, out = { seiten: doc.seiten.length, gezeichnet: 0, rahmen: {}, seitenHoehe: {}, zuVoll: [] };
    doc.seiten.forEach(function (s, i) {
      var sEl = LW.editor.seiteEl(s.id); if (!sEl) return;
      out.gezeichnet++;
      var fern = sEl.classList.contains('lw-fern'); if (fern) sEl.classList.add('lw-misst');
      try {
        out.seitenHoehe[s.id] = sEl.offsetHeight;
        s.rahmen.forEach(function (r) {
          var rEl = sEl.querySelector('.lw-rahmen[data-rahmen="' + r.id + '"]');
          out.rahmen[r.id] = rEl ? { t: (rEl.textContent || '').length, h: rEl.clientHeight, sh: rEl.scrollHeight } : null;
        });
        if (sEl.classList.contains('ist-voll')) out.zuVoll.push(i + 1);
      } finally { if (fern) sEl.classList.remove('lw-misst'); }
    });
    return out;
  };
})();
