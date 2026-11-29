/* == 53-verzeichnis.js: Inhalts-, Stichwort- und Abbildungsverzeichnis (W23): einfügen, ändern, entfernen, Hinweise. Besitzer: Paket B ==
   Der Block «verzeichnis» (Rechnen, Zeichnen, Nachführen) liegt im Kern (07-dossier.js). Hier stehen nur Befehle, Dialoge und Hinweise.
   Nicht drin (bewusst): Verzeichnis in Präsentationen, Verzeichnisse in Tabellenzellen.
   Dossier-Bau A-vz: wählbare Stile (A2-01 bis A2-04 und V1 bis V4), Füllzeichen, Ebenen 1 bis 4, Nummern, Kürzel-Kapseln (Absatzeigenschaft
   block.kuerzel), Tabellenverzeichnis (art 'tabellen': Absätze «Tabelle N: …» direkt über oder unter einer Tabelle).
   Die Stile sind reine Anzeige: Der Kern (07-dossier.js) zeichnet die Einträge wie bisher, dekoriere() ergänzt sie nach jedem schmuecke(); das CSS steht in 91b-dossier-a.css («== vz ==»).
   Block-Felder (alle freiwillig): stil, fuell ('punkte'|'linie'|'keine'), nummern (bool), legende (bool), farbe (Hex, Akzent). Exporte (Word, PowerPoint) lesen nur D.verzeichnis (Text, Ebene, Seite). */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, D = LW.dossier, el = LW.ui.el, ui = LW.ui;
  var ARTEN = ['inhalt', 'stichwort', 'abbildungen', 'tabellen'];
  var EBENEN = { 1: 'Nur Überschrift 1', 2: 'Überschrift 1 und 2', 3: 'Überschrift 1 bis 3', 4: 'Überschrift 1 bis 4' };
  var ORTE = { marke: 'An der Schreibmarke (nach dem aktuellen Absatz)', anfang: 'Auf neuer Seite am Anfang' };
  var LEER = {
    inhalt: 'Es gibt noch keine Überschriften. Setze Überschriften mit den Formatvorlagen «Überschrift 1» bis «Überschrift 3», dann erscheinen sie hier von selbst.',
    stichwort: 'Es sind noch keine Stichworte markiert. Markiere Wörter im Text als Stichwort, dann erscheinen sie hier von selbst.',
    abbildungen: 'Es gibt noch keine beschrifteten Abbildungen. Gib einem Bild eine Beschriftung, dann erscheint es hier von selbst.',
    tabellen: 'Es gibt noch keine beschrifteten Tabellen. Schreibe direkt über oder unter eine Tabelle einen Absatz wie «Tabelle 1: Titel», dann erscheint sie hier von selbst.'
  };
  if (!D.VERZEICHNISSE.tabellen) D.VERZEICHNISSE.tabellen = 'Tabellenverzeichnis';
  var FUELL = { punkte: 'Punkte', linie: 'Linie', keine: 'Keine' };
  /* Stile (Kennungen aus dem Katalog A2). fuell/nummern/ebenen = Vorgabe beim Wählen des Stils (im Dialog änderbar). */
  var STILE = [
    { id: 'standard', name: 'Standard', fuell: 'punkte', nummern: false },
    { id: 'a', kennung: 'A2-01 · A', name: 'Kürzel-Kapseln', fuell: 'punkte', nummern: false, legende: true },
    { id: 'b', kennung: 'A2-02 · B', name: 'Dreistufig', fuell: 'punkte', nummern: false },
    { id: 'c', kennung: 'A2-03 · C', name: 'Klassisch, Kapitälchen', fuell: 'punkte', nummern: false },
    { id: 'z', kennung: 'A2-04 · C', name: 'Zusammenfassung (nur Ebene 1)', fuell: 'punkte', nummern: true, ebenen: 1 },
    { id: 'v1', kennung: 'A2-01 · V1', name: 'Sandband je Kapitel, ohne Füllzeichen', fuell: 'keine', nummern: true },
    { id: 'v2', kennung: 'A2-01 · V2', name: 'Kapitelnummer im Kreis', fuell: 'punkte', nummern: true },
    { id: 'v3', kennung: 'A2-01 · V3', name: 'Farbbalken je Kapitel', fuell: 'keine', nummern: true },
    { id: 'v4', kennung: 'A2-03 · V4', name: 'Zweispaltig, Nummer im Kasten', fuell: 'keine', nummern: true }
  ];
  function stilVon(id) { for (var i = 0; i < STILE.length; i++) if (STILE[i].id === id) return STILE[i]; return STILE[0]; }
  /* Kürzel-Kapseln: Farbe nach den Buchstaben am Anfang (E, W, AA, ES, LC, V …), sonst Braun; eigene Farbe am Absatz (kuerzelFarbe) geht vor */
  var KAPSELN = {
    E: { bg: '#b99268', fg: '#ffffff', name: 'Einstieg' }, W: { bg: '#8b4303', fg: '#ffffff', name: 'Wissen' },
    AA: { bg: '#391809', fg: '#ffffff', name: 'Arbeitsauftrag' }, ES: { bg: '#eca204', fg: '#391809', name: 'Ergebnissicherung' },
    LC: { bg: '#eca204', fg: '#391809', name: 'Lerncheck' }, V: { bg: '#7a3b10', fg: '#ffffff', name: 'Vertiefung' }
  };
  var KAPSEL_REIHE = ['E', 'W', 'AA', 'ES', 'LC', 'V'], KAPSEL_STD = { bg: '#5a3d29', fg: '#ffffff' };
  function hexOk(h) { return typeof h === 'string' && /^#[0-9a-fA-F]{6}$/.test(h); }
  function vorsilbe(t) { var m = /^[A-Za-zÄÖÜäöü]+/.exec(String(t || '').trim()); return m ? m[0].toUpperCase() : ''; }
  function kapsel(text, eigene) {
    var k = KAPSELN[vorsilbe(text)] || KAPSEL_STD, bg = hexOk(eigene) ? eigene : k.bg, fg = k.fg;
    if (hexOk(eigene)) { var n = parseInt(eigene.slice(1), 16), l = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255); fg = l > 150 ? '#391809' : '#ffffff'; }
    return { bg: bg, fg: fg };
  }
  /* Nummern «1», «1.1», «1.1.1» aus der Folge der Ebenen (reine Funktion) */
  function nummern(liste) {
    var z = [0, 0, 0, 0, 0];
    return liste.map(function (e) {
      var eb = Math.max(1, Math.min(4, +e.ebene || 1)); z[eb]++;
      for (var i = eb + 1; i <= 4; i++) z[i] = 0;
      var teile = []; for (var j = 1; j <= eb; j++) teile.push(z[j] || 1);
      return teile.join('.');
    });
  }
  /* Tabellenverzeichnis: Absatz «Tabelle 3: Titel» (auch «Tabelle: …», «Tabelle 3. …», «Tabelle 3 – …») direkt über oder unter einer Tabelle */
  var TAB_RE = /^Tabelle\s*(?:\d+[a-z]?)?\s*[:.\u2013\u2014-]\s*\S/i;
  function tabellenEintraege(doc) {
    var ix = D.index(doc), out = [];
    ((doc && doc.seiten) || []).forEach(function (s) {
      (s.rahmen || []).forEach(function (r) {
        if (!r || r.typ !== 'text') return;
        var bl = LW.rahmenBloecke(r, doc);
        bl.forEach(function (b, i) {
          if (!b || !(b.typ === 'absatz' || !b.typ)) return;
          var v = bl[i - 1], n = bl[i + 1];
          if (!((v && v.typ === 'tabelle') || (n && n.typ === 'tabelle'))) return;
          var t = String(D.textOhne(b.html) || '').replace(/\s+/g, ' ').trim();
          if (TAB_RE.test(t)) out.push({ blockId: b.id, text: t, seite: ix.seiteVon[b.id] || 0, ab: ix.abVon[b.id] || 0 });
        });
      });
    });
    return out;
  }
  /* Einhängen in den Kern (07-dossier.js): Verzeichnisliste (Tabellen, Ebene 4), Stand für das Nachführen, Dekoration nach dem Schmücken */
  var verzeichnisVor = D.verzeichnis, neuVor = D.neuesVerzeichnis, standVor = D.stand, schmueckeVor = D.schmuecke;
  D.verzeichnis = function (doc, block) {
    var art = block && block.art;
    if (art === 'tabellen') {
      var abN = (D.index(doc).abVon[block.id]) || 0;
      return tabellenEintraege(doc).filter(function (e) { return e.ab === abN; }).map(function (e) { return { text: e.text, ebene: 1, seiten: [e.seite], blockId: e.blockId }; });
    }
    if (block && (art === 'inhalt' || !art) && +block.ebenen === 4) {
      var ix = D.index(doc), ab = ix.abVon[block.id] || 0;
      return ix.ueberschriften.filter(function (u) { return u.ebene <= 4 && (u.ab || 0) === ab; }).map(function (u) { return { text: u.text, ebene: u.ebene, seiten: [u.seite], blockId: u.blockId }; });
    }
    return verzeichnisVor.apply(this, arguments);
  };
  D.neuesVerzeichnis = function (art, titel, ebenen) {
    var v = neuVor.apply(this, arguments);
    if (+ebenen === 4) v.ebenen = 4;
    return v;
  };
  function kuerzelStand(doc) {
    var l = [];
    D.jederBlock(doc, function (b) { if (b && b.kuerzel) l.push([b.id, b.kuerzel, b.kuerzelFarbe || '']); });
    return l;
  }
  D.stand = function (doc) {
    var s = standVor.apply(this, arguments);
    if (s == null) return s;
    try { return s + '|' + JSON.stringify([tabellenEintraege(doc).map(function (e) { return [e.blockId, e.text, e.seite, e.ab]; }), kuerzelStand(doc)]); } catch (e) { return s; }
  };

  /* ---------- Hilfen ---------- */
  function grund() {
    var doc = LW.zustand.doc;
    if (!doc) return 'Öffne zuerst ein Dokument.';
    if (doc.art !== 'dokument') return 'Verzeichnisse gibt es nur in Dokumenten, nicht in Präsentationen.';
    if (LW.zustand.modus !== 'bearbeiten') return 'Verzeichnisse lassen sich nur im Modus «Bearbeiten» ändern.';
    if (doc.nurLesen) return 'Dieses Dokument ist nur zum Lesen offen.';
    return true;
  }
  function bearbeitenOk() {
    var g = grund();
    if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    return true;
  }
  function textRahmen(r) { return r && r.typ === 'text' && Array.isArray(r.bloecke); }
  function alleVerzeichnisse(doc) {
    var out = [];
    ((doc && doc.seiten) || []).forEach(function (s, si) {
      (s.rahmen || []).forEach(function (r) {
        if (!textRahmen(r)) return;
        LW.rahmenBloecke(r, doc).forEach(function (b) { if (b && b.typ === 'verzeichnis') out.push({ block: b, seite: s, nr: si + 1, rahmen: r }); });
      });
    });
    return out;
  }
  function finde(doc, blockId) {
    var f = alleVerzeichnisse(doc);
    for (var i = 0; i < f.length; i++) if (f[i].block.id === blockId) return f[i];
    return null;
  }


  /* ---------- Stile: Felder, Einträge, Dekoration ---------- */
  function stilFelder(b) {
    var st = stilVon(b && b.stil);
    return {
      stil: st.id, fuell: FUELL[b && b.fuell] ? b.fuell : 'punkte',
      nummern: b && typeof b.nummern === 'boolean' ? b.nummern : !!st.nummern,
      legende: b && typeof b.legende === 'boolean' ? b.legende : !!st.legende,
      farbe: b && hexOk(b.farbe) ? b.farbe : ''
    };
  }
  /* Schreibt die Felder in den Block; Vorgaben werden nicht gespeichert (der Block bleibt so klein wie bisher) */
  function setzeFelder(b, w) {
    var st = stilVon(w.stil);
    ['stil', 'fuell', 'nummern', 'legende', 'farbe'].forEach(function (k) { delete b[k]; });
    if (st.id !== 'standard') { b.stil = st.id; b.nummern = !!w.nummern; if (st.id === 'a') b.legende = !!w.legende; }
    if (w.fuell && w.fuell !== 'punkte' && FUELL[w.fuell]) b.fuell = w.fuell;
    if (hexOk(w.farbe)) b.farbe = w.farbe;
    return b;
  }
  /* Gleiche Einträge wie der Kern (07-dossier.js, fuelleVerzeichnis), für die Vorschau im Dialog */
  function baueProbe(huelle, block, liste) {
    huelle.textContent = '';
    if (block.titel) huelle.appendChild(el('div', { class: 'lw-vz-titel', text: block.titel }));
    liste.forEach(function (e) {
      huelle.appendChild(el('div', { class: 'lw-vz-eintrag', data: { ebene: String(e.ebene), ziel: e.blockId || '' } }, [
        el('span', { class: 'lw-vz-text', text: e.text }), el('span', { class: 'lw-vz-punkte', 'aria-hidden': 'true' }), el('span', { class: 'lw-vz-seite', text: e.seiten.join(', ') })
      ]));
    });
  }
  /* Ergänzt die vom Kern gezeichneten Einträge: Attribute für das CSS, Nummern, Kürzel-Kapseln, Legende. Mehrfach aufrufbar. */
  function dekoriere(huelle, block, doc, liste) {
    var w = stilFelder(block);
    Array.prototype.forEach.call(huelle.querySelectorAll('.lw-vz-nr, .lw-vz-kap, .lw-vz-legende'), function (x) { x.remove(); });
    if (w.stil === 'standard') huelle.removeAttribute('data-stil'); else huelle.setAttribute('data-stil', w.stil);
    if (w.fuell === 'punkte') huelle.removeAttribute('data-fuell'); else huelle.setAttribute('data-fuell', w.fuell);
    if (w.farbe) huelle.style.setProperty('--vz-akzent', w.farbe); else huelle.style.removeProperty('--vz-akzent');
    if (w.stil === 'standard' && !w.nummern) return;
    var eintraege = huelle.querySelectorAll('.lw-vz-eintrag');
    if (!liste || liste.length !== eintraege.length) return;
    var nr = nummern(liste), kuerzel = {}, kap = -1, benutzt = [];
    if (w.stil === 'a' && doc) D.jederBlock(doc, function (b) { if (b && b.kuerzel) kuerzel[b.id] = b; });
    Array.prototype.forEach.call(eintraege, function (z, i) {
      var e = liste[i], text = z.querySelector('.lw-vz-text');
      if (e.ebene === 1) kap++;
      z.setAttribute('data-kap', String(Math.max(0, kap) % 5));
      if (w.stil === 'a') {
        var kb = kuerzel[e.blockId];
        if (kb) {
          var f = kapsel(kb.kuerzel, kb.kuerzelFarbe), c = el('span', { class: 'lw-vz-kap', text: String(kb.kuerzel) });
          c.style.background = f.bg; c.style.color = f.fg;
          z.insertBefore(c, z.firstChild);
          var vs = vorsilbe(kb.kuerzel); if (KAPSELN[vs] && benutzt.indexOf(vs) < 0) benutzt.push(vs);
        }
      } else if (w.nummern) {
        z.insertBefore(el('span', { class: 'lw-vz-nr', text: nr[i] }), text);
      }
    });
    if (w.stil === 'a' && w.legende && benutzt.length) {
      var leg = el('div', { class: 'lw-vz-legende' });
      KAPSEL_REIHE.filter(function (k) { return benutzt.indexOf(k) >= 0; }).forEach(function (k) {
        var c = el('span', { class: 'lw-vz-kap', text: k }); c.style.background = KAPSELN[k].bg; c.style.color = KAPSELN[k].fg;
        leg.appendChild(c); leg.appendChild(el('span', { class: 'lw-vz-legende-text', text: KAPSELN[k].name }));
      });
      var titel = huelle.querySelector('.lw-vz-titel');
      huelle.insertBefore(leg, titel ? titel.nextSibling : huelle.firstChild);
    }
  }
  D.schmuecke = function (sEl, seite, opt) {
    var r = schmueckeVor.apply(this, arguments);
    try {
      var doc = (opt && opt.doc) || LW.zustand.doc;
      var felder = sEl && sEl.querySelectorAll ? sEl.querySelectorAll('.lw-fest[data-typ="verzeichnis"]') : [];
      if (!doc || !felder.length) return r;
      var bl = {};
      var sd = (doc.seiten || []).filter(function (x) { return seite && x.id === seite.id; })[0] || seite;
      ((sd && sd.rahmen) || []).forEach(function (rr) { LW.rahmenBloecke(rr, doc).forEach(function (b) { if (b.typ === 'verzeichnis') bl[b.id] = b; }); });
      Array.prototype.forEach.call(felder, function (v) {
        var b = bl[v.getAttribute('data-block')]; if (!b) return;
        dekoriere(v, b, doc, D.verzeichnis(doc, b));
      });
    } catch (e) { console.error('LW Verzeichnisstil', e); }
    return r;
  };

  /* ---------- Dialog (neu und ändern) ---------- */
  var BEISPIEL = {
    inhalt: [['Einstieg', 1, 3], ['Worum es geht', 2, 4], ['Ziele', 2, 5], ['Wissen', 1, 7], ['Grundlagen', 2, 8], ['Begriffe', 3, 8], ['Vertiefung', 2, 11], ['Lerncheck', 1, 14]],
    stichwort: [['Autonomie', 1, 4], ['Bedürfnis', 1, 6], ['Ressource', 1, 9]],
    abbildungen: [['Abbildung 1: Modell', 1, 4], ['Abbildung 2: Ablauf', 1, 9]],
    tabellen: [['Tabelle 1: Übersicht', 1, 5], ['Tabelle 2: Vergleich', 1, 10]]
  };
  function dialog(opt) {   // opt: { art, blockId (ändern), auswahl (einfügen) }
    if (!bearbeitenOk()) return false;
    var doc = LW.zustand.doc, alt = opt.blockId ? finde(doc, opt.blockId) : null;
    if (opt.blockId && !alt) { ui.toast('Dieses Verzeichnis gibt es nicht mehr.', 'hinweis'); return false; }
    var b = alt ? alt.block : null;
    var art0 = ARTEN.indexOf(b ? b.art : opt.art) >= 0 ? (b ? b.art : opt.art) : 'inhalt';
    var auswahl = opt.auswahl || { seitenId: LW.zustand.seitenId, rahmenId: null, blockIds: [] };
    var w0 = stilFelder(b);

    var fArt = el('select', { class: 'lw-auswahl', 'aria-label': 'Art', 'data-feld': 'art' },
      ARTEN.map(function (a) { return el('option', { value: a, text: D.VERZEICHNISSE[a] }); }));
    fArt.value = art0;
    var fTitel = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '120', 'aria-label': 'Titel', 'data-feld': 'titel' });
    fTitel.value = b ? (b.titel || '') : D.VERZEICHNISSE[art0];
    var fEbenen = el('select', { class: 'lw-auswahl', 'aria-label': 'Ebenen', 'data-feld': 'ebenen' },
      [1, 2, 3, 4].map(function (n) { return el('option', { value: String(n), text: EBENEN[n] }); }));
    fEbenen.value = String(Math.max(1, Math.min(4, b ? (+b.ebenen || 3) : 3)));
    var ebenenBox = el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Ebenen' }), fEbenen]);
    var fStil = el('select', { class: 'lw-auswahl', 'aria-label': 'Stil', 'data-feld': 'stil' },
      STILE.map(function (x) { return el('option', { value: x.id, text: x.name }); }));
    fStil.value = w0.stil;
    var fFuell = el('select', { class: 'lw-auswahl', 'aria-label': 'Füllzeichen', 'data-feld': 'fuell' },
      Object.keys(FUELL).map(function (k) { return el('option', { value: k, text: FUELL[k] }); }));
    fFuell.value = w0.fuell;
    var fNummern = el('input', { class: 'lw-schalter', type: 'checkbox', 'aria-label': 'Nummern vor den Einträgen', 'data-feld': 'nummern' }); fNummern.checked = w0.nummern;
    var fLegende = el('input', { class: 'lw-schalter', type: 'checkbox', 'aria-label': 'Legende der Kürzel', 'data-feld': 'legende' }); fLegende.checked = w0.legende;
    var fFarbe = el('input', { class: 'lw-eingabe', type: 'color', 'aria-label': 'Akzentfarbe', 'data-feld': 'farbe' }); fFarbe.value = w0.farbe || '#8b4303';
    var farbeAn = !!w0.farbe;
    var fFarbeWeg = el('button', { class: 'lw-knopf lw-knopf--ghost', type: 'button', text: 'Standardfarbe' });
    var nummernBox = el('label', { class: 'lw-schalter-zeile' }, [fNummern, 'Nummern vor den Einträgen (1, 1.1, …)']);
    var legendeBox = el('label', { class: 'lw-schalter-zeile' }, [fLegende, 'Legende der Kürzel oben anzeigen']);
    var kuerzelHinweis = el('p', { class: 'lw-text-leise', text: 'Kürzel setzt du an der Überschrift: Schreibmarke in die Überschrift, dann Rechtsklick und «Kürzel für das Verzeichnis …».' });
    var vorschau = el('div', { class: 'lw-vzd-vorschau', role: 'region', 'aria-label': 'Vorschau der Einträge', 'data-feld': 'vorschau' });
    var letzteArt = art0, beruehrt = { fuell: !!b, nummern: !!b, ebenen: !!b };

    function felder() { return { stil: fStil.value, fuell: fFuell.value, nummern: fNummern.checked, legende: fLegende.checked, farbe: farbeAn ? fFarbe.value : '' }; }
    function probe() { var p = D.neuesVerzeichnis(fArt.value, fTitel.value, fEbenen.value); setzeFelder(p, felder()); return p; }
    function zeichneVorschau() {
      var st = stilVon(fStil.value);
      ebenenBox.hidden = fArt.value !== 'inhalt';
      nummernBox.hidden = st.id === 'a'; legendeBox.hidden = kuerzelHinweis.hidden = st.id !== 'a';
      var p = probe(), liste = D.verzeichnis(doc, p), max = 8, beispiel = false;
      vorschau.textContent = '';
      if (!liste.length) {
        beispiel = true;
        liste = (BEISPIEL[fArt.value] || BEISPIEL.inhalt).filter(function (x) { return fArt.value !== 'inhalt' || x[1] <= (+fEbenen.value || 3); }).map(function (x) { return { text: x[0], ebene: x[1], seiten: [x[2]] }; });
        if (st.id === 'z') liste = liste.filter(function (x) { return x.ebene === 1; });
        vorschau.appendChild(el('p', { class: 'lw-vzd-leer', text: LEER[fArt.value] + ' So sähe es mit Beispieleinträgen aus:' }));
      }
      var kopie = liste.slice(0, max), huelle = el('div', { class: 'lw-verzeichnis', 'data-art': fArt.value });
      baueProbe(huelle, p, kopie);
      dekoriere(huelle, p, beispiel ? null : doc, kopie);
      vorschau.appendChild(el('div', { class: 'lw-vz-probe' }, [huelle]));
      vorschau.appendChild(el('p', { class: 'lw-vzd-zaehler', text: beispiel ? 'Beispiel, noch keine Einträge im Dokument.' : (liste.length > max ? 'Das sind die ersten ' + max + ' von ' + liste.length + ' Einträgen.' : (liste.length === 1 ? '1 Eintrag' : liste.length + ' Einträge')) }));
    }
    fArt.addEventListener('change', function () {
      // Der Vorgabetitel folgt der Art, solange du ihn nicht selbst geändert hast
      if (fTitel.value === D.VERZEICHNISSE[letzteArt]) fTitel.value = D.VERZEICHNISSE[fArt.value];
      letzteArt = fArt.value; zeichneVorschau();
    });
    fStil.addEventListener('change', function () {
      var st = stilVon(fStil.value);   // Vorgaben des Stils, solange du sie nicht selbst geändert hast
      if (!beruehrt.fuell) fFuell.value = st.fuell;
      if (!beruehrt.nummern) fNummern.checked = !!st.nummern;
      if (!beruehrt.ebenen && st.ebenen) fEbenen.value = String(st.ebenen);
      fLegende.checked = !!st.legende || fLegende.checked;
      zeichneVorschau();
    });
    fFuell.addEventListener('change', function () { beruehrt.fuell = true; zeichneVorschau(); });
    fNummern.addEventListener('change', function () { beruehrt.nummern = true; zeichneVorschau(); });
    fLegende.addEventListener('change', zeichneVorschau);
    fEbenen.addEventListener('change', function () { beruehrt.ebenen = true; zeichneVorschau(); });
    fFarbe.addEventListener('input', function () { farbeAn = true; zeichneVorschau(); });
    fFarbeWeg.addEventListener('click', function () { farbeAn = false; zeichneVorschau(); });
    zeichneVorschau();

    var fOrt = alt ? null : el('select', { class: 'lw-auswahl', 'aria-label': 'Ort', 'data-feld': 'ort' }, Object.keys(ORTE).map(function (k) { return el('option', { value: k, text: ORTE[k] }); }));
    var inhalt = el('div', { class: 'lw-feldgruppe lw-vzd' }, [
      el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Art' }), fArt]),
      el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Titel' }), fTitel]),
      el('p', { class: 'lw-text-leise', text: 'Lass den Titel leer, wenn das Verzeichnis ohne Titel erscheinen soll.' }),
      ebenenBox,
      el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Stil' }), fStil]),
      el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Füllzeichen vor der Seitenzahl' }), fFuell]),
      nummernBox, legendeBox, kuerzelHinweis,
      el('div', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Akzentfarbe' }), el('div', { class: 'lw-feld-reihe' }, [fFarbe, fFarbeWeg])]),
      fOrt ? el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Ort' }), fOrt]) : null,
      el('h3', { text: 'Vorschau' }), vorschau
    ].filter(Boolean));
    var knoepfe = [];
    if (alt) knoepfe.push({ text: 'Entfernen', art: 'ghost', id: 'entfernen', aktion: function () {
      var ok = LW.aendern('Verzeichnis entfernen', function (d) { entferne(d, opt.blockId); });
      if (ok) (ui.geloescht ? ui.geloescht('Verzeichnis entfernt.') : ui.toast('Verzeichnis entfernt.', 'ok'));
      return ok || true;
    } });
    knoepfe.push({ text: 'Abbrechen', art: 'ghost', id: 'abbrechen' });
    knoepfe.push({ text: alt ? 'Übernehmen' : 'Einfügen', art: 'haupt', id: 'ok', aktion: function () {
      var art = fArt.value, titel = String(fTitel.value || '').replace(/[\r\n]+/g, ' ').trim(), ebenen = +fEbenen.value, w = felder();
      if (alt) {
        return !!LW.aendern('Verzeichnis ändern', function (d) {
          var g = finde(d, opt.blockId); if (!g) throw new Error('Dieses Verzeichnis gibt es nicht mehr.');
          g.block.art = art; g.block.titel = titel; g.block.ebenen = Math.max(1, Math.min(4, ebenen || 3));
          setzeFelder(g.block, w);
        });
      }
      return setzeEin(art, titel, ebenen, fOrt ? fOrt.value : 'marke', auswahl, w);
    } });
    var dlg = ui.dialog({ eingabe: true, titel: alt ? 'Verzeichnis ändern' : 'Verzeichnis einfügen', breite: 600, klasse: 'lw-dialog--verzeichnis', inhalt: inhalt, knoepfe: knoepfe });
    return dlg;
  }
  function entferne(doc, blockId) {
    var f = finde(doc, blockId); if (!f) return;
    var nb = LW.rahmenBloecke(f.rahmen, doc).filter(function (b) { return b.id !== blockId; });
    if (!nb.length) nb.push(LW.neuerBlock(LW.rahmenVorlage(f.rahmen)));
    f.rahmen.bloecke = nb;   // Story-sicher
  }

  /* ---------- Einfügen: ein Rückgängig-Schritt ---------- */
  /* Fügt Blöcke ein (Verzeichnis, Tabellen, Absätze aus 53b-nachschlagen.js). liste: [Block]; ort 'marke' (nach dem Block der Schreibmarke) oder 'anfang'
     (nur Verzeichnis: eigene Seite am Anfang); a = Auswahl aus E.auswahl(). Gibt die Id des ersten Blocks zurück oder null. Ein Rückgängig-Schritt. */
  function fuegeBloeckeEin(liste, titel, ort, a) {
    var neuId = null, seitenId = a.seitenId || LW.zustand.seitenId;
    var ok = LW.aendern(titel, function (doc) {
      var letzter = liste[liste.length - 1], hinten = letzter.typ === 'tabelle';
      function brauchtPlatz(danach) { return !danach || (hinten ? !(danach.typ === 'absatz' || !danach.typ) : !LW.istTextblock(danach)); }
      if (ort === 'anfang') {
        var neu = LW.neueSeite(doc, 'text'), r0 = null;
        neu.rahmen.forEach(function (r) { if (!r0 && textRahmen(r)) r0 = r; });
        if (!r0) throw new Error('Die neue Seite hat keinen Textrahmen.');
        r0.bloecke = liste.concat([LW.neuerBlock(LW.rahmenVorlage(r0))]);
        doc.seiten.splice(0, 0, neu);
        neuId = liste[0].id; seitenId = neu.id;
        return;
      }
      var seite = null;
      doc.seiten.forEach(function (s) { if (s.id === seitenId) seite = s; });
      if (!seite) seite = doc.seiten[0];
      var rahmen = null;
      seite.rahmen.forEach(function (r) { if (textRahmen(r) && r.id === a.rahmenId) rahmen = r; });
      if (!rahmen) seite.rahmen.forEach(function (r) { if (!rahmen && textRahmen(r) && r.rolle === 'haupt') rahmen = r; });
      if (!rahmen) seite.rahmen.forEach(function (r) { if (!rahmen && textRahmen(r)) rahmen = r; });
      if (!rahmen) throw new Error('Auf dieser Seite gibt es keinen Textrahmen für diesen Baustein.');
      var nb = LW.rahmenBloecke(rahmen, doc).slice(), pos = nb.length;
      if (a.rahmenId === rahmen.id && a.blockIds && a.blockIds.length) {
        var gewaehlt = a.blockIds[a.blockIds.length - 1];
        nb.forEach(function (b, i) { if (b.id === gewaehlt) pos = i + 1; });
      }
      Array.prototype.splice.apply(nb, [pos, 0].concat(liste));
      if (brauchtPlatz(nb[pos + liste.length])) nb.splice(pos + liste.length, 0, LW.neuerBlock(LW.rahmenVorlage(rahmen)));   // Platz zum Weiterschreiben
      rahmen.bloecke = nb;   // Story-sicher
      neuId = liste[0].id; seitenId = seite.id;
    });
    if (!ok || !neuId) return false;
    setTimeout(function () { E.zeige(seitenId, neuId); }, 60);
    return true;
  }
  function setzeEin(art, titel, ebenen, ort, a, w) {
    var vz = D.neuesVerzeichnis(art, titel, ebenen);
    if (w) setzeFelder(vz, w);
    return fuegeBloeckeEin([vz], 'Verzeichnis einfügen', ort, a);
  }

  /* ---------- Befehle ---------- */
  function oeffne(art) {
    if (!bearbeitenOk()) return false;
    E.syncAusDom();
    var fest = E.festGewaehlt && E.festGewaehlt();
    if (!art && fest && finde(LW.zustand.doc, fest)) return dialog({ blockId: fest });
    return dialog({ art: art, auswahl: E.auswahl() });
  }
  LW.befehl('verzeichnis.zeigen', { titel: 'Inhaltsverzeichnis', funktion: 'W23', aktiv: grund, ausfuehren: function () { return oeffne(); } });
  LW.befehl('verzeichnis.einfuegen', { titel: 'Verzeichnis einfügen', aktiv: grund, ausfuehren: function (art) { return oeffne(art); } });

  LW.an('block-doppelklick', function (d) {
    if (d && d.typ === 'verzeichnis') dialog({ blockId: d.blockId });
  });
  E.kontext(function () {
    var id = E.festGewaehlt(); if (!id || !LW.zustand.doc) return [];
    if (!finde(LW.zustand.doc, id)) return [];
    return [
      'trenner',
      { text: 'Verzeichnis ändern …', aktion: function () { dialog({ blockId: id }); } },
      { text: 'Verzeichnis entfernen', aktion: function () { if (bearbeitenOk() && LW.aendern('Verzeichnis entfernen', function (d) { entferne(d, id); })) (ui.geloescht ? ui.geloescht('Verzeichnis entfernt.') : ui.toast('Verzeichnis entfernt.', 'ok')); } }
    ];
  });

  /* ---------- Kürzel an einer Überschrift (für die Kapseln im Stil «Kürzel-Kapseln») ---------- */
  function ueberschriftBlock(a) {
    var id = a && a.blockIds && a.blockIds[0], doc = LW.zustand.doc, gefunden = null;
    if (!id || !doc) return null;
    D.jederBlock(doc, function (b) { if (b.id === id) gefunden = b; });
    if (!gefunden || !(gefunden.typ === 'absatz' || !gefunden.typ)) return null;
    var v = (doc.vorlagen || {})[gefunden.vorlage];
    return v && +v.ebene > 0 ? gefunden : null;
  }
  function kuerzelDialog(a) {
    if (!bearbeitenOk()) return false;
    var b = ueberschriftBlock(a);
    if (!b) { ui.toast('Setze die Schreibmarke zuerst in eine Überschrift.', 'hinweis'); return false; }
    var id = b.id;
    var fK = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '6', 'aria-label': 'Kürzel', 'data-feld': 'kuerzel', placeholder: 'zum Beispiel W1, AA2, ES, LC' });
    fK.value = b.kuerzel || '';
    var fF = el('input', { class: 'lw-eingabe', type: 'color', 'aria-label': 'Farbe der Kapsel', 'data-feld': 'kuerzelFarbe' });
    var eigene = hexOk(b.kuerzelFarbe);
    fF.value = eigene ? b.kuerzelFarbe : kapsel(fK.value || 'E').bg;
    var vor = el('span', { class: 'lw-vz-kap' });
    function zeige() { var f = kapsel(fK.value, eigene ? fF.value : null); vor.textContent = fK.value || '…'; vor.style.background = f.bg; vor.style.color = f.fg; }
    fK.addEventListener('input', function () { if (!eigene) fF.value = kapsel(fK.value).bg; zeige(); });
    fF.addEventListener('input', function () { eigene = true; zeige(); });
    var auto = el('button', { class: 'lw-knopf lw-knopf--ghost', type: 'button', text: 'Farbe nach Kürzel' });
    auto.addEventListener('click', function () { eigene = false; fF.value = kapsel(fK.value).bg; zeige(); });
    zeige();
    return ui.dialog({
      eingabe: true, titel: 'Kürzel für das Verzeichnis', breite: 420,
      inhalt: el('div', { class: 'lw-feldgruppe lw-vzd' }, [
        el('p', { class: 'lw-text-leise', text: 'Das Kürzel erscheint als Kapsel vor der Überschrift im Inhaltsverzeichnis, wenn dessen Stil «Kürzel-Kapseln» ist. Leer lassen, um es zu entfernen.' }),
        el('label', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Kürzel' }), fK]),
        el('div', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Farbe' }), el('div', { class: 'lw-feld-reihe' }, [fF, auto])]),
        el('div', { class: 'lw-vzd-zeile' }, [el('span', { text: 'Vorschau' }), vor])
      ]),
      knoepfe: [{ text: 'Abbrechen', art: 'ghost', id: 'abbrechen' }, { text: 'Übernehmen', art: 'haupt', id: 'ok', aktion: function () {
        var k = String(fK.value || '').replace(/\s+/g, '').slice(0, 6), farbe = eigene ? fF.value : '';
        return !!LW.aendern('Kürzel setzen', function (d) {
          D.jederBlock(d, function (x) {
            if (x.id !== id) return;
            if (k) x.kuerzel = k; else delete x.kuerzel;
            if (k && farbe) x.kuerzelFarbe = farbe; else delete x.kuerzelFarbe;
          });
        });
      } }]
    });
  }
  LW.befehl('verzeichnis.kuerzel', { titel: 'Kürzel für das Verzeichnis …', aktiv: grund, ausfuehren: function () { E.syncAusDom(); return kuerzelDialog(E.auswahl()); } });
  E.kontext(function (a) {
    return grund() === true && ueberschriftBlock(a) ? ['trenner', { text: 'Kürzel für das Verzeichnis …', aktion: function () { kuerzelDialog(a); } }] : [];
  });

  /* ---------- Tabellenbeschriftung: Absatz «Tabelle N: » über der Tabelle an der Schreibmarke ---------- */
  function tabelleBeschriften() {
    if (!bearbeitenOk()) return false;
    E.syncAusDom();
    var a = E.auswahl(), doc = LW.zustand.doc, tid = a.inTabelle ? a.inTabelle.blockId : (a.blockIds || [])[0], ziel = null;
    D.jederBlock(doc, function (b, o) { if (b.id === tid && b.typ === 'tabelle') ziel = { block: b, rahmen: o.rahmen, seite: o.seite }; });
    if (!ziel) { ui.toast('Setze die Schreibmarke zuerst in eine Tabelle.', 'hinweis'); return false; }
    var nr = tabellenEintraege(doc).length + 1, neuId = null;
    var ok = LW.aendern('Tabellenbeschriftung einfügen', function (d) {
      D.jederBlock(d, function (b, o) {
        if (b.id !== tid) return;
        var nb = LW.rahmenBloecke(o.rahmen, d).slice(), i = nb.indexOf(b);
        var p = LW.neuerBlock('standard', 'Tabelle ' + nr + ': '); neuId = p.id;
        nb.splice(i, 0, p); o.rahmen.bloecke = nb;   // Story-sicher
      });
    });
    if (ok && neuId) setTimeout(function () { E.zeige(ziel.seite.id, neuId); }, 60);
    return !!ok;
  }
  LW.befehl('tabelle.beschriftung', { titel: 'Tabellenbeschriftung einfügen', aktiv: grund, ausfuehren: tabelleBeschriften });

  /* ---------- Hinweise: leeres Verzeichnis ---------- */
  var timer = null;
  function hinweise() {
    timer = null;
    var doc = LW.zustand.doc, liste = [];
    if (doc) alleVerzeichnisse(doc).forEach(function (v) {
      if (D.verzeichnis(doc, v.block).length) return;
      var art = ARTEN.indexOf(v.block.art) >= 0 ? v.block.art : 'inhalt';
      liste.push({ id: 'verzeichnis-leer-' + v.block.id, art: 'hinweis', text: 'Das ' + D.VERZEICHNISSE[art] + ' ist leer. ' + LEER[art], seitenId: v.seite.id, blockId: v.block.id });
    });
    LW.hinweise.melde('verzeichnis', liste);
  }
  function plane() { clearTimeout(timer); timer = setTimeout(hinweise, 200); }
  LW.an('doc-geladen', plane);
  LW.an('doc-geaendert', plane);

  LW.verzeichnis = { alle: alleVerzeichnisse, einfuegen: setzeEin, einfuegenBloecke: fuegeBloeckeEin, dialog: dialog, hinweise: hinweise,
    STILE: STILE, FUELL: FUELL, KAPSELN: KAPSELN, kapsel: kapsel, nummern: nummern, tabellenEintraege: tabellenEintraege, dekoriere: dekoriere, setzeFelder: setzeFelder, stilFelder: stilFelder };
  LW.funktionEcht('W23', 'verzeichnis.zeigen');
})();
