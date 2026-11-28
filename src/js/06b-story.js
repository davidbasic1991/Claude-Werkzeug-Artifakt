/* == 06b-story.js: Story-Modell (K-01). Der Text eines verketteten oder fliessenden Textes liegt in doc.stories[id].bloecke;
   die Reihenfolge der Rahmen steht nur in doc.stories[id].rahmen (eine Wahrheit, keine Zeiger an den Rahmen).
   Ein einzelner Rahmen ohne «story» ist seine eigene (implizite) Story: rahmen.bloecke wie bisher.
   Bei einem Rahmen mit «story» ist rahmen.bloecke eine Ansicht (Entscheid S): nicht aufzählbar, also nie in JSON, nie im
   Rückgängig-Abbild der Seite, nie gespeichert; der Getter liefert ein eingefrorenes Array (push/splice werfen, statt still
   Text zu verlieren), der Setter ersetzt den Anteil des Rahmens in der Story.
   Solange es keine Verteilung gibt (LW.fluss fehlt bis K-02b), steht der ganze Text im ersten Rahmen der Kette. == */
(function () {
  'use strict';
  var LW = window.LW, S = LW.story = {};

  function hatStories(doc) { return !!(doc && doc.stories && Object.keys(doc.stories).length); }
  S.ist = function (doc, r) { return !!(r && r.story && doc && doc.stories && doc.stories[r.story]); };
  /* Einheitliche Sicht für beide Fälle: { id (null = implizit), bloecke, rahmen: [ids] } */
  S.von = function (doc, r) {
    if (S.ist(doc, r)) { var st = doc.stories[r.story]; return { id: st.id, bloecke: st.bloecke, rahmen: st.rahmen.slice() }; }
    return { id: null, bloecke: (r && r.bloecke) || [], rahmen: r ? [r.id] : [] };
  };
  S.alle = function (doc) { return doc && doc.stories ? Object.keys(doc.stories).map(function (k) { return doc.stories[k]; }) : []; };
  /* Rahmen einer Story in Kettenfolge, mit Seite; ein Rahmen, den es nicht mehr gibt, wird übersprungen */
  S.rahmenListe = function (doc, id) {
    var st = doc && doc.stories && doc.stories[id], wo = {};
    if (!st) return [];
    (doc.seiten || []).forEach(function (s, si) { (s.rahmen || []).forEach(function (r) { wo[r.id] = { rahmen: r, seite: s, si: si }; }); });
    return st.rahmen.map(function (rid) { return wo[rid]; }).filter(Boolean);
  };
  /* Ids der Stories, die einen Rahmen auf einer der Seiten haben (für Rückgängig mit opt.seiten) */
  S.aufSeiten = function (doc, seitenIds) {
    var m = {};
    if (!hatStories(doc)) return m;
    (doc.seiten || []).forEach(function (s) {
      if (seitenIds.indexOf(s.id) < 0) return;
      (s.rahmen || []).forEach(function (r) { if (S.ist(doc, r)) m[r.story] = 1; });
    });
    return m;
  };
  /* Ids der Seiten, auf denen eine der Stories einen Rahmen hat (zum Neuzeichnen) */
  S.seitenVon = function (doc, storyIds) {
    var out = [];
    if (!storyIds.length || !doc || !doc.seiten) return out;
    doc.seiten.forEach(function (s) {
      if ((s.rahmen || []).some(function (r) { return r.story && storyIds.indexOf(r.story) >= 0; })) out.push(s.id);
    });
    return out;
  };
  LW.braucheV3 = function (doc) { return hatStories(doc); };

  /* ---------- Ansicht rahmen.bloecke (K-01b) ---------- */
  function teil(st, rid) { return LW.fluss && LW.fluss.teil ? LW.fluss.teil(st.id, rid) : null; }
  S.anteil = function (doc, r) {
    var st = doc.stories[r.story], t = teil(st, r.id), n = st.bloecke.length, von, bis;
    if (t) { von = t[0]; bis = t[1]; }
    else if (st.rahmen[0] === r.id) { von = 0; bis = n; }       // vor dem ersten Verteilen: alles im ersten Rahmen
    else { von = n; bis = n; }
    if (st.rahmen[st.rahmen.length - 1] === r.id) bis = n;      // Übersatz gehört zur Ansicht des letzten Rahmens
    return Object.freeze(st.bloecke.slice(von, bis));
  };
  function ersetzeAnteil(doc, r, neu) {
    if (!Array.isArray(neu)) throw new Error('Blöcke müssen eine Liste sein.');
    var st = doc.stories[r.story], alt = S.anteil(doc, r), von = alt.length ? st.bloecke.indexOf(alt[0]) : -1;
    /* Ein leerer Rahmen der Kette schreibt beim Zurücklesen eine leere Zeile zum Weiterschreiben (10-editor.js leseRahmen).
       Die gehört nicht in die Story, sonst wächst sie mit jedem Zurücklesen um eine Leerzeile. */
    if (!alt.length && neu.every(function (b) { return b && b.typ === 'absatz' && !String(b.html || '').replace(/<br\s*\/?>|\s|&nbsp;|​/gi, ''); })) return;
    if (von < 0) { var t = teil(st, r.id); von = t ? t[0] : st.bloecke.length; }
    Array.prototype.splice.apply(st.bloecke, [von, alt.length].concat(neu));
    if (LW.fluss && LW.fluss.ungueltig) LW.fluss.ungueltig(st.id, r.id);
  }
  function ansicht(doc, r) {
    delete r.bloecke;   // gespeicherte Altlast oder Vorgabe aus migriere
    Object.defineProperty(r, 'bloecke', { configurable: true, enumerable: false,
      get: function () { return S.anteil(doc, r); }, set: function (neu) { ersetzeAnteil(doc, r, neu); } });
  }
  /* Bringt die Ansicht an jedem Rahmen einer Story an (nach Laden, Rückgängig, jeder Änderung). Räumt auf:
     - Rahmen mit «story», die es nicht gibt oder in deren Kette er nicht steht (z. B. Kopie eines verketteten Rahmens):
       wird ein leerer einzelner Rahmen, mit Hinweis in der Konsole (Kopie mit Text kommt mit K-02a).
     - Kettenglieder, deren Rahmen fehlt, fallen aus der Kette. Eine Story ohne Rahmen bleibt, solange sie Text hat
       (z. B. nach dem Löschen aller ihrer Rahmen bis zum Rückgängig); nur eine leere Story ohne Rahmen wird entfernt. */
  S.ansichtAnbringen = function (doc) {
    if (!doc || !doc.seiten) return;
    var mit = hatStories(doc);
    if (!mit && !doc.stories) return;   // schneller Weg: Dokument ohne Stories (Regelfall)
    var da = {}, inKette = {};
    if (mit) Object.keys(doc.stories).forEach(function (k) { doc.stories[k].rahmen.forEach(function (rid) { inKette[rid] = k; }); });
    doc.seiten.forEach(function (s) { (s.rahmen || []).forEach(function (r) {
      if (!r.story) return;
      if (S.ist(doc, r) && inKette[r.id] === r.story && !da[r.id]) { da[r.id] = 1; ansicht(doc, r); return; }
      // gehört nicht (mehr) zur Kette, z. B. Kopie eines verketteten Rahmens (bis K-02a: wird ein leerer einzelner Rahmen)
      var eigene = Object.getOwnPropertyDescriptor(r, 'bloecke');
      delete r.story;
      if (eigene && eigene.get) delete r.bloecke;
      if (!Array.isArray(r.bloecke)) r.bloecke = [];
      if (window.console) console.warn('Story: Rahmen ' + r.id + ' gehört zu keiner Kette mehr und ist jetzt ein einzelner Rahmen.');
    }); });
    if (mit) Object.keys(doc.stories).forEach(function (k) {
      var st = doc.stories[k];
      st.rahmen = st.rahmen.filter(function (rid) { return da[rid]; });
      if (!st.rahmen.length && !st.bloecke.length) delete doc.stories[k];
    });
    if (doc.stories && !Object.keys(doc.stories).length) delete doc.stories;
  };

  /* ---------- Kopien (K-01d) ---------- */
  /* Tiefe Kopie, in der jeder Rahmen seine sichtbaren Blöcke als echtes Feld trägt (Stories bleiben erhalten).
     Für alles, was ein Dokument per JSON kopiert und danach rahmen.bloecke liest (Exporte, Vorschau Lernende):
     JSON.stringify übergeht die Ansicht (nicht aufzählbar), eine reine JSON-Kopie hätte bei verketteten Rahmen leere Rahmen. */
  S.kopie = function (doc) {
    var k = JSON.parse(JSON.stringify(doc));
    if (!hatStories(doc)) return k;
    doc.seiten.forEach(function (s, si) { (s.rahmen || []).forEach(function (r, ri) {
      if (S.ist(doc, r)) k.seiten[si].rahmen[ri].bloecke = JSON.parse(JSON.stringify(S.anteil(doc, r)));
    }); });
    return k;
  };
  /* Rückweg «als Modell 2»: Kopie ohne Stories. Jeder verkettete Rahmen bekommt seinen sichtbaren Anteil als eigene Blöcke,
     der Übersatz kommt in den letzten Rahmen der Kette (so zeigt ihn die Ansicht schon). Text einer Story ohne Rahmen
     kommt auf die erste Seite in einen neuen Rahmen, damit nichts verloren geht. Das Original bleibt unverändert. */
  LW.alsV2 = function (doc) {
    var k = S.kopie(doc);
    (k.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(function (r) {
      if (r.story) { delete r.story; if (!Array.isArray(r.bloecke)) r.bloecke = []; }
    }); });
    if (k.stories) {
      Object.keys(k.stories).forEach(function (id) {
        var st = doc.stories[id];
        if (st && !S.rahmenListe(doc, id).length && st.bloecke.length && k.seiten[0]) {
          k.seiten[0].rahmen.push({ id: (LW.neueId ? LW.neueId('r') : 'r_' + id), typ: 'text', rolle: 'frei', platzhalter: null,
            x: 20, y: 20, b: 100, h: 60, bloecke: JSON.parse(JSON.stringify(st.bloecke)) });
        }
      });
      delete k.stories;
    }
    k.v = 2;
    return k;
  };

  /* Laden: nach der Migration die Ansicht anbringen (06-modell.js bleibt unverändert; Aufrufer lesen LW.migriere zur Laufzeit) */
  var migriereAlt = LW.migriere;
  if (migriereAlt) LW.migriere = function (doc) {
    var d = migriereAlt.apply(this, arguments);
    if (d && !d.nurLesen) S.ansichtAnbringen(d);
    return d;
  };
})();
