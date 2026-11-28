/* == 16-rahmen.js: Ansichten, obere Leiste, Bibliothek, automatisches Speichern, Statuszeile, Tastenkürzel. Besitzer: Paket Kopf (Glas-Umbau) == */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, A = LW.ablage, el = LW.ui.el, ui = LW.ui;
  var ANSICHTEN = ['bibliothek', 'editor', 'funktionen', 'export'];

  /* ---------- Ansichten ---------- */
  LW.zeigeAnsicht = function (name) {
    if (ANSICHTEN.indexOf(name) < 0) return false;
    if ((name === 'editor' || name === 'export') && !LW.zustand.doc) { ui.toast('Öffne zuerst ein Dokument oder lege ein neues an.', 'hinweis'); name = 'bibliothek'; }
    LW.zustand.ansicht = name;
    ANSICHTEN.forEach(function (a) { var s = document.getElementById('ansicht-' + a); if (s) s.hidden = a !== name; });
    document.body.setAttribute('data-ansicht', name);
    Array.prototype.forEach.call(document.querySelectorAll('#lw-schiene [data-ansicht]'), function (b) {
      if (b.getAttribute('data-ansicht') === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    zeichneKopf();
    LW.melde('ansicht', name);
    return true;
  };
  /* Obere Leiste: links der Pfad, Mitte der Umschalter (steht im Gerüst), rechts Werkzeug («Claude-Hilfen», «?») und die Aktion der Ansicht. */
  function trenner() { return el('span', { class: 'lw-pfad-trenner', 'aria-hidden': 'true', text: '›' }); }
  function seitenWort() {
    var doc = LW.zustand.doc; if (!doc) return '';
    var nr = LW.seitenNr(LW.zustand.seitenId) + 1;
    return (doc.art === 'praesentation' ? 'Folie ' : 'Seite ') + (nr || 1);
  }
  function zeichnePfad() {
    var pfad = document.getElementById('lw-pfad'); if (!pfad) return;
    var a = LW.zustand.ansicht, doc = LW.zustand.doc;
    var hatte = document.activeElement && pfad.contains(document.activeElement) ? document.activeElement.getAttribute('data-pfad') : null;
    pfad.textContent = '';
    var namen = { bibliothek: 'Bibliothek', editor: 'Editor', funktionen: 'Funktionen', export: 'Prüfen und exportieren' };
    if (a === 'bibliothek' || a === 'funktionen') pfad.appendChild(el('b', { text: namen[a], 'aria-current': 'page' }));
    else {
      pfad.appendChild(el('button', { type: 'button', text: 'Bibliothek', data: { pfad: 'bibliothek' }, on: { click: function () { LW.zeigeAnsicht('bibliothek'); } } }));
      pfad.appendChild(trenner());
      if (a === 'export') {
        pfad.appendChild(el('button', { type: 'button', class: 'lw-pfad-titel', text: doc ? doc.titel : '', data: { pfad: 'titel' }, on: { click: function () { LW.zeigeAnsicht('editor'); } } }));
        pfad.appendChild(trenner());
        pfad.appendChild(el('b', { text: namen.export, 'aria-current': 'page' }));
      } else {
        pfad.appendChild(el('b', { class: 'lw-pfad-titel', text: doc ? doc.titel : '', id: 'lw-pfad-titel' }));
        pfad.appendChild(trenner());
        pfad.appendChild(el('b', { text: seitenWort(), 'aria-current': 'page', id: 'lw-pfad-seite' }));
      }
    }
    if (hatte) { var wieder = pfad.querySelector('[data-pfad="' + hatte + '"]'); if (wieder) wieder.focus(); }
    document.title = (doc && a !== 'bibliothek' && a !== 'funktionen' ? doc.titel + ' · ' : '') + 'Lernwerkzeug';
  }
  /* die Seitenzahl im Pfad folgt der aktuellen Seite */
  function zeichnePfadSeite() {
    var s = document.getElementById('lw-pfad-seite'); if (!s) return;
    var t = seitenWort(); if (s.textContent !== t) s.textContent = t;
  }
  /* «Claude-Hilfen» (nur wenn es den Befehl gibt) und der runde Hilfe-Knopf; bleiben stehen, damit der Fokus hält */
  function zeichneWerkzeug() {
    var w = document.getElementById('lw-kopf-werkzeug'); if (!w) return;
    var c = document.getElementById('lw-kopf-claude'), h = document.getElementById('lw-kopf-hilfe');
    if (!h) {
      h = el('button', { type: 'button', class: 'lw-symbolknopf', id: 'lw-kopf-hilfe', 'aria-label': 'Hilfe und Optionen', 'aria-haspopup': 'menu', data: { tipp: 'Hilfe und Optionen' }, text: '?', on: { click: function () { hilfeMenu(h); } } });
      w.appendChild(h);
    }
    if (LW.befehle['hilfe.fenster'] && !c) {
      c = ui.knopf('Claude-Hilfen', 'ghost', function () { LW.fuehreAus('hilfe.fenster'); }, 'funken'); c.id = 'lw-kopf-claude';
      w.insertBefore(c, h);
    } else if (!LW.befehle['hilfe.fenster'] && c) c.remove();
  }
  function zeichneKopf() {
    var akt = document.getElementById('lw-kopf-aktion'), modus = document.getElementById('lw-modus');
    var a = LW.zustand.ansicht;
    zeichnePfad();
    zeichneWerkzeug();
    modus.hidden = a !== 'editor';
    akt.textContent = '';
    if (a === 'bibliothek') { var neuK = ui.knopf('Neues Dokument', 'ghost', function () { LW.fuehreAus('dokument.neu'); }, 'plus'); neuK.id = 'lw-neu-kopf'; akt.appendChild(neuK); }
    if (a === 'bibliothek') {
      var ueb = ui.knopf('Datei übernehmen', 'ghost', function () {
        var r = ueb.getBoundingClientRect(), m = [];
        if (LW.befehle['import.docx']) m.push({ text: 'Word-Datei (.docx)', aktion: function () { LW.fuehreAus('import.docx'); } });
        if (LW.befehle['import.pptx']) m.push({ text: 'PowerPoint-Datei (.pptx)', aktion: function () { LW.fuehreAus('import.pptx'); } });
        if (LW.befehle['import.html']) m.push({ text: 'HTML-Dossier (.html)', aktion: function () { LW.fuehreAus('import.html'); } });
        if (LW.befehle['projekt.laden']) m.push({ text: 'Projektdatei des Lernwerkzeugs', aktion: function () { LW.fuehreAus('projekt.laden'); } });
        ui.menu(r.left, r.bottom + 4, m);
      }, 'upload');
      ueb.id = 'lw-uebernehmen';
      akt.appendChild(ueb);
      if (LW.befehle['pdfwerkstatt.zeigen']) { var pw = ui.knopf('PDF-Werkstatt', 'ghost', function () { LW.fuehreAus('pdfwerkstatt.zeigen'); }, 'pdf'); pw.id = 'lw-pdfwerkstatt-kopf'; akt.appendChild(pw); }
    }
    /* Vorlesen ist auch im Modus «Lernende» erreichbar (dort ist das Band weg); sichtbar nur dort, siehe 10-rahmen.css */
    if (a === 'editor' && LW.befehle['vorlesen.zeigen']) { var vk = ui.knopf('Vorlesen', 'ghost', function () { LW.fuehreAus('vorlesen.zeigen'); }); vk.id = 'lw-vorlesen-kopf'; akt.appendChild(vk); }
    /* der eine Hauptknopf des Editors: öffnet «Prüfen und exportieren» als Glasfenster im Vordergrund (17-panel), sonst die Ansicht */
    if (a === 'editor') { var pk = ui.knopf('Prüfen und exportieren', 'haupt', function () { if (typeof LW.exportFenster === 'function') LW.exportFenster(); else LW.zeigeAnsicht('export'); }); pk.id = 'lw-kopf-export'; akt.appendChild(pk); }
  }
  LW.setzeModus = function (m) {
    if (m !== 'bearbeiten' && m !== 'lernende') return;
    if (LW.zustand.modus === m) return;
    E.syncAusDom();
    LW.zustand.modus = m;
    document.body.setAttribute('data-modus', m);
    Array.prototype.forEach.call(document.querySelectorAll('#lw-modus [data-modus]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-modus') === m ? 'true' : 'false'); });
    LW.melde('modus', m);
  };

  /* ---------- Dokument öffnen, anlegen, schliessen ---------- */
  function setzeDoc(doc) {
    if (doc && LW.htmlDossier && LW.htmlDossier.offen()) LW.htmlDossier.wegnehmen();   // ein normales Dokument nimmt die Original-Ansicht weg (sofort, ohne Ansichtswechsel)
    LW.zustand.doc = doc;
    LW.zustand.seitenId = doc && doc.seiten.length ? doc.seiten[0].id : null;
    LW.verlaufLeeren();
    ungespeichert = false; letzteFassung = Date.now(); aenderungenSeitFassung = 0;
    LW.melde('doc-geladen', doc);
    setzeSpeicher(doc ? 'gespeichert' : 'leer');
    if (doc && doc.nurLesen) ui.toast('Dieses Dokument stammt aus einer neueren Fassung des Werkzeugs. Es wird nur angezeigt, nicht gespeichert.', 'hinweis');
  }
  LW.oeffne = function (id) {
    return jetztSpeichern().then(function () { return A.laden(id); }).then(function (doc) {
      if (doc && doc.art === 'htmldossier' && LW.htmlDossier) { A.merke('zuletzt', id); return LW.htmlDossier.zeige(doc); }   // Original 1:1 (35-htmldossier.js)
      setzeDoc(doc); LW.setzeModus('bearbeiten'); LW.zeigeAnsicht('editor');
      A.merke('zuletzt', id);
      return doc;
    }, function (e) { ui.toast('Öffnen ging nicht: ' + e.message, 'fehler'); zeichneBibliothek(); return null; });
  };
  LW.neu = function (titel, art) {
    return jetztSpeichern().then(function () {
      var doc = LW.neuesDokument(titel, art);
      return A.speichern(doc).then(function () {
        setzeDoc(doc); LW.setzeModus('bearbeiten'); LW.zeigeAnsicht('editor');
        A.merke('zuletzt', doc.id);
        var r = document.querySelector('#lw-seiten .lw-rahmen[contenteditable]'); if (r) r.focus();
        return doc;
      });
    }).catch(function (e) { ui.toast('Anlegen ging nicht: ' + e.message, 'fehler'); return null; });
  };
  /* ersetzt den Inhalt des offenen Dokuments (Fassung wiederherstellen, Projektdatei laden); rückgängig machbar */
  LW.ersetzeInhalt = function (titel, quelle, behalte) {
    return LW.aendern(titel, function (doc) {
      var id = doc.id, erstellt = doc.erstellt, vorher = {};
      (behalte || []).forEach(function (k) { if (doc[k] !== undefined) vorher[k] = doc[k]; });
      Object.keys(doc).forEach(function (k) { delete doc[k]; });
      var neu = JSON.parse(JSON.stringify(quelle));
      Object.keys(neu).forEach(function (k) { doc[k] = neu[k]; });
      doc.id = id; doc.erstellt = erstellt; delete doc.nurLesen;
      Object.keys(vorher).forEach(function (k) { if (doc[k] === undefined) doc[k] = vorher[k]; }); /* Angaben, die nicht zur Fassung gehören (Klasse, Lernsituation), bleiben */
    });
  };
  LW.befehl('dokument.neu', { titel: 'Neues Dokument', ausfuehren: function () {
    var name = el('input', { class: 'lw-eingabe', type: 'text', value: '', placeholder: 'z. B. Arbeitsblatt Hygiene', id: 'lw-neu-titel' });
    var art = 'dokument';
    var seg = el('div', { class: 'lw-segment', role: 'group', 'aria-label': 'Art' });
    [['dokument', 'Dokument (A4)'], ['praesentation', 'Präsentation (16:9)']].forEach(function (x) {
      var b = el('button', { type: 'button', text: x[1], 'aria-pressed': x[0] === art ? 'true' : 'false', data: { art: x[0] } });
      b.addEventListener('click', function () { art = x[0]; Array.prototype.forEach.call(seg.children, function (k) { k.setAttribute('aria-pressed', k === b ? 'true' : 'false'); }); });
      seg.appendChild(b);
    });
    ui.dialog({ titel: 'Neues Dokument', breite: 480,
      inhalt: el('div', { class: 'lw-feldgruppe' }, [el('label', { class: 'lw-feld' }, [el('span', { text: 'Titel' }), name]), el('div', { class: 'lw-feld' }, [el('span', { text: 'Art' }), seg])]),
      knoepfe: [{ text: 'Abbrechen', art: 'ghost' }, { text: 'Anlegen', art: 'haupt', id: 'anlegen', aktion: function () { LW.neu(name.value.trim() || 'Ohne Titel', art); } }] });
  } });

  /* ---------- Bibliothek ---------- */
  var bibSuche = '';
  function karte(e) {
    var bild = el('div', { class: 'lw-karte-bild', 'aria-hidden': 'true' }, ui.sym(e.art === 'praesentation' ? 'folie' : 'seite'));
    var offen = el('button', { type: 'button', class: 'lw-karte-offen', data: { dok: e.id }, on: { click: function () { LW.oeffne(e.id); } } }, [
      bild, el('span', { class: 'lw-karte-titel', text: e.titel }),
      el('span', { class: 'lw-karte-meta', text: (e.art === 'htmldossier' ? 'Dossier im Original · ' + e.seiten + ' Seiten' : e.lernpfad ? 'Lernpfad-Dossier · ' + e.seiten + ' Seiten' : e.art === 'praesentation' ? 'Präsentation · ' + e.seiten + (e.seiten === 1 ? ' Folie' : ' Folien') : 'Dokument · ' + e.seiten + (e.seiten === 1 ? ' Seite' : ' Seiten')) + ' · ' + LW.datum(e.geaendert) })]);
    var mehr = el('button', { type: 'button', class: 'lw-symbolknopf lw-karte-mehr', 'aria-label': 'Mehr zu «' + e.titel + '»', title: 'Mehr' }, ui.sym('mehr'));
    function menu(x, y) {
      ui.menu(x, y, [
        { text: 'Öffnen', aktion: function () { LW.oeffne(e.id); } },
        { text: 'Kopie anlegen', aktion: function () { kopiere(e); } },
        { text: 'Umbenennen', aktion: function () { benenneUm(e); } },
        'trenner',
        { text: 'Löschen', aktion: function () { loesche(e); } }
      ]);
    }
    mehr.addEventListener('click', function () { var r = mehr.getBoundingClientRect(); menu(r.left, r.bottom + 4); });
    var art = el('article', { class: 'lw-karte', data: { dok: e.id } }, [offen, mehr]);
    art.addEventListener('contextmenu', function (ev) { ev.preventDefault(); menu(ev.clientX, ev.clientY); });
    return art;
  }
  function kopiere(e) {
    A.laden(e.id).then(function (doc) {
      doc.id = LW.neueId('d'); doc.titel = doc.titel + ' (Kopie)'; doc.erstellt = doc.geaendert = LW.jetzt();
      /* Die Kopie braucht ihre Bilder auch dann noch, wenn das Original gelöscht wird. */
      return A.medienVerknuepfen(doc.id, LW.medienIds(doc)).then(function () { return A.speichern(doc); });
    }).then(function () { ui.toast('Kopie angelegt.', 'ok'); zeichneBibliothek(); }, function (err) { ui.toast('Kopieren ging nicht: ' + err.message, 'fehler'); });
  }
  function benenneUm(e) {
    ui.eingabe('Umbenennen', 'Neuer Titel', e.titel, 'Umbenennen').then(function (name) {
      if (!name) return;
      if (LW.zustand.doc && LW.zustand.doc.id === e.id) { LW.aendern('Umbenennen', function (d) { d.titel = name; }, { seiten: [] }); return jetztSpeichern().then(zeichneBibliothek); }
      return A.laden(e.id).then(function (doc) {
        if (doc.schutz) { ui.toast('«' + doc.titel + '» ist geschützt. Öffne das Dokument und hebe zuerst den Schutz auf.', 'hinweis'); return; }
        doc.titel = name; doc.geaendert = LW.jetzt(); return A.speichern(doc); }).then(zeichneBibliothek);
    }).catch(function (err) { ui.toast('Umbenennen ging nicht: ' + err.message, 'fehler'); });
  }
  function loesche(e) {
    ui.frage('Dokument löschen', '«' + e.titel + '» wird mit allen früheren Fassungen gelöscht. Das lässt sich nicht rückgängig machen.', 'Endgültig löschen', 'sperre').then(function (ja) {
      if (!ja) return;
      var offen = LW.zustand.doc && LW.zustand.doc.id === e.id;
      if (offen) { clearTimeout(speicherTimer); ungespeichert = false; }
      return A.loeschen(e.id).then(function () {
        if (offen) { setzeDoc(null); zeichneKopf(); }
        ui.toast('Gelöscht.', 'ok'); zeichneBibliothek();
      });
    }).catch(function (err) { ui.toast('Löschen ging nicht: ' + err.message, 'fehler'); });
  }
  /* Die Bibliothek mit Papierkorb, Gruppen und Filtern zeichnet 41-bibliothek-plus.js; ohne dieses Modul gilt die einfache Ansicht unten. */
  LW.bibliothekKern = {
    kopiere: kopiere, benenneUm: benenneUm, kopf: function () { zeichneKopf(); },
    /* schliesst das offene Dokument, wenn es dieses ist (ohne Rückfrage, es wurde gespeichert oder wird verworfen) */
    schliesse: function (id) { if (!LW.zustand.doc || LW.zustand.doc.id !== id) return; clearTimeout(speicherTimer); ungespeichert = false; setzeDoc(null); zeichneKopf(); }
  };
  function zeichneBibliothek() {
    var ziel = document.getElementById('ansicht-bibliothek'); if (!ziel) return Promise.resolve();
    if (LW.bibliothekPlus) return LW.bibliothekPlus.zeichne(ziel);
    return A.liste().then(function (liste) {
      ziel.textContent = '';
      var suche = el('input', { type: 'search', placeholder: 'In der Bibliothek suchen', 'aria-label': 'In der Bibliothek suchen', value: bibSuche });
      var raster = el('div', { class: 'lw-bib-raster' });
      function fuelle() {
        raster.textContent = '';
        var q = bibSuche.trim().toLowerCase();
        var treffer = liste.filter(function (e) { return !q || e.titel.toLowerCase().indexOf(q) >= 0; });
        treffer.forEach(function (e) { raster.appendChild(karte(e)); });
        if (!treffer.length && liste.length) raster.appendChild(el('p', { class: 'lw-text-leise', text: 'Kein Dokument passt zu «' + bibSuche + '».' }));
      }
      suche.addEventListener('input', function () { bibSuche = suche.value; fuelle(); });
      ziel.appendChild(el('div', { class: 'lw-bib-kopf' }, [
        el('h1', { text: 'Bibliothek' }), el('span', { class: 'lw-zaehlmarke', text: String(liste.length) }),
        el('label', { class: 'lw-suche' }, [ui.sym('suche'), suche]),
        A.art === 'browser' ? el('span', { class: 'lw-status-chip lw-status-chip--fehler', id: 'lw-ablage-warnung', title: 'Die Konto-Ablage des Artefakts ist hier nicht erreichbar. Gespeichert wird nur in diesem Browser.', text: 'Nur in diesem Browser gespeichert' }) : null
      ]));
      var neuK = document.getElementById('lw-neu-kopf'); // ein Hauptknopf je Ansicht: oben, sobald es Dokumente gibt
      if (neuK) { neuK.classList.toggle('lw-knopf--haupt', !!liste.length); neuK.classList.toggle('lw-knopf--ghost', !liste.length); }
      if (!liste.length) {
        ziel.appendChild(el('div', { class: 'lw-leer' }, [el('h2', { text: 'Noch kein Dokument' }),
          el('p', { text: 'Lege ein Dokument (A4) oder eine Präsentation (16:9) an und schreib direkt los.' }),
          ui.knopf('Neues Dokument', 'haupt', function () { LW.fuehreAus('dokument.neu'); }, 'plus')]));
      } else { fuelle(); ziel.appendChild(raster); }
    }, function (e) {
      ziel.textContent = '';
      ziel.appendChild(el('div', { class: 'lw-leer' }, [el('h2', { text: 'Die Ablage antwortet nicht' }), el('p', { text: e.message }), ui.knopf('Erneut versuchen', 'haupt', zeichneBibliothek)]));
    });
  }
  LW.zeichneBibliothek = zeichneBibliothek;

  /* ---------- Speichern ---------- */
  var speicherTimer = null, ungespeichert = false, speichertGerade = null, letzteFassung = Date.now(), aenderungenSeitFassung = 0;
  var FASSUNG_ALLE_MS = 10 * 60 * 1000;
  function setzeSpeicher(zustand, text) {
    var s = document.getElementById('lw-status-speicher'); if (!s) return;
    var doc = LW.zustand.doc;
    s.textContent = '';
    s.parentNode.parentNode.setAttribute('data-zustand', zustand);
    LW.zustand.speicher = zustand;
    if (zustand === 'leer' || !doc) return;
    if (zustand === 'gespeichert') { s.appendChild(ui.sym('haken')); s.appendChild(el('span', { text: 'Gespeichert ' + LW.uhr() })); }   // wo gespeichert wird, steht rechts in #lw-status-ort
    else if (zustand === 'offen') s.appendChild(el('span', { text: 'Nicht gespeichert' }));
    else if (zustand === 'speichert') s.appendChild(el('span', { text: 'Speichert …' }));
    else if (zustand === 'fehler') {
      s.appendChild(el('span', { class: 'lw-status-chip lw-status-chip--fehler', text: 'Nicht gespeichert: ' + text }));
      s.appendChild(el('button', { type: 'button', class: 'lw-status-knopf', text: 'Erneut versuchen', on: { click: function () { jetztSpeichern(); } } }));
    } else if (zustand === 'konflikt') {
      s.appendChild(el('span', { class: 'lw-status-chip lw-status-chip--fehler', text: 'Nicht gespeichert: in einem anderen Fenster geändert' }));
      s.appendChild(el('button', { type: 'button', class: 'lw-status-knopf', text: 'Lösen', on: { click: konfliktDialog } }));
    }
    LW.melde('gespeichert', zustand);
  }
  /* Speicherort, rechts in der Statuszeile: die Angabe, die früher in Klammern hinter «Gespeichert» stand */
  function zeichneOrt() {
    var o = document.getElementById('lw-status-ort'); if (!o) return;
    o.textContent = A.art === 'browser' ? 'Nur in diesem Browser gespeichert' : A.art === 'konto' ? 'In deinem Claude-Konto gespeichert' : '';
    if (A.art === 'browser') o.title = 'Die Konto-Ablage des Artefakts ist hier nicht erreichbar. Gespeichert wird nur in diesem Browser.'; else o.removeAttribute('title');
  }
  function konfliktDialog() {
    ui.dialog({ titel: 'Zwei Stände dieses Dokuments', breite: 480, fest: true,
      inhalt: el('p', { text: 'Dieses Dokument wurde in einem anderen Fenster oder auf einem anderen Gerät geändert. Welcher Stand soll gelten? Der andere geht verloren, ausser du hältst ihn vorher als Fassung fest.' }),
      knoepfe: [
        { text: 'Anderen Stand laden', art: 'ghost', aktion: function () { ungespeichert = false; LW.oeffne(LW.zustand.doc.id); } },
        { text: 'Meinen Stand behalten', art: 'haupt', aktion: function () { jetztSpeichern(true); } }] });
  }
  function jetztSpeichern(erzwingen) {
    clearTimeout(speicherTimer); speicherTimer = null;
    var doc = LW.zustand.doc;
    if (!doc || doc.nurLesen) return Promise.resolve(true);
    E.syncAusDom();
    if (!ungespeichert && !erzwingen) return speichertGerade || Promise.resolve(true);
    ungespeichert = false;
    setzeSpeicher('speichert');
    var p = A.speichern(doc, { erzwingen: !!erzwingen }).then(function () {
      if (!ungespeichert) setzeSpeicher('gespeichert');
      if (aenderungenSeitFassung > 0 && Date.now() - letzteFassung > FASSUNG_ALLE_MS) {
        letzteFassung = Date.now(); aenderungenSeitFassung = 0;
        A.fassungSpeichern(doc.id, '', true).catch(function (e) { console.error('Auto-Fassung', e); });
      }
      return true;
    }, function (e) {
      ungespeichert = true;
      if (e && e.konflikt) setzeSpeicher('konflikt'); else setzeSpeicher('fehler', e && e.message ? e.message : 'unbekannter Fehler');
      return false;
    }).then(function (r) { if (speichertGerade === p) speichertGerade = null; return r; });
    speichertGerade = p;
    return p;
  }
  LW.jetztSpeichern = jetztSpeichern;
  LW.an('doc-geaendert', function () {
    ungespeichert = true; aenderungenSeitFassung += 1;
    if (LW.zustand.speicher !== 'konflikt') setzeSpeicher('offen');
    clearTimeout(speicherTimer);
    speicherTimer = setTimeout(function () { if (LW.zustand.speicher !== 'konflikt') jetztSpeichern(); }, 1500);
    if (LW.zustand.ansicht !== 'bibliothek') zeichnePfad();   // Titel und Seitenzahl; die Knöpfe bleiben stehen
  });
  LW.an('tippt', function () { if (LW.zustand.speicher === 'gespeichert') setzeSpeicher('offen'); });

  /* ---------- Statuszeile ---------- */
  function zeichneAuswahlStatus() {
    var s = document.getElementById('lw-status-auswahl'); if (!s) return;
    var doc = LW.zustand.doc;
    if (!doc || LW.zustand.ansicht !== 'editor') { s.textContent = ''; return; }
    var a = E.auswahl(), nr = LW.seitenNr(LW.zustand.seitenId) + 1, wort = doc.art === 'praesentation' ? 'Folie' : 'Seite';
    var t = wort + ' ' + (nr || 1) + ' von ' + doc.seiten.length;
    if (a.rahmenId && a.blockIds.length) {
      var f = LW.block(a.blockIds[0]);
      if (f) t += ' · ' + (f.block.typ === 'tabelle' ? 'Tabelle' : (doc.vorlagen[f.block.vorlage] ? doc.vorlagen[f.block.vorlage].name : 'Absatz'));
      if (a.blockIds.length > 1) t += ' (' + a.blockIds.length + ' Absätze)';
    } else t += ' · Keine Auswahl';
    s.textContent = t;
  }
  function hilfeMenu(knopf) {
    var r = knopf.getBoundingClientRect();
    var app = [];
    if (LW.befehle['app.zeigen']) app.push({ text: 'App und Dateien', aktion: function () { LW.fuehreAus('app.zeigen'); } });
    if (LW.befehle['app.installieren'] && LW.befehlAktiv('app.installieren') === true) app.push({ text: 'Als App installieren', aktion: function () { LW.fuehreAus('app.installieren'); } });
    var oben = r.top < window.innerHeight / 2;   // «?» in der oberen Leiste: Menü darunter; in der Statuszeile: darüber
    var m = ui.menu(r.right - 240, oben ? r.bottom + 6 : r.top - 190, app.concat(app.length ? ['trenner'] : [], [
      { text: 'Tastenkürzel', aktion: zeigeKuerzel },
      { text: 'Befehle und Suche', kuerzel: '⌘K', aktion: function () { LW.fuehreAus('befehlsfeld'); } },
      { text: 'Wo wird gespeichert?', aktion: function () {
        ui.dialog({ titel: 'Wo wird gespeichert?', breite: 480, inhalt: el('div', {}, [
          el('p', { text: A.art === 'konto' ? 'Deine Dokumente liegen in der Ablage dieses Artefakts in deinem Claude-Konto. Sie sind privat und bleiben über Neuladen und andere Geräte hinweg erhalten.'
            : 'Die Konto-Ablage ist hier nicht erreichbar. Deine Dokumente liegen nur im Speicher dieses Browsers. Das ist ein Notbehelf: Sichere wichtige Arbeit zusätzlich als Projektdatei (Reiter «Export», «Sichern und Fassungen»).' }),
          el('p', { text: 'Gespeichert wird automatisch 1,5 Sekunden nach der letzten Änderung. Etwa alle 10 Minuten Arbeit entsteht eine frühere Fassung.' })]) });
      } }
    ]));
    if (m && !oben) m.style.top = Math.max(4, r.top - m.getBoundingClientRect().height - 6) + 'px';
    if (m) {   // solange das Menü offen ist, schweigt das Namensschild des Knopfs
      knopf.setAttribute('aria-expanded', 'true');
      var mo = new MutationObserver(function () { if (!m.isConnected) { knopf.setAttribute('aria-expanded', 'false'); mo.disconnect(); } });
      mo.observe(m.parentNode, { childList: true });
    }
  }
  function zeigeKuerzel() {
    var inApp = !!(LW.app && LW.app.da && LW.app.da());
    var liste = Object.keys(LW.befehle).map(function (k) { return LW.befehle[k]; }).filter(function (b) { return b.kuerzel && (b.kuerzel !== '⌘P' || inApp); })
      .concat([{ titel: 'Wiederholen (auch)', kuerzel: 'Ctrl+Y' }, { titel: 'Jetzt speichern', kuerzel: '⌘S' }, { titel: 'Prüfen und exportieren', kuerzel: '⇧⌘E' }]);
    ui.dialog({ titel: 'Tastenkürzel', breite: 480, inhalt: el('div', {}, [el('table', { class: 'lw-tabelle-ui' }, el('tbody', {}, liste.map(function (b) {
      var nurListe = b.kuerzel === '⌥↑' || b.kuerzel === '⌥↓';
      return el('tr', {}, [el('td', { text: b.titel + (nurListe ? ' (nur in der Seitenliste)' : '') }), el('td', {}, el('kbd', { text: b.kuerzel }))]);
    }))), el('p', { class: 'lw-text-leise', text: '⌥↑ und ⌥↓ (Wahltaste oder Alt mit Pfeil) verschieben eine Seite nur in der Seitenliste. Im Text bewegen sie die Schreibmarke, überall sonst tun sie nichts.' })]) });
  }

  /* ---------- Tastenkürzel ---------- */
  function beiTaste(e) {
    var mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
    if (mod && k === 'k') { e.preventDefault(); LW.fuehreAus('befehlsfeld'); return; }
    if (ui.dialogOffen()) return;
    var inFeld = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (mod && k === 'z' && !inFeld) { e.preventDefault(); if (e.shiftKey) LW.wiederholen(); else LW.rueckgaengig(); return; }
    if (mod && k === 'y' && !inFeld) { e.preventDefault(); LW.wiederholen(); return; }
    if (mod && k === 's') { e.preventDefault(); if (LW.zustand.doc) jetztSpeichern(true).then(function (ok) { if (ok) ui.toast('Gespeichert.', 'ok'); }); return; }
    if (mod && k === 'f' && LW.zustand.ansicht === 'editor' && LW.befehle['suchen.oeffnen']) { e.preventDefault(); LW.fuehreAus('suchen.oeffnen'); return; }
    if (mod && e.shiftKey && k === 'e') { e.preventDefault(); LW.zeigeAnsicht('export'); return; }
    /* Wahltaste/Alt + Pfeil verschiebt eine Seite nur in der Seitenliste (11-seiten.js); hier gibt es dafür keinen allgemeinen Weg mehr. */
  }

  /* ---------- Start ---------- */
  function start() {
    document.body.setAttribute('data-modus', 'bearbeiten');
    Array.prototype.forEach.call(document.querySelectorAll('#lw-schiene [data-ansicht]'), function (b) {
      b.addEventListener('click', function () { LW.zeigeAnsicht(b.getAttribute('data-ansicht')); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#lw-modus [data-modus]'), function (b) {
      b.addEventListener('click', function () { LW.setzeModus(b.getAttribute('data-modus')); });
    });
    document.getElementById('lw-schiene').addEventListener('keydown', function (e) { // Pfeiltasten in der Schiene
      var alle = Array.prototype.slice.call(this.querySelectorAll('[data-ansicht]')), i = alle.indexOf(document.activeElement);
      if (i < 0) return;
      var z = e.key === 'ArrowDown' ? (i + 1) % alle.length : e.key === 'ArrowUp' ? (i - 1 + alle.length) % alle.length : e.key === 'Home' ? 0 : e.key === 'End' ? alle.length - 1 : -1;
      if (z >= 0) { e.preventDefault(); alle[z].focus(); }
    });
    var h = document.getElementById('lw-status-hilfe');
    if (h) h.addEventListener('click', function () { hilfeMenu(h); });
    document.addEventListener('keydown', beiTaste);
    LW.melde('start');
    LW.zeigeAnsicht('bibliothek');
    var ziel = document.getElementById('ansicht-bibliothek');
    ziel.appendChild(el('div', { class: 'lw-leer' }, el('p', { text: 'Die Ablage wird geöffnet …' })));
    A.bereit.then(function () { LW.bereit = true; zeichneOrt(); return zeichneBibliothek(); }).then(function () { LW.melde('bereit'); });
  }
  LW.an('ansicht', function (a) {
    if (a === 'bibliothek') { jetztSpeichern().then(zeichneBibliothek); }
    zeichneAuswahlStatus();
  });
  LW.an('auswahl', function () { zeichneAuswahlStatus(); zeichnePfadSeite(); });
  LW.an('seiten-wahl', zeichnePfadSeite);
  LW.an('befehl-neu', function (d) { if (d && d.id === 'hilfe.fenster') zeichneWerkzeug(); });
  LW.an('doc-geladen', function () { zeichneKopf(); zeichneAuswahlStatus(); });
  var passeEin = false;
  LW.an('doc-geladen', function () { passeEin = true; });
  /* erstes Einpassen beim Öffnen; den Zoom selbst zeichnet 19-zoomleiste.js (hört auf «zoom») */
  LW.an('ansicht', function (a) { if (a === 'editor' && passeEin) { passeEin = false; if (typeof E.zoomStart === 'function') E.zoomStart(); else E.einpassen(); var fl = document.getElementById('lw-arbeitsflaeche'); if (fl) fl.scrollTop = 0; } });
  /* --gz (Gegenzoom für Marken auf der Seite, z. B. den Überlauf-Streifen) gehört zum Blatt, nicht zur Zoomanzeige */
  LW.an('zoom', function () { var b = document.getElementById('lw-seiten'); if (b) b.style.setProperty('--gz', String(1 / LW.zustand.zoom)); });
  window.addEventListener('beforeunload', function () { if (ungespeichert) jetztSpeichern(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && ungespeichert) jetztSpeichern(); });
  LW.start = start;
})();
