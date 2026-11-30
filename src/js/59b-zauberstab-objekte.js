/* == zauberstab-objekte.js: Objekt-Zauberstab (Vorlage: VectorCraft, Apache-2.0 / MIT) ==
   Eigenständiger ES5-Baustein ohne Oberfläche und ohne externe Bibliotheken.
   Passend zum Datenmodell des Basic Skills Studio:
   - Text- und Bildrahmen: rahmen.stil.fuellung, rahmen.stil.kontur = { farbe, breite, art }, rahmen.stil.deckkraft (0..1, fehlt = 1)
   - Formen (typ === 'form'): fuellung, linie, linienbreite (pt), Deckkraft gilt als 1 (100 %)
   - Sichtbarkeit & Sperre: rahmen.verborgen, rahmen.gesperrt sowie optional doc.ebenen
   - Gruppen: rahmen.gruppe und optional seite.gruppen (oberste Gruppe, wie O.waehle / L.mitGruppen) */
(function (root) {
  'use strict';

  var VORGABEN = {
    fuellfarbe: true,
    fuellToleranz: 32,
    konturfarbe: false,
    konturToleranz: 32,
    konturstaerke: false,
    staerkeToleranz: 5,
    deckkraft: false,
    deckkraftToleranz: 5
  };

  /* ---------- Hilfsfunktionen ---------- */

  function klemme(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function kopieVorgaben() {
    return {
      fuellfarbe: VORGABEN.fuellfarbe,
      fuellToleranz: VORGABEN.fuellToleranz,
      konturfarbe: VORGABEN.konturfarbe,
      konturToleranz: VORGABEN.konturToleranz,
      konturstaerke: VORGABEN.konturstaerke,
      staerkeToleranz: VORGABEN.staerkeToleranz,
      deckkraft: VORGABEN.deckkraft,
      deckkraftToleranz: VORGABEN.deckkraftToleranz
    };
  }

  /* Prüft und ergänzt Einstellungen; ungültige Werte werfen einen Fehler (wand.rs:95-127) */
  function pruefeEinstellungen(eingabe, basis) {
    var e = basis ? pruefeEinstellungen(basis) : kopieVorgaben();
    if (!eingabe) return e;
    if (typeof eingabe !== 'object') {
      throw new Error('Einstellungen muessen ein Objekt sein.');
    }
    if (eingabe.zuruecksetzen === true || eingabe.reset === true) {
      e = kopieVorgaben();
    } else if (eingabe.zuruecksetzen !== undefined && typeof eingabe.zuruecksetzen !== 'boolean') {
      throw new Error('zuruecksetzen muss true oder false sein.');
    } else if (eingabe.reset !== undefined && typeof eingabe.reset !== 'boolean') {
      throw new Error('reset muss true oder false sein.');
    }

    var schalter = [
      ['fuellfarbe', 'fillColor'],
      ['konturfarbe', 'strokeColor'],
      ['konturstaerke', 'strokeWeight'],
      ['deckkraft', 'opacity']
    ];
    for (var i = 0; i < schalter.length; i++) {
      var de = schalter[i][0], en = schalter[i][1];
      var hatDe = Object.prototype.hasOwnProperty.call(eingabe, de);
      var hatEn = Object.prototype.hasOwnProperty.call(eingabe, en);
      if (hatDe || hatEn) {
        var v = hatDe ? eingabe[de] : eingabe[en];
        if (typeof v !== 'boolean') {
          throw new Error(de + ' muss true oder false sein.');
        }
        e[de] = v;
      }
    }

    var zahlen = [
      ['fuellToleranz', 'fillTolerance', 255],
      ['konturToleranz', 'strokeTolerance', 255],
      ['staerkeToleranz', 'weightTolerance', 1000],
      ['deckkraftToleranz', 'opacityTolerance', 100]
    ];
    for (var j = 0; j < zahlen.length; j++) {
      var zde = zahlen[j][0], zen = zahlen[j][1], max = zahlen[j][2];
      var hatZDe = Object.prototype.hasOwnProperty.call(eingabe, zde);
      var hatZEn = Object.prototype.hasOwnProperty.call(eingabe, zen);
      if (hatZDe || hatZEn) {
        var zv = hatZDe ? eingabe[zde] : eingabe[zen];
        if (typeof zv !== 'number' || !isFinite(zv) || zv < 0 || zv > max) {
          throw new Error(zde + ' muss eine Zahl von 0 bis ' + max + ' sein.');
        }
        e[zde] = zv;
      }
    }
    return e;
  }

  function normalisiereModus(modus) {
    if (!modus) return 'neu';
    var m = String(modus).toLowerCase();
    if (m === 'neu' || m === 'set') return 'neu';
    if (m === 'hinzufuegen' || m === 'add') return 'hinzufuegen';
    if (m === 'abziehen' || m === 'subtract') return 'abziehen';
    throw new Error('Unbekannter Modus: ' + modus + ' (erlaubt: neu, hinzufuegen, abziehen)');
  }

  /* ---------- Farben (similar_paint, wand.rs:150-169) ---------- */

  function istKeineFarbe(wert) {
    if (wert === null || wert === undefined || wert === '') return true;
    if (typeof wert === 'string') {
      var s = wert.replace(/^\s+|\s+$/g, '').toLowerCase();
      return s === '' || s === 'none' || s === 'keine' || s === 'transparent';
    }
    return false;
  }

  function parseHexRgb(wert) {
    if (typeof wert !== 'string') return null;
    var s = wert.replace(/^\s+|\s+$/g, '');
    if (s.charAt(0) !== '#') return null;
    var hex = s.slice(1);
    if (hex.length === 3 && /^[0-9a-fA-F]{3}$/.test(hex)) {
      return [
        parseInt(hex.charAt(0) + hex.charAt(0), 16),
        parseInt(hex.charAt(1) + hex.charAt(1), 16),
        parseInt(hex.charAt(2) + hex.charAt(2), 16)
      ];
    }
    if (hex.length === 6 && /^[0-9a-fA-F]{6}$/.test(hex)) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
      ];
    }
    return null;
  }

  /* Euklidischer RGB-Abstand (0..255) wie VectorCraft similar_paint; Verläufe/Sonderwerte nur bei Gleichheit */
  function aehnlicheFarbe(a, b, toleranz) {
    var leerA = istKeineFarbe(a);
    var leerB = istKeineFarbe(b);
    if (leerA && leerB) return true;
    if (leerA || leerB) return false;

    if (a && typeof a === 'object' && a._farbeimer && b && typeof b === 'object' && b._farbeimer) { /* Farbeimer */
      if (a.art !== b.art) return false;
      return aehnlicheFarbe(a.farbe, b.farbe, toleranz);
    }
    if ((a && typeof a === 'object' && a._farbeimer) || (b && typeof b === 'object' && b._farbeimer)) return false; /* Farbeimer */
    var rgbA = parseHexRgb(a);
    var rgbB = parseHexRgb(b);
    if (rgbA && rgbB) {
      var dr = rgbA[0] - rgbB[0];
      var dg = rgbA[1] - rgbB[1];
      var db = rgbA[2] - rgbB[2];
      var d = Math.sqrt(dr * dr + dg * dg + db * db);
      return d <= toleranz + 1e-6;
    }
    if (typeof a === 'string' && typeof b === 'string') {
      return a.toLowerCase() === b.toLowerCase();
    }
    return JSON.stringify(a) === JSON.stringify(b);
  }

  /* ---------- Objekt-Merkmale lesen (App: 13c-rahmenstil.js, 62-formen.js) ---------- */

  function merkmaleVon(obj) {
    if (!obj || typeof obj !== 'object') {
      return { fuellung: null, konturFarbe: null, konturBreite: 0, deckkraft: 1 };
    }
    if (obj.typ === 'form') {
      var fFuell = obj.fuellungArt && root.LW && root.LW.fuellung ? root.LW.fuellung.zauberstabWert(root.LW.zustand && root.LW.zustand.doc, obj.fuellung, obj.fuellungArt) : (istKeineFarbe(obj.fuellung) ? null : obj.fuellung); /* Farbeimer */
      var fLinie = istKeineFarbe(obj.linie) ? null : obj.linie;
      var fBreite = obj.linienbreite != null && isFinite(Number(obj.linienbreite))
        ? Math.max(0, Number(obj.linienbreite))
        : 0;
      return {
        fuellung: fFuell,
        konturFarbe: fLinie,
        konturBreite: fBreite,
        /* Formen haben in der App keine Deckkraft -> gilt als 100 % */
        deckkraft: 1
      };
    }

    var stil = obj.stil && typeof obj.stil === 'object' ? obj.stil : {};
    var rFuell = stil.fuellungArt && root.LW && root.LW.fuellung ? root.LW.fuellung.zauberstabWert(root.LW.zustand && root.LW.zustand.doc, stil.fuellung, stil.fuellungArt) : (istKeineFarbe(stil.fuellung) ? null : stil.fuellung); /* Farbeimer */
    var k = stil.kontur && typeof stil.kontur === 'object' ? stil.kontur : null;
    var rKonturFarbe = k && !istKeineFarbe(k.farbe) ? k.farbe : null;
    var rKonturBreite = k && k.breite != null && isFinite(Number(k.breite))
      ? Math.max(0, Number(k.breite))
      : 0;
    var rDeck = stil.deckkraft != null && isFinite(Number(stil.deckkraft))
      ? klemme(Number(stil.deckkraft), 0, 1)
      : 1;
    return {
      fuellung: rFuell,
      konturFarbe: rKonturFarbe,
      konturBreite: rKonturBreite,
      deckkraft: rDeck
    };
  }

  /* Prüft alle eingeschalteten Merkmale (wand.rs:179-189) */
  function passt(refObj, kandidat, einstellungen) {
    var e = pruefeEinstellungen(einstellungen);
    var a = merkmaleVon(refObj);
    var b = merkmaleVon(kandidat);

    if (e.fuellfarbe && !aehnlicheFarbe(a.fuellung, b.fuellung, e.fuellToleranz)) {
      return false;
    }
    if (e.konturfarbe && !aehnlicheFarbe(a.konturFarbe, b.konturFarbe, e.konturToleranz)) {
      return false;
    }
    if (e.konturstaerke && Math.abs(a.konturBreite - b.konturBreite) > e.staerkeToleranz + 1e-9) {
      return false;
    }
    if (e.deckkraft && Math.abs(a.deckkraft - b.deckkraft) * 100.0 > e.deckkraftToleranz + 1e-6) {
      return false;
    }
    return true;
  }

  /* ---------- Sichtbarkeit, Sperre und Gruppen (13-objekte.js, 13f-ebenen.js) ---------- */

  function ebeneVon(ebenen, obj) {
    if (!Array.isArray(ebenen) || !ebenen.length) return null;
    var i;
    if (obj && obj.ebene) {
      for (i = 0; i < ebenen.length; i++) {
        if (ebenen[i] && ebenen[i].id === obj.ebene) return ebenen[i];
      }
    }
    for (i = 0; i < ebenen.length; i++) {
      if (ebenen[i] && ebenen[i].id === 'e_1') return ebenen[i];
    }
    return ebenen[0];
  }

  function istWaehlbar(obj, ebenen) {
    if (!obj || !obj.id) return false;
    if (obj.gesperrt === true) return false;
    if (obj.verborgen === true || obj.sichtbar === false) return false;
    var eb = ebeneVon(ebenen, obj);
    if (eb) {
      if (eb.sichtbar === false || eb.gesperrt === true) return false;
    }
    return true;
  }

  function obersteGruppe(gruppen, g) {
    var n = 0;
    while (g && gruppen && gruppen[g] && gruppen[g].eltern && n < 50) {
      g = gruppen[g].eltern;
      n++;
    }
    return g || null;
  }

  /* Erweitert eine ID-Liste auf ganze Gruppen in Seitenreihenfolge (wie L.mitGruppen) */
  function mitGruppen(objekte, ids, gruppen, ebenen) {
    var aktivGruppen = Object.create(null);
    var drin = Object.create(null);
    var i, r, g;

    for (i = 0; i < ids.length; i++) {
      drin[ids[i]] = true;
    }
    for (i = 0; i < objekte.length; i++) {
      r = objekte[i];
      if (r && r.gruppe && drin[r.id]) {
        g = obersteGruppe(gruppen, r.gruppe);
        if (g) aktivGruppen[g] = true;
      }
    }
    var out = [];
    for (i = 0; i < objekte.length; i++) {
      r = objekte[i];
      if (!r || !r.id) continue;
      if (drin[r.id]) {
        out.push(r.id);
      } else if (r.gruppe && istWaehlbar(r, ebenen)) {
        g = obersteGruppe(gruppen, r.gruppe);
        if (g && aktivGruppen[g]) {
          out.push(r.id);
        }
      }
    }
    return out;
  }

  /* ---------- Hauptfunktion: auswaehlen ---------- */

  /* objekte: Array der Objekte einer Seite (oder Seite mit .rahmen)
     referenz: angeklicktes Objekt oder seine id
     einstellungen: WandSettings-Objekt (optional)
     modus: 'neu' | 'hinzufuegen' | 'abziehen' (optional, Vorgabe 'neu')
     auswahl: bisherige Auswahl als Array von ids (optional)
     opt: { gruppen, ebenen } (optional) */
  function auswaehlen(objekte, referenz, einstellungen, modus, auswahl, opt) {
    var liste = Array.isArray(objekte)
      ? objekte
      : (objekte && Array.isArray(objekte.rahmen) ? objekte.rahmen : []);
    opt = opt || {};
    var gruppen = opt.gruppen || (!Array.isArray(objekte) && objekte && objekte.gruppen) || null;
    var ebenen = opt.ebenen || null;

    var e = pruefeEinstellungen(einstellungen);
    var m = normalisiereModus(modus);
    var bisher = Array.isArray(auswahl) ? auswahl.slice() : [];

    var refObj = null;
    if (referenz && typeof referenz === 'object') {
      refObj = referenz;
    } else if (referenz !== null && referenz !== undefined) {
      for (var ri = 0; ri < liste.length; ri++) {
        if (liste[ri] && liste[ri].id === referenz) {
          refObj = liste[ri];
          break;
        }
      }
    }
    if (!refObj) {
      return m === 'neu' ? [] : bisher;
    }

    var treffer = [];
    for (var i = 0; i < liste.length; i++) {
      var k = liste[i];
      if (!istWaehlbar(k, ebenen)) continue;
      if (passt(refObj, k, e)) {
        treffer.push(k.id);
      }
    }

    /* Gruppen immer ganz (wie O.waehle / L.mitGruppen) */
    var trefferMitGruppen = mitGruppen(liste, treffer, gruppen, ebenen);

    if (m === 'neu') {
      return trefferMitGruppen;
    }
    if (m === 'hinzufuegen') {
      var gesehen = Object.create(null);
      var outAdd = [];
      for (var ai = 0; ai < bisher.length; ai++) {
        if (!gesehen[bisher[ai]]) {
          gesehen[bisher[ai]] = true;
          outAdd.push(bisher[ai]);
        }
      }
      for (var aj = 0; aj < trefferMitGruppen.length; aj++) {
        if (!gesehen[trefferMitGruppen[aj]]) {
          gesehen[trefferMitGruppen[aj]] = true;
          outAdd.push(trefferMitGruppen[aj]);
        }
      }
      return outAdd;
    }
    /* abziehen */
    var weg = Object.create(null);
    for (var si = 0; si < trefferMitGruppen.length; si++) {
      weg[trefferMitGruppen[si]] = true;
    }
    var outSub = [];
    for (var sj = 0; sj < bisher.length; sj++) {
      if (!weg[bisher[sj]]) outSub.push(bisher[sj]);
    }
    return outSub;
  }

  /* ---------- Export ---------- */

  var api = {
    VORGABEN: VORGABEN,
    pruefeEinstellungen: pruefeEinstellungen,
    aehnlicheFarbe: aehnlicheFarbe,
    merkmaleVon: merkmaleVon,
    passt: passt,
    istWaehlbar: istWaehlbar,
    auswaehlen: auswaehlen
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else if (root) {
    if (root.LW) root.LW.zauberstabObjekte = api;
    root.ZauberstabObjekte = api;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
