/* == 09-feld.js: Blocktyp «feld» (Ausfüllfeld für Lernende): nur Darstellung. Bedienung: 36-felder.js, PDF-Formular: 40-export-pdf.js. Besitzer: Leitung ==
   Block = { id, typ: 'feld', art: 'text' | 'mehrzeilig' | 'ankreuz' | 'auswahl', name (eindeutig im Dokument, Feldname im PDF), beschriftung (reiner Text),
             zeilen (nur mehrzeilig, 2..12), pflicht: false }
   Runde 6: art 'auswahl' = Auswahlknopf (Radio). Zusätzlich gruppe (Name der Radiogruppe im PDF: gleiche gruppe = eine Gruppe, es lässt sich nur eines wählen),
   wert (Wert dieser Option, in der Gruppe einmalig) und gewaehlt (true = vorausgewählt). Bei den anderen Arten bleibt block.wert das, was im Werkzeug
   ausgefüllt wurde (97-schutz.js); die Vorgabe für das PDF steht in block.vorgabe (Text; bei Ankreuzfeldern true).
   Bei «auswahl» bleibt wert der Optionswert; angekreuzt: true (höchstens ein Block je gruppe) ist die im Werkzeug gewählte Option (97-schutz.js).
   DOM-Vertrag: <div class="lw-feld" data-art data-vorlage="standard"><span class="lw-feld-text">Beschriftung</span><span class="lw-feld-flaeche"></span></div>
   (bei «ankreuz» steht die Fläche vor dem Text). Die Fläche ist der Ort des Formularfelds im PDF. */
(function () {
  'use strict';
  var LW = window.LW;
  LW.FELDARTEN = { text: 'Textfeld (eine Zeile)', mehrzeilig: 'Textfeld (mehrere Zeilen)', ankreuz: 'Ankreuzfeld', auswahl: 'Auswahlfeld (Radio)',
    linie: 'Schreiblinie', luecke: 'Lückentext (Lücke im Satz)', zahl: 'Zahlenfeld', datum: 'Datumsfeld', liste: 'Auswahlliste (Dropdown)' };
  /* Neue Arten (gleiches Datenformat, Wert immer als Text in block.wert): linie (Linie zum Schreiben), luecke (beschriftung = Text vor der Lücke, nach = Text danach,
     breite = Breite der Lücke in mm), zahl (min, max, nach = Einheit), datum (Wert als JJJJ-MM-TT), liste (optionen = Array von Texten; wert = gewählter Text). */
  var NEUE = { linie: 1, luecke: 1, zahl: 1, datum: 1, liste: 1 };
  LW.FELD_NEUE_ARTEN = NEUE;
  /* nächster freier Optionswert («w1», «w2» …) in einer Radiogruppe */
  LW.feldWertFrei = function (doc, gruppe, ausserBlockId) {
    var belegt = {};
    ((doc && doc.seiten) || []).forEach(function (s) { s.rahmen.forEach(function (r) { (r.bloecke || []).forEach(function (b) {
      if (b.typ === 'feld' && b.art === 'auswahl' && b.gruppe === gruppe && b.id !== ausserBlockId) belegt[b.wert] = 1;
    }); }); });
    var n = 1; while (belegt['w' + n]) n += 1;
    return 'w' + n;
  };
  LW.neuesFeld = function (art, beschriftung, doc) {
    art = LW.FELDARTEN[art] ? art : 'text';
    doc = doc || LW.zustand.doc;
    var f = { id: LW.neueId('b'), typ: 'feld', art: art, name: LW.feldName(doc, beschriftung || art), beschriftung: beschriftung || '', zeilen: art === 'mehrzeilig' ? 3 : 1, pflicht: false };
    if (art === 'auswahl') { f.gruppe = 'auswahl'; f.wert = LW.feldWertFrei(doc, f.gruppe, f.id); }
    if (art === 'liste') f.optionen = ['Option 1', 'Option 2', 'Option 3'];
    if (art === 'luecke') f.breite = 30;
    return f;
  };
  /* Eingabeelement der neuen Arten (nur im Modus «Lernende» oder im Schutz «nur Felder»); schreibt über LW.felder.setzeWert */
  function eingabe(block, art) {
    var e, name = block.beschriftung || LW.FELDARTEN[art], w = typeof block.wert === 'string' ? block.wert : '';
    if (art === 'liste') {
      e = document.createElement('select');
      var o0 = document.createElement('option'); o0.value = ''; o0.textContent = 'Bitte wählen'; e.appendChild(o0);
      var vorhanden = false;
      (Array.isArray(block.optionen) ? block.optionen : []).forEach(function (t) {
        var o = document.createElement('option'); o.value = String(t); o.textContent = String(t); e.appendChild(o); if (String(t) === w) vorhanden = true;
      });
      if (w && !vorhanden) { var o1 = document.createElement('option'); o1.value = w; o1.textContent = w; e.appendChild(o1); }
      e.value = w;
    } else {
      e = document.createElement('input');
      e.type = art === 'zahl' ? 'number' : art === 'datum' ? 'date' : 'text';
      if (art === 'zahl') { e.step = 'any'; if (block.min != null && block.min !== '') e.min = String(block.min); if (block.max != null && block.max !== '') e.max = String(block.max); }
      else if (art !== 'datum') e.maxLength = 500;
      e.value = w;
    }
    e.className = 'lw-feld-eingabe'; e.setAttribute('aria-label', name); e.setAttribute('data-feld-eingabe', block.id);
    if (block.pflicht) e.setAttribute('aria-required', 'true');
    e.addEventListener('change', function () { if (LW.felder && LW.felder.setzeWert) LW.felder.setzeWert(block.id, e.value); });
    return e;
  }
  function ausfuellbar() {
    var d = LW.zustand && LW.zustand.doc;
    if (!d || d.nurLesen) return false;
    return d.schutz ? d.schutz.art === 'felder' : LW.zustand.modus === 'lernende';
  }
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
      if (art === 'auswahl') {
        // rund, Grösse wie das Ankreuzfeld; vorausgewählt: dunkler Punkt (die Regeln der Kern-Formatvorlage kennen nur ankreuz)
        d.setAttribute('data-gruppe', block.gruppe || ''); d.setAttribute('data-wert', block.wert == null ? '' : String(block.wert));
        d.style.alignItems = 'flex-start';
        f.style.flex = '0 0 4.5mm'; f.style.minWidth = '0'; f.style.width = '4.5mm'; f.style.height = '4.5mm'; f.style.marginTop = '0.5mm'; f.style.borderRadius = '50%';
        if (block.gewaehlt === true) { f.style.background = '#6B5548'; f.style.boxShadow = 'inset 0 0 0 0.9mm #FFFFFF'; }
      }
      if (NEUE[art]) {
        if (art === 'luecke') f.style.flex = '0 0 ' + Math.max(8, Math.min(120, +block.breite || 30)) + 'mm';
        if (art === 'liste' || art === 'zahl' || art === 'datum') f.setAttribute('data-leer', typeof block.wert === 'string' && block.wert ? 'nein' : 'ja');
        if (ausfuellbar()) f.appendChild(eingabe(block, art));
      }
      if (art === 'ankreuz' || art === 'auswahl') { d.appendChild(f); d.appendChild(t); } else { d.appendChild(t); d.appendChild(f); }
      if (NEUE[art] && block.nach && (art === 'luecke' || art === 'zahl')) {
        var n = document.createElement('span'); n.className = 'lw-feld-text lw-feld-nach'; n.textContent = block.nach; d.appendChild(n);
      }
      if (!block.beschriftung) d.setAttribute('data-ohne-text', 'true');
      return d;
    },
    text: function (block) { return block.beschriftung || ''; }
  });
})();
