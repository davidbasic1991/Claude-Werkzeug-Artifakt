/* == 58b-einfuegepanel.js: EIN Einfüge-Panel als Seitenspalte neben der Werkzeugleiste (Wunsch David 29.11.2026). ==
   Zweistufig (Wunsch David 29.11.2026, Vorbild Menü «Einfügen» in Word): Stufe 1 = nur die Kategorien (mit Symbol und Anzahl) und eine kompakte Zeile «Häufig genutzt»;
   Stufe 2 = die Galerie der Kategorie, klappt beim Darüberfahren (200 ms) oder Klicken seitlich neben dem Panel auf. Suche zeigt Treffer aller Kategorien direkt.
   Tastatur: Pfeile bewegen, Enter/Pfeil rechts öffnet, Esc/Pfeil links zurück, Esc in Stufe 1 schliesst. Klick = an der Schreibmarke einfügen, Ziehen = an der Stelle einfügen, wo man loslässt.
   Das Band «Einfügen» und die Werkzeugleiste öffnen dasselbe Panel (LW.einfuegePanel.zeige(kategorie)); keine doppelten Listen.

   API (auch für Opus A):
     LW.einfuegePanel.KATEGORIEN                [{ id, name }] in Reihenfolge
     LW.einfuegePanel.registriere(kat, e)       e = { id (eindeutig), name, einfuegen: function (ort) -> bool|Promise, vorschau?: function () -> Element,
                                                  symbol?: Sprite-Name (ohne vorschau), suchwoerter?: 'text', gruppe?: Zwischenüberschrift in der Kategorie,
                                                  aktiv?: function () -> true|Grund }
     LW.einfuegePanel.zeige(kat?) / zu() / offen() / umschalten(kat?)
     Bausteine aus LW.varianten erscheinen automatisch (Gruppe → Kategorie über GRUPPE_KAT); dafür nichts registrieren.
   «Häufig genutzt»: Zähler je Eintrag im Browser-Speicher (nur Bequemlichkeit, fällt still weg, wenn der Speicher fehlt). == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var P = LW.einfuegePanel = {};
  P.KATEGORIEN = [
    { id: 'text', name: 'Text und Kästen' }, { id: 'lernpfad', name: 'Lernpfad und Wegweiser' }, { id: 'felder', name: 'Felder und Lerncheck' },
    { id: 'tabellen', name: 'Tabellen' }, { id: 'verzeichnisse', name: 'Verzeichnisse und Nachschlagen' }, { id: 'seiten', name: 'Titel- und Trennseiten' },
    { id: 'schaubilder', name: 'Schaubilder' }, { id: 'diagramme', name: 'Diagramme' }, { id: 'symbole', name: 'Piktogramme und Symbole' },
    { id: 'formen', name: 'Formen und Pfeile' }, { id: 'bilder', name: 'Bilder und Material' }, { id: 'eigene', name: 'Eigene Bausteine' },
    { id: 'arbeitsblatt', name: 'Arbeitsblatt' }   // Blatt-Designs (30.11.2026): Bausteine aus 68d-blattdesigns-daten.js; am Ende, damit sich die Reihenfolge für alle anderen nicht ändert
  ];
  var KAT = {}; P.KATEGORIEN.forEach(function (k) { KAT[k.id] = k; });
  /* Galerie-Gruppen von LW.varianten → Kategorie */
  var GRUPPE_KAT = { 'Lernpfad': 'lernpfad', 'Felder und Lerncheck': 'felder', 'Tabellen': 'tabellen', 'Nachschlagen': 'verzeichnisse',
    'Titelseiten': 'seiten', 'Trennseiten': 'seiten', 'Schaubilder': 'schaubilder', 'Piktogramme': 'symbole', 'Diagramme': 'diagramme', 'Formen': 'formen' };
  P.GRUPPE_KAT = GRUPPE_KAT;
  function katVonGruppe(g) { g = String(g || ''); if (GRUPPE_KAT[g]) return GRUPPE_KAT[g]; if (g.indexOf('Kästen') === 0) return 'text'; return 'text'; }

  var eintraege = [], nachId = {};
  P.registriere = function (kat, e) {
    if (!KAT[kat] || !e || !e.id || typeof e.einfuegen !== 'function') { console.warn('LW.einfuegePanel.registriere: Kategorie, id und einfuegen nötig', kat, e && e.id); return null; }
    if (nachId[e.id]) eintraege = eintraege.filter(function (x) { return x.id !== e.id; });
    e.kat = kat; nachId[e.id] = e; eintraege.push(e);
    if (panel) zeichneSpaeter();
    return e;
  };
  /* Eintrag wieder entfernen (z. B. ein eigenes Bild gelöscht, 58d-meine-bilder.js) */
  P.entferne = function (id) {
    if (!nachId[id]) return false;
    eintraege = eintraege.filter(function (x) { return x.id !== id; }); delete nachId[id];
    if (panel) zeichneSpaeter();
    return true;
  };
  /* alle Einträge: eigene + aus LW.varianten (jede Variante eine Kachel) */
  function alle() {
    var aus = eintraege.slice();
    if (LW.varianten && LW.varianten.bauteile) LW.varianten.bauteile().forEach(function (a) {
      var kat = katVonGruppe(a.gruppe);
      (a.varianten && a.varianten.length ? a.varianten : [{ name: 'Standard', s: {} }]).forEach(function (v, i) {
        var id = 'var:' + a.id + ':' + i;
        aus.push(nachId[id] || (nachId[id] = { id: id, kat: kat, gruppe: a.name, name: a.name + ' · ' + v.name, kurz: v.name,
          suchwoerter: (a.gruppe || '') + ' ' + (a.beschreibung || ''),
          vorschau: function () { return LW.varianten.vorschau(a.id, v.s); },
          einfuegen: function () { return LW.varianten.einfuegen(a.id, v.s); } }));
      });
    });
    return aus;
  }
  P.eintraege = alle;

  /* ---------- Häufig genutzt ---------- */
  var SPEICHER = 'lw-einfuegen-haeufig';
  var VORGABEN = ['var:merken:0', 'var:kernfrage:0', 'var:fertig:0', 'var:lp-leiste:0', 'var:lp-kopf-auftrag:0', 'var:lp-kompetenz:0',
    'var:schritte:0', 'var:info:0', 'var:arbeitstabelle:0', 'var:notizlinien:0', 'tabelle:leer', 'bild:datei'];
  function zaehlerLesen() { try { return JSON.parse(localStorage.getItem(SPEICHER) || '{}') || {}; } catch (e) { return {}; } }
  function zaehlen(id) {
    var z = zaehlerLesen(), e = z[id] || { n: 0, t: 0 }; e.n++; e.t = Date.now(); z[id] = e;
    try { localStorage.setItem(SPEICHER, JSON.stringify(z)); } catch (er) { /* ohne Speicher kein Lernen */ }
  }
  P.haeufig = function (n) {
    n = n || 12;
    var z = zaehlerLesen(), liste = alle(), karte = {}; liste.forEach(function (e) { karte[e.id] = e; });
    var jetzt = Date.now(), wert = function (id) { var e = z[id]; if (!e) return 0; return e.n + Math.max(0, 5 - (jetzt - e.t) / 864e5); };   // Häufigkeit + Frische (5 Tage)
    var genutzt = Object.keys(z).filter(function (id) { return karte[id]; }).sort(function (a, b) { return wert(b) - wert(a); });
    var aus = genutzt.slice(0, n);
    VORGABEN.forEach(function (id) { if (aus.length < n && karte[id] && aus.indexOf(id) < 0) aus.push(id); });
    return aus.map(function (id) { return karte[id]; });
  };

  /* ---------- Einfügen (Klick oder Ziehen) ---------- */
  function ausfuehren(e) {
    var g = e.aktiv ? e.aktiv() : true;
    if (g !== true && g) { ui.toast(typeof g === 'string' ? g : 'Das geht gerade nicht.', 'hinweis'); return; }
    var gs = LW.gesperrt && LW.gesperrt(); if (gs && e.kat !== 'eigene') { ui.toast(gs, 'hinweis'); return; }
    var r; try { r = e.einfuegen(); } catch (er) { console.error('Einfüge-Panel', e.id, er); ui.toast('Das liess sich nicht einfügen.', 'fehler'); return; }
    zaehlen(e.id);
    if (panel && panel.kat) schliesseKat();   /* wie in Word: nach der Wahl klappt die Galerie zu, damit das Eingefügte nicht darunter liegt; Stufe 1 bleibt */
    if (panel && panel.haeufigEl) setTimeout(function () { if (panel) zeichneHaeufig(); }, 50);
    return r;
  }
  /* Ziehen: Schreibmarke an die Stelle unter dem Mauszeiger setzen, dann einfügen */
  function markeAnPunkt(x, y) {
    var r = null;
    if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(x, y); if (p) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); } }
    if (!r) return false;
    var n = r.startContainer, elx = n.nodeType === 1 ? n : n.parentElement, rahmen = elx && elx.closest ? elx.closest('#lw-seiten .lw-rahmen[contenteditable="true"]') : null;
    if (!rahmen) return false;
    rahmen.focus({ preventScroll: true });
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    document.dispatchEvent(new Event('selectionchange'));
    return true;
  }

  /* ---------- Panel: Stufe 1 (Kategorien) und Stufe 2 (Galerie, klappt seitlich neben der Liste auf) ---------- */
  var panel = null, uhr = null, hoverUhr = null;
  var HOVER_WARTE = 200;
  var KAT_SYMBOL = { text: 'kasten', lernpfad: 'ziel', felder: 'feld', tabellen: 'tabelle', verzeichnisse: 'liste-nummer', seiten: 'seite', schaubilder: 'organigramm',
    diagramme: 'diagramm-balken', symbole: 'stern', formen: 'formen', bilder: 'bild', eigene: 'bausteine' };
  /* Liste UND «Häufig genutzt» UND offene Galerie neu: Namen und Vorschau kommen immer aus dem aktuellen Eintrag, entfernte fallen weg */
  function zeichneSpaeter() { clearTimeout(uhr); uhr = setTimeout(zeichneAlles, 120); }
  function zeichneAlles() {
    if (!panel) return;
    var a = document.activeElement, id = null, kat = null;
    if (a && panel.el.contains(a)) { id = a.getAttribute('data-id'); kat = a.getAttribute('data-kat'); }
    zeichneHaeufig(); zeichneListe(); if (panel.kat) zeichneFlyout(true);
    if (id || kat) {
      var neu = Array.prototype.filter.call(panel.el.querySelectorAll('.lw-ep-kachel, .lw-ep-zeile'), function (x) { return (id && x.getAttribute('data-id') === id) || (kat && x.getAttribute('data-kat') === kat); })[0];
      if (neu) neu.focus({ preventScroll: true });
    }
  }
  function vorschauVon(e) {
    if (typeof e.vorschau === 'function') {
      try { var v = e.vorschau(); if (v) return v; } catch (er) { console.error('Vorschau', e.id, er); }
    }
    var box = el('div', { class: 'lw-ep-symbol' }); box.appendChild(ui.sym(e.symbol || 'plus')); return box;
  }
  function kachel(e) {
    var k = el('button', { type: 'button', class: 'lw-ep-kachel', role: 'menuitem', tabindex: '-1', title: e.name + ' einfügen (klicken oder ziehen)', draggable: 'true', 'data-id': e.id });
    var bild = el('div', { class: 'lw-ep-bild' });
    k.appendChild(bild); k.appendChild(el('span', { class: 'lw-ep-name', text: e.name }));
    k.__eintrag = e;
    k.addEventListener('click', function () { ausfuehren(e); });
    /* beim Ziehen die Galerie durchsichtig und «durchlässig» machen, damit man auf die Seite dahinter loslassen kann */
    k.addEventListener('dragstart', function (ev) {
      ev.dataTransfer.setData('text/x-lw-einfuegen', e.id); ev.dataTransfer.effectAllowed = 'copy';
      setTimeout(function () { if (panel) panel.el.classList.add('lw-ep-zieht'); }, 0);
    });
    k.addEventListener('dragend', function () { if (panel) panel.el.classList.remove('lw-ep-zieht'); });
    return k;
  }
  /* Vorschauen erst zeichnen, wenn die Kachel in Sichtweite kommt (über 500 Kacheln) */
  var fuellUhr = null;
  function fuelleSichtbare() {
    if (!panel) return;
    Array.prototype.forEach.call(panel.el.querySelectorAll('.lw-ep-kachel'), function (k) {
      var b = k.firstChild; if (!b || b.firstChild || !k.__eintrag || k.offsetParent === null) return;
      var rl = k.closest('.lw-ep-scroll'), box = (rl || panel.el).getBoundingClientRect(), r = k.getBoundingClientRect();
      if (r.bottom < box.top - 300 || r.top > box.bottom + 600) return;
      b.appendChild(vorschauVon(k.__eintrag));
    });
  }
  function fuelleBald() { clearTimeout(fuellUhr); fuellUhr = setTimeout(fuelleSichtbare, 60); }
  /* Roving tabindex: pro Bereich genau ein Tab-Halt, Pfeile bewegen darin */
  function rove(bereich, ziel) {
    var items = bereich.querySelectorAll('.lw-ep-kachel, .lw-ep-zeile'); if (!items.length) return;
    ziel = ziel && bereich.contains(ziel) ? ziel : items[0];
    Array.prototype.forEach.call(items, function (x) { x.setAttribute('tabindex', x === ziel ? '0' : '-1'); });
  }

  function zeichneHaeufig() {
    if (!panel) return;
    var h = panel.haeufigEl; h.textContent = '';
    P.haeufig(4).forEach(function (e) { h.appendChild(kachel(e)); });
    rove(panel.haeufigBox); fuelleBald();
  }
  function nachKategorie(q) {
    var nach = {}; alle().forEach(function (e) {
      if (q && (e.name + ' ' + (e.suchwoerter || '') + ' ' + KAT[e.kat].name).toLowerCase().indexOf(q) < 0) return;
      (nach[e.kat] = nach[e.kat] || []).push(e);
    });
    return nach;
  }
  /* Kacheln einer Kategorie, nach Gruppen mit Zwischenüberschrift */
  function gruppiert(ziel, es) {
    var gr = null, raster = null;
    es.forEach(function (e) {
      if (e.gruppe !== gr || !raster) {
        gr = e.gruppe; if (gr) ziel.appendChild(el('h4', { class: 'lw-ep-g', text: gr }));
        raster = el('div', { class: 'lw-ep-raster' }); ziel.appendChild(raster);
      }
      raster.appendChild(kachel(e));
    });
  }
  function zeichneListe() {
    var q = (panel.suche.value || '').trim().toLowerCase(), nach = nachKategorie(q);
    panel.stufe1.hidden = !!q; panel.suchRolle.hidden = !q;
    if (q) {
      if (panel.kat) schliesseKat();
      var sr = panel.suchRolle; sr.textContent = '';
      P.KATEGORIEN.forEach(function (k) {
        var es = nach[k.id]; if (!es || !es.length) return;
        var sek = el('section', { class: 'lw-ep-kat', 'data-kat': k.id }, [el('h3', { class: 'lw-ep-h', text: k.name + ' (' + es.length + ')' })]);
        gruppiert(sek, es); sr.appendChild(sek);
      });
      if (!sr.firstChild) sr.appendChild(el('p', { class: 'lw-ep-leer', text: 'Nichts gefunden. Versuch ein anderes Wort.' }));
      rove(sr); fuelleBald(); return;
    }
    var l = panel.katListe; l.textContent = '';
    P.KATEGORIEN.forEach(function (k) {
      var n = (nach[k.id] || []).length; if (!n) return;
      var z = el('button', { type: 'button', class: 'lw-ep-zeile', role: 'menuitem', tabindex: '-1', 'aria-haspopup': 'true', 'aria-expanded': panel.kat === k.id ? 'true' : 'false', 'data-kat': k.id }, [
        el('span', { class: 'lw-ep-zsym' }, ui.sym(KAT_SYMBOL[k.id] || 'plus')), el('span', { class: 'lw-ep-zname', text: k.name }),
        el('span', { class: 'lw-ep-zahl', text: String(n) }), el('span', { class: 'lw-ep-zpfeil' }, ui.sym('chevron-rechts'))]);
      if (panel.kat === k.id) z.classList.add('lw-ep-zeile--an');
      z.addEventListener('click', function (ev) { clearTimeout(hoverUhr); oeffneKat(k.id); if (ev.detail === 0) fokusErste(); });
      z.addEventListener('pointerenter', function (ev) {
        if (ev.pointerType !== 'mouse' || panel.kat === k.id) return;
        clearTimeout(hoverUhr); hoverUhr = setTimeout(function () { if (panel && z.matches(':hover')) oeffneKat(k.id); }, HOVER_WARTE);
      });
      z.addEventListener('pointerleave', function () { clearTimeout(hoverUhr); });
      l.appendChild(z);
    });
    rove(l, l.querySelector('.lw-ep-zeile--an')); fuelleBald();
  }
  function markiereZeilen() {
    if (!panel) return;
    Array.prototype.forEach.call(panel.katListe.querySelectorAll('.lw-ep-zeile'), function (z) {
      var an = z.getAttribute('data-kat') === panel.kat;
      z.classList.toggle('lw-ep-zeile--an', an); z.setAttribute('aria-expanded', an ? 'true' : 'false');
    });
  }
  /* Stufe 2: Inhalt einer Kategorie in der Galerie neben dem Panel */
  function zeichneFlyout(behalteRolle) {
    var id = panel.kat, k = KAT[id], es = (nachKategorie('')[id]) || [], fr = panel.flyRolle, pos = fr.scrollTop;
    panel.flyKopfName.textContent = k.name + ' (' + es.length + ')'; panel.flyout.setAttribute('aria-label', k.name);
    fr.textContent = ''; gruppiert(fr, es);
    panel.flyout.hidden = false; rove(fr);
    fr.scrollTop = behalteRolle ? pos : 0; fuelleBald();
  }
  function oeffneKat(id) {
    if (!panel || !KAT[id]) return;
    if (panel.suche.value) { panel.suche.value = ''; zeichneListe(); }
    panel.kat = id; markiereZeilen(); zeichneFlyout(false);
  }
  function schliesseKat() {
    if (!panel) return;
    panel.kat = null; panel.el.classList.remove('lw-ep-zieht'); panel.flyout.hidden = true; panel.flyRolle.textContent = ''; markiereZeilen();
  }
  function fokusErste() { var t = panel && panel.flyRolle.querySelector('.lw-ep-kachel'); if (t) t.focus(); }
  function zurueckZuStufe1() {
    var id = panel.kat; schliesseKat();
    var z = id && panel.katListe.querySelector('[data-kat="' + id + '"]'); if (z) { rove(panel.katListe, z); z.focus(); }
  }
  /* Pfeiltasten: nächster Eintrag in der Richtung (nach Lage auf dem Bildschirm, gilt für Liste und Raster) */
  function nachbar(items, cur, richtung) {
    var r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, best = null, bd = 1e9;
    items.forEach(function (x) {
      if (x === cur || x.offsetParent === null) return;
      var b = x.getBoundingClientRect(), dx = b.left + b.width / 2 - cx, dy = b.top + b.height / 2 - cy, ok = false, d = 0;
      if (richtung === 'ArrowRight') { ok = dx > 4 && Math.abs(dy) < r.height / 2; d = dx; }
      else if (richtung === 'ArrowLeft') { ok = dx < -4 && Math.abs(dy) < r.height / 2; d = -dx; }
      else if (richtung === 'ArrowDown') { ok = dy > 4 && b.top >= r.bottom - r.height * 0.5; d = (b.top - r.top) * 3 + Math.abs(dx); }
      else if (richtung === 'ArrowUp') { ok = dy < -4 && b.bottom <= r.top + r.height * 0.5; d = (r.top - b.top) * 3 + Math.abs(dx); }
      if (ok && d < bd) { bd = d; best = x; }
    });
    return best;
  }
  function onTaste(ev) {
    if (!panel) return;
    var t = ev.target, k = ev.key, flyout = panel.flyout;
    if (k === 'Escape') {
      ev.preventDefault(); ev.stopPropagation();
      if (t === panel.suche && panel.suche.value) { panel.suche.value = ''; zeichneListe(); return; }
      if (flyout.contains(t)) { zurueckZuStufe1(); return; }
      P.zu(); return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(k) < 0) return;
    if (t === panel.suche) {
      if (k === 'ArrowDown') { var e0 = panel.suchRolle.hidden ? panel.katListe.querySelector('.lw-ep-zeile') : panel.suchRolle.querySelector('.lw-ep-kachel'); if (e0) { ev.preventDefault(); e0.focus(); } }
      return;
    }
    if (!t.closest || !t.closest('.lw-ep-zeile, .lw-ep-kachel')) return;
    ev.preventDefault();
    var imFly = flyout.contains(t), bereich = imFly ? panel.flyRolle : panel.suchRolle.hidden ? panel.stufe1 : panel.suchRolle;
    if (t.classList.contains('lw-ep-zeile') && (k === 'ArrowRight')) { oeffneKat(t.getAttribute('data-kat')); fokusErste(); return; }
    var items = Array.prototype.slice.call(bereich.querySelectorAll('.lw-ep-kachel, .lw-ep-zeile')), ziel = null;
    if (k === 'Home') ziel = items[0]; else if (k === 'End') ziel = items[items.length - 1]; else ziel = nachbar(items, t, k);
    if (ziel) { ziel.focus(); return; }
    if (imFly && k === 'ArrowLeft') { zurueckZuStufe1(); return; }
    if (k === 'ArrowUp' && !imFly) panel.suche.focus();
  }
  /* ---------- Breite: ein Griff am äusseren Rand (Wunsch David 29.11.2026) ----------
     Ziehen macht Liste und Galerie gemeinsam schmaler oder breiter; Schrift, Symbole und Kacheln werden im selben Mass kleiner
     oder grösser (CSS zoom über --ep-s), die Anzahl Kacheln pro Zeile bleibt. Doppelklick = Standardgrösse. Das Mass wird gemerkt. */
  var MASS_KEY = 'lw-einfuegen-massstab', BASIS_P = 340, BASIS_F = 470, S_MIN = 0.6, S_MAX = 1.5;
  function massLesen() { var v = 1; try { v = +(localStorage.getItem(MASS_KEY) || 1); } catch (e) { v = 1; } return v >= S_MIN && v <= S_MAX ? v : 1; }
  var massstab = massLesen();
  P.massstab = function () { return massstab; };
  function setzeMass(s, merken) {
    s = Math.round(Math.max(S_MIN, Math.min(S_MAX, +s || 1)) * 100) / 100;
    massstab = s;
    if (panel) {
      panel.el.style.setProperty('--ep-s', String(s)); lage();
      panel.griffe.forEach(function (g) { g.setAttribute('aria-valuenow', String(Math.round(s * 100))); });
    }
    if (merken) { try { localStorage.setItem(MASS_KEY, String(s)); } catch (e) { /* ohne Speicher nicht gemerkt */ } }
    return s;
  }
  P.setzeMassstab = function (s) { return setzeMass(s, true); };
  function griff() {
    var g = el('div', { class: 'lw-ep-griff', role: 'separator', tabindex: '0', 'aria-orientation': 'vertical', 'aria-label': 'Breite des Einfüge-Panels',
      'aria-valuemin': String(S_MIN * 100), 'aria-valuemax': String(S_MAX * 100), 'aria-valuenow': String(Math.round(massstab * 100)),
      title: 'Ziehen: schmaler oder breiter. Doppelklick: Standardgrösse' });
    g.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 || !panel) return;
      ev.preventDefault(); ev.stopPropagation(); clearTimeout(hoverUhr);
      try { g.setPointerCapture(ev.pointerId); } catch (e) { /* ohne Capture geht es auch */ }
      var links = panel.el.getBoundingClientRect().left, offen = !panel.flyout.hidden;
      document.documentElement.classList.add('lw-ep-breite-zieht');
      function bewege(e) { var w = e.clientX - links; setzeMass(offen ? (w - 6) / (BASIS_P + BASIS_F) : w / BASIS_P, false); }
      function los() {
        g.removeEventListener('pointermove', bewege); g.removeEventListener('pointerup', los); g.removeEventListener('pointercancel', los);
        document.documentElement.classList.remove('lw-ep-breite-zieht'); setzeMass(massstab, true); fuelleBald();
      }
      g.addEventListener('pointermove', bewege); g.addEventListener('pointerup', los); g.addEventListener('pointercancel', los);
    });
    g.addEventListener('dblclick', function (ev) { ev.preventDefault(); setzeMass(1, true); fuelleBald(); });
    g.addEventListener('keydown', function (ev) {
      var k = ev.key, s = null;
      if (k === 'ArrowLeft' || k === 'ArrowDown') s = massstab - 0.05; else if (k === 'ArrowRight' || k === 'ArrowUp') s = massstab + 0.05;
      else if (k === 'Home') s = S_MIN; else if (k === 'End') s = S_MAX; else if (k === 'Enter') s = 1;
      if (s === null) return;
      ev.preventDefault(); ev.stopPropagation(); setzeMass(s, true); fuelleBald();
    });
    return g;
  }
  function lage() {
    if (!panel) return;
    var wl = document.getElementById('lw-werkzeugleiste'), r = wl ? wl.getBoundingClientRect() : { right: 60, top: 120, bottom: window.innerHeight - 40 };
    var top = Math.max(8, r.top), h = Math.max(260, window.innerHeight - top - 48), links = Math.round(r.right + 6);
    panel.el.style.left = links + 'px'; panel.el.style.top = Math.round(top) + 'px'; panel.el.style.height = Math.round(h) + 'px';
    var pw = Math.max(200, Math.min(Math.round(BASIS_P * massstab), window.innerWidth - links - 12));
    panel.el.style.width = pw + 'px';
    var frei = window.innerWidth - (links + pw + 6) - 12;
    panel.flyout.style.width = Math.max(200, Math.min(Math.round(BASIS_F * massstab), frei)) + 'px';
  }
  P.offen = function () { return !!panel; };
  P.zu = function () {
    if (!panel) return;
    clearTimeout(hoverUhr);
    window.removeEventListener('resize', panel.lage);
    document.removeEventListener('dragover', panel.ueber, true); document.removeEventListener('drop', panel.fallen, true);
    document.removeEventListener('pointerdown', panel.aussen, true);
    panel.el.remove(); panel = null;
    LW.melde && LW.melde('einfuegepanel', false);
  };
  /* zeige(kat): Panel öffnen; mit Kategorie klappt gleich deren Galerie (Stufe 2) auf */
  P.zeige = function (kat) {
    if (!panel) baue();
    lage();
    if (kat && KAT[kat]) oeffneKat(kat);
    return true;
  };
  P.umschalten = function (kat) { if (panel && !kat) { P.zu(); return; } P.zeige(kat); };
  function baue() {
    var suche = el('input', { type: 'search', class: 'lw-ep-suche', id: 'lw-ep-suche', placeholder: 'Suchen: Kasten, Tabelle, Pfeil …', 'aria-label': 'Einfügbares suchen' });
    var zu = ui.symbolknopf('schliessen', 'Panel schliessen', function () { P.zu(); });
    var haeufigEl = el('div', { class: 'lw-ep-raster lw-ep-haeufig', role: 'group', 'aria-label': 'Häufig genutzt' });
    var haeufigBox = el('section', { class: 'lw-ep-kat lw-ep-haeufigbox' }, [el('h3', { class: 'lw-ep-h', text: 'Häufig genutzt' }), haeufigEl]);
    var katListe = el('div', { class: 'lw-ep-katliste', role: 'menu', 'aria-label': 'Einfügen: Kategorien' });
    var stufe1 = el('div', { class: 'lw-ep-stufe1 lw-ep-scroll' }, [katListe, haeufigBox]);
    var suchRolle = el('div', { class: 'lw-ep-suchrolle lw-ep-scroll', role: 'menu', 'aria-label': 'Suchergebnisse', hidden: 'hidden' });
    var flyKopfName = el('span', { class: 'lw-ep-flyname' });
    var zurueck = el('button', { type: 'button', class: 'lw-ep-zurueck', 'aria-label': 'Zurück zu den Kategorien', title: 'Zurück zu den Kategorien (Esc)' }, [ui.sym('pfeil-links'), el('span', { text: 'Zurück' })]);
    var flyRolle = el('div', { class: 'lw-ep-flyrolle lw-ep-scroll', role: 'menu' });
    var griffP = griff(), griffF = griff();
    var flyout = el('div', { class: 'lw-ep-flyout lw-glas lw-glas--vorn', hidden: 'hidden', role: 'group' }, [el('div', { class: 'lw-ep-flykopf' }, [zurueck, flyKopfName]), flyRolle, griffF]);
    var d = el('aside', { class: 'lw-einfuegepanel lw-glas lw-glas--vorn', role: 'complementary', 'aria-label': 'Einfügen', id: 'lw-einfuegepanel' }, [
      el('div', { class: 'lw-ep-kopf' }, [el('h2', { text: 'Einfügen' }), zu]), suche, stufe1, suchRolle,
      el('p', { class: 'lw-ep-tipp', text: 'Klicken fügt an der Schreibmarke ein. Ziehen fügt dort ein, wo du loslässt.' }), flyout, griffP]);
    d.style.setProperty('--ep-s', String(massstab));
    /* unter der Dialog-Ebene (#lw-dialoge z 50), über der Arbeitsfläche: offene Dialoge liegen damit über dem Panel */
    document.body.appendChild(d);
    panel = { el: d, suche: suche, katListe: katListe, stufe1: stufe1, suchRolle: suchRolle, haeufigEl: haeufigEl, haeufigBox: haeufigBox, lage: lage,
      flyout: flyout, flyRolle: flyRolle, flyKopfName: flyKopfName, kat: null, griffe: [griffP, griffF] };
    [stufe1, suchRolle, flyRolle].forEach(function (r) { r.addEventListener('scroll', fuelleBald, { passive: true }); });
    zurueck.addEventListener('click', function () { zurueckZuStufe1(); });
    suche.addEventListener('input', zeichneSpaeter);
    /* der Tab-Halt wandert mit dem Fokus */
    d.addEventListener('focusin', function (ev) {
      var t = ev.target, b = t.closest && t.closest('.lw-ep-katliste, .lw-ep-haeufigbox, .lw-ep-suchrolle, .lw-ep-flyrolle');
      if (b && t.matches('.lw-ep-kachel, .lw-ep-zeile')) rove(b, t);
    });
    d.addEventListener('keydown', onTaste);
    /* Klick ins Dokument (Arbeitsfläche, ohne Zoomleiste) schliesst Galerie UND Liste (Wunsch David 29.11.2026);
       Klick anderswo ausserhalb (Band, Leisten) klappt nur die Galerie zu, damit die Knöpfe zum Öffnen/Schliessen weiter umschalten */
    panel.aussen = function (ev) {
      if (!panel || panel.el.contains(ev.target)) return;
      var t = ev.target && ev.target.closest ? ev.target : null;
      if (t && t.closest('#lw-arbeitsflaeche') && !t.closest('#lw-zoomleiste')) { P.zu(); return; }
      if (panel.kat) schliesseKat();
    };
    document.addEventListener('pointerdown', panel.aussen, true);
    panel.ueber = function (ev) { if (ev.dataTransfer && Array.prototype.indexOf.call(ev.dataTransfer.types || [], 'text/x-lw-einfuegen') >= 0 && ev.target.closest && ev.target.closest('#lw-seiten')) { ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; } };
    panel.fallen = function (ev) {
      var id = ev.dataTransfer && ev.dataTransfer.getData('text/x-lw-einfuegen'); if (!id) return;
      ev.preventDefault(); ev.stopPropagation();
      var e = nachId[id] || alle().filter(function (x) { return x.id === id; })[0]; if (!e) return;
      if (!markeAnPunkt(ev.clientX, ev.clientY)) { ui.toast('Zum Einfügen auf eine Textstelle der Seite ziehen.', 'hinweis'); return; }
      setTimeout(function () { ausfuehren(e); }, 30);
    };
    document.addEventListener('dragover', panel.ueber, true); document.addEventListener('drop', panel.fallen, true);
    window.addEventListener('resize', lage);
    zeichneHaeufig(); zeichneListe();
    LW.melde && LW.melde('einfuegepanel', true);
  }
  if (LW.an) LW.an('varianten-neu', zeichneSpaeter);

  /* ---------- Eigene Einträge (Hälfte B) ---------- */
  function befehl(id, arg) { return function () { return LW.fuehreAus ? LW.fuehreAus(id, arg) : false; }; }
  function hat(id) { return function () { return LW.befehle && LW.befehle[id] ? true : 'Diese Funktion ist hier nicht verfügbar.'; }; }
  function mini(html, stil) { return function () { var d = el('div', { class: 'lw-var-vorschau lw-ep-mini' }); d.innerHTML = html; if (stil) d.setAttribute('style', stil); return d; }; }
  var LINIE = '<div style="border-bottom:1.2px solid #5B3726;height:14px;margin:4px 0"></div>';
  // Text und Kästen
  P.registriere('text', { id: 'text:rahmen', name: 'Textfeld', gruppe: 'Grundlagen', symbol: 'text', einfuegen: befehl('textrahmen.neu'), aktiv: hat('textrahmen.neu'), suchwoerter: 'Textrahmen' });
  P.registriere('text', { id: 'text:autotext', name: 'Textbaustein (AutoText, F3)', gruppe: 'Grundlagen', symbol: 'kopie', einfuegen: befehl('autotext.einfuegen'), aktiv: hat('autotext.einfuegen'), suchwoerter: 'AutoText Kürzel' });
  // Felder (echte Ausfüllfelder)
  [['linie', 'Schreiblinie', '<span style="font-size:9pt">Name</span>' + LINIE], ['kasten', 'Textfeld mehrzeilig', '<div style="border:1px solid #5B3726;border-radius:4px;height:34px;background:#FBF5E9"></div>'],
    ['check', 'Ankreuzfeld', '<span style="font-size:11pt">☐</span> <span style="font-size:9pt">Ja</span>'], ['radio', 'Auswahlkreis', '<span style="font-size:10pt">○ A &nbsp; ● B &nbsp; ○ C</span>'],
    ['auswahl', 'Auswahlliste', '<div style="border:1px solid #5B3726;border-radius:6px;padding:2px 6px;font-size:9pt;background:#FBF5E9">Bitte wählen ▾</div>'],
    ['zahl', 'Zahlenfeld', '<span style="font-size:9pt">Alter</span> <span style="display:inline-block;width:40px;border:1px solid #5B3726;border-radius:4px;height:14px;vertical-align:middle"></span> <span style="font-size:9pt">Jahre</span>'],
    ['datum', 'Datumsfeld', '<div style="border:1px solid #5B3726;border-radius:6px;padding:2px 6px;font-size:9pt;color:#8A7060">TT.MM.JJJJ</div>'],
    ['luecke', 'Lückentext-Feld', '<span style="font-size:9pt">Die Hauptstadt ist <span style="display:inline-block;width:46px;border-bottom:1px solid #5B3726"></span> .</span>']
  ].forEach(function (f) {
    var id = 'felder.einfuegen.' + f[0];
    P.registriere('felder', { id: 'feld:' + f[0], name: f[1], gruppe: 'Ausfüllfelder', vorschau: mini(f[2]), einfuegen: befehl(id), aktiv: hat(id), suchwoerter: 'Feld Formular ausfüllen' });
  });
  // Tabellen
  P.registriere('tabellen', { id: 'tabelle:leer', name: 'Leere Tabelle 3 × 3', gruppe: 'Grundlagen', einfuegen: befehl('tabelle.einfuegen', { zeilen: 3, spalten: 3, kopf: true }), aktiv: hat('tabelle.einfuegen'),
    vorschau: mini('<table style="width:100%;border-collapse:collapse;font-size:7pt">' + [0, 1, 2].map(function (r) { return '<tr>' + [0, 1, 2].map(function () { return '<td style="border:1px solid #C49A6C;height:10px;' + (r ? '' : 'background:#EADFD2') + '"></td>'; }).join('') + '</tr>'; }).join('') + '</table>') });
  P.registriere('tabellen', { id: 'tabelle:beschriftung', name: 'Tabellenbeschriftung', gruppe: 'Grundlagen', symbol: 'text', einfuegen: befehl('tabelle.beschriftung'), aktiv: hat('tabelle.beschriftung'), suchwoerter: 'Beschriftung Tabelle n' });
  // Bilder und Material
  P.registriere('bilder', { id: 'bild:datei', name: 'Eigenes Bild aus Datei', gruppe: 'Bilder', symbol: 'bild', einfuegen: befehl('bild.frei'), aktiv: hat('bild.frei'), suchwoerter: 'Foto hochladen' });
  [['fotos', 'Fotos', 'bild'], ['illustrationen', 'Illustrationen', 'pinsel'], ['icons', 'Icons', 'stern'], ['piktogramme', 'Piktogramme', 'sprechblase'], ['emojis', 'Emojis', 'mat-smiley'],
    ['figuren', 'Figuren', 'mat-figur'], ['formen', 'Formen', 'formen'], ['schaubilder', 'Schaubilder', 'organigramm'], ['diagramme', 'Diagramme', 'diagramm-balken'],
    ['muster', 'Muster', 'raster'], ['farben', 'Farben', 'palette']].forEach(function (m) {   // Formen/Schaubilder/Diagramme: Material-Fenster wie früher im Bilder-Menü der Werkzeugleiste (Auftrag 29.11.2026)
    P.registriere('bilder', { id: 'material:' + m[0], name: m[1] + ' (Material)', kurz: m[1], gruppe: 'Material', symbol: m[2], suchwoerter: 'Material Bibliothek',
      einfuegen: function () { return LW.material && LW.material.zeige ? LW.material.zeige(m[0]) : false; } });
  });
  // Bibliothek (Davids OK 29.11.2026: «Im Vault suchen» gehört ins Panel unter «Bilder und Material»)
  P.registriere('bilder', { id: 'vault:suche', name: 'Im Vault suchen', gruppe: 'Bibliothek', symbol: 'suche', einfuegen: befehl('vault.suche'), aktiv: hat('vault.suche'), suchwoerter: 'Vault Bibliothek Notizen' });
  // Eigene Bausteine (57-bausteine.js)
  P.registriere('eigene', { id: 'eigene:sichern', name: 'Auswahl als Baustein sichern', gruppe: 'Meine Sammlung', symbol: 'plus', einfuegen: befehl('baustein.speichern'), aktiv: hat('baustein.speichern') });
  P.registriere('eigene', { id: 'eigene:verwalten', name: 'Meine Bausteine verwalten', gruppe: 'Meine Sammlung', symbol: 'bibliothek', einfuegen: befehl('bausteine.zeigen'), aktiv: hat('bausteine.zeigen') });
  function eigeneLaden() {
    if (!LW.bausteine || !LW.bausteine.laden || !LW.bausteine.einfuegen) return;
    LW.bausteine.laden().then(function (s) {
      ((s && s.liste) || []).forEach(function (bs) {
        P.registriere('eigene', { id: 'eigene:' + bs.id, name: bs.name, gruppe: 'Meine Sammlung', symbol: 'bibliothek', einfuegen: function () { return LW.bausteine.einfuegen(bs); } });
      });
    }).catch(function () { /* ohne Sammlung */ });
  }
  if (LW.an) LW.an('bausteine-geaendert', eigeneLaden);
  setTimeout(eigeneLaden, 1500);

  LW.befehl('einfuegen.panel', { titel: 'Einfügen-Panel öffnen', kuerzel: '', ausfuehren: function (arg) { P.umschalten(typeof arg === 'string' ? arg : null); } });
})();
