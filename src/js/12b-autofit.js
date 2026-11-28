/* == 12b-autofit.js: AutoFit für Textrahmen (K-12a «Text verkleinern», K-12b «Form an Text»). Besitzer: Leitung ==
   Rahmenfeld rahmen.autofit: fehlt = aus (wie bisher), 'text' = die Schrift wird verkleinert, bis der Text in den Rahmen passt,
   'form' = der Rahmen wird so hoch wie sein Text (K-12b, noch nicht in diesem Stand).
   'text': Faktor 50 bis 100 % in ganzen Prozent (Binärsuche, höchstens 6 Messungen; 100 % wird zuerst geprüft). Er steht nur im Speicher
   als CSS-Variable --lw-fs am Rahmen-Element (06-modell.js: Schriftgrösse, Abstand davor/danach und Laufweite der Formatvorlage sind
   calc(Xpt * var(--lw-fs,1))) und nie im Dokument. Nach Laden, Rückgängig oder jeder Änderung wird neu gemessen.
   Nie gerechnet wird während einer Eingabe mit Zusammensetzen (IME); danach (compositionend) kommt 'tippt' und damit die Messung.
   Gesperrt, mit Grund: verkettete Rahmen (rahmen.story), Lernpfad-Seiten, Haupttext eines Dokuments.
   Für Exporte: LW.autofit.faktor(rahmenId) -> 0.5 … 1 (1 = nichts verkleinert; auch ohne Messung). E.rendereSeite wird so umhüllt, dass jede neu
   gezeichnete Seite (Vorschau, Miniatur, Präsentation, Export) den zuletzt gemessenen Faktor trägt, solange der Text derselbe ist. == */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, A = LW.autofit = {};
  var merk = {};            // rahmenId -> { sig, f }   (Speicher, nie im Dokument)
  var komponiert = false;   // IME-Eingabe läuft
  var MIN = 50;             // Prozent
  var TOL = 1;              // px Toleranz beim Vergleich scrollHeight / clientHeight

  function doc() { return LW.zustand.doc; }
  function bearbeitbar() { return !!doc() && LW.zustand.modus === 'bearbeiten' && !LW.gesperrt(); }
  function sig(r) { return JSON.stringify([r.b, r.h, r.bloecke]); }

  /* Warum geht AutoFit bei diesem Rahmen nicht? true = geht, sonst der Grund */
  A.grund = function (f, d) {
    d = d || doc();
    if (!f || !f.rahmen) return 'Wähle zuerst einen Textrahmen.';
    var r = f.rahmen;
    if (r.typ !== 'text') return 'AutoFit gibt es nur für Textrahmen.';
    if (r.story || (LW.story && LW.story.ist(d, r))) return 'Bei verketteten Rahmen läuft der Text in den nächsten Rahmen; AutoFit ist hier gesperrt.';
    if (f.seite && f.seite.lp) return 'Auf Lernpfad-Seiten ist AutoFit gesperrt.';
    if (d && d.art === 'dokument' && r.rolle === 'haupt') return 'Der Haupttext eines Dokuments läuft über mehrere Seiten; AutoFit ist hier gesperrt.';
    return true;
  };
  A.modus = function (r) { return r && r.autofit === 'text' ? 'text' : 'aus'; };
  A.faktor = function (rahmenId) {
    var m = merk[rahmenId];
    if (!m) return 1;
    var f = LW.zustand.doc && LW.objekte && LW.objekte.finde ? LW.objekte.finde(rahmenId) : null;
    return f && A.modus(f.rahmen) === 'text' && m.sig === sig(f.rahmen) ? m.f : 1;
  };

  /* ---------- Messen ---------- */
  function ueberPx(rEl) {   // Text unter dem Rahmen in px (>0 = passt nicht); bei Mitte/Unten wird kurz oben ausgerichtet, sonst fehlt der Überstand nach oben
    var flex = rEl.style.display === 'flex', jc = rEl.style.justifyContent;
    if (flex) rEl.style.justifyContent = 'flex-start';
    var u = rEl.scrollHeight - rEl.clientHeight;
    if (flex) rEl.style.justifyContent = jc;
    return u;
  }
  function setzeF(rEl, p) { if (p >= 100) rEl.style.removeProperty('--lw-fs'); else rEl.style.setProperty('--lw-fs', String(p / 100)); }
  function sucheProzent(rEl) {
    setzeF(rEl, 100);
    if (ueberPx(rEl) <= TOL) return 100;
    setzeF(rEl, MIN);
    if (ueberPx(rEl) > TOL) return MIN;
    var lo = MIN, hi = 100;
    while (hi - lo > 1) {
      var mid = Math.floor((lo + hi) / 2);
      setzeF(rEl, mid);
      if (ueberPx(rEl) <= TOL) lo = mid; else hi = mid;
    }
    setzeF(rEl, lo);
    return lo;
  }
  /* Eine Seite durchgehen. */
  function messeSeite(seite, sEl, d) {
    if (!sEl || !sEl.offsetHeight || !seite.rahmen) return;
    var fern = sEl.classList.contains('lw-fern');
    if (fern) sEl.classList.add('lw-misst');
    try {
      seite.rahmen.forEach(function (r) {
        var m = A.modus(r);
        var rEl = sEl.querySelector('.lw-rahmen[data-rahmen="' + r.id + '"]');
        if (!rEl) return;
        if (m === 'aus' || A.grund({ rahmen: r, seite: seite }, d) !== true) { if (rEl.style.getPropertyValue('--lw-fs')) rEl.style.removeProperty('--lw-fs'); delete merk[r.id]; return; }
        if (m === 'text') {
          var p = sucheProzent(rEl);
          merk[r.id] = { sig: sig(r), f: p / 100 };
        }
      });
    } finally { if (fern) sEl.classList.remove('lw-misst'); }
  }
  /* seitenIds: Array oder null = alle */
  function messe(seitenIds) {
    var d = doc();
    if (!d || LW.zustand.ansicht !== 'editor' || komponiert || !E.seiteEl || (E.gezeigtesDoc && E.gezeigtesDoc() !== d)) return;
    (d.seiten || []).forEach(function (s) {
      if (seitenIds && seitenIds.indexOf(s.id) < 0) return;
      if (!(s.rahmen || []).some(function (r) { return r.autofit; })) return;
      messeSeite(s, E.seiteEl(s.id), d);
    });
  }
  A.messe = function (seitenIds) { messe(seitenIds || null); };

  /* ---------- Ereignisse ---------- */
  var planer = 0;
  function plane() { if (!planer) planer = requestAnimationFrame(function () { planer = 0; try { messe(null); } catch (e) { console.error('LW AutoFit', e); } }); }
  document.addEventListener('compositionstart', function () { komponiert = true; }, true);
  document.addEventListener('compositionend', function () { komponiert = false; }, true);
  LW.an('tippt', function (e) { try { messe(e && e.seitenId ? [e.seitenId] : null); } catch (x) { console.error('LW AutoFit', x); } });   // sofort, nur DOM
  LW.an('text-gelesen', function (e) { try { messe(e && e.seitenIds ? e.seitenIds : null); } catch (x) { console.error('LW AutoFit', x); } });   // Modell hat den Text: Stand für faktor() nachziehen
  LW.an('doc-geaendert', function (e) {
    if (e && e.ohneRendern) return;   // ohneRendern = Tippen: 'tippt' hat schon gemessen, der Rahmen wurde nicht neu gezeichnet
    try { messe(e && e.seitenIds ? e.seitenIds : null); } catch (x) { console.error('LW AutoFit', x); }
  });
  ['doc-geladen', 'ansicht', 'modus', 'bereit'].forEach(function (ev) { LW.an(ev, plane); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(plane);

  /* Jede gezeichnete Seite trägt den bekannten Faktor (Vorschau, Miniatur, Präsentation, Export); der Editor misst danach neu. */
  var rendereVor = E.rendereSeite;
  E.rendereSeite = function (seite, opt) {
    var s = rendereVor.apply(this, arguments);
    try {
      var d = (opt && opt.doc) || doc();
      (seite.rahmen || []).forEach(function (r) {
        var m = merk[r.id];
        if (!m || A.modus(r) !== 'text' || m.sig !== sig(r) || m.f >= 1) return;
        var rEl = s.querySelector('.lw-rahmen[data-rahmen="' + r.id + '"]');
        if (rEl && A.grund({ rahmen: r, seite: seite }, d) === true) rEl.style.setProperty('--lw-fs', String(m.f));
      });
    } catch (e) { console.error('LW AutoFit', e); }
    return s;
  };

  /* ---------- Befehl (Wortlaut ENTWURF) ---------- */
  function aktuellerRahmen() {
    var O = LW.objekte, w = O && O.gewaehlt ? O.gewaehlt() : [];
    if (w.length === 1) return O.finde(w[0]);
    if (w.length > 1) return null;
    var a = E.auswahl ? E.auswahl() : null;
    return a && a.rahmenId && O ? O.finde(a.rahmenId) : null;
  }
  function aktivGrund() {
    if (!doc()) return 'Öffne zuerst ein Dokument.';
    if (!bearbeitbar()) return LW.gesperrt() || 'Nur im Modus «Bearbeiten» möglich.';
    var f = aktuellerRahmen();
    var g = A.grund(f);
    if (g !== true) return g;
    return true;
  }
  var TITEL = { text: 'Text bei Überlauf verkleinern', aus: 'Nicht automatisch anpassen' };
  A.TITEL = TITEL;   // ENTWURF
  LW.befehl('rahmen.autofit', {
    titel: 'Textanpassung (Entwurf)',
    aktiv: aktivGrund,
    ausfuehren: function (arg) {
      var f = aktuellerRahmen(), g = aktivGrund();
      if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; }
      var neu = arg === 'text' || arg === 'aus' ? arg : (A.modus(f.rahmen) === 'aus' ? 'text' : 'aus');
      if (neu === A.modus(f.rahmen)) return true;
      var id = f.rahmen.id, sid = f.seite.id;
      var ok = LW.aendern(TITEL[neu], function () {
        var r = LW.objekte.finde(id).rahmen;
        if (neu === 'aus') delete r.autofit; else r.autofit = neu;
      }, { seiten: [sid] });
      return ok !== false;
    }
  });
  A.zustand = function (rahmenId) {
    var f = LW.objekte && LW.objekte.finde ? LW.objekte.finde(rahmenId) : null;
    return f ? { modus: A.modus(f.rahmen), faktor: A.faktor(rahmenId), grund: A.grund(f) } : null;
  };
})();
