/* 10g-trackpad: Trackpad (Mac) auf der Arbeitsfläche.
   1. Zwei-Finger-Zoomen kommt als «wheel» mit ctrlKey: weich (je Bild einmal, exponentiell) um den Punkt unter dem Zeiger (E.zoomUmPunkt).
   2. Zwei Finger seitlich: eine Seite (Folie) vor/zurück, einmal je Geste. Scrollt etwas an der Stelle selbst waagrecht (auch die gezoomte
      Fläche), bleibt das normales Scrollen; geblättert wird erst, wenn dort nichts mehr zu scrollen ist.
   Die Hörer hängen an window (Capture, nicht passiv): auf schwebenden Feldern kamen keine Mausereignisse an. Im Vorführmodus (LW.schau) nichts. */
(function () {
  'use strict';
  var LW = window.LW; if (!LW) return;
  var E = LW.editor;
  var ZOOM_STAERKE = 0.01, ZOOM_MAXSCHRITT = 25;     // z *= exp(-Summe * 0.01); je Bild höchstens ±25 (Maus mit Strg-Rad: ±100 je Raste)
  var SCHWELLE = 120, PAUSE = 250, SCHRAEG = 2;      // px bis zum Blättern; ms ohne «wheel» = Geste zu Ende; |dx| muss > 2 × |dy| sein

  function flaeche() { return document.getElementById('lw-arbeitsflaeche'); }
  function imEditor(ziel) {
    var fl = flaeche();
    if (!fl || !ziel || !fl.contains(ziel)) return null;
    if (LW.zustand.ansicht !== 'editor' || !LW.zustand.doc) return null;
    if (LW.schau && LW.schau.laeuft && LW.schau.laeuft()) return null;
    return fl;
  }
  function zeilen(e, v) { return e.deltaMode === 1 ? v * 16 : e.deltaMode === 2 ? v * 400 : v; }

  /* ---------- Zoomen ---------- */
  var summe = 0, zx = 0, zy = 0, zRaf = 0, anker = null, ankerTimer = null;
  function zoomBild() {
    zRaf = 0;
    var s = Math.max(-ZOOM_MAXSCHRITT, Math.min(ZOOM_MAXSCHRITT, summe)); summe -= s;
    if (summe) zRaf = requestAnimationFrame(zoomBild);   // Rest (grosse Sprünge) auf die nächsten Bilder verteilen
    if (!s || !E || !E.zoomUmPunkt) return;
    anker = E.zoomUmPunkt(LW.zustand.zoom * Math.exp(-s * ZOOM_STAERKE), zx, zy, anker) || null;
  }
  function zoomen(e) {
    e.preventDefault();
    if (anker && (Math.abs(e.clientX - zx) > 4 || Math.abs(e.clientY - zy) > 4)) anker = null;   // Zeiger bewegt: neuer Bezugspunkt
    summe += zeilen(e, e.deltaY); zx = e.clientX; zy = e.clientY;
    clearTimeout(ankerTimer); ankerTimer = setTimeout(function () { anker = null; }, PAUSE);       // Geste zu Ende
    if (!zRaf) zRaf = requestAnimationFrame(zoomBild);
  }

  /* ---------- Blättern ---------- */
  var bSumme = 0, gesperrt = false, bTimer = null;
  function geste() {
    clearTimeout(bTimer);
    bTimer = setTimeout(function () { bSumme = 0; gesperrt = false; bTimer = null; }, PAUSE);
  }
  function waagrechtFrei(el, dx) {   // kann dieses Element in Richtung dx noch waagrecht scrollen?
    if (el.scrollWidth <= el.clientWidth + 1) return false;
    var tag = el.tagName, eingabe = tag === 'INPUT' || tag === 'TEXTAREA';
    if (!eingabe) { var o = getComputedStyle(el).overflowX; if (o !== 'auto' && o !== 'scroll') return false; }
    return dx > 0 ? el.scrollLeft + el.clientWidth < el.scrollWidth - 1 : el.scrollLeft > 0;
  }
  function kannScrollen(ziel, fl, dx) {
    for (var el = ziel.nodeType === 1 ? ziel : ziel.parentElement; el; el = el.parentElement) {
      if (waagrechtFrei(el, dx)) return true;
      if (el === fl) break;
    }
    return false;
  }
  function aktuelleSeite(fl) {   // erste Seite, die merklich im Sichtfeld liegt
    var b = document.getElementById('lw-seiten'); if (!b) return null;
    var oben = fl.getBoundingClientRect().top, liste = Array.prototype.slice.call(b.querySelectorAll('.lw-seite'));
    for (var i = 0; i < liste.length; i++) if (liste[i].getBoundingClientRect().bottom - oben > 40) return { liste: liste, i: i };
    return liste.length ? { liste: liste, i: liste.length - 1 } : null;
  }
  function blaettern(fl, richtung) {
    var a = aktuelleSeite(fl); if (!a) return;
    var ziel = a.liste[a.i + richtung]; if (!ziel || !E) return;
    E.zeige(ziel.getAttribute('data-seite'));
  }
  function seitlich(e, fl) {
    var dx = zeilen(e, e.deltaX), dy = zeilen(e, e.deltaY);
    if (!dx || Math.abs(dx) <= SCHRAEG * Math.abs(dy)) { bSumme = 0; geste(); return; }   // schräg oder senkrecht: nichts blättern, Summe von vorn
    if (kannScrollen(e.target, fl, dx)) { gesperrt = true; bSumme = 0; geste(); return; }  // dort wird normal gescrollt; bis zum Ende der Geste nicht blättern
    e.preventDefault();                                                                    // kein Zurück-Wischen des Fensters
    geste();
    if (gesperrt) return;
    bSumme += dx;
    if (Math.abs(bSumme) >= SCHWELLE) { var r = bSumme > 0 ? 1 : -1; bSumme = 0; gesperrt = true; blaettern(fl, r); }
  }

  window.addEventListener('wheel', function (e) {
    var fl = imEditor(e.target); if (!fl) return;
    if (e.ctrlKey) { zoomen(e); return; }
    seitlich(e, fl);
  }, { capture: true, passive: false });
})();
