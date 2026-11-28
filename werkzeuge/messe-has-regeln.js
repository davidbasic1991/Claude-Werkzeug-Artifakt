/* E-messung.js: misst, was jede :has()-Regel an Stil-/Layout-Arbeit je Texteingabe kostet.
   In die Konsole des geöffneten Lernwerkzeugs (Editor, Dokument offen, Modus «Bearbeiten») einfügen.
   Das Skript läuft vollständig synchron (kein await): so laufen die MutationObserver der App (10c, 33) erst nach dem Ende, nicht mitten in der Messung.
   Es speichert nichts: LW.aendern wird nur während des Laufs durch einen Zähler ersetzt (blockiert, ruft nie das Original) und im finally zurückgesetzt.
   Der Text wird am Ende wieder auf den Ausgangswert gesetzt; es gibt kein 'input'-Ereignis, also bleibt schmutzig{} in 10-editor.js leer und syncAusDom macht nichts. */
(function () {
  'use strict';
  var N = 20, WARM = 5;
  var log = function () { console.log.apply(console, ['[E-messung]'].concat([].slice.call(arguments))); };

  /* ---------- Schutz gegen Speichern ---------- */
  var LWo = window.LW, origAendern = LWo && LWo.aendern, aufrufe = 0;
  var docVor = LWo && LWo.zustand && LWo.zustand.doc, geaendertVor = docVor && docVor.geaendert;
  if (!LWo || !docVor) { log('Abbruch: LW oder Dokument nicht gefunden. Erst ein Dokument im Editor öffnen.'); return; }

  /* ---------- Ziel: ein Absatz im sichtbaren Rahmen ---------- */
  function ersterText(p) {
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (n.data && n.data.trim()) return n;
    return null;
  }
  var kand = [].slice.call(document.querySelectorAll('#lw-seiten .lw-seite .lw-rahmen:not(.lw-master) p'));
  var ziel = null, tn = null;
  for (var i = 0; i < kand.length && !ziel; i++) {
    var r = kand[i].getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight && r.width > 0 && (tn = ersterText(kand[i]))) ziel = kand[i];
  }
  if (!ziel) for (i = 0; i < kand.length && !ziel; i++) if ((tn = ersterText(kand[i]))) ziel = kand[i];
  if (!ziel) { log('Abbruch: kein Absatz mit Text gefunden.'); return; }
  var orig = tn.data, attrVorhanden = ziel.hasAttribute('data-lw-messung');
  var seitenZahl = document.querySelectorAll('#lw-seiten .lw-seite').length;

  /* ---------- :has()-Regeln im CSSOM finden ---------- */
  var gefunden = [];   // {parent, index, text, selektor, blatt}
  function sammle(liste, eltern, blatt) {
    for (var k = 0; k < liste.length; k++) {
      var rl = liste[k];
      if (rl.cssRules && rl.type !== 1) { sammle(rl.cssRules, rl, blatt); continue; }   // @media, @layer, @supports
      if (rl.selectorText && rl.selectorText.indexOf(':has(') >= 0) gefunden.push({ parent: eltern, index: k, text: rl.cssText, selektor: rl.selectorText, blatt: blatt });
    }
  }
  [].slice.call(document.styleSheets).forEach(function (b) {
    try { sammle(b.cssRules, b, b); } catch (e) { log('Blatt nicht lesbar (übersprungen):', b.href || '(inline)'); }
  });
  /* Gruppen: Regeln des dynamischen Blatts #lw-wl-abstand (58-werkzeugleiste.js) zusammen, alle anderen einzeln */
  var gruppen = [], dyn = null;
  gefunden.forEach(function (g) {
    var inDyn = g.blatt.ownerNode && g.blatt.ownerNode.id === 'lw-wl-abstand';
    if (inDyn) { if (!dyn) { dyn = { name: '58-werkzeugleiste.js :has(+ [data-block=…]) (alle)', regeln: [] }; gruppen.push(dyn); } dyn.regeln.push(g); }
    else gruppen.push({ name: g.selektor.length > 90 ? g.selektor.slice(0, 87) + '…' : g.selektor, regeln: [g] });
  });
  /* gleicher Selektor in mehreren Blättern/mehrfach: eindeutige Namen */
  var gesehen = {};
  gruppen.forEach(function (g) { gesehen[g.name] = (gesehen[g.name] || 0) + 1; if (gesehen[g.name] > 1) g.name += ' #' + gesehen[g.name]; });

  /* ---------- Messung ---------- */
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function misse(modus) {   // modus: 'text' (Textknoten), 'attr' (Attributwechsel am Absatz)
    var zeiten = [], stilnur = [], j;
    for (j = -WARM; j < N; j++) {
      if (modus === 'text') tn.data = orig + (j % 2 ? '' : '.');
      else if (j % 2) ziel.setAttribute('data-lw-messung', '1'); else ziel.removeAttribute('data-lw-messung');
      var t0 = performance.now(); void document.body.offsetWidth; var t1 = performance.now();
      if (j >= 0) zeiten.push(t1 - t0);
    }
    for (j = -WARM; j < N; j++) {   // nur Stil: getComputedStyle erzwingt Stilberechnung, noch kein Layout
      if (modus === 'text') tn.data = orig + (j % 2 ? '' : '.');
      else if (j % 2) ziel.setAttribute('data-lw-messung', '1'); else ziel.removeAttribute('data-lw-messung');
      var s0 = performance.now(); void getComputedStyle(ziel).color; var s1 = performance.now();
      if (j >= 0) stilnur.push(s1 - s0);
    }
    return { layout: median(zeiten), stil: median(stilnur) };
  }
  function messeBeide() { var a = misse('text'), b = misse('attr'); return { textGes: a.layout, textStil: a.stil, attrGes: b.layout, attrStil: b.stil }; }
  function spuele() { void document.body.offsetWidth; void getComputedStyle(document.documentElement).display; }

  var zeilen = [], rest = [];
  try {
    LWo.aendern = function () { aufrufe++; return false; };   // Sperre: kein Speichern, kein Verlaufsschritt
    spuele();
    var basis = messeBeide();
    zeilen.push(['(Ausgangszustand)', basis]);
    gruppen.forEach(function (g) {
      /* entfernen: von hinten nach vorn, damit Indizes gleicher Eltern stimmen */
      var sortiert = g.regeln.slice().sort(function (a, b) { return b.index - a.index; }), entfernt = [];
      try {
        sortiert.forEach(function (x) { x.parent.deleteRule(x.index); entfernt.push(x); });
        spuele();
        var m = messeBeide();
        zeilen.push([g.name + (g.regeln.length > 1 ? '  (' + g.regeln.length + ' Regeln)' : ''), m]);
      } finally {
        /* wieder einsetzen: von vorn nach hinten an den alten Index */
        entfernt.sort(function (a, b) { return a.index - b.index; }).forEach(function (x) { x.parent.insertRule(x.text, x.index); });
        spuele();
      }
    });
    /* Kontrolle: Ausgangszustand nochmals = Rauschen */
    var nochmal = messeBeide();
    zeilen.push(['(Ausgangszustand nochmals = Rauschen)', nochmal]);
    /* Alle zusammen deaktiviert */
    var alle = gefunden.slice().sort(function (a, b) { return b.index - a.index; }), weg = [];
    try {
      /* je Elternblatt von hinten nach vorn */
      alle.forEach(function (x) { x.parent.deleteRule(x.index); weg.push(x); });
      spuele();
      zeilen.push(['ALLE :has()-Regeln zusammen weg (' + gefunden.length + ')', messeBeide()]);
    } finally {
      weg.sort(function (a, b) { return a.index - b.index; }).forEach(function (x) { x.parent.insertRule(x.text, x.index); });
      spuele();
    }
  } finally {
    LWo.aendern = origAendern;
    tn.data = orig;
    if (attrVorhanden) ziel.setAttribute('data-lw-messung', '1'); else ziel.removeAttribute('data-lw-messung');
  }

  /* ---------- Prüfung: alles wieder da? ---------- */
  var nachher = 0;
  [].slice.call(document.styleSheets).forEach(function (b) { try { (function z(l) { for (var k = 0; k < l.length; k++) { var rl = l[k]; if (rl.cssRules && rl.type !== 1) z(rl.cssRules); else if (rl.selectorText && rl.selectorText.indexOf(':has(') >= 0) nachher++; } })(b.cssRules); } catch (e) { /* egal */ } });
  var ok = {
    hasRegelnVorher: gefunden.length, hasRegelnNachher: nachher,
    textWiederHergestellt: tn.data === orig,
    aendernZurueck: LWo.aendern === origAendern,
    aendernAufrufeBlockiert: aufrufe,
    docGeaendertUnveraendert: LWo.zustand.doc === docVor && docVor.geaendert === geaendertVor
  };

  /* ---------- Ausgabe ---------- */
  var b0 = zeilen[0][1], f = function (x) { return Math.round(x * 100) / 100; };
  var tabelle = zeilen.map(function (z) {
    var m = z[1];
    return {
      Regel: z[0],
      'Text: Stil+Layout ms': f(m.textGes), 'Δ ms': f(m.textGes - b0.textGes),
      'Text: nur Stil ms': f(m.textStil), 'Δ Stil': f(m.textStil - b0.textStil),
      'Attribut: Stil+Layout ms': f(m.attrGes), 'Δ ms ': f(m.attrGes - b0.attrGes),
      'Attribut: nur Stil ms': f(m.attrStil), 'Δ Stil ': f(m.attrStil - b0.attrStil)
    };
  });
  console.log('[E-messung] Seiten im DOM: ' + seitenZahl + ' | Zielabsatz: ' + (ziel.closest('.lw-seite') || {}).id + ' | ' + N + ' Wiederholungen, Median, ' + WARM + ' Vorlauf. Δ = Wert minus Ausgangszustand (negativ = Regel kostet).');
  console.table(tabelle);
  console.log('[E-messung] Rauschen = Unterschied der zwei Ausgangszeilen. Nur Δ deutlich darüber zählt.');
  console.log('[E-messung] Wiederherstellung:', JSON.stringify(ok));
  window.__eMessung = { tabelle: tabelle, pruefung: ok };
  return ok;
})();
