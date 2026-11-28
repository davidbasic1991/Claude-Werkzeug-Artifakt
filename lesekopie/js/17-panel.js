/* == 17-panel.js: Panel rechts (Eigenschaften, Hinweise), Export-Ansicht, Rechtsklick-Menü, Schwebeleiste. Besitzer: Paket Panel == */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, el = LW.ui.el, ui = LW.ui;
  var reiter = 'eigenschaften';

  /* ---------- Panel ---------- */
  /* Eine Meldung = eine Kachel: Symbol, Art («Sperre:» / «Hinweis:»), Text, «Zeigen» (und, wenn es eine gibt, die Abhilfe). */
  function hinweisZeile(h) {
    var sperre = h.art === 'sperre';
    return el('div', { class: 'lw-hinweis lw-hinweis--' + (sperre ? 'sperre' : 'hinweis') + ' lw-kachel', data: { hinweis: h.id } }, [
      ui.sym(sperre ? 'sperre' : 'warnung'),
      el('span', { class: 'lw-hinweis-text' }, [el('span', { class: 'lw-hinweis-art', text: sperre ? 'Sperre: ' : 'Hinweis: ' }), h.text]),
      el('button', { type: 'button', class: 'lw-knopf lw-knopf--klein lw-knopf--leise lw-hinweis-knopf', text: 'Zeigen', on: { click: function () {
        if (LW.zustand.ansicht !== 'editor') LW.zeigeAnsicht('editor');
        E.zeige(h.seitenId, h.blockId);
      } } }),
      h.aktion ? el('button', { type: 'button', class: 'lw-knopf lw-knopf--klein lw-knopf--leise lw-hinweis-knopf', text: h.aktion.text, data: { aktion: h.aktion.befehl }, on: { click: function () {
        if (LW.zustand.ansicht !== 'editor') LW.zeigeAnsicht('editor');
        LW.fuehreAus(h.aktion.befehl, h.aktion.arg);
      } } }) : null
    ]);
  }
  LW.hinweisZeile = hinweisZeile;
  function zahlFeld(label, wert, beiAenderung, attrs) {
    var i = el('input', { class: 'lw-eingabe lw-eingabe--zahl', type: 'number', value: wert, min: 0, max: 100, step: 1 });
    Object.keys(attrs || {}).forEach(function (k) { i.setAttribute(k, attrs[k]); });
    i.addEventListener('change', function () { var z = parseFloat(i.value); if (!isNaN(z)) beiAenderung(z); });
    return el('label', { class: 'lw-feld' }, [el('span', { text: label }), i]);
  }
  /* Kachel mit Titel; «paar» = Beschriftung links, Feld rechts (für kurze Beschriftungen) */
  function kachel(titel, kinder) { return el('div', { class: 'lw-kachel lw-feldgruppe' }, [el('h3', { text: titel })].concat(kinder)); }
  function paar(label, feld, tag) { return el(tag || 'label', { class: 'lw-feld lw-paar' }, [el('span', { text: label }), feld]); }
  function zeichneEigenschaften(ziel) {
    var doc = LW.zustand.doc; if (!doc) return;
    var praes = doc.art === 'praesentation', wort = praes ? 'Folie' : 'Seite', s = LW.seite(LW.zustand.seitenId);
    /* zuerst: was gewählt ist */
    if (s) {
      var wahl = LW.seitenWahl ? LW.seitenWahl() : [], lay0 = LW.LAYOUTS && LW.LAYOUTS[s.layout];
      var zeile1 = wahl.length > 1 && wahl.indexOf(s.id) >= 0 ? wahl.length + (praes ? ' Folien gewählt' : ' Seiten gewählt') : wort + ' ' + (LW.seitenNr(s.id) + 1) + (lay0 && lay0.name ? ' · ' + lay0.name : '');
      ziel.appendChild(el('div', { class: 'lw-kachel lw-panel-wahl', id: 'lw-panel-wahl' }, [ui.sym(praes ? 'folie' : 'seite'),
        el('div', {}, [el('b', { text: zeile1 }), el('span', { text: (praes ? 'Präsentation' : 'Dokument') + ' «' + doc.titel + '»' })])]));
    }
    var a = E.auswahl(), f = a.rahmenId && a.blockIds[0] ? LW.block(a.blockIds[0]) : null;
    if (f && f.block.typ === 'absatz') {
      var sel = el('select', { class: 'lw-auswahl', id: 'lw-panel-vorlage' }, LW.vorlagenListe().map(function (v) {
        var o = el('option', { value: v.id, text: v.name }); if (v.id === f.block.vorlage) o.selected = true; return o; }));
      sel.addEventListener('change', function () { LW.fuehreAus('vorlage.setzen', sel.value); });
      var seg = el('div', { class: 'lw-segment', role: 'group', 'aria-label': 'Liste' });
      [['', 'Keine'], ['punkt', 'Punkte'], ['nummer', 'Nummern']].forEach(function (x) {
        var an = (f.block.liste ? f.block.liste.art : '') === x[0];
        var b = el('button', { type: 'button', text: x[1], 'aria-pressed': an ? 'true' : 'false' });
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        b.addEventListener('click', function () {
          if (an) return;
          if (x[0]) LW.fuehreAus('liste.' + x[0]); else LW.fuehreAus('liste.' + f.block.liste.art);
        });
        seg.appendChild(b);
      });
      var aus = el('div', { class: 'lw-segment', role: 'group', 'aria-label': 'Ausrichtung' });
      [['links', 'Links'], ['mitte', 'Mitte'], ['rechts', 'Rechts']].forEach(function (x) {
        var b = el('button', { type: 'button', text: x[1], 'aria-pressed': (f.block.ausrichtung || 'links') === x[0] ? 'true' : 'false' });
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        b.addEventListener('click', function () { LW.fuehreAus('text.aus-' + x[0]); });
        aus.appendChild(b);
      });
      ziel.appendChild(kachel('Absatz', [
        el('label', { class: 'lw-feld' }, [el('span', { text: 'Formatvorlage' }), sel]),
        el('div', { class: 'lw-feld' }, [el('span', { text: 'Liste' }), seg]),
        el('div', { class: 'lw-feld' }, [el('span', { text: 'Ausrichtung' }), aus])]));
    } else if (f && f.block.typ === 'tabelle') {
      ziel.appendChild(kachel('Tabelle', [
        el('p', { class: 'lw-text-leise', text: f.block.zeilen.length + ' Zeilen, ' + f.block.spalten.length + ' Spalten. Die Werkzeuge dazu findest du mit Rechtsklick in der Tabelle.' })]));
    }
    var gew = LW.objekte ? LW.objekte.gewaehlteRahmen() : [];
    if (gew.length) {
      var o1 = gew[0], odef = LW.rahmentypen[o1.typ], oname = o1.typ === 'text' ? 'Textrahmen' : (odef && odef.name) || 'Objekt';
      var teile = [
        el('p', { class: 'lw-text-leise', id: 'lw-panel-objekt-lage', text: gew.length > 1 ? 'Ausrichten und Verteilen findest du mit Rechtsklick.' :
          'Von links ' + o1.x + ' mm, von oben ' + o1.y + ' mm, ' + o1.b + ' × ' + o1.h + ' mm' + (+o1.drehung ? ', gedreht um ' + o1.drehung + '°' : '') })];
      if (gew.length === 1 && o1.typ !== 'text') {
        var alt = el('input', { class: 'lw-eingabe', type: 'text', value: o1.alt || '', id: 'lw-panel-objekt-alt', maxlength: '300' });
        alt.addEventListener('change', function () { LW.objekte.aendere('Alternativtext ändern', function (l) { l.forEach(function (r) { r.alt = alt.value.trim(); }); }, [o1.id]); });
        teile.push(el('label', { class: 'lw-feld' }, [el('span', { text: 'Alternativtext (für Vorleseprogramme)' }), alt]));
      }
      teile.push(el('button', { type: 'button', class: 'lw-knopf lw-knopf--ghost', id: 'lw-panel-objekt-knopf', text: 'Lage und Grösse …', on: { click: function () { LW.fuehreAus('objekt.lage'); } } }));
      ziel.appendChild(kachel(gew.length > 1 ? gew.length + ' Objekte gewählt' : oname, teile));
    }
    if (s && praes) {
      var lay = el('select', { class: 'lw-auswahl', id: 'lw-panel-layout' }, LW.layoutListe(doc).map(function (k) {
        var o = el('option', { value: k.id, text: k.name }); if (k.id === s.layout) o.selected = true; return o; }));
      lay.addEventListener('change', function () { var w = LW.seitenWahl ? LW.seitenWahl() : []; LW.folienLayout(w.length > 1 && w.indexOf(s.id) >= 0 ? w : s.id, lay.value); });
      ziel.appendChild(kachel(wort + ' ' + (LW.seitenNr(s.id) + 1), [paar('Layout', lay)]));
    }
    var titel = el('input', { class: 'lw-eingabe', type: 'text', value: doc.titel, id: 'lw-panel-titel' });
    titel.addEventListener('change', function () { if (titel.value.trim()) LW.aendern('Titel ändern', function (d) { d.titel = titel.value.trim(); }, { seiten: [] }); });
    var gruppe = [paar('Titel', titel),
      paar(praes ? 'Folien' : 'Seiten', el('span', { id: 'lw-panel-seitenzahl', text: String(doc.seiten.length) }), 'div'),
      el('p', { class: 'lw-text-leise', text: (praes ? 'Präsentation' + (Math.abs(doc.format.b / doc.format.h - 16 / 9) < 0.01 ? ' 16:9' : Math.abs(doc.format.b / doc.format.h - 4 / 3) < 0.01 ? ' 4:3' : '') : 'Dokument A4') + ', ' + Math.round(doc.format.b) + ' × ' + Math.round(doc.format.h) + ' mm' })];
    if (doc.art === 'dokument') {
      var reihe = el('div', { class: 'lw-feld-reihe' });
      [['o', 'Oben'], ['u', 'Unten'], ['l', 'Links'], ['r', 'Rechts']].forEach(function (x) {
        reihe.appendChild(zahlFeld(x[1] + ' (mm)', doc.raender[x[0]], function (z) {
          z = Math.max(5, Math.min(80, z));
          LW.aendern('Seitenränder ändern', function (d) { d.raender[x[0]] = z; LW.raenderAnwenden(d); });
        }, { min: 5, max: 80, 'data-rand': x[0] }));
      });
      gruppe.push(el('div', { class: 'lw-feld' }, [el('span', { text: 'Seitenränder' }), reihe]));
    }
    ziel.appendChild(kachel('Dokument', gruppe));
  }
  /* Layout einer Folie wechseln: Inhalt bleibt, Rahmen werden neu gesetzt */
  /* seitenId: eine ID oder eine Liste (mehrere gewählte Folien, ein Schritt) */
  LW.folienLayout = function (seitenId, layoutId) {
    if (!LW.LAYOUTS[layoutId]) return false;
    var ids = Array.isArray(seitenId) ? seitenId.slice() : [seitenId];
    return LW.aendern(ids.length > 1 ? 'Layout für ' + ids.length + ' Folien ändern' : 'Layout ändern', function (doc) {
      ids.forEach(function (id) { var s = LW.seite(id); if (s) LW.layoutAnwenden(doc, s, layoutId); });
    }, { seiten: ids });
  };
  var gezeichnet = null;   // Reiter, der zuletzt gezeichnet wurde: nur ein neuer Reiterinhalt schwebt herein
  function zeichnePanel() {
    var kopf = document.getElementById('lw-panel-reiter'), ziel = document.getElementById('lw-panel-inhalt');
    if (!kopf || !ziel) return;
    var hinweise = LW.hinweise.alle();
    var kopfFokus = kopf.contains(document.activeElement); // Fokus auf einem Reiter bleibt beim Neuzeichnen erhalten
    /* Die Leitung legt die gleitende Markierung (i.lw-gleiter) in die Gruppe: sie bleibt stehen, nur die Knöpfe werden neu gezeichnet. */
    Array.prototype.slice.call(kopf.querySelectorAll('button')).forEach(function (b) { b.remove(); });
    kopf.setAttribute('aria-label', 'Eigenschaften oder Hinweise');
    [['eigenschaften', 'Eigenschaften'], ['hinweise', 'Hinweise']].forEach(function (x) {
      var b = el('button', { type: 'button', role: 'tab', 'aria-selected': reiter === x[0] ? 'true' : 'false', 'aria-controls': 'lw-panel-inhalt', data: { panel: x[0] } },
        [x[1], x[0] === 'hinweise' && hinweise.length ? el('span', { class: 'lw-zaehlmarke lw-panel-zaehler', text: String(hinweise.length) }) : null]);
      b.addEventListener('click', function () { reiter = x[0]; zeichnePanel(); });
      b.tabIndex = reiter === x[0] ? 0 : -1;
      b.addEventListener('keydown', function (e) {
        if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].indexOf(e.key) < 0) return;
        e.preventDefault();
        reiter = e.key === 'Home' ? 'eigenschaften' : e.key === 'End' ? 'hinweise' : (x[0] === 'eigenschaften' ? 'hinweise' : 'eigenschaften');
        zeichnePanel();
      });
      kopf.appendChild(b);
    });
    if (kopfFokus) { var kf = kopf.querySelector('[aria-selected="true"]'); if (kf) kf.focus(); }
    var fokusId = document.activeElement && ziel.contains(document.activeElement) ? document.activeElement.id : null;
    if (fokusId && reiter === 'eigenschaften' && gezeichnet === reiter) return; // nicht unter den Fingern neu zeichnen
    var rolle = ziel.scrollTop;
    ziel.textContent = '';
    var blatt = el('div', { class: 'lw-panel-blatt' + (gezeichnet !== reiter ? ' lw-herein' : ''), data: { blatt: reiter } });
    if (reiter === 'eigenschaften') zeichneEigenschaften(blatt);
    else if (!hinweise.length) blatt.appendChild(el('p', { class: 'lw-kachel lw-text-leise', text: 'Keine Hinweise. Alle Seiten haben Platz für ihren Inhalt.' }));
    else hinweise.forEach(function (h) { blatt.appendChild(hinweisZeile(h)); });
    ziel.appendChild(blatt);
    if (gezeichnet === reiter) ziel.scrollTop = rolle;
    gezeichnet = reiter;
  }
  var panelTimer = null;
  function planePanel() { clearTimeout(panelTimer); panelTimer = setTimeout(zeichnePanel, 90); }
  /* Fixieren und Zuklappen des rechten Bereichs regelt die Leitung (LW.glas.bereiche.rechts). Wer das Panel ausdrücklich
     verlangt (Befehl, Klick auf den Überlaufstreifen), bekommt es auch dann zu sehen, wenn es zugeklappt ist. */
  function oeffnePanel() {
    var b = LW.glas && LW.glas.bereiche && LW.glas.bereiche.rechts;
    if (!b || b.istOffen()) return;
    b.oeffne();
    if (!b.istOffen()) return;
    var t = document.querySelector('#lw-panel-reiter [aria-selected="true"]');   // Fokus hinein: so bleibt der Bereich offen und Esc schliesst ihn
    if (t) { try { t.focus({ preventScroll: true }); } catch (e) { /* egal */ } }
  }
  LW.zeigePanel = function (name) { reiter = name === 'hinweise' ? 'hinweise' : 'eigenschaften'; zeichnePanel(); oeffnePanel(); };

  /* ---------- «Prüfen und exportieren»: Ansicht (linke Leiste) und Vordergrundfenster (Kopfknopf) ----------
     Beide zeigen denselben echten Inhalt: zeichneExportIn(ziel) zeichnet ihn in ein beliebiges Ziel. */
  var fenster = null;   // offenes Vordergrundfenster (Rückgabe von ui.dialog) oder null
  function exportKarte(titel, text, knopfText, befehlId, haupt) {
    var a = LW.befehle[befehlId] ? LW.befehlAktiv(befehlId) : 'Noch nicht gebaut.';
    var k = ui.knopf(knopfText, haupt ? 'haupt' : 'ghost', function () { LW.fuehreAus(befehlId); });
    k.setAttribute('data-export', befehlId);
    if (a !== true) { k.setAttribute('aria-disabled', 'true'); k.title = typeof a === 'string' ? a : ''; }
    return el('div', { class: 'lw-ex-zeile' }, [el('div', {}, [el('strong', { text: titel }), el('p', { class: 'lw-text-leise', text: text })]), k]);
  }
  /* opt: { ohneTitel (das Fenster hat seinen Titel im Kopf), herein (Inhalt schwebt herein), fokusErsatz (Element, das den Fokus bekommt, wenn das alte weg ist) } */
  function zeichneExportIn(ziel, opt) {
    opt = opt || {};
    var akt = document.activeElement, hatteFokus = !!(akt && akt !== document.body && ziel.contains(akt)), merk = null;
    if (hatteFokus) {
      ['data-export', 'data-fassung', 'data-aktion'].forEach(function (n) { if (!merk && akt.getAttribute(n)) merk = '[' + n + '="' + akt.getAttribute(n) + '"]'; });
      var hz = akt.closest('[data-hinweis]');
      if (hz) merk = '[data-hinweis="' + hz.getAttribute('data-hinweis') + '"] ' + (merk || 'button');
    }
    var rolle = ziel.scrollTop;
    ziel.textContent = '';
    var doc = LW.zustand.doc; if (!doc) return;
    var hinweise = LW.hinweise.alle(), sperren = hinweise.filter(function (h) { return h.art === 'sperre'; });
    var haupt = el('div', { class: 'lw-ex-haupt' }, [opt.ohneTitel ? el('h3', { class: 'lw-ex-titel', text: 'Prüfung' }) : el('h1', { text: 'Prüfen und exportieren' })]);
    if (!hinweise.length) haupt.appendChild(el('div', { class: 'lw-ex-ok lw-kachel' }, [ui.sym('haken'), el('span', { text: 'Keine Hinweise. Du kannst exportieren.' })]));
    else {
      haupt.appendChild(el('p', { text: hinweise.length + (hinweise.length === 1 ? ' Hinweis' : ' Hinweise') + (sperren.length ? ', davon ' + sperren.length + ' Sperren' : '') + '. Hinweise halten den Export nicht auf, du solltest sie aber ansehen.' }));
      var liste = el('div', { class: 'lw-ex-sperren' });
      hinweise.forEach(function (h) { liste.appendChild(hinweisZeile(h)); });
      haupt.appendChild(liste);
    }
    var praes = doc.art === 'praesentation';
    var karte = el('aside', { class: 'lw-ex-karte lw-kachel' }, [el('h2', { text: 'Was entsteht' }),
      exportKarte('PDF', praes ? 'Eine Folie je Seite, zum Zeigen oder Drucken.' : 'A4, so wie du es hier siehst.', 'PDF speichern', 'export.pdf', true),
      praes ? null : exportKarte('Broschüre', 'A5-Heft auf A4 quer, zum doppelseitigen Drucken und Falten.', 'Broschüre speichern', 'export.broschuere'),
      LW.befehle['export.pdf-formular'] && LW.befehlAktiv('export.pdf-formular') === true ? exportKarte('Ausfüllbares PDF', 'Für Lernende: Die Ausfüllfelder lassen sich am Gerät ausfüllen.', 'Ausfüllbares PDF speichern', 'export.pdf-formular') : null,
      LW.befehle['export.docx'] ? exportKarte('Word', 'Als .docx, in Word bearbeitbar.', 'Word speichern', 'export.docx') : null,
      exportKarte('PowerPoint', praes ? 'Folien als .pptx, in PowerPoint bearbeitbar.' : 'Jede Seite als hohe Folie in einer .pptx.', 'PowerPoint speichern', 'export.pptx'),
      exportKarte('Projektdatei', 'Sicherung zum Aufbewahren und Wiedereinlesen.', 'Projektdatei speichern', 'projekt.speichern'),
      LW.befehle['app.drucken'] && LW.befehlAktiv('app.drucken') === true
        ? exportKarte('Drucken', 'Öffnet den Druckdialog deines Mac.', 'Drucken', 'app.drucken')
        : el('p', { class: 'lw-text-leise', text: 'Direktes Drucken geht im Browser nicht. Speichere das PDF und drucke es von dort. In der installierten App gibt es hier den Knopf «Drucken».' })]);
    if (LW.fassung.hat(doc)) {   // Lehr- und Lernendenfassung: Wahl gilt für alle Exporte auf dieser Seite
      var wahl = LW.fassung.wahl();
      var schonDa = document.getElementById('lw-ex-fassung');   // Ansicht und Fenster können gleichzeitig offen sein: die ID gibt es nur einmal
      var fw = el('div', { class: 'lw-ex-fassung', id: schonDa && !ziel.contains(schonDa) ? null : 'lw-ex-fassung', role: 'group', 'aria-label': 'Fassung für den Export' }, [
        el('h3', { text: 'Welche Fassung?' }),
        el('div', { class: 'lw-segment' }, [['alle', 'Alles'], ['lehr', 'Lehrperson'], ['lern', 'Lernende']].map(function (x) {
          return el('button', { type: 'button', 'aria-pressed': wahl === x[0] ? 'true' : 'false', data: { fassung: x[0] }, text: x[1], on: { click: function () { LW.zustand.exportFassung = x[0]; zeichneExport(); } } });
        })),
        el('p', { class: 'lw-text-leise', text: wahl === 'lern' ? 'Die Dateien enthalten nichts, was «Nur Lehrperson» ist, auch keine Notizen und keine Lösungen der Bausteine. Lösungen im Satz werden zu Linien.' : wahl === 'lehr' ? 'Die Dateien enthalten nichts, was «Nur Lernende» ist.' : 'Die Dateien enthalten beide Fassungen zusammen, so wie im Modus «Bearbeiten». Die Lösungen der Bausteine kommen nur mit «Lehrperson» in eine Datei.' })]);
      karte.insertBefore(fw, karte.children[1] || null);
    }
    ziel.appendChild(el('div', { class: 'lw-ex' + (opt.herein ? ' lw-herein' : '') }, [haupt, karte]));
    ziel.scrollTop = rolle;
    if (hatteFokus) {
      var n = (merk && ziel.querySelector(merk)) || opt.fokusErsatz;
      if (n && n.focus) { try { n.focus({ preventScroll: true }); } catch (e) { /* egal */ } }
    }
  }
  /* zeichnet überall neu, wo der Inhalt gerade zu sehen ist */
  function zeichneExport(herein) {
    var ansicht = document.getElementById('ansicht-export');
    if (ansicht && LW.zustand.ansicht === 'export') zeichneExportIn(ansicht, { herein: herein === true });
    if (fenster) zeichneExportIn(fenster.inhalt.querySelector('.lw-ex-fenster') || fenster.inhalt, { ohneTitel: true, fokusErsatz: fenster.el.querySelector('.lw-dialog-kopf button') });
  }
  /* Kopfknopf «Prüfen und exportieren»: dieselbe Ansicht als Vordergrundfenster aus Glas. Das Interface dahinter weicht zurück.
     Schliessen per Knopf oder Esc; der Fokus bleibt im Fenster und geht danach zurück an den Auslöser. Glas, Herein- und
     Hinausschweben und den Fokus besorgt ui.dialog (Paket Bauteile). */
  LW.exportFenster = function () {
    if (!LW.zustand.doc) { ui.toast('Öffne zuerst ein Dokument oder lege ein neues an.', 'hinweis'); return null; }
    if (fenster) { var kn = fenster.el.querySelector('button'); if (kn && !fenster.el.contains(document.activeElement)) kn.focus(); return fenster; }
    var G = LW.glas;
    var inhalt = el('div', { class: 'lw-ex-fenster' });
    zeichneExportIn(inhalt, { ohneTitel: true });   // vor ui.dialog: der erste Knopf des Inhalts bekommt den Fokus
    var api = ui.dialog({ titel: 'Prüfen und exportieren', breite: 920, klasse: 'lw-glas lw-glas--fenster lw-dialog--export', inhalt: inhalt, ohneEnter: true,
      beimSchliessen: function () { fenster = null; if (G && G.vorn) G.vorn('export', false); } });
    fenster = api;
    if (G && G.vorn) G.vorn('export', true);
    /* «Zeigen» und die Abhilfe eines Hinweises führen ins Dokument: zuerst das Fenster schliessen (Fangphase), dann läuft der Knopf. */
    api.inhalt.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.lw-hinweis button')) api.schliessen(); }, true);
    return api;
  };
  LW.exportFensterOffen = function () { return !!fenster; };

  /* ---------- Rechtsklick-Menü im Text ---------- */
  function textMenu(e) {
    var rEl = e.target.closest && e.target.closest('.lw-rahmen');
    if (!rEl || !rEl.isContentEditable) return;
    e.preventDefault();
    var a = E.auswahl(), mit = a.text ? null : 'Markiere zuerst Text.';
    var vorl = LW.vorlagenListe().slice(0, 7).map(function (v) { return { text: 'Formatvorlage: ' + v.name, aktion: function () { LW.fuehreAus('vorlage.setzen', v.id); } }; });
    var eintraege = [
      { text: 'Ausschneiden', kuerzel: '⌘X', gesperrt: mit, aktion: function () { E.domBefehl('Ausschneiden', function () { document.execCommand('cut'); }); } },
      { text: 'Kopieren', kuerzel: '⌘C', gesperrt: mit, aktion: function () { document.execCommand('copy'); } },
      { text: 'Einfügen', kuerzel: '⌘V', gesperrt: 'Einfügen geht in einem Artefakt nur mit ⌘V.', aktion: function () {} },
      'trenner',
      { text: 'Fett', kuerzel: '⌘B', aktion: function () { LW.fuehreAus('text.fett'); } },
      { text: 'Textmarker', gesperrt: mit, aktion: function () { LW.fuehreAus('text.marker'); } },
      { text: 'Textmarker entfernen', gesperrt: mit, aktion: function () { LW.fuehreAus('text.marker', 'keine'); } },
      'trenner',
      { text: 'Aufzählung', aktion: function () { LW.fuehreAus('liste.punkt'); } },
      { text: 'Nummerierung', aktion: function () { LW.fuehreAus('liste.nummer'); } }
    ];
    var extra = E.kontextEintraege(a);
    if (extra.length) eintraege = eintraege.concat(['trenner'], extra);
    eintraege = eintraege.concat(['trenner'], vorl);
    ui.menu(e.clientX, e.clientY, eintraege);
  }

  /* ---------- Schwebeleiste an der Markierung ---------- */
  var schwebe = null;
  function schwebeWeg() { if (schwebe) { schwebe.remove(); schwebe = null; } }
  function zeigeSchwebe() {
    var fl = document.getElementById('lw-arbeitsflaeche'), a = E.auswahl();
    if (!fl || !a.rahmenId || !a.text.trim() || LW.zustand.modus !== 'bearbeiten' || ui.dialogOffen()) { schwebeWeg(); return; }
    var r = a.range.getBoundingClientRect(), f = fl.getBoundingClientRect();
    if (!r.width && !r.height) { schwebeWeg(); return; }
    if (!schwebe) {
      schwebe = el('div', { class: 'lw-schwebe', role: 'toolbar', 'aria-label': 'Werkzeuge für die Markierung' });
      [['fett', 'Fett', 'text.fett'], ['kursiv', 'Kursiv', 'text.kursiv'], ['unterstrichen', 'Unterstrichen', 'text.unterstrichen'], null, ['marker', 'Textmarker', 'text.marker'], ['pinsel', 'Format übertragen', 'format.uebertragen']].forEach(function (x) {
        if (!x) { schwebe.appendChild(el('span', { class: 'lw-schwebe-trenner' })); return; }
        var b = ui.symbolknopf(x[0], x[1], function () { LW.fuehreAus(x[2]); });
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        schwebe.appendChild(b);
      });
      fl.appendChild(schwebe);
    }
    var x = r.left - f.left + fl.scrollLeft + r.width / 2 - schwebe.offsetWidth / 2, y = r.top - f.top + fl.scrollTop - schwebe.offsetHeight - 8;
    if (y < fl.scrollTop + 4) y = r.bottom - f.top + fl.scrollTop + 8;
    schwebe.style.left = Math.max(8, x) + 'px'; schwebe.style.top = y + 'px';
  }
  var schwebeTimer = null;

  LW.an('start', function () {
    var b = document.getElementById('lw-seiten');
    if (b) b.addEventListener('contextmenu', textMenu);
    var fl = document.getElementById('lw-arbeitsflaeche');
    if (fl) fl.addEventListener('scroll', function () { if (schwebe) { clearTimeout(schwebeTimer); schwebeTimer = setTimeout(zeigeSchwebe, 120); } });
    zeichnePanel();
  });
  LW.an('auswahl', function () { planePanel(); clearTimeout(schwebeTimer); schwebeTimer = setTimeout(zeigeSchwebe, 150); });
  LW.an('tippt', schwebeWeg);
  ['doc-geaendert', 'doc-geladen', 'hinweise', 'modus'].forEach(function (e) { LW.an(e, function () { planePanel(); zeichneExport(); }); });
  LW.an('seiten-wahl', planePanel);
  LW.an('ansicht', function (a) { schwebeWeg(); if (fenster) fenster.schliessen(); if (a === 'export') zeichneExport(true); });
  LW.an('befehl-neu', function () { zeichneExport(); });
  LW.an('zeige-hinweise', function () { reiter = 'hinweise'; zeichnePanel(); oeffnePanel(); });
})();

/* Geschütztes Dokument (doc.schutz): Das Panel «Eigenschaften» ist nur zum Ansehen. Die Felder nehmen nichts an, statt Eingaben erst anzunehmen und dann abzulehnen. */
(function () {
  'use strict';
  var LW = window.LW;
  function stelle() {
    var p = document.getElementById('lw-panel-inhalt'), d = LW.zustand.doc; if (!p) return;
    var zu = !!(d && d.schutz);
    p.inert = zu;
    if (zu) { p.setAttribute('data-gesperrt', 'schutz'); p.title = LW.gesperrt() || ''; } else { p.removeAttribute('data-gesperrt'); p.removeAttribute('title'); }
  }
  ['start', 'doc-geladen', 'doc-geaendert', 'schutz', 'modus'].forEach(function (e) { LW.an(e, stelle); });
})();
