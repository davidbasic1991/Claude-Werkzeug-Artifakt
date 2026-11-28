/* == 54b-navigation-suchen.js: O-09 Reiter «Suchen» im Navigationsbereich links (#lw-suchen).
   Verwendet die Such- und Ersetzen-Logik von 32-suchen.js (LW.suchen), keine zweite Suche.
   Zeigt Suchfeld, Trefferzähler, Weiter/Zurück, Ersetzen/Alle ersetzen, Schalter und Trefferliste mit Kontext. == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var behaelter = null, feld = null, ersatz = null, gk = null, gw = null;
  var zaehler = null, listeEl = null, leerEl = null, knVor = null, knNach = null, knErsetzen = null, knAlle = null;
  var sichtbar = false;

  function wortKurz() { return LW.zustand.doc && LW.zustand.doc.art === 'praesentation' ? 'F.' : 'S.'; }
  function wortLang() { return LW.zustand.doc && LW.zustand.doc.art === 'praesentation' ? 'Folie' : 'Seite'; }

  function baue() {
    var rolle = document.getElementById('lw-sl-rolle');
    behaelter = document.getElementById('lw-suchen');
    if (!behaelter && rolle) {
      behaelter = el('div', { id: 'lw-suchen', hidden: '' });
      rolle.appendChild(behaelter);
    }
    if (!behaelter || behaelter.querySelector('.lw-ns-kopf')) return !!behaelter;

    behaelter.setAttribute('role', 'tabpanel');
    behaelter.setAttribute('aria-labelledby', 'lw-sl-reiter-suchen');

    feld = el('input', {
      type: 'search',
      class: 'lw-eingabe lw-eingabe--klein lw-ns-eingabe',
      placeholder: 'Im Dokument suchen',
      'aria-label': 'Im Dokument suchen',
      autocomplete: 'off',
      spellcheck: 'false',
      data: { feld: 'ns-suche' }
    });
    ersatz = el('input', {
      type: 'text',
      class: 'lw-eingabe lw-eingabe--klein lw-ns-eingabe',
      placeholder: 'Ersetzen durch',
      'aria-label': 'Ersetzen durch',
      autocomplete: 'off',
      spellcheck: 'false',
      data: { feld: 'ns-ersatz' }
    });
    zaehler = el('span', { class: 'lw-ns-zaehler', role: 'status', 'aria-live': 'polite' });
    knVor = ui.symbolknopf('hoch', 'Vorheriger Treffer', function () { if (LW.suchen) LW.suchen.weiter(-1); });
    knNach = ui.symbolknopf('runter', 'Nächster Treffer', function () { if (LW.suchen) LW.suchen.weiter(1); });
    knErsetzen = ui.knopf('Ersetzen', 'klein', function () { if (LW.suchen) LW.suchen.ersetze(ersatz.value); });
    knAlle = ui.knopf('Alle ersetzen', 'klein', function () { if (LW.suchen) LW.suchen.ersetzeAlle(ersatz.value); });

    gk = el('input', { type: 'checkbox', class: 'lw-schalter' });
    gw = el('input', { type: 'checkbox', class: 'lw-schalter' });
    var schalterZeile = el('div', { class: 'lw-ns-schalter' }, [
      el('label', { class: 'lw-schalter-zeile' }, [gk, 'Gross-/Kleinschreibung']),
      el('label', { class: 'lw-schalter-zeile' }, [gw, 'Ganzes Wort'])
    ]);

    var kopf = el('div', { class: 'lw-ns-kopf', role: 'search', 'aria-label': 'Suchen und Ersetzen' }, [
      el('label', { class: 'lw-suche lw-ns-suchfeld' }, [ui.sym('suche'), feld]),
      el('div', { class: 'lw-ns-steuern' }, [zaehler, el('div', { class: 'lw-ns-pfeile' }, [knVor, knNach])]),
      ersatz,
      el('div', { class: 'lw-ns-aktionen' }, [knErsetzen, knAlle]),
      schalterZeile
    ]);
    listeEl = el('div', { class: 'lw-ns-liste', role: 'listbox', 'aria-label': 'Treffer im Dokument' });
    leerEl = el('p', { class: 'lw-ns-leer', hidden: '' });

    behaelter.appendChild(kopf);
    behaelter.appendChild(listeEl);
    behaelter.appendChild(leerEl);

    function starteSuche(modus) {
      if (!LW.suchen) return;
      LW.suchen.suche(feld.value, { ersatz: ersatz.value, gk: gk.checked, gw: gw.checked, modus: modus || 'springen' });
    }
    feld.addEventListener('input', function () { starteSuche('springen'); });
    gk.addEventListener('change', function () { starteSuche('springen'); });
    gw.addEventListener('change', function () { starteSuche('springen'); });

    behaelter.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation();
        if (feld.value) {
          feld.value = '';
          if (LW.suchen) LW.suchen.schliesse();
          feld.focus();
        } else {
          if (LW.suchen) LW.suchen.schliesse();
          var fl = document.getElementById('lw-arbeitsflaeche');
          if (fl) fl.focus({ preventScroll: true });
        }
        return;
      }
      if (e.key === 'Enter' && (e.target === feld || e.target === ersatz)) {
        e.preventDefault();
        if (LW.suchen) LW.suchen.weiter(e.shiftKey ? -1 : 1);
      }
    });

    listeEl.addEventListener('click', function (e) {
      var k = e.target.closest('.lw-ns-treffer');
      if (!k || !LW.suchen) return;
      var idx = parseInt(k.getAttribute('data-index'), 10);
      if (!isNaN(idx)) LW.suchen.springe(idx);
    });
    listeEl.addEventListener('keydown', function (e) {
      var alle = Array.prototype.slice.call(listeEl.querySelectorAll('.lw-ns-treffer'));
      var i = alle.indexOf(document.activeElement);
      if (i < 0) return;
      var z = e.key === 'ArrowDown' ? Math.min(alle.length - 1, i + 1)
        : e.key === 'ArrowUp' ? Math.max(0, i - 1)
        : e.key === 'Home' ? 0
        : e.key === 'End' ? alle.length - 1 : -1;
      if (z < 0) return;
      e.preventDefault();
      alle[z].focus();
    });
    return true;
  }

  function stelleKnoepfe() {
    if (!knErsetzen || !knAlle || !LW.suchen) return;
    var g = LW.suchen.ersetzenGrund ? LW.suchen.ersetzenGrund() : true;
    [knErsetzen, knAlle].forEach(function (b) {
      if (g === true) { b.removeAttribute('aria-disabled'); b.title = ''; }
      else { b.setAttribute('aria-disabled', 'true'); b.title = g; }
    });
  }

  function zeichne() {
    if (!behaelter || !LW.suchen) return;
    stelleKnoepfe();
    var z = LW.suchen.zustand();
    var liste = LW.suchen.trefferMitKontext ? LW.suchen.trefferMitKontext() : [];
    var n = liste.length;

    if (!feld.value) {
      zaehler.textContent = '';
    } else if (!n) {
      zaehler.textContent = 'Kein Treffer';
    } else {
      zaehler.textContent = (z.index + 1) + ' von ' + n;
    }

    knVor.disabled = !n;
    knNach.disabled = !n;

    if (!feld.value) {
      listeEl.textContent = '';
      leerEl.textContent = 'Gib ein Wort ein, um alle Treffer im Dokument aufzulisten.';
      leerEl.hidden = false;
      return;
    }
    if (!n) {
      listeEl.textContent = '';
      leerEl.textContent = 'Kein Treffer für «' + feld.value.trim() + '».';
      leerEl.hidden = false;
      return;
    }
    leerEl.hidden = true;

    var fokusIdx = listeEl.contains(document.activeElement) ? document.activeElement.getAttribute('data-index') : null;
    var frag = document.createDocumentFragment();
    var kurz = wortKurz(), lang = wortLang();
    liste.forEach(function (t) {
      var aktiv = t.index === z.index;
      var k = t.kontext || { vor: '', treffer: '', nach: '' };
      var schnipsel = el('span', { class: 'lw-ns-text' }, [
        k.vor,
        el('mark', { class: 'lw-ns-mark', text: k.treffer }),
        k.nach
      ]);
      var btn = el('button', {
        type: 'button',
        role: 'option',
        class: 'lw-ns-treffer lw-licht' + (aktiv ? ' ist-aktiv' : ''),
        'aria-selected': aktiv ? 'true' : 'false',
        'aria-current': aktiv ? 'true' : null,
        'aria-label': lang + ' ' + t.seiteNr + ': ' + k.vor + k.treffer + k.nach,
        data: { index: String(t.index) }
      }, [
        el('span', { class: 'lw-ns-seite', text: kurz + ' ' + t.seiteNr }),
        schnipsel
      ]);
      frag.appendChild(btn);
    });
    listeEl.textContent = '';
    listeEl.appendChild(frag);
    if (fokusIdx !== null) {
      var fk = listeEl.querySelector('[data-index="' + fokusIdx + '"]');
      if (fk) fk.focus({ preventScroll: true });
    } else {
      var aktEl = listeEl.querySelector('.lw-ns-treffer.ist-aktiv');
      if (aktEl && aktEl.scrollIntoView) aktEl.scrollIntoView({ block: 'nearest' });
    }
  }

  /* Öffnet den Navigationsbereich links im Reiter «Suchen» (aus suchen.oeffnen / ⌘F). */
  function oeffne(vorgabe) {
    if (!baue()) return false;
    var bereich = LW.glas && LW.glas.bereiche && LW.glas.bereiche.seiten;
    if (bereich && !bereich.istOffen()) bereich.oeffne();
    if (LW.seitenReiter) LW.seitenReiter.zeige('suchen');
    if (typeof vorgabe === 'string' && vorgabe) feld.value = vorgabe;
    if (LW.suchen) LW.suchen.suche(feld.value, { ersatz: ersatz.value, gk: gk.checked, gw: gw.checked, modus: 'springen' });
    zeichne();
    setTimeout(function () {
      if (feld) { feld.focus(); feld.select(); }
    }, 0);
    return true;
  }

  LW.navigationSuchen = { oeffne: oeffne, zeichne: zeichne };

  LW.an('start', function () {
    baue();
    if (LW.seitenReiter) sichtbar = LW.seitenReiter.aktuell() === 'suchen';
    if (sichtbar) zeichne();
  });
  LW.an('sl-reiter', function (d) {
    sichtbar = !!(d && d.name === 'suchen');
    if (sichtbar) {
      baue();
      if (feld && feld.value && LW.suchen) LW.suchen.suche(feld.value, { ersatz: ersatz.value, gk: gk.checked, gw: gw.checked, modus: 'behalten' });
      zeichne();
    }
  });
  LW.an('suchen-aktualisiert', function () { if (sichtbar) zeichne(); });
  LW.an('modus', function () { if (sichtbar) stelleKnoepfe(); });
  LW.an('doc-geladen', function () {
    if (feld) feld.value = '';
    if (ersatz) ersatz.value = '';
    if (sichtbar) zeichne();
  });
})();
