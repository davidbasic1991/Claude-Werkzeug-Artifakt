/* bauer-browser.js: läuft IM Werkzeug (wird von erzeuge.js per Playwright eingespielt, nicht vom Werkzeug selbst geladen).
   Baut die goldenen Dokumente mit den eigenen Funktionen des Werkzeugs (LW.neu, LW.neueSeite, LW.neuerRahmen, LW.seitenvorlagen.baue,
   LW.kommentare.neu/antworte, LW.schutz.setzen, LW.lernpfad.ausStudio, LW.lpEinfuegen.neueSeite, LW.animationen.hinzufuegen ...).
   Damit die Dateien bei jedem Lauf gleich werden, sind LW.neueId und LW.jetzt fest (Zähler, fester Zeitpunkt): G.fest().
   Jede G.baue*-Funktion gibt { titel, befund } zurück; das geöffnete Dokument ist danach LW.zustand.doc. */
(function () {
  'use strict';
  var G = window.GOLD = { PNG: null };
  var ZEIT = '2026-01-01T00:00:00.000Z';

  G.fest = function () {
    var n = 0;
    LW.neueId = function (p) { n += 1; return (p || 'x') + '_g' + ('00000' + n.toString(36)).slice(-5); };
    LW.jetzt = function () { return ZEIT; };
    /* Der Lernpfad vergibt eigene Ids mit Math.random (59-lp-einfuegen.js, idGeber): fester Anfangswert, damit sie bei jedem Lauf gleich sind */
    var z = 123456789; Math.random = function () { z = (z + 0x6D2B79F5) | 0; var x = Math.imul(z ^ (z >>> 15), 1 | z); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  };
  function warte(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function klon(x) { return JSON.parse(JSON.stringify(x)); }

  /* ---------- Text (fest, keine Zufallszahlen) ---------- */
  var SAETZE = [
    'Wer lernt, braucht Zeit, Übung und einen klaren Plan.',
    'Im Alltag der Pflege entscheidet oft ein kurzer Moment der Aufmerksamkeit.',
    'Eine gute Dokumentation hält fest, was beobachtet, getan und vereinbart wurde.',
    'Die Hygiene der Hände ist die wirksamste einzelne Massnahme gegen Infektionen.',
    'Fachwörter helfen im Team, wenn alle sie gleich verstehen.',
    'Zuerst beobachten, dann einordnen und erst danach handeln.',
    'Jede Lernsituation endet mit einem Ergebnis, das sich überprüfen lässt.',
    'Gespräche mit Patientinnen und Patienten verlangen Ruhe und klare Worte.',
    'Die Übergabe am Schichtende folgt einer festen Reihenfolge.',
    'Fehler gehören zum Lernen, solange man sie offen bespricht.',
    'Über Zahlen und Masse sollte man sich immer zweimal vergewissern.',
    'Das Wichtigste steht am Anfang, die Einzelheiten folgen danach.'];
  function satz(i) { return SAETZE[((i % SAETZE.length) + SAETZE.length) % SAETZE.length]; }
  function text(seed, n) { var t = []; for (var i = 0; i < n; i++) t.push(satz(seed * 5 + i * 3)); return t.join(' '); }
  function esc(t) { return LW.esc(t); }
  function para(vorlage, t) { return LW.neuerBlock(vorlage, esc(t)); }
  function tabelle(spalten, zeilen) {
    return { id: LW.neueId('b'), typ: 'tabelle', kopfzeilen: 1, spalten: spalten, zeilen: zeilen.map(function (z) { return z.map(function (c) { return { html: esc(c), cs: 1, rs: 1 }; }); }) };
  }
  /* Fussnote wie 52-fussnoten.js (einsetzen): Ziffer als span[data-lw-fn] im Absatz, Text in doc.fussnoten[id] */
  function fussnote(doc, block, t) {
    var id = LW.neueId('f');
    block.html = LW.saeubern(block.html + '<span data-lw-fn="' + id + '">1</span>');
    if (!doc.fussnoten) doc.fussnoten = {};
    doc.fussnoten[id] = { html: esc(t) };
    return id;
  }

  /* ---------- Hilfen ---------- */
  G.bild = function () {
    return LW.medien.speichere({ typ: 'image/png', b64: G.PNG, name: 'gold-bild.png', bpx: 240, hpx: 160 }, LW.zustand.doc.id);
  };
  function aendere(titel, fn, opt) {
    var ok = LW.aendern(titel, fn, opt);
    if (!ok) throw new Error('LW.aendern lehnte ab: ' + titel);
  }
  G.warteBereit = function () {
    return new Promise(function (r) { if (LW.editor.ueberlaufFertig) LW.editor.ueberlaufFertig(r); else r(); });
  };
  G.speichern = function () { LW.editor.syncAusDom(); return LW.ablage.speichern(LW.zustand.doc); };

  /* Projektdatei über den Befehl «projekt.speichern» (34-fassungen.js:30). Der Browser-Ersatz legt den Blob in LW.letzterDownload. */
  G.projektText = function () {
    LW.letzterDownload = null;
    if (LW.fuehreAus('projekt.speichern') === false) throw new Error('projekt.speichern wurde abgelehnt');
    return new Promise(function (ok, nein) {
      var t0 = Date.now();
      (function schau() {
        if (LW.letzterDownload && LW.letzterDownload.blob) return LW.letzterDownload.blob.text().then(function (t) { ok({ name: LW.letzterDownload.name, text: t }); });
        if (Date.now() - t0 > 30000) return nein(new Error('projekt.speichern lieferte keine Datei'));
        setTimeout(schau, 50);
      })();
    });
  };

  /* Kommentar an einem Absatz über die echte Funktion LW.kommentare.neu (Auswahl im Text setzen, dann neu(text)). */
  async function kommentarAnBlock(seitenId, blockId, t, antworten) {
    LW.editor.zeige(seitenId); await warte(150);
    var sEl = LW.editor.seiteEl(seitenId), b = sEl && sEl.querySelector('[data-block="' + blockId + '"]');
    if (!b) throw new Error('Block nicht im DOM: ' + blockId);
    var rEl = b.closest('.lw-rahmen'); rEl.focus({ preventScroll: true });
    var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), tn = w.nextNode();
    while (tn && !tn.nodeValue.trim()) tn = w.nextNode();
    var r = document.createRange(); r.setStart(tn, 0); r.setEnd(tn, Math.min(14, tn.nodeValue.length));
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    var id = LW.kommentare.neu(t);
    if (!id) throw new Error('LW.kommentare.neu lieferte nichts');
    (antworten || []).forEach(function (a) { if (!LW.kommentare.antworte(id, a)) throw new Error('Antwort abgelehnt'); });
    return id;
  }

  /* ============ a. 60-Seiten-Dokument ============ */
  G.baue60 = async function () {
    await LW.neu('Gold 60 Seiten', 'dokument');
    var m = await G.bild(), zuVoll = [5, 40, 58], ziffern = 0;
    aendere('Gold: 60 Seiten', function (doc) {
      doc.seiten = [];
      for (var i = 1; i <= 60; i++) {
        var s = LW.neueSeite(doc, 'text'), bl = []; s.rahmen[0].bloecke = bl;
        s.notizen = i % 10 === 0 ? 'Notiz zu Seite ' + i : '';
        if (i === 1) {
          bl.push(para('titel', 'Gold-Dokument mit 60 Seiten')); bl.push(para('hinweis', 'Prüfdokument für den Erhalt bestehender Dokumente'));
        } else if (i === 2) {
          bl.push(para('u1', 'Inhaltsverzeichnis')); bl.push(LW.dossier.neuesVerzeichnis('inhalt', null, 1));
        } else {
          var kap = (i - 3) % 6 === 0;
          bl.push(para(kap ? 'u1' : 'u2', kap ? 'Kapitel ' + (((i - 3) / 6) + 1) + ': ' + satz(i).slice(0, 28) : 'Abschnitt ' + i));
          if (zuVoll.indexOf(i) >= 0) {
            bl.push(para('standard', 'Diese Seite ist absichtlich zu voll: Der Block darunter ist höher als der Satzspiegel.'));
            bl.push(LW.neuerBildblock(m, 170)); bl[bl.length - 1].v = 1.9; bl[bl.length - 1].alt = 'Zu hohes Bild (Seite ' + i + ')';
          } else {
            var p1 = para('standard', text(i, 3 + (i % 3)));
            bl.push(p1);
            if (i % 9 === 0) { fussnote(doc, p1, 'Fussnote zu Seite ' + i + ': Quelle und Hinweis.'); ziffern++; }
            bl.push(para('standard', text(i + 7, 2 + (i % 4))));
            if (i % 7 === 0) bl.push(tabelle([2, 3, 2], [['Teil', 'Inhalt', 'Seite'], ['A', satz(i).slice(0, 24), String(i)], ['B', satz(i + 1).slice(0, 24), String(i + 1)], ['C', satz(i + 2).slice(0, 24), String(i + 2)]]));
            if (i === 12) { var bb = LW.neuerBildblock(m, 120); bb.alt = 'Farbverlauf (Gold-Bild)'; bl.push(bb); }
            if (i % 4 === 0) bl.push(para('standard', text(i + 11, 2)));
          }
        }
        doc.seiten.push(s);
      }
      doc.kopfzeile = { links: '{titel}', mitte: '', rechts: '{kapitel}', ersteAnders: true };
      doc.fusszeile = { links: '', mitte: 'Seite {seite} von {seiten}', rechts: '', ersteAnders: false };
    });
    await G.warteBereit();
    return { titel: 'gold-60-seiten', befund: { fussnoten: ziffern, zuVollErwartet: zuVoll } };
  };

  /* ============ b. Alles-Dokument ============ */
  G.baueAlles = async function () {
    await LW.neu('Gold Alles', 'dokument');
    var m = await G.bild(), vorlagen = LW.seitenvorlagen.liste(), befund = { vorlagen: vorlagen.map(function (v) { return v.id; }), kommentare: [], fehlt: [] };
    var seitenIds = {};
    aendere('Gold: alle Seitenvorlagen', function (doc) {
      doc.seiten = [];
      vorlagen.forEach(function (v) {
        var s = LW.seitenvorlagen.baue(doc, v.id); s.notizen = 'Notiz zur Vorlage «' + v.name + '»';
        doc.seiten.push(s); seitenIds[v.id] = s.id;
      });
      // Seite 17: je ein Block jedes Typs + freie Rahmen
      var s17 = LW.neueSeite(doc, 'text'), bl = []; s17.rahmen[0].bloecke = bl; seitenIds.blocktypen = s17.id;
      bl.push(para('u1', 'Alle Blocktypen'));
      bl.push(para('standard', 'Ein Absatz mit «Name» aus der Serie und einer Fussnote.'));
      bl.push(tabelle([1, 2], [['Block', 'Typ'], ['absatz', 'Text'], ['tabelle', 'Zellen']]));
      var bb = LW.neuerBildblock(m, 70); bb.alt = 'Farbverlauf (Gold-Bild)'; bl.push(bb);
      bl.push(LW.neuesFeld('text', 'Name', { seiten: doc.seiten.concat([s17]) }));
      bl.push(LW.neuesFeld('mehrzeilig', 'Bemerkung', { seiten: doc.seiten.concat([s17], []) }));
      bl.push(LW.neuesFeld('ankreuz', 'Einverstanden', { seiten: doc.seiten.concat([s17]) }));
      bl.push(LW.dossier.neuesVerzeichnis('abbildungen'));
      bl.push(LW.kasten.neu('merken')); bl[bl.length - 1].text = esc('Ein Kasten vom Typ «merken».');
      bl.push(para('standard', ''));
      doc.seiten.push(s17);
      // Seite 18: freie Rahmen (Text, Bild, Form), Fussnoten, Kommentar-Absätze
      var s18 = LW.neueSeite(doc, 'text'), b18 = []; s18.rahmen[0].bloecke = b18; seitenIds.rahmen = s18.id;
      b18.push(para('u1', 'Rahmen, Fussnoten und Kommentare'));
      var f1 = para('standard', 'Erster Absatz mit Fussnote. Hier steht ein Satz, an dem später ein Kommentar hängt.');
      var f2 = para('standard', 'Zweiter Absatz mit zweiter Fussnote und einem weiteren Kommentar mit Antwort.');
      b18.push(f1); b18.push(f2); b18.push(para('standard', 'Dritter Absatz mit «Klasse» als Platzhalter für den Seriendruck.'));
      fussnote(doc, f1, 'Erste Fussnote: Quelle A.'); fussnote(doc, f2, 'Zweite Fussnote: Quelle B.');
      befund.kommentarBloecke = [f1.id, f2.id];
      s18.rahmen.push(LW.neuerRahmen(130, 200, 60, 30, [para('hinweis', 'Freier Textrahmen')]));
      s18.rahmen.push(LW.neuerBildrahmen(m, 130, 235, 40));
      s18.rahmen.push({ id: LW.neueId('r'), typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], x: 25, y: 235, b: 50, h: 30, form: 'rund-rechteck', fuellung: '@akzent', linie: '@akzent', linienbreite: 1, text: 'Form', textfarbe: '#FFFFFF', textgroesse: 14, fett: false });
      doc.seiten.push(s18);
      // Kopf-/Fusszeile, Serie
      doc.kopfzeile = { links: '{titel}', mitte: '', rechts: '{kapitel}', ersteAnders: true };
      doc.fusszeile = { links: '', mitte: 'Seite {seite} von {seiten}', rechts: '', ersteAnders: false };
      doc.serie = { spalten: ['Name', 'Klasse'], zeilen: [['Anna', '1a'], ['Ben', '1b'], ['Cleo', '1c']] };
    });
    await G.warteBereit();
    // Kommentare über die echten Funktionen (Auswahl im Text, dann LW.kommentare.neu); der zweite bekommt zwei Antworten, der erste wird erledigt
    var k1 = await kommentarAnBlock(seitenIds.rahmen, befund.kommentarBloecke[0], 'Bitte die Quelle prüfen.', ['Erledigt, Quelle stimmt.']);
    var k2 = await kommentarAnBlock(seitenIds.rahmen, befund.kommentarBloecke[1], 'Ist das Beispiel passend?', ['Ja.', 'Ich ergänze noch eines.']);
    LW.kommentare.erledige(k1, true);
    befund.kommentare = [k1, k2];
    // Kommentar an einem Objekt (freier Textrahmen)
    var doc = LW.zustand.doc, rahmenFrei = doc.seiten[doc.seiten.length - 1].rahmen[1];
    aendere('Gold: Objektkommentar', function (d) { if (!d.kommentare) d.kommentare = []; d.kommentare.push({ id: LW.neueId('k'), autor: 'Ich', zeit: LW.jetzt(), text: 'Rahmen verschieben?', erledigt: false, antworten: [], anker: { typ: 'objekt', seitenId: seitenIds.rahmen, rahmenId: rahmenFrei.id } }); }, { seiten: [] });
    // Schutz zuletzt (danach ändert nur noch das Modul Schutz etwas)
    var sr = await LW.schutz.setzen('felder', null);
    if (sr !== true) throw new Error('Schutz: ' + sr);
    befund.schutz = LW.zustand.doc.schutz;
    befund.fehlt = ['Foliennummer (gibt es nur bei Präsentationen: doc.foliennummer, 13-objekte.js:935; siehe Testpräsentation)',
      'Block «lp» (nur in Lernpfad-Dokumenten; siehe Lernpfad-Probe)'];
    return { titel: 'gold-alles', befund: befund };
  };

  /* ============ c. Testpräsentation ============ */
  G.bauePraesentation = async function () {
    await LW.neu('Gold Präsentation', 'praesentation');
    var m = await G.bild(), layouts = Object.keys(LW.LAYOUTS)   /* alle 7 aus LW.LAYOUTS; «text» gehört eigentlich zu Dokumenten, wird hier trotzdem einmal als Folie angelegt */, befund = { layouts: layouts, gruppen: [], animationen: 0, uebergaenge: [] };
    var folien = {};
    aendere('Gold: Layouts', function (doc) {
      doc.seiten = [];
      layouts.forEach(function (id, i) {
        var s = LW.neueSeite(doc, id); s.notizen = 'Sprechtext zu Folie ' + (i + 1) + ' (' + id + ')';
        s.rahmen.forEach(function (r) {
          if (r.typ !== 'text') return;
          var b = r.bloecke[0];
          if (r.rolle === 'haupt') b.html = esc('Folie ' + (i + 1) + ' mit dem Layout «text»: ' + text(i, 1));
          else if (r.rolle === 'titel') b.html = esc('Folie ' + (i + 1) + ': ' + LW.LAYOUTS[id].name);
          else if (r.rolle === 'inhalt') { b.html = esc(text(i, 1)); r.bloecke.push(para('folientext', text(i + 4, 1))); r.bloecke.push(para('folientext', text(i + 8, 1))); }
        });
        doc.seiten.push(s); folien[id] = s.id;
      });
      // Folie «Gruppe»: drei Formen, zwei davon gruppiert; dazu ein freies Bild
      var g = LW.neueSeite(doc, 'nur-titel'); g.rahmen[0].bloecke[0].html = esc('Gruppe, Bild und Formen'); folien.gruppe = g.id;
      function form(x, y, b, h, name, gr) { var r = { id: LW.neueId('r'), typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, form: name, fuellung: '@akzent', linie: '@akzent', linienbreite: 1, text: '', textfarbe: '#FFFFFF', textgroesse: 20, fett: false }; if (gr) r.gruppe = gr; return r; }
      var gid = 'g_gold1'; befund.gruppen = [gid];
      g.rahmen.push(form(30, 60, 80, 50, 'rechteck', gid), form(120, 60, 80, 50, 'rund-rechteck', gid), form(210, 60, 80, 50, 'rechteck', null));
      g.rahmen.push(LW.neuerBildrahmen(m, 30, 120, 90));
      doc.seiten.push(g);
      // Master: Hintergrund, feste Elemente; eine Folie ohne Master
      doc.master = { hintergrund: '#F2F2F2', elemente: [form(0, 180, 338.67, 10.5, 'rechteck', null), LW.neuerRahmen(250, 1, 80, 8, [para('standard', 'Gold-Master')])] };
      doc.seiten[doc.seiten.length - 1].ohneMaster = true;
      doc.foliennummer = { an: true, ersteAuslassen: true, ort: 'ur', form: 'n/N' };
      // Übergänge (gehören zur hereinkommenden Folie)
      var arten = [['ueberblenden', 0.6, 'rechts', null], ['schieben', 0.8, 'links', null], ['wischen', 0.5, 'oben', 5], ['aufdecken', 0.7, 'unten', null], ['teilen', 1, 'waagrecht', null], ['zoomen', 0.6, 'rechts', null], ['schwarzblende', 0.6, 'rechts', null]];
      arten.forEach(function (a, i) { var s = doc.seiten[i + 1]; if (!s) return; s.uebergang = { art: a[0], dauer: a[1], richtung: a[2], auto: a[3] }; befund.uebergaenge.push(a[0]); });
    });
    // Animationen über LW.animationen.hinzufuegen (Folie «titel-inhalt»)
    var doc = LW.zustand.doc, ti = doc.seiten.filter(function (s) { return s.layout === 'titel-inhalt'; })[0];
    var tit = ti.rahmen[0], inh = ti.rahmen[1];
    function anim(ziel, absatz, effekt, gruppe, start, dauer, richtung) { return { id: LW.neueId('a'), ziel: ziel, absatz: absatz || null, gruppe: gruppe, effekt: effekt, start: start, dauer: dauer, verzoegerung: 0, richtung: richtung || 'unten' }; }
    var liste = [anim(tit.id, null, 'einblenden', 'eingang', 'klick', 0.5), anim(inh.id, inh.bloecke[0].id, 'einfliegen', 'eingang', 'klick', 0.5, 'links'), anim(inh.id, inh.bloecke[1].id, 'zoomen', 'eingang', 'nach', 0.4), anim(inh.id, inh.bloecke[2].id, 'pulsieren', 'betonung', 'mit', 0.6), anim(tit.id, null, 'ausblenden', 'ausgang', 'klick', 0.5)];
    if (!LW.animationen.hinzufuegen(ti.id, liste)) throw new Error('Animationen abgelehnt');
    befund.animationen = liste.length;
    // Kommentar an einem Objekt der Folie (Titel)
    aendere('Gold: Objektkommentar', function (d) { if (!d.kommentare) d.kommentare = []; d.kommentare.push({ id: LW.neueId('k'), autor: 'Ich', zeit: LW.jetzt(), text: 'Titel kürzen?', erledigt: false, antworten: [{ id: LW.neueId('k'), autor: 'Ich', zeit: LW.jetzt(), text: 'Ist gekürzt.' }], anker: { typ: 'objekt', seitenId: ti.id, rahmenId: tit.id } }); }, { seiten: [] });
    befund.fehlt = ['Sprachaufnahme je Folie (seite.aufnahme): braucht eine Audiodatei, hier nicht erzeugt'];
    await G.warteBereit();
    return { titel: 'gold-praesentation', befund: befund };
  };

  /* ============ d. Lernpfad-Probe (Ersatz, NICHT das echte LS-1.05-Dossier) ============ */
  G.baueLernpfad = async function () {
    function t(s) { return { absaetze: [{ laeufe: s ? [{ text: s }] : [] }] }; }
    var studio = { meta: { titel: 'Lernpfad-Probe' }, zonen: [{ id: 'z_1', titel: 'Teil 1', teil: { datum: t(''), stationen: [] } }, { id: 'z_2', titel: 'Anhang' }], seiten: [] };
    var doc = await LW.lernpfad.ausStudio(studio, {}, 'Lernpfad-Probe');
    // das Dokument wie jedes andere ablegen und öffnen
    await LW.ablage.speichern(doc);
    await LW.oeffne(doc.id);
    var vorlagen = LW.lpEinfuegen.vorlagen(), befund = { vorlagen: vorlagen.map(function (v) { return v.id; }), defekt: {}, ersatz: 'Ersatzdokument: selbst angelegt, NICHT das echte LS-1.05-Dossier' };
    aendere('Gold: Lernpfad-Seiten', function (d) {
      d.seiten = [];
      vorlagen.forEach(function (v) {
        var zone = !v.rahmen ? null : (v.id === 'nachschlagen' || v.id === 'glossar' || v.id === 'literatur') ? 'z_2' : 'z_1';
        d.seiten.push(LW.lpEinfuegen.neueSeite(v.id, d, { zone: zone }));
      });
    });
    await warte(300); await G.warteBereit();
    // Welche Seiten zeichnet der Zeichner als «lp-defekt»? (Seite einzeln zeichnen, nicht über die Sichtbarkeit im Editor)
    var d = LW.zustand.doc;
    d.seiten.forEach(function (s) {
      var el = LW.editor.rendereSeite(s, { doc: d, bearbeitbar: false });
      var def = Array.prototype.map.call(el.querySelectorAll('.lp-defekt'), function (x) { return x.getAttribute('data-art') + ':' + x.getAttribute('data-defekt'); });
      if (def.length) befund.defekt[s.lp.vorlage] = def;
    });
    return { titel: 'gold-lernpfad-probe', befund: befund };
  };

  G.messeZuVoll = async function () {
    var E = LW.editor; if (E.pruefeUeberlauf) E.pruefeUeberlauf(null, { sofort: true });
    await G.warteBereit(); await warte(300);
    var doc = LW.zustand.doc, out = [];
    doc.seiten.forEach(function (s, i) { var el = E.seiteEl(s.id); if (el && el.classList.contains('ist-voll')) out.push(i + 1); });
    return out;
  };
})();
