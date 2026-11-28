/* 06c-kaskade.js: Formatvorlagen-Kaskade (K-05a), «basiert auf» als reine Funktion.
   LW.vorlageWerte(doc, id)               vollständiges Wertobjekt: Wurzel zuerst, Kind überschreibt nur Felder, die es gesetzt hat (nicht undefined).
                                          null, wenn es die Vorlage nicht gibt. Eine fehlende, gleichartige oder zyklische Basis wird ignoriert (Kette endet dort).
   LW.vorlageBasisMoeglich(doc, id, basisId)   darf basisId Basis von id werden? Gleiche Art, kein Zyklus, nicht sich selbst. Leere basisId (= keine Basis) geht immer.
   LW.folgeVorlage(doc, id)               K-05b: Vorlage des neuen Absatzes nach Enter am Ende eines Absatzes mit Vorlage id (Feld «folge», von der Basis geerbt).
                                          Fehlt «folge» (auch in Dokumenten, die vor K-05b gespeichert wurden: dann gilt die Vorgabe der gleichnamigen Standardvorlage),
                                          oder meint es keine Absatzvorlage dieses Dokuments: dieselbe Vorlage. null, wenn es id nicht gibt.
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
})();
