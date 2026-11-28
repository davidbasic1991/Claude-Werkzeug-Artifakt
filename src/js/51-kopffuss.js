/* == 51-kopffuss.js: Kopf- und Fusszeile mit Seitenzahl (W22). Besitzer: Paket A (Etappe 3) ==
   Gezeichnet und gerechnet wird im Kern (07-dossier.js, doc.kopfzeile / doc.fusszeile). Hier: Dialog, Befehl, Doppelklick, Hinweise.
   Nicht drin (bewusst): Foliennummern für Präsentationen (später), verschiedene Zeilen für gerade und ungerade Seiten. */
(function () {
  'use strict';
  var LW = window.LW, D = LW.dossier, ui = LW.ui, el = ui.el;
  var TEILE = { kopf: { feld: 'kopfzeile', name: 'Kopfzeile', id: 'kopf' }, fuss: { feld: 'fusszeile', name: 'Fusszeile', id: 'fuss' } };
  var MIN_RAND = 12;   // mm: darunter ist kein Platz für die Zeile

  /* ---------- Hilfen ---------- */
  function sperrGrund() {
    var doc = LW.zustand.doc;
    if (!doc) return 'Öffne zuerst ein Dokument.';
    if (doc.art !== 'dokument') return 'Kopf- und Fusszeile gibt es nur in Dokumenten. Für Präsentationen gibt es noch keine Foliennummern.';
    if (LW.zustand.modus !== 'bearbeiten') return 'Kopf- und Fusszeile lassen sich nur im Modus «Bearbeiten» ändern.';
    if (doc.nurLesen) return 'Dieses Dokument ist nur zum Lesen offen.';
    return true;
  }
  function zeileKopie(z) {
    z = z || {};
    return { links: String(z.links || ''), mitte: String(z.mitte || ''), rechts: String(z.rechts || ''), ersteAnders: !!z.ersteAnders };
  }
  function einzeilig(t) { return String(t || '').replace(/[\r\n]+/g, ' '); }

  /* ---------- Dialog ---------- */
  function dialog(arg) {
    var g = sperrGrund();
    if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var doc = LW.zustand.doc;
    var teil = typeof arg === 'string' ? arg : (arg && arg.teil);
    teil = teil === 'fuss' ? 'fuss' : 'kopf';
    var werte = { kopf: zeileKopie(doc.kopfzeile), fuss: zeileKopie(doc.fusszeile) };
    var felder = { kopf: {}, fuss: {} }, schalter = {}, letztes = null;

    function gruppe(t) {
      var T = TEILE[t], w = werte[t];
      var reihe = el('div', { class: 'lw-kfd-felder' });
      [['links', 'Links'], ['mitte', 'Mitte'], ['rechts', 'Rechts']].forEach(function (p) {
        var i = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '120', value: w[p[0]], 'aria-label': T.name + ' ' + p[1].toLowerCase(), 'data-feld': t + '-' + p[0] });
        i.addEventListener('focus', function () { letztes = i; });
        i.addEventListener('input', vorschau);
        felder[t][p[0]] = i;
        reihe.appendChild(el('label', { class: 'lw-kfd-feld' }, [el('span', { text: p[1] }), i]));
      });
      var s = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': t + '-erste' });
      s.checked = !!w.ersteAnders;
      s.addEventListener('change', vorschau);
      schalter[t] = s;
      return el('fieldset', { class: 'lw-feldgruppe lw-kfd-gruppe', 'data-gruppe': t }, [
        el('legend', { text: T.name }), reihe,
        el('label', { class: 'lw-schalter-zeile' }, [s, 'Auf der ersten Seite nicht zeigen'])
      ]);
    }
    var gKopf = gruppe('kopf'), gFuss = gruppe('fuss');
    letztes = felder[teil].links;

    /* Knöpfe für Platzhalter: setzen den Platzhalter an die Schreibmarke im zuletzt benutzten Feld */
    var platz = el('div', { class: 'lw-kfd-platz', role: 'group', 'aria-label': 'Platzhalter einsetzen' });
    D.PLATZHALTER.forEach(function (p) {
      var b = ui.knopf(p[1], 'klein', function () { setzePlatzhalter(p[0]); });
      b.setAttribute('data-platzhalter', p[0]); b.title = 'Setzt ' + p[0] + ' in das Feld, in dem du zuletzt warst.';
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });   // Schreibmarke im Feld behalten
      platz.appendChild(b);
    });
    function setzePlatzhalter(p) {
      var i = letztes || felder.kopf.links;
      var a = typeof i.selectionStart === 'number' ? i.selectionStart : i.value.length, b = typeof i.selectionEnd === 'number' ? i.selectionEnd : a;
      i.value = i.value.slice(0, a) + p + i.value.slice(b);
      i.focus(); try { i.setSelectionRange(a + p.length, a + p.length); } catch (e) { /* egal */ }
      vorschau();
    }
    var schnell = ui.knopf('Seitenzahl unten in der Mitte', 'ghost', function () {
      felder.fuss.mitte.value = 'Seite {seite} von {seiten}';
      letztes = felder.fuss.mitte; felder.fuss.mitte.focus();
      vorschau();
    });
    schnell.setAttribute('data-knopf', 'schnell-seitenzahl');

    /* Vorschau: Seite 1 und Seite 2, gerechnet mit dem Rechenteil des Kerns an einer Kopie */
    var vorBox = el('div', { class: 'lw-kfd-vorschau', 'data-vorschau': '' });
    function lesen() {
      var out = {};
      ['kopf', 'fuss'].forEach(function (t) {
        out[t] = { links: einzeilig(felder[t].links.value), mitte: einzeilig(felder[t].mitte.value), rechts: einzeilig(felder[t].rechts.value), ersteAnders: !!schalter[t].checked };
      });
      return out;
    }
    function vorschau() {
      var w = lesen();
      var kopie = { art: 'dokument', titel: doc.titel, raender: doc.raender, format: doc.format, vorlagen: doc.vorlagen, fussnoten: doc.fussnoten, seiten: doc.seiten.slice(), kopfzeile: w.kopf, fusszeile: w.fuss };
      if (kopie.seiten.length < 2) kopie.seiten.push(kopie.seiten[0]);
      vorBox.textContent = '';
      [0, 1].forEach(function (si) {
        var kf = D.kopfFuss(kopie, si);
        function zeile(z, art) {
          var r = el('div', { class: 'lw-kfd-zeile', 'data-art': art });
          if (!z) { r.appendChild(el('span', { class: 'lw-kfd-leer', text: art === 'kopf' ? 'keine Kopfzeile' : 'keine Fusszeile' })); return r; }
          r.appendChild(el('span', { class: 'lw-kfd-l', text: z.links })); r.appendChild(el('span', { class: 'lw-kfd-m', text: z.mitte })); r.appendChild(el('span', { class: 'lw-kfd-r', text: z.rechts }));
          return r;
        }
        vorBox.appendChild(el('div', { class: 'lw-kfd-blatt lw-hell', 'data-seite-nr': String(si + 1) }, [
          el('div', { class: 'lw-kfd-blattname', text: 'Seite ' + (si + 1) }), zeile(kf.kopf, 'kopf'),
          el('div', { class: 'lw-kfd-koerper', 'aria-hidden': 'true' }), zeile(kf.fuss, 'fuss')
        ]));
      });
    }
    vorschau();

    var inhalt = el('div', { class: 'lw-kfd' }, [
      el('p', { class: 'lw-text-leise', text: 'Schreibe, was oben und unten auf jeder Seite stehen soll. Mit den Knöpfen setzt du Platzhalter ein: Sie werden auf jeder Seite durch den richtigen Wert ersetzt. Eine leere Zeile bleibt weg.' }),
      gKopf, gFuss,
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'Platzhalter einsetzen' }), platz, schnell]),
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'So sehen Seite 1 und Seite 2 aus' }), vorBox])
    ]);
    var dlg = ui.dialog({ eingabe: true,
      titel: 'Kopf- und Fusszeile', breite: 640, klasse: 'lw-dialog--kopffuss', inhalt: inhalt,
      knoepfe: [
        { text: 'Abbrechen', art: 'ghost', id: 'abbrechen' },
        { text: 'Übernehmen', art: 'haupt', id: 'ok', aktion: function () {
          var w = lesen();
          LW.aendern('Kopf- und Fusszeile', function (d) {
            ['kopf', 'fuss'].forEach(function (t) {
              var f = TEILE[t].feld;
              if (D.zeileLeer(w[t])) delete d[f];   // leere Zeile: Feld im Modell entfernen
              else d[f] = w[t];
            });
          });
          return true;
        } }
      ]
    });
    // Fokus in die passende Gruppe. Nur wenn noch nichts getippt wurde: ein späterer Fokus-Sprung würde Getipptes ins falsche Feld lenken.
    if (teil !== 'kopf') setTimeout(function () { var i = felder[teil].links, a = document.activeElement; if (i && document.contains(i) && (!a || a === felder.kopf.links || a === document.body)) { i.focus(); i.select(); } }, 20);
    return dlg;
  }

  /* ---------- Befehl, Doppelklick, echt melden ---------- */
  LW.befehl('kopffuss.zeigen', { titel: 'Kopf- und Fusszeile', funktion: 'W22', aktiv: sperrGrund, ausfuehren: function (arg) { return dialog(arg); } });
  LW.funktionEcht('W22', 'kopffuss.zeigen');
  LW.an('kopffuss-doppelklick', function (d) {
    if (LW.zustand.modus !== 'bearbeiten') return;
    LW.fuehreAus('kopffuss.zeigen', d && d.teil);
  });

  /* ---------- Hinweise: Rand zu klein, Text abgeschnitten ---------- */
  var timer = null;
  function hinweise() {
    timer = null;
    var doc = LW.zustand.doc, liste = [];
    if (doc && doc.art === 'dokument' && doc.seiten.length) {
      var erste = doc.seiten[0].id;
      if (!D.zeileLeer(doc.kopfzeile) && doc.raender.o < MIN_RAND) {
        liste.push({ id: 'kopf-rand', art: 'hinweis', text: 'Der obere Seitenrand ist zu klein für die Kopfzeile (' + doc.raender.o + ' mm). Mach ihn mindestens ' + MIN_RAND + ' mm gross oder lösche die Kopfzeile.', seitenId: erste });
      }
      if (!D.zeileLeer(doc.fusszeile) && doc.raender.u < MIN_RAND) {
        liste.push({ id: 'fuss-rand', art: 'hinweis', text: 'Der untere Seitenrand ist zu klein für die Fusszeile (' + doc.raender.u + ' mm). Mach ihn mindestens ' + MIN_RAND + ' mm gross oder lösche die Fusszeile.', seitenId: erste });
      }
      doc.seiten.forEach(function (s, i) {
        var sEl = LW.editor.seiteEl(s.id); if (!sEl) return;
        var abgeschnitten = false;
        Array.prototype.forEach.call(sEl.querySelectorAll('.lw-kopfzeile > span, .lw-fusszeile > span'), function (sp) { if (sp.scrollWidth > sp.clientWidth + 1) abgeschnitten = true; });
        if (abgeschnitten) liste.push({ id: 'kf-lang-' + s.id, art: 'hinweis', text: 'Auf Seite ' + (i + 1) + ' ist ein Text in der Kopf- oder Fusszeile zu lang und wird abgeschnitten. Kürze ihn oder verteile ihn auf links, Mitte und rechts.', seitenId: s.id });
      });
    }
    LW.hinweise.melde('kopffuss', liste);
  }
  function plane() { clearTimeout(timer); timer = setTimeout(hinweise, 400); }
  LW.an('doc-geladen', plane);
  LW.an('doc-geaendert', plane);
  LW.an('ansicht', plane);
  LW.an('modus', plane);

  LW.kopffuss = { dialog: dialog, hinweise: hinweise };
})();
