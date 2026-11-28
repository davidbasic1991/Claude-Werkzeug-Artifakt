/* 06c-kaskade.js: Formatvorlagen-Kaskade (K-05a), «basiert auf» als reine Funktion.
   LW.vorlageWerte(doc, id)               vollständiges Wertobjekt: Wurzel zuerst, Kind überschreibt nur Felder, die es gesetzt hat (nicht undefined).
                                          null, wenn es die Vorlage nicht gibt. Eine fehlende, gleichartige oder zyklische Basis wird ignoriert (Kette endet dort).
   LW.vorlageBasisMoeglich(doc, id, basisId)   darf basisId Basis von id werden? Gleiche Art, kein Zyklus, nicht sich selbst. Leere basisId (= keine Basis) geht immer.
   LW.folgeVorlage(doc, id)               K-05b: Vorlage des neuen Absatzes nach Enter am Ende eines Absatzes mit Vorlage id (Feld «folge», von der Basis geerbt).
                                          Fehlt «folge» (auch in Dokumenten, die vor K-05b gespeichert wurden: dann gilt die Vorgabe der gleichnamigen Standardvorlage),
                                          oder meint es keine Absatzvorlage dieses Dokuments: dieselbe Vorlage. null, wenn es id nicht gibt.
   Zeichenvorlagen (K-05c): doc.vorlagen[id] mit art 'zeichen' und nur den gesetzten Feldern (schrift, groesse, fett, kursiv, farbe); im Text ein <span data-zv="id">.
   LW.EINGEBAUTE_ZEICHENVORLAGEN          «Betont» (z-betont, fett) und «Hervorgehoben» (z-hervorgehoben, kursiv). Sie stehen NICHT im Dokument (bestehende Dokumente bleiben
                                          unverändert), gelten aber überall, bis das Dokument eine gleiche Id selbst hält (dann gilt diese).
   LW.zeichenvorlagen(doc)                { id: Vorlage } aller Zeichenvorlagen: die des Dokuments, dazu die eingebauten, die es nicht überschreibt.
   LW.zeichenvorlageSicherstellen(doc, id) legt eine eingebaute Zeichenvorlage ins Dokument (vor einer Änderung an ihr, im selben LW.aendern). true, wenn es sie danach gibt.
   LW.zeichenvorlagenCss(doc, W)          CSS-Zeilen: W [data-zv="id"]{nur gesetzte Felder} und die Umschaltregel (XOR) wie in Word: Ist der Absatz schon fett und die
                                          Zeichenvorlage fett, wird der Text normal (ebenso kursiv): W [data-vorlage="A"] [data-zv="Z"]{font-weight:400}.
   Die Vorlage selbst wird nie verändert; Absätze halten weiter nur ihre Vorlagen-Id. */
(function () {
  'use strict';
  var LW = window.LW;

  function art(v) { return v && v.art ? v.art : 'absatz'; }

  LW.vorlageWerte = function (doc, id) {
    var vs = doc && doc.vorlagen;
    if (!vs || !vs[id] || typeof vs[id] !== 'object') return null;
    var kette = [], k = id, gesehen = {}, a = art(vs[id]);   /* Schlüssel merken, nicht v.id (nicht jede Vorlage trägt ihre id) */
    while (k && vs[k] && typeof vs[k] === 'object' && !gesehen[k] && (k === id || art(vs[k]) === a)) {
      gesehen[k] = 1; kette.unshift(vs[k]); k = vs[k].basis;
    }
    var aus = {};
    kette.forEach(function (x) { Object.keys(x).forEach(function (k) { if (x[k] !== undefined && k !== 'basis') aus[k] = x[k]; }); });
    aus.id = id; aus.basis = vs[id].basis || null;
    return aus;
  };

  LW.vorlageBasisMoeglich = function (doc, id, basisId) {
    var vs = doc && doc.vorlagen;
    if (!vs || !vs[id]) return false;
    if (!basisId) return true;
    if (basisId === id || !vs[basisId] || art(vs[basisId]) !== art(vs[id])) return false;
    var gesehen = {}, x = basisId;
    while (x && vs[x] && !gesehen[x]) {   /* die Basiskette von basisId darf id nicht enthalten */
      if (x === id) return false;
      gesehen[x] = 1; x = vs[x].basis;
    }
    return true;
  };

  var STD = null;
  LW.folgeVorlage = function (doc, id) {
    var vs = doc && doc.vorlagen;
    if (!vs || !vs[id] || typeof vs[id] !== 'object') return null;
    if (!STD && LW.standardVorlagen) STD = LW.standardVorlagen();
    var k = id, gesehen = {}, folge;
    while (k && vs[k] && typeof vs[k] === 'object' && !gesehen[k] && (k === id || art(vs[k]) === art(vs[id]))) {
      gesehen[k] = 1;
      folge = vs[k].folge !== undefined ? vs[k].folge : (STD && STD[k] ? STD[k].folge : undefined);
      if (folge !== undefined) break;
      k = vs[k].basis;
    }
    return folge && vs[folge] && typeof vs[folge] === 'object' && art(vs[folge]) === 'absatz' ? folge : id;
  };

  /* ---------- K-05c Zeichenvorlagen ---------- */
  LW.EINGEBAUTE_ZEICHENVORLAGEN = {
    'z-betont': { id: 'z-betont', name: 'Betont', art: 'zeichen', fett: true, fest: true },
    'z-hervorgehoben': { id: 'z-hervorgehoben', name: 'Hervorgehoben', art: 'zeichen', kursiv: true, fest: true }
  };
  function kopie(v) { return JSON.parse(JSON.stringify(v)); }
  LW.zeichenvorlagen = function (doc) {
    var aus = {}, vs = (doc && doc.vorlagen) || {};
    Object.keys(LW.EINGEBAUTE_ZEICHENVORLAGEN).forEach(function (k) { if (!vs[k]) aus[k] = kopie(LW.EINGEBAUTE_ZEICHENVORLAGEN[k]); });
    Object.keys(vs).forEach(function (k) { if (vs[k] && typeof vs[k] === 'object' && vs[k].art === 'zeichen') aus[k] = vs[k]; });
    return aus;
  };
  LW.zeichenvorlageSicherstellen = function (doc, id) {
    if (!doc) return false;
    doc.vorlagen = doc.vorlagen || {};
    if (doc.vorlagen[id]) return doc.vorlagen[id].art === 'zeichen';
    if (!LW.EINGEBAUTE_ZEICHENVORLAGEN[id]) return false;
    doc.vorlagen[id] = kopie(LW.EINGEBAUTE_ZEICHENVORLAGEN[id]);
    return true;
  };
  LW.zeichenvorlagenCss = function (doc, wurzel) {
    var W = wurzel || '.lw-seite', zl = LW.zeichenvorlagen(doc), ids = Object.keys(zl), css = '';
    if (!ids.length) return css;
    var ganz = { vorlagen: zl }, nur = function (id) { return id.replace(/[^a-zA-Z0-9_-]/g, ''); };
    var werte = {};
    ids.forEach(function (id) {
      var v = LW.vorlageWerte(ganz, id), d = [];
      werte[id] = v;
      if (v.schrift && LW.schriftCss) d.push('font-family:' + LW.schriftCss(v.schrift));
      if (+v.groesse) d.push('font-size:' + (+v.groesse) + 'pt');
      if (typeof v.fett === 'boolean') d.push('font-weight:' + (v.fett ? 700 : 400));
      if (typeof v.kursiv === 'boolean') d.push('font-style:' + (v.kursiv ? 'italic' : 'normal'));
      var f = v.farbe ? (/^#[0-9a-fA-F]{3,8}$/.test(v.farbe) ? v.farbe : (LW.farbe ? LW.farbe(doc, v.farbe, null) : null)) : null;
      if (f) d.push('color:' + f);
      if (d.length) css += W + ' [data-zv="' + nur(id) + '"]{' + d.join(';') + '}\n';
    });
    /* Umschaltregel: für jede Absatzvorlage, die schon fett (kursiv) ist, und jede Zeichenvorlage, die fett (kursiv) setzt */
    Object.keys(doc.vorlagen || {}).forEach(function (a) {
      var av = doc.vorlagen[a];
      if (!av || typeof av !== 'object' || art(av) !== 'absatz') return;
      var w = LW.vorlageWerte(doc, a);
      ids.forEach(function (z) {
        if (w.fett === true && werte[z].fett === true) css += W + ' [data-vorlage="' + nur(a) + '"] [data-zv="' + nur(z) + '"]{font-weight:400}\n';
        if (w.kursiv === true && werte[z].kursiv === true) css += W + ' [data-vorlage="' + nur(a) + '"] [data-zv="' + nur(z) + '"]{font-style:normal}\n';
      });
    });
    return css;
  };
})();
