/* == 09-feld.js: Blocktyp «feld» (Ausfüllfeld für Lernende): nur Darstellung. Bedienung: 36-felder.js, PDF-Formular: 40-export-pdf.js. Besitzer: Leitung ==
   Block = { id, typ: 'feld', art: 'text' | 'mehrzeilig' | 'ankreuz', name (eindeutig im Dokument, Feldname im PDF), beschriftung (reiner Text),
             zeilen (nur mehrzeilig, 2..12), pflicht: false }
   DOM-Vertrag: <div class="lw-feld" data-art data-vorlage="standard"><span class="lw-feld-text">Beschriftung</span><span class="lw-feld-flaeche"></span></div>
   (bei «ankreuz» steht die Fläche vor dem Text). Die Fläche ist der Ort des Formularfelds im PDF. */
(function () {
  'use strict';
  var LW = window.LW;
  LW.FELDARTEN = { text: 'Textfeld (eine Zeile)', mehrzeilig: 'Textfeld (mehrere Zeilen)', ankreuz: 'Ankreuzfeld' };
  LW.neuesFeld = function (art, beschriftung, doc) {
    art = LW.FELDARTEN[art] ? art : 'text';
    return { id: LW.neueId('b'), typ: 'feld', art: art, name: LW.feldName(doc || LW.zustand.doc, beschriftung || art), beschriftung: beschriftung || '', zeilen: art === 'mehrzeilig' ? 3 : 1, pflicht: false };
  };
  /* Eindeutiger, PDF-tauglicher Feldname (nur a-z, 0-9, _) */
  LW.feldName = function (doc, wunsch, ausserBlockId) {
    var basis = String(wunsch || 'feld').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 30) || 'feld';
    var belegt = {};
    ((doc && doc.seiten) || []).forEach(function (s) { s.rahmen.forEach(function (r) { (r.bloecke || []).forEach(function (b) { if (b.typ === 'feld' && b.id !== ausserBlockId) belegt[b.name] = 1; }); }); });
    if (!belegt[basis]) return basis;
    var n = 2; while (belegt[basis + '_' + n]) n += 1;
    return basis + '_' + n;
  };
  LW.blocktyp('feld', {
    name: 'Ausfüllfeld',
    zeichne: function (block) {
      var d = document.createElement('div');
      d.className = 'lw-feld';
      var art = LW.FELDARTEN[block.art] ? block.art : 'text';
      d.setAttribute('data-art', art); d.setAttribute('data-vorlage', 'standard');
      d.setAttribute('data-feldname', block.name || '');
      var t = document.createElement('span'); t.className = 'lw-feld-text'; t.textContent = block.beschriftung || '';
      var f = document.createElement('span'); f.className = 'lw-feld-flaeche';
      if (art === 'mehrzeilig') f.style.height = (Math.max(2, Math.min(12, +block.zeilen || 3)) * 7) + 'mm';
      if (art === 'ankreuz') { d.appendChild(f); d.appendChild(t); } else { d.appendChild(t); d.appendChild(f); }
      if (!block.beschriftung) d.setAttribute('data-ohne-text', 'true');
      return d;
    },
    text: function (block) { return block.beschriftung || ''; }
  });
})();
