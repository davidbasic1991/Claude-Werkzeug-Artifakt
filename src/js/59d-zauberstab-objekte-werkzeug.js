/* == 59d-zauberstab-objekte-werkzeug.js: Zauberstab für Objekte (Werkzeug «zauberstab-objekte», Taste Y) ==
   Klick auf ein Objekt wählt alle Objekte der Seite mit ähnlichen Werten (Kern: 59b). ⇧ dazu, ⌥ weg, Klick ins Leere hebt die Auswahl auf.
   Das Dokument wird nie verändert: der Kern bekommt Kopien mit aufgelösten Farben und Werten des Objektformats. == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui && ui.el;
  var ID = 'zauberstab-objekte';
  var KEY = 'zauberstab-objekte-einstellungen';
  var einst = null;

  function kern() { return LW.zauberstabObjekte; }
  function vorgaben() {
    var k = kern();
    return k && k.pruefeEinstellungen ? k.pruefeEinstellungen(null) : {
      fuellfarbe: true, fuellToleranz: 32, konturfarbe: false, konturToleranz: 32,
      konturstaerke: false, staerkeToleranz: 5, deckkraft: false, deckkraftToleranz: 5 };
  }
  function laden() {
    var e = vorgaben();
    try {
      var g = LW.ablage && LW.ablage.gemerkt ? LW.ablage.gemerkt(KEY, null) : null;
      if (g && typeof g === 'object') e = kern().pruefeEinstellungen(g, e);
    } catch (x) { e = vorgaben(); }
    return e;
  }
  function einstellungen() { if (!einst) einst = laden(); return einst; }
  function speichere() { if (LW.ablage && LW.ablage.merke) LW.ablage.merke(KEY, einst); }
  function setzeWert(name, wert) {
    var e = einstellungen(), neu = {};
    neu[name] = wert;
    try { einst = kern().pruefeEinstellungen(neu, e); } catch (x) { return false; }
    speichere();
    return true;
  }

  /* ---------- Kopien mit aufgelösten Werten (rein, ändert nichts) ---------- */
  /* Farbwert -> '#RRGGBB' (aus '@rolle' / '~ton'); Nichts oder unlesbar -> null; Verläufe u. Ä. bleiben unverändert */
  function loeseFarbe(doc, wert) {
    if (wert == null || wert === '') return null;
    if (typeof wert !== 'string') return wert;
    var h = LW.farbe ? LW.farbe(doc, wert, null) : null;
    if (h) return h;
    return wert.charAt(0) === '#' ? wert : null;
  }
  function flach(q) {
    var z = {}, k;
    for (k in q) if (Object.prototype.hasOwnProperty.call(q, k)) z[k] = q[k];
    return z;
  }
  function kopieAufgeloest(doc, r) {
    var e = LW.rahmenMitFormat ? (LW.rahmenMitFormat(doc, r) || r) : r;
    var k = flach(e);
    if (e.typ === 'form') {
      k.fuellung = loeseFarbe(doc, e.fuellung);
      k.linie = loeseFarbe(doc, e.linie);
    } else {
      var st = e.stil && typeof e.stil === 'object' ? flach(e.stil) : {};
      st.fuellung = loeseFarbe(doc, st.fuellung);
      if (st.kontur && typeof st.kontur === 'object') {
        st.kontur = flach(st.kontur);
        st.kontur.farbe = loeseFarbe(doc, st.kontur.farbe);
      }
      k.stil = st;
    }
    return k;
  }

  /* Rechnet die neue Auswahl. bewegl(r) -> false für nicht bewegliche Rahmen (Haupttext).
     Rückgabe: { ids, ref } oder { grund } (Hinweistext) oder { leer: true } (Referenz nicht auf der Seite) */
  function berechne(doc, seite, refId, einstell, modus, bisher, bewegl) {
    var Z = kern(), liste = [], i, ref = null;
    var rahmen = seite && seite.rahmen ? seite.rahmen : [];
    for (i = 0; i < rahmen.length; i++) {
      var r = rahmen[i];
      if (!r || !r.id || (bewegl && !bewegl(r))) continue;
      var k = kopieAufgeloest(doc, r);
      liste.push(k);
      if (r.id === refId) ref = k;
    }
    if (!ref) return { leer: true };
    var ebenen = doc && doc.ebenen ? doc.ebenen : null;
    if (!Z.istWaehlbar(ref, ebenen)) return { grund: 'Das Objekt ist gesperrt oder verborgen. Es wird nichts geändert.' };
    var ids = Z.auswaehlen(liste, ref, einstell, modus, bisher || [], { gruppen: seite.gruppen || null, ebenen: ebenen });
    return { ids: ids, ref: ref };
  }

  /* ---------- Klick ---------- */
  function bearbeitbar() { return LW.zustand.ansicht === 'editor' && !!LW.zustand.doc; }
  function istAktiv() { return !!(LW.werkzeug && LW.werkzeug.art && LW.werkzeug.art() === ID); }
  function toast(text) { if (ui && ui.toast) ui.toast(text, 'hinweis'); }

  /* Oberstes Rahmen-Element an der Klickstelle (Griffe und Beigaben überspringen, Master ignorieren) */
  function rahmenElementAn(e) {
    var liste = document.elementsFromPoint ? document.elementsFromPoint(e.clientX, e.clientY) : [e.target];
    for (var i = 0; i < liste.length; i++) {
      var t = liste[i];
      if (!t || !t.closest) continue;
      if (t.closest('.lw-griffe, .lw-master')) continue;
      var r = t.closest('.lw-rahmen[data-rahmen]');
      if (r && !r.closest('.lw-master')) return r;
    }
    return null;
  }

  function wende(e, seiteEl) {
    var O = LW.objekte, doc = LW.zustand.doc;
    var modus = e.altKey ? 'abziehen' : (e.shiftKey ? 'hinzufuegen' : 'neu');
    var rEl = rahmenElementAn(e);
    var f = rEl ? O.finde(rEl.getAttribute('data-rahmen')) : null;
    if (f && f.seite && f.seite.id !== seiteEl.getAttribute('data-seite')) f = null;
    /* leere Fläche oder Haupttext: Auswahl aufheben (mit ⇧/⌥ nichts tun) */
    if (!f || !O.beweglich(f.rahmen)) { if (modus === 'neu') O.abwaehlen(); return; }
    var bisher = O.seitenId && O.seitenId() === f.seite.id ? O.gewaehlt() : [];
    var erg = berechne(doc, f.seite, f.rahmen.id, einstellungen(), modus, bisher, function (r) { return O.beweglich(r, doc); });
    if (erg.leer) { if (modus === 'neu') O.abwaehlen(); return; }
    if (erg.grund) { toast(erg.grund); return; }
    if (!erg.ids.length) O.abwaehlen(); else O.waehle(erg.ids);
  }

  function beiPointerAb(e) {
    if (e.button !== 0 || !istAktiv()) return;
    var seiteEl = e.target && e.target.closest ? e.target.closest('.lw-seite[data-seite]') : null;
    if (!seiteEl || seiteEl.closest('.lw-master')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!bearbeitbar()) return;
    var g = LW.gesperrt();
    if (g) { toast(typeof g === 'string' ? g : 'Das Dokument ist gesperrt.'); return; }
    wende(e, seiteEl);
  }
  /* Maus- und Klickereignisse dahinter sperren, damit die normale Auswahl (13-objekte.js) nicht mitläuft */
  function beiSperre(e) {
    if (!istAktiv() || (e.type !== 'click' && e.button !== 0)) return;
    if (e.target && e.target.closest && e.target.closest('.lw-seite')) { e.preventDefault(); e.stopImmediatePropagation(); }
  }

  /* ---------- Panel ---------- */
  var ZEILEN = [
    { an: 'fuellfarbe', wert: 'fuellToleranz', name: 'Füllfarbe', einheit: '', max: 255, schritt: 1 },
    { an: 'konturfarbe', wert: 'konturToleranz', name: 'Konturfarbe', einheit: '', max: 255, schritt: 1 },
    { an: 'konturstaerke', wert: 'staerkeToleranz', name: 'Konturstärke', einheit: 'pt', max: 1000, schritt: 0.5 },
    { an: 'deckkraft', wert: 'deckkraftToleranz', name: 'Deckkraft', einheit: '%', max: 100, schritt: 1 }
  ];
  function zeichne(ziel) {
    var e = einstellungen();
    var kinder = [el('h2', { text: 'Zauberstab für Objekte' }),
      el('p', { class: 'lw-zo-hinweis', text: 'Klick wählt alle Objekte mit ähnlichen Werten. ⇧ dazu, ⌥ weg.' })];
    ZEILEN.forEach(function (z) {
      var cb = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'zo-' + z.an, 'aria-label': z.name });
      cb.checked = !!e[z.an];
      var zahl = el('input', { type: 'number', class: 'lw-eingabe lw-eingabe--zahl', 'data-feld': 'zo-' + z.wert,
        min: '0', max: String(z.max), step: String(z.schritt), 'aria-label': z.name + ' Toleranz', inputmode: 'decimal' });
      zahl.value = String(e[z.wert]);
      zahl.disabled = !cb.checked;
      cb.addEventListener('change', function () { setzeWert(z.an, cb.checked); zahl.disabled = !cb.checked; });
      zahl.addEventListener('change', function () {
        var v = parseFloat(String(zahl.value).replace(',', '.'));
        if (!isFinite(v)) v = vorgaben()[z.wert];
        v = Math.max(0, Math.min(z.max, v));
        setzeWert(z.wert, v);
        zahl.value = String(einstellungen()[z.wert]);
      });
      kinder.push(el('div', { class: 'lw-zo-zeile' }, [
        el('label', { class: 'lw-schalter-zeile' }, [cb, el('span', { text: z.name })]),
        el('span', { class: 'lw-zo-wert' }, [zahl, el('span', { class: 'lw-zo-einheit', text: z.einheit || 'Toleranz' })])
      ]));
    });
    ziel.appendChild(el('div', { class: 'lw-kachel lw-feldgruppe lw-zo-kachel' }, kinder));
  }

  if (LW.bereiche && LW.bereiche.registriere) {
    LW.bereiche.registriere({
      id: ID, name: 'Zauberstab', symbol: 'zauberstab-bild', prio: 31,
      sichtbarWenn: istAktiv, zeichne: zeichne
    });
  }

  LW.zauberstabObjekteWerkzeug = {
    einstellungen: einstellungen,
    setze: setzeWert,
    kopieAufgeloest: kopieAufgeloest,
    berechne: berechne,
    wende: wende
  };

  /* ---------- Anschluss ---------- */
  LW.an('start', function () {
    var fl = document.getElementById('lw-arbeitsflaeche');
    if (!fl) return;
    fl.addEventListener('pointerdown', beiPointerAb, true);
    fl.addEventListener('mousedown', beiSperre, true);
    fl.addEventListener('click', beiSperre, true);
  });
  LW.an('werkzeug', function () {
    LW.melde('bereiche-neu', { id: ID });
    try {
      var r = LW.glas && LW.glas.bereiche && LW.glas.bereiche.rechts;
      if (istAktiv() && LW.bereiche && LW.bereiche.zeige && r && r.istOffen && r.istOffen()) LW.bereiche.zeige(ID);
    } catch (x) { /* Panel bleibt, wie es ist */ }
  });
})();
