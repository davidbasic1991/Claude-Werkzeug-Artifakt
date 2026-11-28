/* == 10d-fluss.js: Text fliesst absatzweise durch eine Kette verketteter Rahmen (K-02b). Besitzer: Leitung ==
   Die Wahrheit ist doc.stories[id].bloecke (06b-story.js). Hier steht nur, wie viele Blöcke jeder Rahmen der Kette zeigt
   (F.stand[id].anzahl[rahmenId]). Das ist Bildschirmzustand: nie gespeichert, nie im Rückgängig-Abbild; nach Laden, Rückgängig
   oder jeder Änderung wird neu gemessen.
   Regeln (Stufe 1, ganze Absätze; Zeilen innerhalb eines Absatzes teilt erst K-03):
   - Vom ersten Rahmen an bekommt jeder Rahmen so viele ganze Blöcke, wie unten hineinpassen, mindestens einen
     (sonst liefe ein Absatz, der höher als der Rahmen ist, nie weiter).
   - Was im letzten Rahmen keinen Platz hat, ist Übersatz: Es bleibt im letzten Rahmen, wird dort ausgeblendet (.lw-uebersatz)
     und der Rahmen bekommt unten rechts ein rotes Plus. Der Text geht nie verloren.
   - Vor dem ersten Messen steht alles im ersten Rahmen (wie bis K-02a).
   Gezählt wird mit der Anzahl je Rahmen, nicht mit festen Stellen: Schreibt der Editor einen Rahmen zurück (Setter in 06b-story.js),
   ändert sich nur dessen Anzahl, die Blöcke der anderen Rahmen bleiben, wo sie sind. == */
(function () {
  'use strict';
  var LW = window.LW, F = LW.fluss = {};
  F.stand = {};   // storyId -> { anzahl: { rahmenId: n }, uebersatz: n }

  function storyVon(id, st) {
    if (st) return st;
    var d = LW.zustand && LW.zustand.doc;
    return d && d.stories ? d.stories[id] : null;
  }
  /* Stand anlegen, wie er vor dem ersten Messen gilt: alles im ersten Rahmen */
  function standVon(id, st) {
    var s = F.stand[id];
    if (!s) {
      s = F.stand[id] = { anzahl: {}, uebersatz: 0 };
      if (st.rahmen.length) s.anzahl[st.rahmen[0]] = st.bloecke.length;
    }
    return s;
  }
  /* [von, bis] der Blöcke, die der Rahmen zeigt; null = Rahmen nicht in der Kette oder Story unbekannt.
     Der letzte Rahmen zeigt in der Ansicht zusätzlich den Übersatz (06b-story.js anteil setzt dort bis = Ende). */
  F.teil = function (id, rid, st) {
    st = storyVon(id, st);
    if (!st || st.rahmen.indexOf(rid) < 0) return null;
    var s = standVon(id, st), n = st.bloecke.length, von = 0;
    for (var i = 0; i < st.rahmen.length; i++) {
      var k = st.rahmen[i], a = Math.max(0, s.anzahl[k] || 0);
      if (k === rid) return [Math.min(von, n), Math.min(von + a, n)];
      von += a;
    }
    return null;
  };
  /* Vom Setter (06b-story.js) und von K-02a gerufen: Der Rahmen hat jetzt n Blöcke (falls angegeben); neu verteilen. */
  F.ungueltig = function (id, rid, n) {
    var st = storyVon(id);
    if (st && rid && typeof n === 'number') standVon(id, st).anzahl[rid] = n;
    F.plane([id]);
  };
  F.uebersatz = function (id) { return F.stand[id] ? F.stand[id].uebersatz || 0 : 0; };
  /* Verteilung direkt setzen (Messergebnis; auch für Tests) */
  F.setze = function (id, anzahl, uebersatz) { F.stand[id] = { anzahl: anzahl, uebersatz: uebersatz || 0 }; };
  F.vergiss = function () { F.stand = {}; };

  /* ---------- Messen und Zeichnen (nur im Browser) ---------- */
  function rahmenEl(sEl, rid) { return sEl ? sEl.querySelector('.lw-rahmen[data-rahmen="' + rid + '"]') : null; }
  /* Wie viele Blöcke ab pos passen in den Rahmen? Gemessen in einer unsichtbaren, flachen Kopie des Rahmens auf derselben Seite
     (gleiche Grösse, Innenabstand, Formatvorlagen). Mindestens einer, solange Blöcke übrig sind. */
  function messe(rEl, bloecke, pos, eintraege, kontext) {
    var c = rEl.cloneNode(false);
    ['contenteditable', 'data-rahmen', 'id', 'role', 'aria-multiline', 'tabindex'].forEach(function (a) { c.removeAttribute(a); });
    c.setAttribute('aria-hidden', 'true');
    c.classList.add('lw-fluss-mess');
    rEl.parentNode.appendChild(c);
    var h = c.clientHeight, n = 0;
    try {
      for (var i = pos; i < bloecke.length; i++) {
        var e = LW.editor.zeichneBlock(bloecke[i], eintraege, i, kontext);
        c.appendChild(e);
        if (i > pos && e.offsetTop + e.offsetHeight > h + 1) break;   // gleiche Regel wie «Rest auf neue Seite» (10-editor.js)
        n++;
      }
    } finally { c.remove(); }
    return n;
  }
  function markiere(id, st, liste, sichtbar) {
    var letzt = liste[liste.length - 1], sEl = LW.editor.seiteEl(letzt.seite.id), rEl = rahmenEl(sEl, letzt.rahmen.id);
    var ueber = F.uebersatz(id);
    Array.prototype.forEach.call(document.querySelectorAll('.lw-fluss-plus[data-story="' + id + '"]'), function (p) {
      if (!rEl || p.parentNode !== sEl || !ueber) p.remove();
    });
    if (!rEl) return;
    Array.prototype.forEach.call(rEl.children, function (k, i) { k.classList.toggle('lw-uebersatz', ueber > 0 && i >= sichtbar); });
    if (!ueber) return;
    var plus = sEl.querySelector('.lw-fluss-plus[data-story="' + id + '"]'), r = letzt.rahmen;
    var text = 'Übersatz: ' + (ueber === 1 ? 'Ein Absatz passt' : ueber + ' Absätze passen') + ' nicht mehr in die Kette. Rahmen grösser machen oder einen Rahmen anhängen.';
    if (!plus) {
      plus = LW.ui.el('button', { type: 'button', class: 'lw-fluss-plus', contenteditable: 'false', data: { story: id }, text: '+',
        on: { click: function () { LW.melde('zeige-hinweise'); } } });
      sEl.appendChild(plus);
    }
    plus.style.left = (+r.x + +r.b) + 'mm'; plus.style.top = (+r.y + +r.h) + 'mm';
    plus.title = text; plus.setAttribute('aria-label', text);
  }
  /* Misst die ganze Kette neu und zeichnet die Seiten neu, deren Rahmen jetzt andere Blöcke zeigen. false = jetzt nicht messbar. */
  F.verteile = function (id) {
    var doc = LW.zustand.doc, E = LW.editor, st = doc && doc.stories && doc.stories[id];
    if (!st || !E || !E.zeichneBlock || E.gezeigtesDoc() !== doc) return false;   // gefilterte Sicht (Lernende): nicht messen
    var liste = LW.story.rahmenListe(doc, id);
    if (!liste.length) { delete F.stand[id]; return false; }
    var vorher = liste.map(function (x) { return LW.story.anteil(doc, x.rahmen).map(function (b) { return b.id; }).join(','); });
    var eintraege = st.bloecke.map(function (b) { return { liste: b.typ === 'absatz' ? b.liste : null }; });
    var kontext = { doc: doc, bearbeitbar: false }, n = st.bloecke.length, pos = 0, anzahl = {}, sichtbar = 0, gemessen = [];
    try {
      for (var i = 0; i < liste.length; i++) {
        var x = liste[i], sEl = E.seiteEl(x.seite.id), rEl = rahmenEl(sEl, x.rahmen.id);
        if (!rEl || !sEl.offsetHeight) return false;   // Seite nicht gezeichnet oder Ansicht verborgen: alten Stand behalten
        if (sEl.classList.contains('lw-fern') && gemessen.indexOf(sEl) < 0) { sEl.classList.add('lw-misst'); gemessen.push(sEl); }
        var k = pos < n ? messe(rEl, st.bloecke, pos, eintraege, kontext) : 0;
        if (i === liste.length - 1) { anzahl[x.rahmen.id] = n - pos; sichtbar = k; }
        else { anzahl[x.rahmen.id] = k; pos += k; }
      }
    } finally { gemessen.forEach(function (s) { s.classList.remove('lw-misst'); }); }
    F.setze(id, anzahl, n - pos - sichtbar);
    var neuZeichnen = [];
    liste.forEach(function (x, j) {
      var jetzt = LW.story.anteil(doc, x.rahmen).map(function (b) { return b.id; }).join(',');
      if (jetzt !== vorher[j] && neuZeichnen.indexOf(x.seite.id) < 0) neuZeichnen.push(x.seite.id);
    });
    if (neuZeichnen.length) {
      var m = E.merkeAuswahl();
      neuZeichnen.forEach(E.zeichneSeiteNeu);
      E.setzeAuswahl(m);
    }
    markiere(id, st, liste, sichtbar);
    nummeriere(st, liste);
    LW.melde('fluss-fertig', { story: id, uebersatz: F.uebersatz(id), seitenIds: neuZeichnen });
    return true;
  };
  /* Listen zählen über die ganze Kette weiter (der Editor nummeriert jeden Rahmen für sich, 10-editor.js nummeriereDom) */
  function nummeriere(st, liste) {
    var eintraege = st.bloecke.map(function (b) { return { liste: b.typ === 'absatz' ? b.liste : null }; }), stelle = {};
    st.bloecke.forEach(function (b, i) { stelle[b.id] = i; });
    liste.forEach(function (x) {
      var rEl = rahmenEl(LW.editor.seiteEl(x.seite.id), x.rahmen.id);
      if (!rEl) return;
      Array.prototype.forEach.call(rEl.children, function (k) {
        var i = stelle[k.getAttribute('data-block')];
        if (i === undefined || !eintraege[i].liste || !k.hasAttribute('data-nr')) return;
        var nr = LW.listenZeichen(eintraege, i);
        if (k.getAttribute('data-nr') !== nr) k.setAttribute('data-nr', nr);
      });
    });
  }
  function meldeHinweise(doc) {
    if (!LW.hinweise || !LW.hinweise.melde) return;
    var liste = [];
    LW.story.alle(doc).forEach(function (st) {
      var u = F.uebersatz(st.id), l = u ? LW.story.rahmenListe(doc, st.id) : [];
      if (!u || !l.length) return;
      var letzt = l[l.length - 1], wort = doc.art === 'praesentation' ? 'Folie' : 'Seite';
      liste.push({ id: 'uebersatz-' + st.id, art: 'hinweis', seitenId: letzt.seite.id,
        text: wort + ' ' + (letzt.si + 1) + ': ' + (u === 1 ? 'Ein Absatz passt' : u + ' Absätze passen') + ' nicht mehr in die Rahmenkette (Übersatz).' });
    });
    var neu = JSON.stringify(liste);
    if (neu !== letzteHinweise) { letzteHinweise = neu; LW.hinweise.melde('uebersatz', liste); }   // nur bei Änderung (sonst zeichnen Listen bei jedem Tastendruck neu)
  }
  var letzteHinweise = '[]';

  /* ---------- Wann neu verteilt wird ---------- */
  var offen = {}, alle = false, timer = null;
  F.plane = function (ids) {
    if (Array.isArray(ids)) ids.forEach(function (id) { offen[id] = true; }); else alle = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(F.jetzt, 0);
  };
  /* Führt alle geplanten Verteilungen sofort aus (auch für Prüfungen in der Konsole) */
  F.jetzt = function () {
    if (timer) { clearTimeout(timer); timer = null; }
    var doc = LW.zustand && LW.zustand.doc, ids = alle ? null : Object.keys(offen);
    offen = {}; alle = false;
    if (!doc || typeof document === 'undefined' || !LW.editor || !LW.editor.zeichneBlock) return;
    if (LW.editor.syncAusDom) LW.editor.syncAusDom();   // noch nicht übernommenes Tippen zuerst ins Modell, sonst ginge es beim Neuzeichnen verloren
    (ids || Object.keys(doc.stories || {})).forEach(function (id) {
      try { F.verteile(id); } catch (e) { console.error('LW Fluss', e); }
    });
    meldeHinweise(doc);
  };
  function storiesAuf(seitenIds) {
    var doc = LW.zustand.doc;
    if (!doc || !doc.stories) return [];
    return Object.keys(LW.story.aufSeiten(doc, seitenIds));
  }
  LW.an('text-gelesen', function (d) { var l = storiesAuf((d && d.seitenIds) || []); if (l.length) F.plane(l); });
  LW.an('doc-geaendert', function (d) {
    var doc = LW.zustand.doc;
    if (!doc || (!doc.stories && !Object.keys(F.stand).length)) return;   // Regelfall ohne Ketten: nichts tun
    if (!d || d.kopf || !Array.isArray(d.seitenIds)) { F.plane(null); return; }
    var l = storiesAuf(d.seitenIds);
    if (l.length) F.plane(l); else if (!doc.stories) meldeHinweise(doc);
  });
  LW.an('doc-geladen', function () { F.vergiss(); F.plane(null); });
  LW.an('modus', function () { F.plane(null); });
  LW.an('ansicht', function (a) { if (a === 'editor') F.plane(null); });
})();
