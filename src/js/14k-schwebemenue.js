/* == 14k-schwebemenue.js: Menüs öffnen beim Darüberfahren mit der Maus (Wunsch Lehrperson). ==
   Gilt im Menüband (#lw-band) und in der Werkzeugleiste links (#lw-werkzeugleiste), nur für die Maus (pointerType 'mouse').
   - Knopf mit Menü (aria-haspopup="menu"): nach 250 ms Verweilen geht dasselbe Menü auf wie beim Klick.
   - Geteilte Knöpfe (.lw-bo-geteilt): nur der Pfeil-Teil wird ausgelöst, nie die Hauptaktion.
   - Gruppenknöpfe der Werkzeugleiste (Text, Form, Lupe): öffnen die Auswahl (wie langes Drücken), ohne das Werkzeug zu wählen.
   - Ist ein per Schweben geöffnetes Menü offen und die Maus fährt auf einen Nachbarknopf mit Menü: sofort wechseln.
   - Verlässt die Maus Knopf und Menü: nach 300 ms schliesst das Menü. Per Klick geöffnete Menüs bleiben wie bisher.
   - Galerie-Aufklapper (.lw-katalog-auf, «Alle Designs anzeigen») öffnen ebenfalls.
   - Nicht erfasst: Dialoge (aria-haspopup="dialog"; die Knöpfe, die ein modales Fenster öffnen), Knöpfe ohne Menü, Touch/Stift, Tastatur, die Klappliste «Bilder»
     der Werkzeugleiste (hat ein eigenes Schweben, 58-werkzeugleiste.js), Knöpfe in Menüs.
   Schalter: Einstellungen > Bewegung und Barrierefreiheit; gespeichert in localStorage «lw1-schwebemenue» ('0' = aus). */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var KEY = 'lw1-schwebemenue', WARTE = 250, ZU = 300;
  var an = true;
  try { an = localStorage.getItem(KEY) !== '0'; } catch (e) { /* bleibt an */ }

  var wurzeln = '#lw-band, #lw-werkzeugleiste';
  var MENUE = '#lw-menues > .lw-menu, .lw-wl-flyout, .lw-katalog-galerie';
  var IM_MENUE = '.lw-menu, .lw-wl-flyout, .lw-mat-schwebe, .lw-katalog-galerie';
  /* Regel für das Einfüge-Panel (Opus B): diese Werkzeugleisten-Knöpfe öffnen das Panel über ihren Klick-Weg; es schliesst beim
     Wegfahren NICHT (Arbeitsspalte). Gilt nur, wenn LW.einfuegePanel da ist. Selektor beim Zusammenführen anpassen. */
  var PANEL_KNOEPFE = '#lw-werkzeugleiste [data-werkzeug="bausteine"]';   // «Bilder» gibt es nicht mehr, nur «Einfügen»
  var uhrPanel = null;
  var auf = null;        // { knopf, el } wenn per Schweben geöffnet
  var uhrAuf = null, uhrZu = null, kandidatWartet = null;

  function ueber(k) { var h = k.closest('.lw-bo-geteilt') || k; return h.matches(':hover'); }   // bei geteilten Knöpfen zählt der ganze Knopf
  function aktiv() { return an && !(ui.dialogOffen && ui.dialogOffen()); }
  function offenesMenue() { return document.querySelector(MENUE); }

  /* Knopf, über dem die Maus steht, oder null. Geteilte Knöpfe liefern den Pfeil-Teil. */
  function kandidat(ziel) {
    if (!ziel || !ziel.closest || ziel.closest(IM_MENUE)) return null;
    var huelle = ziel.closest('.lw-bo-geteilt');
    var k = huelle ? huelle.querySelector('.lw-bo-teil-pfeil') : ziel.closest('button');
    if (!k || !k.closest(wurzeln)) return null;
    if (k.matches('[data-werkzeug="bild"]')) return null;                 // «Bilder» (alt): eigenes Schweben; (neu) Panel-Regel unten
    var p = k.getAttribute('aria-haspopup');
    if (p !== 'menu' && p !== 'true' && !(p === 'dialog' && k.matches('.lw-katalog-auf'))) return null;   // Dialoge und Knöpfe ohne Menü nicht (Galerie-Aufklapper schon)
    if (k.disabled || k.getAttribute('aria-disabled') === 'true') return null;
    return k;
  }

  function schliesse() {
    clearTimeout(uhrAuf); clearTimeout(uhrZu);
    if (!auf) return;
    var a = auf; auf = null;
    zuMachen(a);
  }
  function zuMachen(a) {
    if (a && a.el && a.el.matches('.lw-katalog-galerie') && document.body.contains(a.el)) { a.knopf.click(); return; }   // Aufklapper schliesst per Klick auf denselben Knopf
    if (ui.menuZu) ui.menuZu();
    if (LW.werkzeug && LW.werkzeug.schliesseFlyout) LW.werkzeug.schliesseFlyout();
  }

  function oeffne(k) {
    if (!aktiv() || !document.body.contains(k)) return;
    var fremd = offenesMenue();
    if (fremd && !auf) return;                    // per Klick geöffnet: nicht anfassen
    if (auf && auf.knopf === k && fremd) return;
    if (auf) { var alt = auf; auf = null; zuMachen(alt); }
    if (k.matches('.lw-wl-knopf--gruppe')) k.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
    else k.click();
    var m = offenesMenue();
    if (m) auf = { knopf: k, el: m };
  }

  function planeZu() {
    clearTimeout(uhrZu);
    if (!auf) return;
    uhrZu = setTimeout(function () {
      if (!auf) return;
      var k = auf.knopf;
      if (ueber(k) || (auf.el && document.body.contains(auf.el) && auf.el.matches(':hover'))) return;
      if (document.querySelector('.lw-mat-schwebe:hover')) return;
      schliesse();
    }, ZU);
  }

  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (auf && !offenesMenue()) auf = null;       // Menü wurde anders geschlossen
    var pk = LW.einfuegePanel && e.target.closest && e.target.closest(PANEL_KNOEPFE);
    clearTimeout(uhrPanel);
    if (pk) {
      clearTimeout(uhrAuf); planeZu();
      if (e.buttons || !aktiv() || pk.getAttribute('aria-expanded') === 'true' || pk.getAttribute('aria-pressed') === 'true' || pk.getAttribute('aria-disabled') === 'true') return;
      uhrPanel = setTimeout(function () { if (pk.matches(':hover') && aktiv() && !(LW.einfuegePanel.offen && LW.einfuegePanel.offen())) pk.click(); }, WARTE);
      return;
    }
    var k = kandidat(e.target);
    if (k) {
      clearTimeout(uhrZu); clearTimeout(uhrAuf);
      if (e.buttons || !aktiv()) return;
      if (auf && auf.knopf === k) return;
      if (auf) { oeffne(k); return; }             // Nachbarknopf: sofort wechseln
      if (offenesMenue()) return;                 // per Klick offen
      uhrAuf = setTimeout(function () { if (ueber(k)) oeffne(k); }, WARTE);
      return;
    }
    clearTimeout(uhrAuf);
    if (auf && e.target.closest && e.target.closest(IM_MENUE)) { clearTimeout(uhrZu); return; }
    planeZu();
  }, true);
  document.documentElement.addEventListener('mouseleave', function () { clearTimeout(uhrAuf); planeZu(); });
  /* Klick auf einen Knopf oder Eintrag macht das Menü zu einem «normal» geöffneten */
  document.addEventListener('pointerdown', function (e) {
    clearTimeout(uhrAuf);
    if (auf && e.target.closest && !e.target.closest(IM_MENUE)) auf = null;
  }, true);

  LW.schwebemenue = {
    an: function () { return an; },
    setze: function (b) {
      an = !!b;
      try { localStorage.setItem(KEY, an ? '1' : '0'); } catch (e) { /* gilt bis zum Neuladen */ }
      if (!an) { clearTimeout(uhrAuf); schliesse(); }
    }
  };

  /* Schalter in «Bewegung und Barrierefreiheit»: hängt sich an die Zeile «Deckende Flächen», sobald die Gruppe gezeigt wird */
  function haengeEin() {
    var d = document.querySelector('[data-einst="deckend"], [data-einst="ruhig"]');
    if (!d || document.querySelector('[data-einst="schwebemenue"]')) return;
    var zeile = d.closest('.lw-einst-zeile');
    if (!zeile || !zeile.parentNode || !LW.einstellungen || !LW.einstellungen.schalter) return;
    var neu = LW.einstellungen.schalter('Menüs beim Darüberfahren öffnen',
      'Fährst du mit der Maus über einen Knopf mit Menü, geht es von selbst auf. Draufklicken geht weiter wie bisher.',
      function () { return LW.schwebemenue.an(); }, function (b) { LW.schwebemenue.setze(b); }, { id: 'schwebemenue' });
    zeile.parentNode.insertBefore(neu, zeile.nextSibling);
  }
  new MutationObserver(function (liste) {
    for (var i = 0; i < liste.length; i++) {
      var n = liste[i].addedNodes;
      for (var j = 0; j < n.length; j++) if (n[j].nodeType === 1 && (n[j].querySelector ? (n[j].matches('[data-einst]') || n[j].querySelector('[data-einst]')) : false)) { haengeEin(); return; }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
