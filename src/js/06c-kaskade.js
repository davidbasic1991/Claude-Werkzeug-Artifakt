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
   Abweichung vom Absatz (K-05d):
   LW.abweichung(block)                   true, wenn der Absatz von seiner Formatvorlage abweicht: direkte Auszeichnung im Text (data-fmt, b, i, u) oder am Block
                                          ausrichtung, zeilenhoehe, umbruch (mit mindestens einem gesetzten Wert). Zeichenvorlagen (data-zv) zählen nicht.
   LW.abweichungenEntfernen(block)        entfernt sie am Block: Auszeichnung aus dem Text (Zeichenvorlage, Marker, Link, Umbruch bleiben), ausrichtung, zeilenhoehe, umbruch.
   LW.neuDefinierenWerte(block)           { werte, html }: was «Neu definieren» in die Vorlage übernimmt (Absatzwerte und eine über den ganzen Absatz gleiche direkte
                                          Schrift, Grösse, Farbe) und der Text ohne diese Werte. Ändert nichts.
   LW.neuDefinieren(doc, block)           schreibt die Werte in die Vorlage des Absatzes und entfernt sie am Block (in LW.aendern aufrufen). false, wenn es die Vorlage nicht gibt.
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

  /* ---------- K-05d Abweichungen ---------- */
  var DIREKT = /data-fmt|<(b|i|u|strong|em)[\s>\/]/i;
  LW.abweichung = function (block) {
    if (!block || block.typ !== 'absatz') return false;
    if (block.ausrichtung || block.zeilenhoehe) return true;
    var u = block.umbruch;
    if (u && typeof u === 'object' && Object.keys(u).some(function (k) { return typeof u[k] === 'boolean'; })) return true;
    return typeof block.html === 'string' && DIREKT.test(block.html);
  };

  /* Inline-HTML in Tags und Text zerlegen; jedes Tag wird mit seinem Gegenstück (span) verbunden */
  var TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g;
  function zerlege(html) {
    var teile = [], pos = 0, m, stapel = [], spans = [];
    TAG.lastIndex = 0;
    while ((m = TAG.exec(html))) {
      if (m.index > pos) teile.push({ text: html.slice(pos, m.index) });
      var t = { tag: m[2].toLowerCase(), zu: !!m[1], attr: m[3], roh: m[0] };
      if (t.tag === 'span') {
        if (!t.zu) {
          t.fmt = /\bdata-fmt\b/.test(t.attr); t.stapel = stapel.length; stapel.push(t);
          if (t.fmt) { spans.push(t); t.w = stilWerte(t.attr); }
        } else { var o = stapel.pop(); if (o) { o.ende = t; t.anfang = o; } }
      }
      teile.push(t); pos = TAG.lastIndex;
    }
    if (pos < html.length) teile.push({ text: html.slice(pos) });
    return teile;
  }
  function entschluessle(w) { return w.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
  function stilWerte(attr) {
    var m = /\bstyle="([^"]*)"/.exec(attr), w = { f: null, g: null, c: null };
    if (!m) return w;
    entschluessle(m[1]).split(';').forEach(function (x) {
      var i = x.indexOf(':'); if (i < 0) return;
      var k = x.slice(0, i).trim().toLowerCase(), v = x.slice(i + 1).trim();
      if (k === 'font-family') w.f = v.split(',')[0].replace(/^\s*["']|["']\s*$/g, '').trim() || null;
      else if (k === 'font-size' && /^[\d.]+pt$/i.test(v)) w.g = parseFloat(v);
      else if (k === 'color' && /^#[0-9a-f]{6}$/i.test(v)) w.c = v.toUpperCase();
    });
    return w;
  }
  function spanTag(w) {
    var t = [];
    if (w.f) t.push('font-family:' + LW.schriftCss(w.f));
    if (w.g) t.push('font-size:' + w.g + 'pt');
    if (w.c) t.push('color:' + w.c);
    return t.length ? '<span data-fmt="1" style="' + t.join(';').replace(/"/g, '&quot;') + '">' : '';
  }
  function zusammen(teile, weg) {
    return teile.map(function (t) {
      if (t.text !== undefined) return t.text;
      return weg(t) ? '' : (t.neu !== undefined ? t.neu : t.roh);
    }).join('');
  }
  LW.abweichungenEntfernen = function (block) {
    if (!block || block.typ !== 'absatz') return block;
    if (typeof block.html === 'string' && DIREKT.test(block.html)) {
      var teile = zerlege(block.html);
      block.html = zusammen(teile, function (t) {
        if (t.tag === 'span') return t.zu ? !!(t.anfang && t.anfang.fmt) : t.fmt;
        return /^(b|i|u|strong|em)$/.test(t.tag);
      });
    }
    block.ausrichtung = null; delete block.zeilenhoehe; delete block.umbruch;
    return block;
  };
  LW.neuDefinierenWerte = function (block) {
    var werte = {}, html = block && typeof block.html === 'string' ? block.html : '';
    if (!block || block.typ !== 'absatz') return { werte: werte, html: html };
    if (block.ausrichtung) werte.ausrichtung = block.ausrichtung;
    if (block.zeilenhoehe) werte.zeilenhoehe = block.zeilenhoehe;
    if (block.umbruch && typeof block.umbruch === 'object' && Object.keys(block.umbruch).some(function (k) { return typeof block.umbruch[k] === 'boolean'; })) werte.umbruch = JSON.parse(JSON.stringify(block.umbruch));
    if (!DIREKT.test(html) || !/data-fmt/.test(html)) return { werte: werte, html: html };
    var teile = zerlege(html), offen = [], gleich = { f: undefined, g: undefined, c: undefined }, ungleich = {}, laeufe = 0;
    teile.forEach(function (t) {
      if (t.tag === 'span') { if (!t.zu) offen.push(t); else offen.pop(); return; }
      if (t.text === undefined || !t.text.trim()) return;
      laeufe += 1;
      ['f', 'g', 'c'].forEach(function (k) {
        var v = null, i;
        for (i = offen.length - 1; i >= 0; i--) if (offen[i].fmt && offen[i].w[k] != null) { v = offen[i].w[k]; break; }
        if (v == null || (gleich[k] !== undefined && gleich[k] !== v)) ungleich[k] = true; else gleich[k] = v;
      });
    });
    if (!laeufe) return { werte: werte, html: html };
    var uebernehmen = {};
    ['f', 'g', 'c'].forEach(function (k) { if (!ungleich[k] && gleich[k] != null) uebernehmen[k] = true; });
    if (!Object.keys(uebernehmen).length) return { werte: werte, html: html };
    if (uebernehmen.f) werte.schrift = gleich.f;
    if (uebernehmen.g) werte.groesse = gleich.g;
    if (uebernehmen.c) werte.farbe = gleich.c;
    teile.forEach(function (t) {
      if (t.tag !== 'span' || t.zu || !t.fmt) return;
      var rest = { f: uebernehmen.f ? null : t.w.f, g: uebernehmen.g ? null : t.w.g, c: uebernehmen.c ? null : t.w.c };
      t.neu = spanTag(rest);
      if (!t.neu) t.ende && (t.ende.weg = true);
    });
    return { werte: werte, html: zusammen(teile, function (t) { return (t.tag === 'span' && !t.zu && t.fmt && t.neu === '') || (t.tag === 'span' && t.zu && t.weg); }) };
  };
  LW.neuDefinieren = function (doc, block) {
    var vs = doc && doc.vorlagen, v = vs && block && vs[block.vorlage];
    if (!v || typeof v !== 'object' || !block || block.typ !== 'absatz') return false;
    var n = LW.neuDefinierenWerte(block), w = n.werte;
    if (w.umbruch) {
      if (!STD && LW.standardVorlagen) STD = LW.standardVorlagen();
      var basis = v.umbruch || (STD && STD[block.vorlage] && STD[block.vorlage].umbruch) || {};
      w.umbruch = Object.assign({}, basis, w.umbruch);
    }
    Object.keys(w).forEach(function (k) { v[k] = w[k]; });
    block.html = n.html; block.ausrichtung = null; delete block.zeilenhoehe; delete block.umbruch;
    return true;
  };
})();
