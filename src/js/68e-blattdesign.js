/* == 68e-blattdesign.js: Arbeitsblatt-Designs, Gerüst (Opus A, Etappe 2). Vertrag 3, Fassung 3 in VORLAGEN-REGELN.md; Plan aenderungen/arbeitsblatt-designs/PLAN.md,
   Entscheidungen ENTSCHEIDUNGEN.md (E1–E22).
   Daten (Opus B, 68d): LW.blattDesignDaten = [paket]; jedes Paket hat vertrag 3, blatt: true, fuer 'dokument'.
   Im Dokument: doc.blattDesign = { id, name, fassung, stand }, Marke ausDesign an Vorlagen und Objektformaten, Marke schmuck an Musterobjekten (E9 M).
   stand = { vorlagenId: Signatur }: so sah die Vorlage aus, als das Design sie gesetzt hat; weicht sie ab, ist sie von Hand geändert (E2 b).
   Werte werden kopiert (E1 K), Blöcke nie angefasst (E19 a). Ein Wechsel ist ein LW.aendern-Schritt. == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var BD = LW.blattDesign = {};
  var STANDARD_IDS = null;
  var BL = 'bloecke';   /* Feldname der Blöcke eines Rahmens; gelesen wird über LW.rahmenBloecke, wo es um Inhalt geht */

  function kopie(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function gueltig(p) { return !!(p && typeof p === 'object' && p.blatt === true && typeof p.id === 'string' && /^[a-z0-9-]+$/.test(p.id) && typeof p.name === 'string' && p.fuer === 'dokument'); }
  function standardIds() { if (!STANDARD_IDS) { STANDARD_IDS = {}; Object.keys(LW.standardVorlagen()).forEach(function (k) { STANDARD_IDS[k] = 1; }); } return STANDARD_IDS; }

  /* ---------- Daten ---------- */
  BD.liste = function () { return Array.isArray(LW.blattDesignDaten) ? LW.blattDesignDaten.filter(gueltig) : []; };
  BD.finde = function (id) { if (id && typeof id === 'object') return gueltig(id) ? id : null; return BD.liste().filter(function (p) { return p.id === id; })[0] || null; };
  BD.aktuell = function (doc) { doc = doc || LW.zustand.doc; var b = doc && doc.blattDesign; return b && typeof b === 'object' && typeof b.id === 'string' ? b : null; };
  /* Formatvorlagen-Galerie (Ziel 4): mit Blatt-Design zuerst die Vorlagen des Designs (Marke ausDesign), dann die übrigen in ihrer Reihenfolge */
  BD.ordne = function (liste, doc) {
    var b = BD.aktuell(doc); if (!b || !Array.isArray(liste)) return liste;
    return liste.filter(function (v) { return v && v.ausDesign === b.id; }).concat(liste.filter(function (v) { return !v || v.ausDesign !== b.id; }));
  };
  /* Blatt-Designs gibt es nur für die Art «Dokument», nicht für Präsentationen und Lernpfad-Dossiers (E8 a, E22 a) */
  BD.passt = function (doc) { return !!(doc && doc.art === 'dokument' && !doc.lernpfad); };

  /* Signatur einer Vorlage ohne die Marke (E2 b) */
  function sig(v) { var o = {}; Object.keys(v || {}).sort().forEach(function (k) { if (k !== 'ausDesign') o[k] = v[k]; }); return JSON.stringify(o); }
  function esc(id) { return String(id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  /* Wird eine Vorlage bzw. ein Objektformat irgendwo benutzt? (Blöcke auf Seiten, in Stories, Muster; Zeichenvorlagen im Text; Basis/Folge anderer Vorlagen) */
  function inhaltText(doc) { return JSON.stringify([doc.seiten || [], doc.stories || null, doc.master || null, doc.muster || null]); }
  function vorlageBenutzt(doc, txt, id, ausser) {
    var e = esc(id);
    if (new RegExp('"vorlage":"' + e + '"').test(txt) || new RegExp('data-zv=\\\\"' + e + '\\\\"').test(txt)) return true;
    return Object.keys(doc.vorlagen || {}).some(function (k) { var v = doc.vorlagen[k]; return k !== id && !(ausser && ausser[k]) && v && (v.basis === id || v.folge === id); });
  }
  /* Kandidaten löschen, die nichts benutzt; eine Vorlage, die nur eine ebenfalls wegfallende Vorlage als basis/folge nennt, fällt mit weg -> gelöschte Namen */
  function unbenutzteWeg(doc, kandidaten) {
    var txt = inhaltText(doc), R = {}, n = [];
    kandidaten.forEach(function (k) { if (doc.vorlagen[k]) R[k] = 1; });
    var geaendert = true;
    while (geaendert) {
      geaendert = false;
      Object.keys(R).forEach(function (k) { if (vorlageBenutzt(doc, txt, k, R)) { delete R[k]; geaendert = true; } });
    }
    kandidaten.forEach(function (k) {
      if (!doc.vorlagen[k]) return;
      if (R[k]) { n.push(doc.vorlagen[k].name || k); delete doc.vorlagen[k]; } else delete doc.vorlagen[k].ausDesign;
    });
    return n;
  }
  function formatBenutzt(doc, txt, id) {
    var e = esc(id);
    if (new RegExp('"(objekt)?format":"' + e + '"').test(txt)) return true;   /* block.format, zelle.format, rahmen.objektformat */
    return Object.keys(doc.objektformate || {}).some(function (k) { var f = doc.objektformate[k]; return k !== id && f && f.basis === id; });
  }

  /* ---------- Schmuck (E9 M): Musterobjekte mit Marke im Muster «standard» ---------- */
  function schmuckWeg(doc) {
    var n = 0;
    function filter(m) { if (m && Array.isArray(m.elemente)) m.elemente = m.elemente.filter(function (r) { if (r && r.schmuck) { n++; return false; } return true; }); }
    filter(doc.master);
    if (doc.muster && typeof doc.muster === 'object') Object.keys(doc.muster).forEach(function (k) { filter(doc.muster[k]); });
    return n;
  }
  function schmuckRahmen(r, pid, medien, i) {
    if (!r || typeof r !== 'object') return null;
    var o = kopie(r);
    o.id = LW.neueId('r'); o.platzhalter = null; o.rolle = 'frei'; o.schmuck = pid;
    if (!o.typ) o.typ = 'form';
    if (o.typ === 'bild') {
      var mid = medien && medien[i];
      if (!mid && !o.medienId) return null;   // Bild ohne abgelegtes Medium: nicht einsetzen (BD.vorbereiten legt es vorher ab)
      if (mid) o.medienId = mid;
      delete o.datenUrl;
    }
    if (o.typ === 'text') {
      o[BL] = (Array.isArray(r[BL]) ? r[BL] : []).map(function (b) { var k = kopie(b); k.id = LW.neueId('b'); return k; });
      if (!o[BL].length) o[BL] = [LW.neuerBlock('standard')];
    } else if (!Array.isArray(o[BL])) o[BL] = [];
    return o;
  }
  /* Bilder des Schmucks (datenUrl) vor dem Anwenden als Medien ablegen -> Promise<{ index: medienId }>. Gemerkt je Dokument und Paket. */
  var medienCache = {};
  /* data:-Adresse (base64 oder Text, z. B. data:image/svg+xml;utf8,<svg…>) -> Medium */
  function bildAusDatenUrl(url, name) {
    var m = /^data:([^;,]+)((?:;[^;,]*)*),(.*)$/.exec(String(url || ''));
    if (!m) return Promise.reject(new Error('Das Bild lässt sich nicht lesen.'));
    if (/;base64/.test(m[2])) return LW.medien.ausDataUrl(url, name);
    var text; try { text = decodeURIComponent(m[3]); } catch (e) { text = m[3]; }
    return LW.medien.ausBlob(new Blob([text], { type: m[1] }), name);
  }
  BD.vorbereiten = function (doc, id) {
    var p = BD.finde(id); if (!p || !doc) return Promise.resolve({});
    var key = doc.id + '|' + p.id + '|' + (p.fassung || 1);
    if (medienCache[key]) return medienCache[key];
    var out = {}, kette = Promise.resolve(), fehler = 0;
    (p.schmuck || []).forEach(function (r, i) {
      if (!r || r.typ !== 'bild' || !r.datenUrl || !LW.medien) return;
      kette = kette.then(function () {
        return bildAusDatenUrl(r.datenUrl, p.name + ' Schmuck').then(function (m) { return LW.medien.speichere(m, doc.id); }).then(function (m) { out[i] = m.id; })
          .catch(function (e) { fehler++; console.error('LW Blatt-Design: Bild des Schmucks', e); });
      });
    });
    /* nur ein vollständiges Ergebnis merken; sonst versucht das nächste Anwenden es neu */
    medienCache[key] = kette.then(function () {
      if (fehler) { delete medienCache[key]; ui.toast(fehler === 1 ? 'Ein Bild des Seitenschmucks liess sich nicht ablegen. Das Design gilt ohne dieses Bild; wende es später nochmals an.' : fehler + ' Bilder des Seitenschmucks liessen sich nicht ablegen. Das Design gilt ohne sie; wende es später nochmals an.', 'hinweis'); }
      return out;
    });
    return medienCache[key];
  };

  /* ---------- Beenden (E20 a): Merker und Schmuck mit Marke fallen weg; die Werte (Farben, Vorlagen) bleiben, bis das Neue sie setzt ---------- */
  BD.beenden = function (doc) {
    if (!doc || !BD.aktuell(doc)) return false;
    schmuckWeg(doc);
    Object.keys(doc.vorlagen || {}).forEach(function (k) { if (doc.vorlagen[k] && doc.vorlagen[k].ausDesign) delete doc.vorlagen[k].ausDesign; });
    Object.keys(doc.objektformate || {}).forEach(function (k) { if (doc.objektformate[k] && doc.objektformate[k].ausDesign) delete doc.objektformate[k].ausDesign; });
    delete doc.blattDesign;
    return true;
  };

  /* ---------- Anwenden auf das Modell (ohne Editor; im Editor innerhalb von LW.aendern) ----------
     opt.raender: Seitenränder des Designs übernehmen (E4 c; beim Anlegen immer). opt.medien: { index: medienId } aus BD.vorbereiten.
     -> { behalten: [Name], entfernt: [Name] } oder null */
  BD.aufDoc = function (doc, id, opt) {
    opt = opt || {};
    var p = BD.finde(id); if (!p || !doc || !LW.vorlagenpakete || !LW.vorlagenpakete.aufDoc) return null;
    var alt = BD.aktuell(doc), stand = (alt && alt.stand) || {}, pv = p.vorlagen || {};
    /* E2 b: Vorlagen, die das alte Design gesetzt hat und die seither von Hand geändert sind, bleiben (wenn das neue Design sie auch setzt) */
    var hand = {}, handNamen = [];
    if (alt) Object.keys(doc.vorlagen || {}).forEach(function (k) {
      var v = doc.vorlagen[k];
      if (v && v.ausDesign === alt.id && stand[k] && sig(v) !== stand[k] && pv[k]) { hand[k] = kopie(v); handNamen.push(v.name || k); }
    });
    var altV = alt ? Object.keys(doc.vorlagen || {}).filter(function (k) { return doc.vorlagen[k] && doc.vorlagen[k].ausDesign === alt.id; }) : [];
    /* Stand vor dem ersten Blatt-Design (für «Kein Design»): Kopf und alle Vorlagen; bei einem Wechsel wird er weitergereicht */
    var vorher = alt ? (alt.vorher || null) : {
      kopf: { farben: kopie(doc.farben), design: doc.design, designFarben: kopie(doc.designFarben), stil: kopie(doc.stil), vorlagenpaket: kopie(doc.vorlagenpaket), master: !!doc.master, raender: kopie(doc.raender) },
      vorlagen: kopie(doc.vorlagen || {}), formate: Object.keys(doc.objektformate || {})
    };
    var altF = alt ? Object.keys(doc.objektformate || {}).filter(function (k) { return doc.objektformate[k] && doc.objektformate[k].ausDesign === alt.id; }) : [];
    schmuckWeg(doc);
    delete doc.blattDesign;   // damit VP.aufDoc das Blatt-Design nicht als «fremdes Paket» beendet (p.blatt ist ohnehin gesetzt)
    LW.vorlagenpakete.aufDoc(doc, p, { raender: !!opt.raender });
    /* Vorlagen des Designs markieren; von Hand geänderte zurücklegen */
    var neuStand = {};
    Object.keys(pv).forEach(function (k) {
      if (hand[k]) { doc.vorlagen[k] = hand[k]; doc.vorlagen[k].ausDesign = p.id; neuStand[k] = stand[k]; return; }
      if (doc.vorlagen[k] && typeof doc.vorlagen[k] === 'object') { doc.vorlagen[k].ausDesign = p.id; neuStand[k] = sig(doc.vorlagen[k]); }
    });
    /* Objektformate des Designs (Tabellenformat der Selbsteinschätzung) */
    if (p.objektformate && typeof p.objektformate === 'object') {
      if (!doc.objektformate || typeof doc.objektformate !== 'object') doc.objektformate = {};
      Object.keys(p.objektformate).forEach(function (k) {
        if (!/^[a-zA-Z0-9_-]+$/.test(k)) return;
        var f = kopie(p.objektformate[k]); if (!f || typeof f !== 'object') return;
        f.id = k; f.ausDesign = p.id; doc.objektformate[k] = f;
      });
    }
    /* E3 b: Vorlagen des alten Designs, die das neue nicht hat: von Hand geänderte (und Kopien) bleiben ohne Marke (E2 b); unveränderte, die es vor dem
       Design schon gab, gehen auf den Stand davor zurück; vom Design angelegte fallen weg, wenn nichts sie benutzt */
    var kandidaten = [];
    altV.forEach(function (k) {
      var v = doc.vorlagen[k]; if (pv[k] || !v) return;
      if (!stand[k] || sig(v) !== stand[k]) { delete v.ausDesign; return; }
      if (vorher && vorher.vorlagen[k]) { doc.vorlagen[k] = kopie(vorher.vorlagen[k]); return; }
      if (!vorher && standardIds()[k]) { delete v.ausDesign; return; }
      kandidaten.push(k);
    });
    var entfernt = unbenutzteWeg(doc, kandidaten), txt = inhaltText(doc);
    altF.forEach(function (k) {
      if ((p.objektformate && p.objektformate[k]) || !doc.objektformate[k]) return;
      if (formatBenutzt(doc, txt, k)) { delete doc.objektformate[k].ausDesign; return; }
      delete doc.objektformate[k];   /* nicht in der Meldung: das neue Design bringt meist ein gleichnamiges Format */
    });
    /* Schmuck (E9 M) ins Muster «standard», hinter alle übrigen Musterobjekte */
    if (Array.isArray(p.schmuck) && p.schmuck.length) {
      if (!doc.master || typeof doc.master !== 'object') doc.master = { hintergrund: null, elemente: [] };
      if (!Array.isArray(doc.master.elemente)) doc.master.elemente = [];
      if (doc.master.hintergrund === undefined) doc.master.hintergrund = null;
      var neu = p.schmuck.map(function (r, i) { return schmuckRahmen(r, p.id, opt.medien, i); }).filter(Boolean);
      doc.master.elemente = neu.concat(doc.master.elemente);
    }
    doc.blattDesign = { id: p.id, name: p.name, fassung: +p.fassung || 1, stand: neuStand };
    if (vorher) doc.blattDesign.vorher = vorher;
    return { behalten: handNamen, entfernt: entfernt };
  };

  /* ---------- Musterblatt (E6 c): Blöcke aus paket.muster mit neuen Ids und eindeutigen Feldnamen ---------- */
  function neueIds(b, doc, belegt) {
    var k = kopie(b); if (!k || typeof k !== 'object') return null;
    k.id = LW.neueId('b');
    if (k.typ === 'feld') {
      var n = LW.feldName ? LW.feldName(doc, k.beschriftung || k.name || k.art) : (k.name || 'feld'), basis = n, i = 2;
      while (belegt[n]) { n = basis + '_' + i; i++; }
      belegt[n] = 1; k.name = n;
      if (k.art === 'auswahl' && LW.feldWertFrei) k.wert = LW.feldWertFrei(doc, k.gruppe || 'auswahl', k.id);
    }
    return k;
  }
  BD.musterBloecke = function (doc, id) {
    var p = BD.finde(id), belegt = {};
    if (!p || !p.muster || !Array.isArray(p.muster[BL])) return [];
    return p.muster[BL].map(function (b) { return neueIds(b, doc, belegt); }).filter(Boolean);
  };
  /* Setzt das Musterblatt in die erste Seite eines neuen, leeren Dokuments (vor dem Bilden der Story) */
  BD.musterblatt = function (doc, id) {
    var bl = BD.musterBloecke(doc, id); if (!bl.length || !doc.seiten || !doc.seiten[0]) return false;
    var haupt = doc.seiten[0].rahmen.filter(function (r) { return r.rolle === 'haupt'; })[0] || doc.seiten[0].rahmen[0];
    if (!haupt) return false;
    if (bl[bl.length - 1].typ !== 'absatz') bl.push(LW.neuerBlock('standard'));
    haupt[BL] = bl;
    return true;
  };

  /* ---------- Im Editor anwenden und entfernen (ein Schritt, Rückfrage, Meldung) ---------- */
  function grund() {
    var d = LW.zustand.doc;
    if (!d) return 'Öffne zuerst ein Dokument.';
    if (!BD.passt(d)) return 'Blatt-Designs gibt es nur für Dokumente.';
    if (LW.zustand.modus && LW.zustand.modus !== 'bearbeiten') return 'Nur im Modus «Bearbeiten» möglich.';
    if (LW.gesperrt && LW.gesperrt()) return typeof LW.gesperrt() === 'string' ? LW.gesperrt() : 'Das Dokument ist geschützt.';
    return true;
  }
  function hatInhalt(doc) {
    var ja = false;
    (doc.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(function (r) {
      (LW.rahmenBloecke(r, doc) || []).forEach(function (b) { if (b && (b.typ !== 'absatz' || LW.textAus(b.html || '').trim())) ja = true; });
    }); });
    return ja;
  }
  function meldung(p, erg, raender) {
    var t = 'Blatt-Design «' + p.name + '» angewendet. Text und Eingaben sind unverändert.';
    if (erg && erg.behalten.length) t += ' Von Hand geändert und darum behalten: ' + erg.behalten.join(', ') + '.';
    if (erg && erg.entfernt.length) t += ' Nicht mehr gebraucht und entfernt: ' + erg.entfernt.join(', ') + '.';
    if (raender) t += ' Die Seitenränder des Designs gelten jetzt.';
    return t;
  }
  BD.anwenden = function (id, opt) {
    opt = opt || {};
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return Promise.resolve(false); }
    var p = BD.finde(id); if (!p) { ui.toast('Dieses Blatt-Design gibt es nicht.', 'hinweis'); return Promise.resolve(false); }
    if (LW.editor && LW.editor.syncAusDom) { try { LW.editor.syncAusDom(); } catch (e) { /* weiter */ } }
    var doc0 = LW.zustand.doc, alt = BD.aktuell(doc0);
    var frage = hatInhalt(doc0) && !opt.ohneFrage
      ? ui.frage('Blatt-Design «' + p.name + '» anwenden?', 'Text, Reihenfolge und Eingaben bleiben. Es ändern sich Farben, Schriften, Formatvorlagen, das Aussehen der Bausteine und der Seitenschmuck' + (alt ? ' (statt «' + alt.name + '»)' : '') + (opt.raender ? ', dazu die Seitenränder' : '') + '. Mit ⌘Z holst du das bisherige Aussehen zurück.', 'Design anwenden', 'haupt')
      : Promise.resolve(true);
    return frage.then(function (ja) {
      if (!ja) return false;
      return BD.vorbereiten(doc0, p.id).then(function (medien) {
        var erg = null;
        var ok = LW.aendern('Blatt-Design «' + p.name + '»', function (doc) { erg = BD.aufDoc(doc, p.id, { raender: !!opt.raender, medien: medien }); });
        if (ok) (ui.geloescht ? ui.geloescht(meldung(p, erg, opt.raender)) : ui.toast(meldung(p, erg, opt.raender), 'ok'));
        return !!ok;
      });
    });
  };
  /* «Kein Blatt-Design»: Vorgaben wie «Design entfernen» (68-designs.js), Schmuck und Merker weg; Vorlagen des Designs, die nichts benutzt, fallen weg */
  BD.entfernen = function () {
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return Promise.resolve(false); }
    var d0 = LW.zustand.doc, alt = BD.aktuell(d0);
    if (!alt) { ui.toast('Es gilt kein Blatt-Design.', 'hinweis'); return Promise.resolve(false); }
    var p = BD.finde(alt.id);
    var ok = LW.aendern('Kein Blatt-Design', function (doc) {
      var stand = alt.stand || {}, std = LW.standardVorlagen(), vorher = alt.vorher || null, df = doc.designFarben || {};
      var vomDesign = Object.keys(doc.vorlagen || {}).filter(function (k) { return doc.vorlagen[k] && doc.vorlagen[k].ausDesign === alt.id; });
      var unveraendert = {}; vomDesign.forEach(function (k) { if (stand[k] && sig(doc.vorlagen[k]) === stand[k]) unveraendert[k] = 1; });
      var wegF = Object.keys(doc.objektformate || {}).filter(function (k) { return doc.objektformate[k] && doc.objektformate[k].ausDesign === alt.id && !(vorher && vorher.formate.indexOf(k) >= 0); });
      /* Vorlagen, die das Design nicht selbst gesetzt hat: Schrift und Farbe, die VP.aufDoc dazu gesetzt hat, zurück auf den Stand davor */
      if (vorher) Object.keys(doc.vorlagen).forEach(function (k) {
        var v = doc.vorlagen[k], a = vorher.vorlagen[k]; if (!v || !a || v.ausDesign === alt.id) return;
        if (p && v.schrift !== a.schrift && (v.schrift === p.schrift || v.schrift === p.schriftTitel)) { if (a.schrift === undefined) delete v.schrift; else v.schrift = a.schrift; }
        if (v.farbe !== a.farbe && df[k] && String(v.farbe || '').toUpperCase() === String(df[k]).toUpperCase()) { if (a.farbe === undefined) delete v.farbe; else v.farbe = a.farbe; }
      });
      BD.beenden(doc);
      var kandidaten = [];
      vomDesign.forEach(function (k) {
        if (!unveraendert[k]) return;                                        /* von Hand geändert: bleibt (E2 b) */
        if (vorher && vorher.vorlagen[k]) { doc.vorlagen[k] = kopie(vorher.vorlagen[k]); return; }   /* gab es vorher: Stand davor */
        if (!vorher && std[k]) { doc.vorlagen[k] = kopie(std[k]); return; }   /* älteres Dokument ohne Stand davor: Vorgabe */
        kandidaten.push(k);                                                    /* vom Design angelegt: weg, wenn unbenutzt (E3 b) */
      });
      unbenutzteWeg(doc, kandidaten);
      var txt = inhaltText(doc);
      wegF.forEach(function (k) { if (!formatBenutzt(doc, txt, k)) delete doc.objektformate[k]; });
      var kopf = vorher ? vorher.kopf : {};
      ['farben', 'design', 'designFarben', 'stil', 'vorlagenpaket'].forEach(function (f) { if (kopf[f] === undefined || kopf[f] === null) delete doc[f]; else doc[f] = kopie(kopf[f]); });
      if (vorher && !kopf.master && doc.master && !(doc.master.elemente || []).length && doc.master.hintergrund == null) delete doc.master;
    });
    if (ok) (ui.geloescht ? ui.geloescht('Das Blatt-Design ist entfernt. Text und Eingaben sind unverändert.') : ui.toast('Das Blatt-Design ist entfernt.', 'ok'));
    return Promise.resolve(!!ok);
  };

  /* ---------- Miniatur: Musterblatt im Design, mit Schmuck (VP.miniatur, dieselben Regeln wie der Editor) ---------- */
  BD.probe = function (id) {
    var p = BD.finde(id); if (!p) return null;
    var doc = LW.neuesDokument('Probe', 'dokument');
    BD.aufDoc(doc, p.id, { raender: true });
    if (!BD.musterblatt(doc, p.id)) {
      doc.seiten[0].rahmen[0][BL] = [LW.neuerBlock('titel', 'Titel des Arbeitsblatts'), LW.neuerBlock('u1', 'Überschrift'),
        LW.neuerBlock('standard', 'Fliesstext im Design. So sieht ein Absatz aus, der über mehrere Zeilen läuft.'), LW.neuerBlock('hinweis', 'Ein Hinweis.')];
    }
    return doc;
  };
  /* stilEl: eigenes <style> (aus BD.karten), damit das CSS der Miniaturen nicht im gemeinsamen Element der Paket-Galerie wächst oder mit ihr verschwindet */
  BD.miniatur = function (id, breitePx, stilEl) {
    var p = BD.finde(id); if (!p || !LW.vorlagenpakete || !LW.vorlagenpakete.miniatur) return el('div', { class: 'lw-bd-leer' });
    var m;
    try { m = LW.vorlagenpakete.miniatur(p, breitePx, { doc: BD.probe(p.id), mitSchmuck: true, stilEl: stilEl }); }
    catch (e) { console.error('LW Blatt-Design Miniatur', e); return el('div', { class: 'lw-bd-leer' }); }
    /* Bild-Schmuck (E11 b) hat in der Probe kein Medium: als Bild aus der data:-Adresse an seine Stelle legen (Lage in mm auf A4 hoch) */
    var sEl = m.querySelector('.lw-vp-seite');
    if (sEl) (p.schmuck || []).forEach(function (r) {
      if (!r || r.typ !== 'bild' || !r.datenUrl || r.schmuckSeite === 'folge') return;
      sEl.appendChild(el('img', { src: r.datenUrl, alt: '', 'aria-hidden': 'true', class: 'lw-bd-mini-bild', style: { position: 'absolute', left: (+r.x || 0) + 'mm', top: (+r.y || 0) + 'mm', width: (+r.b || 10) + 'mm', height: (+r.h || 10) + 'mm', pointerEvents: 'none' } }));
    });
    return m;
  };
  /* Miniatur von «Kein Design»: leeres Blatt */
  function leerMini(breitePx) {
    var h = Math.round(breitePx * 297 / 210);
    return el('div', { class: 'lw-vp-mini', 'aria-hidden': 'true' }, [el('div', { class: 'lw-vp-blatt lw-bd-leerblatt', style: { width: Math.round(breitePx) + 'px', height: h + 'px' } })]);
  }

  /* ---------- Kartenreihe (Neues Dokument und Wechsel) ----------
     opt: { gewaehlt: id|null, breite: px, beiWahl: function(id|null), aktuell: id|null } -> { el, wert() } */
  BD.karten = function (opt) {
    opt = opt || {};
    var gewaehlt = opt.gewaehlt || null, breite = opt.breite || 120;
    var reihe = el('div', { class: 'lw-bd-karten', role: 'radiogroup', 'aria-label': 'Blatt-Design' });
    var stilEl = el('style', { class: 'lw-bd-mini-css' }); reihe.appendChild(stilEl);   /* geht mit dem Dialog weg */
    var eintraege = [{ id: null, name: 'Kein Design' }].concat(BD.liste());
    var knoepfe = [];
    function markiere() { knoepfe.forEach(function (k) { var an = (k.getAttribute('data-bd') || null) === (gewaehlt || null) || (!gewaehlt && k.getAttribute('data-bd') === ''); k.setAttribute('aria-checked', an ? 'true' : 'false'); k.tabIndex = an ? 0 : -1; }); }
    var beobachter = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(function (ein) {
      if (!reihe.isConnected) { beobachter.disconnect(); return; }
      ein.forEach(function (e) { if (!e.isIntersecting) return; var t = e.target; beobachter.unobserve(t); var id = t.getAttribute('data-bd-mini'); t.textContent = ''; t.appendChild(BD.miniatur(id, breite, stilEl)); });
    }, { rootMargin: '200px' }) : null;
    eintraege.forEach(function (d) {
      var platz = el('span', { class: 'lw-bd-bild', data: d.id ? { 'bd-mini': d.id } : {} });
      if (!d.id) platz.appendChild(leerMini(breite));
      else if (beobachter) { platz.style.width = breite + 'px'; platz.style.height = Math.round(breite * 297 / 210) + 'px'; beobachter.observe(platz); }
      else platz.appendChild(BD.miniatur(d.id, breite, stilEl));
      var k = el('button', { type: 'button', role: 'radio', class: 'lw-bd-karte lw-w lw-wahlkarte', 'aria-checked': 'false', data: { bd: d.id || '' },
        'aria-label': d.id ? 'Blatt-Design «' + d.name + '»' + (opt.aktuell === d.id ? ', aktuell' : '') : 'Kein Blatt-Design' }, [
        platz, el('span', { class: 'lw-bd-name', text: d.name + (opt.aktuell && opt.aktuell === d.id ? ' (aktuell)' : '') })]);
      k.addEventListener('click', function () { gewaehlt = d.id; markiere(); if (opt.beiWahl) opt.beiWahl(gewaehlt); });
      knoepfe.push(k); reihe.appendChild(k);
    });
    reihe.addEventListener('keydown', function (e) {
      var r = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!r) return;
      var i = knoepfe.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); e.stopPropagation(); var n = knoepfe[(i + r + knoepfe.length) % knoepfe.length]; n.focus(); n.click();
    });
    /* Gewählte Karte in der Reihe ins Bild holen (waagrecht im Dialog «Neues Dokument», senkrecht im Dialog «Blatt-Design»); nur die Reihe scrollt */
    function zeigeGewaehlt() {
      var c = reihe.querySelector('[aria-checked="true"]'); if (!c || !reihe.isConnected) return;
      var rr = reihe.getBoundingClientRect(), cr = c.getBoundingClientRect();
      if (reihe.scrollWidth > reihe.clientWidth && (cr.left < rr.left || cr.right > rr.right)) reihe.scrollLeft += cr.left - rr.left - 8;
      if (reihe.scrollHeight > reihe.clientHeight && (cr.top < rr.top || cr.bottom > rr.bottom)) reihe.scrollTop += cr.top - rr.top - 8;
    }
    markiere();
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () { requestAnimationFrame(zeigeGewaehlt); });
    return { el: reihe, wert: function () { return gewaehlt; }, setze: function (id) { gewaehlt = id || null; markiere(); zeigeGewaehlt(); }, ende: function () { if (beobachter) beobachter.disconnect(); } };
  };

  /* ---------- Dialog «Blatt-Design» (Wechsel im Dokument) ---------- */
  var dlg = null;
  BD.zeigen = function () {
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    if (dlg && dlg.el && dlg.el.parentNode) return true;
    var doc = LW.zustand.doc, akt = BD.aktuell(doc);
    var karten = BD.karten({ gewaehlt: akt ? akt.id : null, aktuell: akt ? akt.id : null, breite: 132 });
    var raender = el('input', { type: 'checkbox', id: 'lw-bd-raender' });
    var inhalt = el('div', { class: 'lw-bd' }, [
      el('p', { class: 'lw-text-leise', text: 'Ein Blatt-Design legt Farben, Schriften, Formatvorlagen, das Aussehen der Bausteine und den Seitenschmuck fest. Text, Reihenfolge und Eingaben bleiben, wie sie sind. Jede Wahl ist ein Schritt, den du mit ⌘Z zurücknehmen kannst.' }),
      karten.el,
      el('label', { class: 'lw-bd-schalter', for: 'lw-bd-raender' }, [raender, el('span', { text: 'Seitenränder des Designs übernehmen' })])
    ]);
    dlg = ui.dialog({ titel: 'Blatt-Design', breite: 760, klasse: 'lw-dialog--blattdesign', inhalt: inhalt, beimSchliessen: function () { dlg = null; karten.ende(); }, knoepfe: [
      { text: 'Abbrechen', art: 'ghost', id: 'zu' },
      { text: 'Anwenden', art: 'haupt', id: 'anwenden', aktion: function () {
        var w = karten.wert(), a = BD.aktuell(LW.zustand.doc);
        if (!w) { if (a) BD.entfernen(); return true; }
        if (a && a.id === w && !raender.checked) { ui.toast('Dieses Blatt-Design gilt schon.', 'hinweis'); return true; }
        BD.anwenden(w, { raender: raender.checked });
        return true;
      } }] });
    return true;
  };

  /* ---------- Befehle ---------- */
  LW.befehl('blattdesign.zeigen', { titel: 'Blatt-Design', aktiv: function () { var g = grund(); return g === true ? true : g; }, ausfuehren: function () { return BD.zeigen(); } });
  LW.befehl('blattdesign.anwenden', { titel: 'Blatt-Design anwenden', versteckt: true, aktiv: function () { var g = grund(); return g === true ? true : g; }, ausfuehren: function (id, opt) { return id ? BD.anwenden(id, opt) : BD.zeigen(); } });
  LW.befehl('blattdesign.entfernen', { titel: 'Kein Blatt-Design', versteckt: true, aktiv: function () { var g = grund(); return g === true ? true : g; }, ausfuehren: function () { return BD.entfernen(); } });
})();
