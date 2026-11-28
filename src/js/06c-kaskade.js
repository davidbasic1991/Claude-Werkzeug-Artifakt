/* 06c-kaskade.js: Formatvorlagen-Kaskade (K-05a), «basiert auf» als reine Funktion.
   LW.vorlageWerte(doc, id)               vollständiges Wertobjekt: Wurzel zuerst, Kind überschreibt nur Felder, die es gesetzt hat (nicht undefined).
                                          null, wenn es die Vorlage nicht gibt. Eine fehlende, gleichartige oder zyklische Basis wird ignoriert (Kette endet dort).
   LW.vorlageBasisMoeglich(doc, id, basisId)   darf basisId Basis von id werden? Gleiche Art, kein Zyklus, nicht sich selbst. Leere basisId (= keine Basis) geht immer.
   Die Vorlage selbst wird nie verändert; Absätze halten weiter nur ihre Vorlagen-Id. */
(function () {
  'use strict';
  var LW = window.LW;

  function art(v) { return v && v.art ? v.art : 'absatz'; }

  LW.vorlageWerte = function (doc, id) {
    var vs = doc && doc.vorlagen;
    if (!vs || !vs[id] || typeof vs[id] !== 'object') return null;
    var kette = [], v = vs[id], gesehen = {}, a = art(v);
    while (v && typeof v === 'object' && !gesehen[v.id || '']) {
      gesehen[v.id || ''] = 1; kette.unshift(v);
      v = v.basis && vs[v.basis] && art(vs[v.basis]) === a ? vs[v.basis] : null;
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
})();
