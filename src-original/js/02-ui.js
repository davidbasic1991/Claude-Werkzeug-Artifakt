/* == 02-ui.js: Bausteine der Oberfläche (Element, Dialog, Menü, Toast). Besitzer: Paket Bauteile ==
   Glas-Design (docs/GLAS.md): Dialog = Vordergrundfenster aus Glas, das Interface weicht zurück; Menü = Glas vorne; Toast = Sandglas. */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui;

  ui.el = function (tag, attrs, kinder) {
    var e = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v; // nur gesäubertes HTML übergeben
      else if (k === 'on') Object.keys(v).forEach(function (n) { e.addEventListener(n, v[n]); });
      else if (k === 'data') Object.keys(v).forEach(function (n) { e.setAttribute('data-' + n, v[n]); });
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (n) { e.style[n] = v[n]; });
      else if (v === true) e.setAttribute(k, '');
      else e.setAttribute(k, v);
    });
    (Array.isArray(kinder) ? kinder : kinder == null ? [] : [kinder]).forEach(function (c) {
      if (c == null || c === false) return;
      e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return e;
  };
  var el = ui.el;

  ui.sym = function (name) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('class', 'lw-sym'); s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS(ns, 'use');
    u.setAttribute('href', '#s-' + name);
    s.appendChild(u);
    return s;
  };
  ui.knopf = function (text, art, aktion, symbol) {
    return el('button', { type: 'button', class: 'lw-knopf' + (art ? ' lw-knopf--' + art : ''), on: { click: aktion } },
      [symbol ? ui.sym(symbol) : null, text]);
  };
  ui.symbolknopf = function (symbol, titel, aktion) {
    /* Namensschild (data-tipp) statt title: sonst erscheinen zwei Blasen */
    return el('button', { type: 'button', class: 'lw-symbolknopf', 'data-tipp': titel, 'aria-label': titel, on: { click: aktion } }, ui.sym(symbol));
  };

  /* ---------- Vordergrundfenster: schwebt herein und hinaus, das Interface dahinter weicht zurück ----------
     ui.fensterAuf(schleier, platte, schluessel): Platte wird Glas, schwebt herein; LW.glas.vorn(schluessel, true).
     ui.fensterZu(schleier, platte, schluessel):  nimmt das Fenster weg. Bei «Bewegung reduzieren» (und in den Tests) sofort;
       sonst schwebt es hinaus: Der Schleier heisst solange .lw-schleier-geht (kein .lw-schleier mehr, fängt keine Klicks,
       ist für Tastatur und Vorlesehilfen weg), damit alle «Ist ein Dialog offen?»-Abfragen sofort stimmen.
     Wird im selben Atemzug wieder ein Fenster geöffnet (ein Dialog zeichnet sich neu), gibt es keine Bewegung. */
  function glas() { return LW.glas || null; }
  function ruhig() { var g = glas(); return !g || !g.ruhig || g.ruhig(); }
  function vorn(schluessel, an) { var g = glas(); if (g && g.vorn) g.vorn(schluessel, an); }
  var gehend = [], ebenZu = 0;
  function raeumeGehende() { gehend.forEach(function (s) { s.remove(); }); gehend = []; }
  ui.fensterAuf = function (schleier, platte, schluessel) {
    platte.classList.add('lw-glas', 'lw-glas--fenster');
    var gleichDanach = ebenZu > 0;          // eben ging ein Fenster zu: neu zeichnen ohne Bewegung
    if (gleichDanach) raeumeGehende();
    else if (!ruhig()) {
      platte.classList.add('lw-schwebt-herein');
      platte.addEventListener('animationend', function fertig(e) { if (e.target !== platte) return; platte.classList.remove('lw-schwebt-herein'); platte.removeEventListener('animationend', fertig); });
    }
    if (schluessel) vorn(schluessel, true);
  };
  ui.fensterZu = function (schleier, platte, schluessel, bleibtVorn) {
    if (schluessel && !bleibtVorn) vorn(schluessel, false);
    if (!schleier.parentNode) return;
    if (ruhig()) { schleier.remove(); return; }
    ebenZu++; setTimeout(function () { ebenZu--; }, 0);
    schleier.classList.remove('lw-schleier'); schleier.classList.add('lw-schleier-geht');
    schleier.setAttribute('aria-hidden', 'true'); schleier.inert = true;
    Array.prototype.forEach.call(schleier.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });   // keine doppelten IDs, falls gleich wieder geöffnet wird
    platte.classList.remove('lw-schwebt-herein'); platte.classList.add('lw-schwebt-hinaus');
    gehend.push(schleier);
    var weg = function () { schleier.remove(); gehend = gehend.filter(function (s) { return s !== schleier; }); };
    platte.addEventListener('animationend', function (e) { if (e.target === platte) weg(); });
    setTimeout(weg, 450);
  };

  /* ---------- Toast ---------- */
  /* opt.knoepfe: [{ text, aktion }] (dann bleibt die Meldung länger), opt.dauer in ms */
  ui.toast = function (text, art, opt) {
    opt = opt || {};
    var lage = document.getElementById('lw-toasts');
    if (!lage) { console.log('Toast:', text); return null; }
    var sorte = art === 'fehler' || art === 'hinweis' ? art : 'ok';
    /* Sandglas-Pille mit dunkler Schrift; Fehler in Bordeaux. Jede Art hat ihr Symbol (nicht nur die Farbe unterscheidet). */
    var t = el('div', { class: 'lw-toast lw-toast--' + (art || 'ok') + ' lw-glas' + (sorte === 'fehler' ? '' : ' lw-glas--sand') + (ruhig() ? '' : ' lw-herein'), role: art === 'fehler' ? 'alert' : 'status' },
      [ui.sym(sorte === 'ok' ? 'haken' : sorte === 'hinweis' ? 'hilfe' : 'warnung'), el('span', { text: text })]);
    function weg() {
      if (!t.parentNode) return;
      if (ruhig()) { t.remove(); return; }
      t.classList.remove('lw-herein'); t.classList.add('lw-toast--geht');
      setTimeout(function () { t.remove(); }, 380);
    }
    (opt.knoepfe || []).forEach(function (k) {
      t.appendChild(el('button', { type: 'button', class: 'lw-knopf lw-knopf--klein', text: k.text, on: { click: function () { t.remove(); k.aktion(); } } }));   // sofort weg: die Aktion zeigt oft gleich die nächste Meldung
    });
    lage.appendChild(t);
    LW.letzterToast = { text: text, art: art || 'ok', el: t };
    setTimeout(weg, opt.dauer || (opt.knoepfe && opt.knoepfe.length ? 12000 : art === 'fehler' ? 7000 : 3500));
    return t;
  };

  /* ---------- Dialog ---------- */
  var offen = [];
  ui.dialog = function (def) {
    var lage = document.getElementById('lw-dialoge');
    var vorher = document.activeElement;
    var schleier = el('div', { class: 'lw-schleier' });
    var kopf = el('div', { class: 'lw-dialog-kopf' }, [
      el('h2', { text: def.titel, id: LW.neueId('dt') }),
      ui.symbolknopf('schliessen', 'Schliessen', function () { api.schliessen(); })
    ]);
    var inhalt = el('div', { class: 'lw-dialog-inhalt' }, def.inhalt);
    var fuss = el('div', { class: 'lw-dialog-fuss' });
    (def.knoepfe || [{ text: 'Schliessen', art: 'ghost' }]).forEach(function (k) {
      var b = ui.knopf(k.text, k.art || 'ghost', function () {
        var r = k.aktion ? k.aktion() : undefined;
        if (r && typeof r.then === 'function') { r.then(function (x) { if (x !== false) api.schliessen(); }); return; }
        if (r !== false) api.schliessen();
      });
      if (k.id) b.setAttribute('data-knopf', k.id);
      fuss.appendChild(b);
    });
    var dlg = el('div', { class: 'lw-dialog' + (def.klasse ? ' ' + def.klasse : ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': kopf.firstChild.id },
      [kopf, inhalt, fuss]);
    if (def.breite) dlg.style.width = def.breite + 'px';
    schleier.appendChild(dlg);
    var zu = false;
    var api = {
      el: dlg, inhalt: inhalt, fuss: fuss,
      schliessen: function () {
        if (!schleier.parentNode || zu) return;
        zu = true;
        var aktiv = document.activeElement, fokusImDialog = !aktiv || aktiv === document.body || schleier.contains(aktiv);   // hat die Aktion den Fokus schon anderswohin gesetzt (z. B. in eine neue Tabellenzelle), bleibt er dort
        offen = offen.filter(function (o) { return o !== api; });
        ui.fensterZu(schleier, dlg, 'dialog', offen.length > 0);   // das Interface bleibt zurückgewichen, solange noch ein Dialog offen ist
        if (def.beimSchliessen) def.beimSchliessen();
        if (!fokusImDialog) { /* Fokus bleibt, wo die Aktion ihn hingesetzt hat */ }
        else if (vorher && vorher !== document.body && vorher.focus && document.contains(vorher)) { try { vorher.focus(); } catch (e) { /* egal */ } }
        else if (window.LW && LW.melde) LW.melde('fokus-verloren');   // das Element gibt es nicht mehr (z. B. neu gezeichnete Griffe): 13-objekte.js fängt das auf
      }
    };
    schleier.addEventListener('mousedown', function (e) { if (e.target === schleier && !def.fest) api.schliessen(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); api.schliessen(); }
      if (e.key === 'Enter' && !e.shiftKey && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SELECT' && !def.ohneEnter) {
        var haupt = fuss.querySelector('.lw-knopf--haupt');
        if (haupt) { e.preventDefault(); haupt.click(); }
      }
      if (e.key === 'Tab') { // Fokus im Dialog halten
        var f = dlg.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    lage.appendChild(schleier);
    offen.push(api);
    ui.fensterAuf(schleier, dlg, 'dialog');
    var erstes = inhalt.querySelector('input, select, textarea, button') || fuss.querySelector('.lw-knopf--haupt') || fuss.querySelector('button');
    /* Fokus sofort in den Dialog (nicht erst im nächsten Atemzug: das Glas zeichnet länger, die Tastatur wäre solange noch im Text);
       der Nachgang unten bleibt für Aufrufer, die den Fokus gleich nach dem Öffnen noch einmal verschieben (z. B. ein Menü, das zugeht). */
    if (erstes) { try { erstes.focus(); } catch (e) { /* egal */ } }
    if (erstes) setTimeout(function () { if (schleier.contains(document.activeElement) && document.activeElement !== erstes) return; erstes.focus(); if (erstes.select && erstes.type !== 'checkbox' && erstes.tagName === 'INPUT') erstes.select(); }, 0);
    return api;
  };
  ui.dialogOffen = function () { return offen.length > 0; };
  document.addEventListener('keydown', function (e) {   // Esc schliesst den obersten Dialog, auch wenn der Fokus anderswo steht
    if (e.key === 'Escape' && offen.length && !e.defaultPrevented) { e.preventDefault(); offen[offen.length - 1].schliessen(); }
  });
  /* Rückfrage statt confirm() */
  ui.frage = function (titel, text, jaText, jaArt) {
    return new Promise(function (ok) {
      var entschieden = false;
      ui.dialog({
        titel: titel, breite: 440, inhalt: el('p', { text: text }),
        knoepfe: [
          { text: 'Abbrechen', art: 'ghost' },
          { text: jaText || 'Ja', art: jaArt || 'haupt', aktion: function () { entschieden = true; ok(true); } }
        ],
        beimSchliessen: function () { if (!entschieden) ok(false); }
      });
    });
  };
  /* Eingabe statt prompt() */
  ui.eingabe = function (titel, label, wert, jaText) {
    return new Promise(function (ok) {
      var entschieden = false;
      var feld = el('input', { class: 'lw-eingabe', type: 'text', value: wert || '' });
      ui.dialog({
        titel: titel, breite: 440,
        inhalt: el('label', { class: 'lw-feld' }, [el('span', { text: label }), feld]),
        knoepfe: [
          { text: 'Abbrechen', art: 'ghost' },
          { text: jaText || 'Übernehmen', art: 'haupt', aktion: function () {
            if (!feld.value.trim()) { feld.focus(); return false; }
            entschieden = true; ok(feld.value.trim());
          } }
        ],
        beimSchliessen: function () { if (!entschieden) ok(null); }
      });
    });
  };

  /* ---------- Menü ---------- */
  var menuOffen = null;
  var menuAusloeser = null;
  /* zurueck = true: Der Fokus geht an den Knopf zurück, der das Menü geöffnet hat (nur wenn der Fokus im Menü war). */
  ui.menuZu = function (zurueck) {
    if (!menuOffen) return;
    var drin = menuOffen.contains(document.activeElement), a = menuAusloeser;
    menuOffen.remove(); menuOffen = null; menuAusloeser = null;
    if (zurueck && drin && a && document.body.contains(a) && a.focus) a.focus();
  };
  ui.menu = function (x, y, eintraege) {
    ui.menuZu();
    var vorher = document.activeElement;
    var lage = document.getElementById('lw-menues');
    var m = el('div', { class: 'lw-menu lw-glas lw-glas--vorn', role: 'menu' });   // Glas vorne; öffnet weich (CSS, steht bei «Bewegung reduzieren» still)
    eintraege.forEach(function (e) {
      if (!e) return;
      if (e === 'trenner') { m.appendChild(el('div', { class: 'lw-menu-trenner', role: 'separator' })); return; }
      var b = el('button', { type: 'button', class: 'lw-menu-eintrag', role: 'menuitem' },
        [el('span', { text: e.text }), e.kuerzel ? el('kbd', { text: e.kuerzel }) : null]);
      if (e.gesperrt) { b.setAttribute('aria-disabled', 'true'); b.title = e.gesperrt === true ? '' : e.gesperrt; }
      b.addEventListener('click', function () {
        if (e.gesperrt) { if (typeof e.gesperrt === 'string') ui.toast(e.gesperrt, 'hinweis'); return; }
        ui.menuZu(true); e.aktion();
      });
      m.appendChild(b);
    });
    m.style.left = '0px'; m.style.top = '0px';
    lage.appendChild(m);
    var r = m.getBoundingClientRect();
    m.style.left = Math.max(4, Math.min(x, window.innerWidth - r.width - 8)) + 'px';
    m.style.top = Math.max(4, Math.min(y, window.innerHeight - r.height - 8)) + 'px';
    m.addEventListener('keydown', function (ev) {
      var alle = Array.prototype.slice.call(m.querySelectorAll('.lw-menu-eintrag'));
      var i = alle.indexOf(document.activeElement);
      if (ev.key === 'ArrowDown') { ev.preventDefault(); alle[(i + 1) % alle.length].focus(); }
      if (ev.key === 'ArrowUp') { ev.preventDefault(); alle[(i - 1 + alle.length) % alle.length].focus(); }
      if (ev.key === 'Home') { ev.preventDefault(); alle[0].focus(); }
      if (ev.key === 'End') { ev.preventDefault(); alle[alle.length - 1].focus(); }
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); ui.menuZu(true); }
      if (ev.key === 'Tab') { ui.menuZu(true); } // Tab schliesst; der Fokus geht vom Auslöser aus weiter
    });
    menuOffen = m;
    /* Kommt das Menü von einem Knopf (Tastatur oder Klick), geht der Fokus auf den ersten Eintrag.
       Steht der Fokus im Text, bleibt er dort, damit die Auswahl hält; Pfeil unten holt ihn ins Menü. */
    menuAusloeser = vorher && vorher !== document.body ? vorher : null;
    if (vorher && vorher.tagName === 'BUTTON' && !vorher.closest('.lw-menu')) {
      var erster = m.querySelector('.lw-menu-eintrag'); if (erster) erster.focus();
    }
    return m;
  };
  document.addEventListener('mousedown', function (e) { if (menuOffen && !menuOffen.contains(e.target)) ui.menuZu(); }, true);
  /* Tastatur: Esc schliesst ein offenes Menü immer; Pfeil unten/oben holt den Fokus ins Menü (die Auswahl im Text bleibt bis dahin) */
  document.addEventListener('keydown', function (e) {
    if (!menuOffen || menuOffen.contains(e.target)) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ui.menuZu(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      var alle = menuOffen.querySelectorAll('.lw-menu-eintrag');
      if (alle.length) { e.preventDefault(); e.stopPropagation(); alle[e.key === 'ArrowDown' ? 0 : alle.length - 1].focus(); }
    }
  }, true);
  window.addEventListener('blur', function () { ui.menuZu(); });
  window.addEventListener('resize', function () { ui.menuZu(); });
})();
