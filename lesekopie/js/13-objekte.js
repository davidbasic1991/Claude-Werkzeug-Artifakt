/* == 13-objekte.js: Objekte auf der Seite (Etappe 4). Rahmentypen, Auswahl, Verschieben, Grösse, Reihenfolge, Ausrichten, Foliennummer, Sprünge. Besitzer: Leitung ==
   Ein Objekt ist ein Rahmen der Seite: { id, typ, x, y, b, h (mm), drehung (Grad), alt, link, fassung, … }. typ 'text' ist der Textrahmen des Kerns,
   alle anderen Typen meldet ein Paket mit LW.rahmentyp an. Die Reihenfolge in seite.rahmen ist die Stapelfolge (hinten zuerst).
   Bewegen darf man alles ausser dem Satzspiegel einer Dokumentseite (rolle 'haupt'). Alle Änderungen laufen über LW.aendern. */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, el = LW.ui.el, ui = LW.ui;
  var O = LW.objekte = {};

  /* ---------- Rahmentypen ----------
     LW.rahmentyp(name, { name: 'Form', zeichne(rahmen, { doc, bearbeitbar }) -> Element (füllt den Rahmen), text(rahmen) -> reiner Text,
       verhaeltnis: true (Ecken behalten das Seitenverhältnis), minB, minH }) */
  LW.rahmentypen = {};
  LW.rahmentyp = function (name, def) { LW.rahmentypen[name] = def; };

  /* Freies Bild: { typ: 'bild', medienId, alt, dekorativ } (gehört zum Kern, damit jedes Paket Bilder frei platzieren kann) */
  LW.rahmentyp('bild', {
    name: 'Bild', verhaeltnis: true,
    zeichne: function (r) {
      var img = el('img', { class: 'lw-objekt-bild', alt: r.dekorativ ? '' : (r.alt || ''), draggable: 'false' });
      img.setAttribute('data-medium', r.medienId || '');
      if (LW.medien && r.medienId) LW.medien.hole(r.medienId).then(function (m) { if (m && m.dataUrl) img.src = m.dataUrl; }).catch(function () {});
      return img;
    },
    text: function (r) { return r.alt || ''; }
  });
  LW.neuerBildrahmen = function (medium, x, y, b) {
    var v = medium.hpx && medium.bpx ? medium.hpx / medium.bpx : 0.75;
    return { id: LW.neueId('r'), typ: 'bild', platzhalter: null, rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: LW.rund(b * v), medienId: medium.id, alt: '', dekorativ: false };
  };

  /* ---------- Objekt als Bild (für Exporte und Vorschauen) ----------
     Rahmentypen ausser 'text' und 'bild' liefern def.svg(rahmen, doc) -> eigenständiger SVG-Text (mit xmlns und viewBox; Farben aufgelöst, keine fremden Verweise).
     O.alsPng(rahmen, doc, { ppmm: 8 }) -> Promise<{ dataUrl, bytes: Uint8Array, bpx, hpx, mime }>; für typ 'bild' das Medium selbst (kann JPEG sein). */
  function bytesAus(dataUrl) { var b = atob(dataUrl.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  O.svg = function (r, doc) { var def = LW.rahmentypen[r.typ]; return def && def.svg ? def.svg(r, doc || LW.zustand.doc) : null; };
  O.svgZuPng = function (svg, bpx, hpx) {
    return new Promise(function (ja, nein) {
      var img = new Image();
      img.onload = function () {
        try {
          var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(bpx)); c.height = Math.max(1, Math.round(hpx));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          var d = c.toDataURL('image/png'); ja({ dataUrl: d, bytes: bytesAus(d), bpx: c.width, hpx: c.height, mime: 'image/png' });
        } catch (e) { nein(e); }
      };
      img.onerror = function () { nein(new Error('Das Objekt liess sich nicht in ein Bild umrechnen.')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  };
  O.alsPng = function (r, doc, opt) {
    doc = doc || LW.zustand.doc; var ppmm = (opt && opt.ppmm) || 8;
    if (r.typ === 'bild') return LW.medien.hole(r.medienId).then(function (m) {
      if (!m || !m.dataUrl) throw new Error('Bild fehlt.');
      return { dataUrl: m.dataUrl, bytes: bytesAus(m.dataUrl), bpx: m.bpx, hpx: m.hpx, mime: m.typ || (m.dataUrl.slice(5, m.dataUrl.indexOf(';'))) };
    });
    var def = LW.rahmentypen[r.typ];
    if (def && def.male) {   // def.male(rahmen, doc, ctx, b, h): zeichnet in mm auf eine Leinwand (Schriften der Seite sind dort verfügbar)
      try {
        var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(r.b * ppmm)); c.height = Math.max(1, Math.round(r.h * ppmm));
        var ctx = c.getContext('2d'); ctx.scale(ppmm, ppmm); def.male(r, doc, ctx, r.b, r.h);
        var d = c.toDataURL('image/png'); return Promise.resolve({ dataUrl: d, bytes: bytesAus(d), bpx: c.width, hpx: c.height, mime: 'image/png' });
      } catch (e) { return Promise.reject(e); }
    }
    var svg = O.svg(r, doc); if (!svg) return Promise.reject(new Error('Für «' + r.typ + '» gibt es kein Bild.'));
    return O.svgZuPng(svg, r.b * ppmm, r.h * ppmm);
  };

  /* ---------- Finden ---------- */
  O.finde = function (id, doc) {
    doc = doc || LW.zustand.doc; var treffer = null;
    if (doc) doc.seiten.forEach(function (s, si) { (s.rahmen || []).forEach(function (r, i) { if (r.id === id) treffer = { rahmen: r, seite: s, si: si, index: i }; }); });
    return treffer;
  };
  O.beweglich = function (r, doc) { doc = doc || LW.zustand.doc; return !!r && !(r.rolle === 'haupt' && doc && doc.art === 'dokument'); };
  function bearbeitbar() { return !LW.gesperrt(); }
  O.grund = function () {
    var d = LW.zustand.doc;
    if (!d) return 'Öffne zuerst ein Dokument.';
    return LW.gesperrt() || true;
  };

  /* ---------- Auswahl ---------- */
  var wahl = [], wahlSeite = null;
  O.gewaehlt = function () { return wahl.slice(); };
  O.gewaehlteRahmen = function () { return wahl.map(function (id) { var f = O.finde(id); return f && f.rahmen; }).filter(Boolean); };
  O.seitenId = function () { return wahl.length ? wahlSeite : null; };
  O.waehle = function (ids, opt) {
    ids = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
    var gut = [], sid = null;
    ids.forEach(function (id) { var f = O.finde(id); if (f && O.beweglich(f.rahmen) && (!sid || sid === f.seite.id)) { sid = f.seite.id; if (gut.indexOf(id) < 0) gut.push(id); } });
    wahl = gut; wahlSeite = sid;
    if (sid) LW.zustand.seitenId = sid;
    zeichneGriffe(opt && opt.fokus === false ? false : true);
    LW.melde('objekt-auswahl'); LW.melde('auswahl');
    return gut.length > 0;
  };
  O.abwaehlen = function () {
    if (!wahl.length) return;
    var a = document.activeElement, hatte = !!(a && a.classList && a.classList.contains('lw-griff-kasten')), sEl = hatte ? a.closest('.lw-seite') : null;
    wahl = []; wahlSeite = null; zeichneGriffe(false);
    if (hatte) { var b = document.getElementById('lw-seiten'); if (b) { if (!b.hasAttribute('tabindex')) b.setAttribute('tabindex', '-1'); b.focus({ preventScroll: true }); } }   // Fokus bleibt im Arbeitsbereich (Tab führt weiter)
 LW.melde('objekt-auswahl'); LW.melde('auswahl'); };

  /* ---------- Griffe (liegen über der Seite, gehören nicht zum Inhalt) ---------- */
  var ECKEN = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
  function raeumeGriffe() { Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-griffe'), function (g) { g.remove(); }); }
  function zeichneGriffe(mitFokus) {
    raeumeGriffe();
    Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-rahmen.ist-objekt-gewaehlt'), function (r) { r.classList.remove('ist-objekt-gewaehlt'); });
    if (!wahl.length || !bearbeitbar()) return;
    var sEl = E.seiteEl(wahlSeite); if (!sEl) { wahl = []; wahlSeite = null; return; }
    wahl = wahl.filter(function (id) { return !!O.finde(id); });
    if (!wahl.length) { wahlSeite = null; return; }
    var lage = el('div', { class: 'lw-griffe lw-beigabe', contenteditable: 'false' });
    wahl.forEach(function (id, n) {
      var f = O.finde(id), r = f.rahmen, typ = LW.rahmentypen[r.typ];
      var rEl = sEl.querySelector('.lw-rahmen[data-rahmen="' + id + '"]'); if (rEl) rEl.classList.add('ist-objekt-gewaehlt');
      var name = r.typ === 'text' ? 'Textrahmen' : (typ && typ.name) || 'Objekt';
      var k = el('div', { class: 'lw-griff-kasten', tabindex: n === 0 ? '0' : '-1', role: 'group', data: { objekt: id },
        'aria-label': name + ' gewählt. Pfeiltasten verschieben, Entf löscht, Enter bearbeitet, Esc hebt die Auswahl auf.',
        style: { left: r.x + 'mm', top: r.y + 'mm', width: r.b + 'mm', height: r.h + 'mm', transform: +r.drehung ? 'rotate(' + (+r.drehung) + 'deg)' : '' } });
      if (wahl.length === 1) ECKEN.forEach(function (e) { k.appendChild(el('span', { class: 'lw-griff', data: { griff: e }, 'aria-hidden': 'true' })); });
      lage.appendChild(k);
    });
    sEl.appendChild(lage);
    if (mitFokus && !(ui.dialogOffen && ui.dialogOffen())) { var erst = lage.querySelector('.lw-griff-kasten'); if (erst) erst.focus({ preventScroll: true }); }
  }
  /* Kleiner Anfasser am Textrahmen, in dem die Schreibmarke steht (Folien und freie Textrahmen) */
  function zeichneAnfasser() {
    Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-anfasser'), function (g) { g.remove(); });
    if (!bearbeitbar() || wahl.length) return;
    var a = E.auswahl ? E.auswahl() : null; if (!a || !a.rahmenId) return;
    var f = O.finde(a.rahmenId); if (!f || !O.beweglich(f.rahmen)) return;
    var sEl = E.seiteEl(f.seite.id); if (!sEl) return;
    var b = el('button', { type: 'button', class: 'lw-anfasser lw-beigabe', contenteditable: 'false', title: 'Rahmen wählen (Esc): verschieben, Grösse ändern, ausrichten', 'aria-label': 'Rahmen wählen',
      data: { anfasser: f.rahmen.id }, style: { left: f.rahmen.x + 'mm', top: f.rahmen.y + 'mm' } }, [el('span', { 'aria-hidden': 'true', text: '⠿' })]);
    sEl.appendChild(b);
  }

  /* ---------- Ändern ---------- */
  function mm(z) { return Math.round(z * 2) / 2; }   // auf halbe Millimeter
  O.aendere = function (titel, fn, ids) {
    ids = ids || wahl.slice();
    var sid = null; ids.forEach(function (id) { var f = O.finde(id); if (f) sid = f.seite.id; });
    if (!sid) return false;
    var ok = LW.aendern(titel, function (doc) {
      var liste = ids.map(function (id) { var f = O.finde(id, doc); return f && f.rahmen; }).filter(Boolean);
      fn(liste, doc, LW.seite(sid));
    }, { seiten: [sid] });
    return ok;
  };
  /* Rahmen auf die aktuelle Seite legen und wählen. rahmen ohne x/y kommt in die Mitte. */
  O.einfuegen = function (rahmen, opt) {
    opt = opt || {};
    var g = O.grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var sid = opt.seitenId || LW.zustand.seitenId, doc0 = LW.zustand.doc;
    if (!LW.seite(sid)) sid = doc0.seiten[0].id;
    if (!rahmen.id) rahmen.id = LW.neueId('r');
    if (rahmen.platzhalter === undefined) rahmen.platzhalter = null;
    if (!rahmen.rolle) rahmen.rolle = 'frei';
    if (!Array.isArray(rahmen.bloecke)) rahmen.bloecke = [];   // jeder Rahmen hat bloecke (bei Objekten leer), damit alter Code nicht stolpert
    if (rahmen.x == null) rahmen.x = mm((doc0.format.b - rahmen.b) / 2);
    if (rahmen.y == null) rahmen.y = mm((doc0.format.h - rahmen.h) / 2);
    var ok = LW.aendern(opt.titel || 'Objekt einfügen', function (doc) { LW.seite(sid).rahmen.push(rahmen); }, { seiten: [sid] });
    if (ok) O.waehle([rahmen.id]);
    return ok ? rahmen.id : false;
  };
  O.loeschen = function () {
    if (!wahl.length) return false;
    var ids = wahl.slice(), n = ids.length;
    var ok = O.aendere(n === 1 ? 'Objekt löschen' : n + ' Objekte löschen', function (liste, doc, seite) {
      seite.rahmen = seite.rahmen.filter(function (r) { return ids.indexOf(r.id) < 0; });
      if (LW.dossier) LW.dossier.raeumeFussnoten(doc);
    }, ids);
    if (ok) { wahl = []; wahlSeite = null; zeichneGriffe(false); LW.melde('objekt-auswahl'); ui.toast((n === 1 ? 'Objekt' : n + ' Objekte') + ' gelöscht. Mit ⌘Z holst du ' + (n === 1 ? 'es' : 'sie') + ' zurück.', 'ok'); }
    return ok;
  };
  O.duplizieren = function () {
    if (!wahl.length) return false;
    var ids = wahl.slice(), neue = [];
    var ok = O.aendere('Duplizieren', function (liste, doc, seite) {
      liste.forEach(function (r) {
        var k = JSON.parse(JSON.stringify(r)); k.id = LW.neueId('r'); k.x = mm(r.x + 5); k.y = mm(r.y + 5);
        if (k.platzhalter) { k.platzhalter = null; k.rolle = 'frei'; }
        if (Array.isArray(k.bloecke) && LW.dossier) LW.dossier.neueIds(k.bloecke, doc);
        seite.rahmen.push(k); neue.push(k.id);
      });
    }, ids);
    if (ok) O.waehle(neue);
    return ok;
  };
  /* art: 'vorn' | 'hinten' | 'vor' | 'zurueck' */
  O.reihenfolge = function (art) {
    if (!wahl.length) return false;
    var ids = wahl.slice();
    var ok = O.aendere({ vorn: 'Ganz nach vorn', hinten: 'Ganz nach hinten', vor: 'Eine Ebene nach vorn', zurueck: 'Eine Ebene nach hinten' }[art] || 'Reihenfolge', function (liste, doc, seite) {
      var a = seite.rahmen, gew = a.filter(function (r) { return ids.indexOf(r.id) >= 0; }), rest = a.filter(function (r) { return ids.indexOf(r.id) < 0; });
      if (art === 'vorn') seite.rahmen = rest.concat(gew);
      else if (art === 'hinten') seite.rahmen = gew.concat(rest);
      else {
        var i, t;
        if (art === 'vor') { for (i = a.length - 2; i >= 0; i--) if (ids.indexOf(a[i].id) >= 0 && ids.indexOf(a[i + 1].id) < 0) { t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } }
        else { for (i = 1; i < a.length; i++) if (ids.indexOf(a[i].id) >= 0 && ids.indexOf(a[i - 1].id) < 0) { t = a[i]; a[i] = a[i - 1]; a[i - 1] = t; } }
      }
    }, ids);
    if (ok) zeichneGriffe(true);
    return ok;
  };
  /* Ausrichten. art: 'links' | 'mitte' | 'rechts' | 'oben' | 'zentrum' | 'unten'. bezug: 'seite' | 'auswahl' (Vorgabe: ein Objekt -> Seite, mehrere -> Auswahl) */
  O.ausrichten = function (art, bezug) {
    var liste0 = O.gewaehlteRahmen(); if (!liste0.length) return false;
    bezug = bezug || (liste0.length > 1 ? 'auswahl' : 'seite');
    var doc0 = LW.zustand.doc;
    var ok = O.aendere('Ausrichten', function (liste) {
      var x0 = 0, y0 = 0, x1 = doc0.format.b, y1 = doc0.format.h;
      if (bezug === 'auswahl') {
        x0 = Math.min.apply(null, liste.map(function (r) { return r.x; })); y0 = Math.min.apply(null, liste.map(function (r) { return r.y; }));
        x1 = Math.max.apply(null, liste.map(function (r) { return r.x + r.b; })); y1 = Math.max.apply(null, liste.map(function (r) { return r.y + r.h; }));
      }
      liste.forEach(function (r) {
        if (art === 'links') r.x = mm(x0); else if (art === 'rechts') r.x = mm(x1 - r.b); else if (art === 'mitte') r.x = mm((x0 + x1 - r.b) / 2);
        else if (art === 'oben') r.y = mm(y0); else if (art === 'unten') r.y = mm(y1 - r.h); else if (art === 'zentrum') r.y = mm((y0 + y1 - r.h) / 2);
      });
    });
    if (ok) zeichneGriffe(true);
    return ok;
  };
  /* Gleiche Abstände. richtung: 'h' | 'v'. Braucht mindestens drei Objekte. */
  O.verteilen = function (richtung) {
    if (wahl.length < 3) { ui.toast('Zum Verteilen braucht es mindestens drei gewählte Objekte.', 'hinweis'); return false; }
    var ok = O.aendere('Gleichmässig verteilen', function (liste) {
      var a = richtung === 'v' ? 'y' : 'x', g = richtung === 'v' ? 'h' : 'b';
      var sort = liste.slice().sort(function (p, q) { return p[a] - q[a]; });
      var start = sort[0][a], ende = sort[sort.length - 1][a] + sort[sort.length - 1][g];
      var summe = sort.reduce(function (s, r) { return s + r[g]; }, 0), luecke = (ende - start - summe) / (sort.length - 1), pos = start;
      sort.forEach(function (r) { r[a] = mm(pos); pos += r[g] + luecke; });
    });
    if (ok) zeichneGriffe(true);
    return ok;
  };
  /* Lage und Grösse in mm setzen: { x, y, b, h, drehung } (fehlende Werte bleiben) */
  O.setze = function (werte, titel) {
    var doc0 = LW.zustand.doc;
    var ok = O.aendere(titel || 'Lage und Grösse', function (liste) {
      liste.forEach(function (r) {
        ['x', 'y', 'b', 'h'].forEach(function (k) { if (werte[k] != null && isFinite(+werte[k])) r[k] = LW.rund(+werte[k]); });
        r.x = Math.max(-r.b + 2, Math.min(r.x, doc0.format.b - 2)); r.y = Math.max(-r.h + 2, Math.min(r.y, doc0.format.h - 2));   // mindestens 2 mm bleiben auf der Seite
        r.b = Math.max(2, Math.min(r.b, doc0.format.b * 2)); r.h = Math.max(2, Math.min(r.h, doc0.format.h * 2));
        if (werte.drehung != null && isFinite(+werte.drehung)) { var d = ((+werte.drehung % 360) + 360) % 360; if (d) r.drehung = d; else delete r.drehung; }
      });
    });
    if (ok) zeichneGriffe(true);
    return ok;
  };

  /* ---------- Maus: wählen, ziehen, Grösse ---------- */
  var zug = null;
  function pxZuMm(px) { return px / (LW.MM * (LW.zustand.zoom || 1)); }
  function beiMausAb(e) {
    if (e.button !== 0) return;
    var t = e.target.closest ? e.target : e.target.parentNode; if (!t || !t.closest) return;
    var anf = t.closest('.lw-anfasser');
    if (anf && bearbeitbar()) { e.preventDefault(); E.syncAusDom(); O.waehle([anf.getAttribute('data-anfasser')]); starteZug(e, null); return; }
    var griff = t.closest('.lw-griff'), kasten = t.closest('.lw-griff-kasten'), obj = t.closest('.lw-rahmen.lw-objekt:not(.lw-master)');
    if (!bearbeitbar()) return;
    if (griff && kasten) { e.preventDefault(); starteZug(e, griff.getAttribute('data-griff')); return; }
    var id = kasten ? kasten.getAttribute('data-objekt') : obj ? obj.getAttribute('data-rahmen') : null;
    if (id) {
      e.preventDefault();
      if (e.shiftKey) { var neu = wahl.indexOf(id) >= 0 ? wahl.filter(function (x) { return x !== id; }) : wahl.concat([id]); if (neu.length) O.waehle(neu); else O.abwaehlen(); return; }
      if (wahl.indexOf(id) < 0) { E.syncAusDom(); O.waehle([id]); }
      starteZug(e, null);
      return;
    }
    if (wahl.length && !t.closest('.lw-griffe')) O.abwaehlen();   // Klick daneben hebt die Auswahl auf
  }
  function starteZug(e, griff) {
    var liste = O.gewaehlteRahmen(); if (!liste.length) return;
    zug = { x: e.clientX, y: e.clientY, griff: griff, bewegt: false, start: liste.map(function (r) { return { id: r.id, x: r.x, y: r.y, b: r.b, h: r.h, typ: r.typ, drehung: r.drehung }; }), jetzt: null, shift: false };
    document.addEventListener('mousemove', beiMausZug, true);
    document.addEventListener('mouseup', beiMausAuf, true);
  }
  function rechne(s, dx, dy, griff, shift) {
    var n = { x: s.x, y: s.y, b: s.b, h: s.h };
    if (!griff) { n.x = mm(s.x + dx); n.y = mm(s.y + dy); return n; }
    var w = (+s.drehung || 0) * Math.PI / 180, cw = Math.cos(w), sw = Math.sin(w);
    if (w) { var lx = dx * cw + dy * sw, ly = -dx * sw + dy * cw; dx = lx; dy = ly; }   // Zug in die Achsen des gedrehten Objekts umrechnen
    var def = LW.rahmentypen[s.typ] || {}, minB = def.minB || 3, minH = def.minH || 3;
    if (griff.indexOf('e') >= 0) n.b = Math.max(minB, s.b + dx);
    if (griff.indexOf('s') >= 0) n.h = Math.max(minH, s.h + dy);
    if (griff.indexOf('w') >= 0) { n.b = Math.max(minB, s.b - dx); n.x = s.x + s.b - n.b; }
    if (griff.indexOf('n') >= 0) { n.h = Math.max(minH, s.h - dy); n.y = s.y + s.h - n.h; }
    var fest = griff.length === 2 && (def.verhaeltnis ? !shift : shift);   // Ecke: Bilder behalten das Verhältnis, Umschalt dreht das um
    if (fest && s.b > 0 && s.h > 0) {
      var v = s.h / s.b, b2 = Math.max(n.b, n.h / v), h2 = b2 * v;
      if (griff.indexOf('w') >= 0) n.x = s.x + s.b - b2;
      if (griff.indexOf('n') >= 0) n.y = s.y + s.h - h2;
      n.b = b2; n.h = h2;
    }
    if (w) {   // die gegenüberliegende Kante bleibt stehen: Mitte im gedrehten System verschieben
      var mx = (n.x + n.b / 2) - (s.x + s.b / 2), my = (n.y + n.h / 2) - (s.y + s.h / 2);
      var zx = s.x + s.b / 2 + mx * cw - my * sw, zy = s.y + s.h / 2 + mx * sw + my * cw;
      n.x = zx - n.b / 2; n.y = zy - n.h / 2;
    }
    n.x = mm(n.x); n.y = mm(n.y); n.b = mm(n.b); n.h = mm(n.h);
    return n;
  }
  /* ---------- Einrasten und Hilfslinien (Nachbau Etappe 4) ----------
     Beim Ziehen und beim Ändern der Grösse rasten Kanten und Mitte an: Seitenrand, Seitenmitte, Satzspiegel (Dokument) und an Kanten und
     Mitten der anderen Objekte der Seite. Eine Linie zeigt, woran. Alt gedrückt = frei. Ein/aus: Befehl objekt.einrasten (gemerkt).
     Dazu (13b-fuehrungslinien.js, schmale Aufrufe in fuehre()): gleicher Abstand zwischen Objekten und gleiche Breite/Höhe rasten ein und zeigen
     das Mass in mm, ausserdem das Mass zum Seitenrand. Kanten haben Vorrang (je Achse). Alt: nichts rastet, die Masse bleiben sichtbar. */
  O.einrasten = function (an) { if (an === undefined) return LW.ablage.gemerkt('einrasten', true) !== false; LW.ablage.merke('einrasten', !!an); return !!an; };
  function huelle(s, n) {   // achsenparalleles Rechteck um das (vielleicht gedrehte) Objekt
    var w = (+s.drehung || 0) * Math.PI / 180;
    if (!w) return { x: n.x, y: n.y, b: n.b, h: n.h };
    var c = Math.abs(Math.cos(w)), si = Math.abs(Math.sin(w)), b = n.b * c + n.h * si, h = n.b * si + n.h * c;
    return { x: n.x + n.b / 2 - b / 2, y: n.y + n.h / 2 - h / 2, b: b, h: h };
  }
  function rastZiele() {
    var d = LW.zustand.doc, f = O.finde(wahl[0]), zx = [], zy = [];
    if (!d || !f) return { x: zx, y: zy };
    zx.push(0, d.format.b / 2, d.format.b); zy.push(0, d.format.h / 2, d.format.h);
    if (d.art === 'dokument' && d.raender) { zx.push(d.raender.l, d.format.b - d.raender.r); zy.push(d.raender.o, d.format.h - d.raender.u); }
    f.seite.rahmen.forEach(function (r) {
      if (wahl.indexOf(r.id) >= 0 || !O.beweglich(r)) return;
      var h = huelle(r, r);
      zx.push(h.x, h.x + h.b / 2, h.x + h.b); zy.push(h.y, h.y + h.h / 2, h.y + h.h);
    });
    return { x: zx, y: zy };
  }
  function naechstes(ziele, kanten, tol) {   // -> { d: Korrektur, ziel } | null
    var best = null;
    kanten.forEach(function (k) { ziele.forEach(function (z) { var d = z - k; if (Math.abs(d) <= tol && (!best || Math.abs(d) < Math.abs(best.d))) best = { d: d, ziel: z }; }); });
    return best;
  }
  function zeigeLinien(sEl, lx, ly) {
    if (LW.fuehrung) LW.fuehrung.weg(sEl);
    Array.prototype.forEach.call(sEl.querySelectorAll(':scope > .lw-hilfslinie'), function (l) { l.remove(); });
    if (lx != null) sEl.appendChild(el('div', { class: 'lw-hilfslinie lw-beigabe', data: { achse: 'x' }, style: { left: lx + 'mm' }, 'aria-hidden': 'true', contenteditable: 'false' }));
    if (ly != null) sEl.appendChild(el('div', { class: 'lw-hilfslinie lw-beigabe', data: { achse: 'y' }, style: { top: ly + 'mm' }, 'aria-hidden': 'true', contenteditable: 'false' }));
  }
  /* Korrigiert den Zug (dx, dy in mm) so, dass eine Kante einrastet. -> { dx, dy, lx, ly } */
  function raste(dx, dy, e) {
    var aus = kanten(dx, dy, e);
    if (!LW.fuehrung || !O.einrasten() || !zug.start.length) return aus;
    return fuehre(aus, e);
  }
  /* Führungslinien: Rechteck nach dem Kanten-Einrasten an LW.fuehrung.snap geben; aus.dx/dy werden um die Korrektur ergänzt, aus.fl = Linien. */
  function fuehre(aus, e) {
    var d = LW.zustand.doc, g = zug.griff, mx = LW.MM * (LW.zustand.zoom || 1);
    if (!zug.fl) {
      var f = O.finde(wahl[0]); zug.fl = [];
      if (f) f.seite.rahmen.forEach(function (r) {
        if (wahl.indexOf(r.id) >= 0 || !O.beweglich(r)) return;
        var h = huelle(r, r); zug.fl.push({ id: r.id, x: h.x, y: h.y, width: h.b, height: h.h });
      });
    }
    var opt = { objects: zug.fl, page: { width: d.format.b, height: d.format.h }, pxPerMm: mx, threshold: 6, alt: !!e.altKey, sperre: { x: aus.lx != null, y: aus.ly != null } };
    if (!g) {   // verschieben: Hülle aller gewählten Objekte
      var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      zug.start.forEach(function (s) { var h = huelle(s, s); x1 = Math.min(x1, h.x); y1 = Math.min(y1, h.y); x2 = Math.max(x2, h.x + h.b); y2 = Math.max(y2, h.y + h.h); });
      opt.mode = 'move'; opt.rect = { id: '#zug', x: x1 + aus.dx, y: y1 + aus.dy, width: x2 - x1, height: y2 - y1 };
      var r = LW.fuehrung.snap(opt);
      aus.dx += r.x - opt.rect.x; aus.dy += r.y - opt.rect.y; aus.fl = r.guides; return aus;
    }
    if (zug.start.length !== 1 || (+zug.start[0].drehung || 0)) return aus;   // Grösse: nur ein ungedrehtes Objekt
    var s = zug.start[0], def = LW.rahmentypen[s.typ] || {}, fest = g.length === 2 && (def.verhaeltnis ? !e.shiftKey : e.shiftKey);
    var n = rechne(s, aus.dx, aus.dy, g, e.shiftKey);
    opt.mode = 'resize'; opt.handle = g; opt.rect = { id: '#zug', x: n.x, y: n.y, width: n.b, height: n.h }; opt.minSize = 1;
    if (fest) opt.alt = true;   // festes Verhältnis: nur Masse zeigen, nicht einrasten
    var r2 = LW.fuehrung.snap(opt);
    if (g.indexOf('e') >= 0) aus.dx += r2.width - n.b; else if (g.indexOf('w') >= 0) aus.dx -= r2.width - n.b;
    if (g.indexOf('s') >= 0) aus.dy += r2.height - n.h; else if (g.indexOf('n') >= 0) aus.dy -= r2.height - n.h;
    aus.fl = r2.guides; return aus;
  }
  function kanten(dx, dy, e) {
    var aus = { dx: dx, dy: dy, lx: null, ly: null };
    if (e.altKey || !O.einrasten() || !zug.start.length) return aus;
    if (!zug.ziele) zug.ziele = rastZiele();
    var tol = pxZuMm(6), g = zug.griff, x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity, rx, ry;
    if (!g) {   // verschieben: Hülle aller gewählten Objekte
      zug.start.forEach(function (s) { var h = huelle(s, s); x1 = Math.min(x1, h.x); y1 = Math.min(y1, h.y); x2 = Math.max(x2, h.x + h.b); y2 = Math.max(y2, h.y + h.h); });
      rx = naechstes(zug.ziele.x, [x1 + dx, (x1 + x2) / 2 + dx, x2 + dx], tol); ry = naechstes(zug.ziele.y, [y1 + dy, (y1 + y2) / 2 + dy, y2 + dy], tol);
    } else {    // Grösse: nur die gezogene Kante, nur bei einem ungedrehten Objekt
      if (zug.start.length !== 1 || (+zug.start[0].drehung || 0)) return aus;
      var s = zug.start[0], def = LW.rahmentypen[s.typ] || {}, fest = g.length === 2 && (def.verhaeltnis ? !e.shiftKey : e.shiftKey);
      if (g.indexOf('e') >= 0) rx = naechstes(zug.ziele.x, [s.x + s.b + dx], tol); else if (g.indexOf('w') >= 0) rx = naechstes(zug.ziele.x, [s.x + dx], tol);
      if (g.indexOf('s') >= 0) ry = naechstes(zug.ziele.y, [s.y + s.h + dy], tol); else if (g.indexOf('n') >= 0) ry = naechstes(zug.ziele.y, [s.y + dy], tol);
      if (fest && rx && ry) { if (Math.abs(rx.d) <= Math.abs(ry.d)) ry = null; else rx = null; }   // festes Verhältnis: nur eine Achse kann genau treffen
      if (fest && s.b > 0 && s.h > 0) {   // die andere Achse folgt, damit rechne() dieselbe Grösse wählt
        var v = s.h / s.b, vz;
        if (rx) { dx += rx.d; vz = (g.indexOf('e') >= 0 ? 1 : -1) * (g.indexOf('s') >= 0 ? 1 : -1); dy = dx * v * vz; return { dx: dx, dy: dy, lx: rx.ziel, ly: null }; }
        if (ry) { dy += ry.d; vz = (g.indexOf('e') >= 0 ? 1 : -1) * (g.indexOf('s') >= 0 ? 1 : -1); dx = dy / v * vz; return { dx: dx, dy: dy, lx: null, ly: ry.ziel }; }
      }
    }
    if (rx) { aus.dx = dx + rx.d; aus.lx = rx.ziel; }
    if (ry) { aus.dy = dy + ry.d; aus.ly = ry.ziel; }
    return aus;
  }
  function beiMausZug(e) {
    if (!zug) return;
    var dx = pxZuMm(e.clientX - zug.x), dy = pxZuMm(e.clientY - zug.y);
    if (!zug.bewegt && Math.abs(e.clientX - zug.x) + Math.abs(e.clientY - zug.y) < 3) return;
    zug.bewegt = true; e.preventDefault();
    var sEl = E.seiteEl(wahlSeite); if (!sEl) return;
    var ra = raste(dx, dy, e); dx = ra.dx; dy = ra.dy; zeigeLinien(sEl, ra.lx, ra.ly); if (LW.fuehrung && ra.fl) LW.fuehrung.zeige(sEl, ra.fl);
    zug.jetzt = zug.start.map(function (s) {
      var n = rechne(s, dx, dy, zug.griff, e.shiftKey); n.id = s.id;
      [sEl.querySelector('.lw-rahmen[data-rahmen="' + s.id + '"]'), sEl.querySelector('.lw-griff-kasten[data-objekt="' + s.id + '"]')].forEach(function (k) {
        if (k) { k.style.left = n.x + 'mm'; k.style.top = n.y + 'mm'; k.style.width = n.b + 'mm'; k.style.height = n.h + 'mm'; }
      });
      return n;
    });
  }
  function beiMausAuf() {
    document.removeEventListener('mousemove', beiMausZug, true);
    document.removeEventListener('mouseup', beiMausAuf, true);
    var z = zug; zug = null;
    Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-hilfslinie, #lw-seiten .lw-fuehrung'), function (l) { l.remove(); });
    if (!z || !z.bewegt || !z.jetzt) return;
    var karte = {}; z.jetzt.forEach(function (n) { karte[n.id] = n; });
    O.aendere(z.griff ? 'Grösse ändern' : 'Verschieben', function (liste) {
      liste.forEach(function (r) { var n = karte[r.id]; if (n) { r.x = n.x; r.y = n.y; r.b = n.b; r.h = n.h; } });
    });
    zeichneGriffe(true);
  }

  /* ---------- Tastatur am gewählten Objekt ---------- */
  function beiTaste(e) {
    var k = e.target.closest ? e.target.closest('.lw-griff-kasten') : null;
    if (!k || !wahl.length) return;
    var mod = e.metaKey || e.ctrlKey, schritt = e.shiftKey ? 10 : 1;
    var pfeil = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (pfeil && !mod) {
      e.preventDefault();
      if (e.altKey) O.aendere('Grösse ändern', function (liste) { liste.forEach(function (r) { r.b = Math.max(3, mm(r.b + pfeil[0] * schritt)); r.h = Math.max(3, mm(r.h + pfeil[1] * schritt)); }); });
      else O.aendere('Verschieben', function (liste) { liste.forEach(function (r) { r.x = mm(r.x + pfeil[0] * schritt); r.y = mm(r.y + pfeil[1] * schritt); }); });
      zeichneGriffe(true); return;
    }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); O.loeschen(); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); O.abwaehlen(); return; }
    if (mod && !e.shiftKey && e.key.toLowerCase() === 'd') { e.preventDefault(); O.duplizieren(); return; }
    if (e.key === 'Enter') { e.preventDefault(); oeffne(wahl[0]); return; }
    if (e.key === 'Tab') {   // zum nächsten Objekt der Seite
      var s = LW.seite(wahlSeite), alle = s ? s.rahmen.filter(function (r) { return O.beweglich(r); }) : [];
      if (alle.length > 1) { e.preventDefault(); var i = alle.map(function (r) { return r.id; }).indexOf(wahl[0]); O.waehle([alle[(i + (e.shiftKey ? -1 : 1) + alle.length) % alle.length].id]); }
    }
  }
  /* Enter oder Doppelklick: Textrahmen -> hineinschreiben; sonst meldet der Kern 'objekt-doppelklick' { rahmenId, typ } */
  function oeffne(id) {
    var f = O.finde(id); if (!f) return;
    if (f.rahmen.typ === 'text') {
      O.abwaehlen();
      var rEl = document.querySelector('#lw-seiten .lw-rahmen[data-rahmen="' + id + '"]');
      if (rEl) { rEl.focus(); var rg = document.createRange(); rg.selectNodeContents(rEl); rg.collapse(false); var sl = window.getSelection(); sl.removeAllRanges(); sl.addRange(rg); }
      return;
    }
    LW.melde('objekt-doppelklick', { rahmenId: id, typ: f.rahmen.typ });
  }

  /* ---------- Rechtsklick ---------- */
  var kontextHoerer = [];
  O.kontext = function (fn) { kontextHoerer.push(fn); };   // fn(rahmenListe) -> [Menüeinträge]
  function beiKontext(e) {
    var t = e.target.closest ? e.target : e.target.parentNode; if (!t || !t.closest || !bearbeitbar()) return;
    var kasten = t.closest('.lw-griff-kasten'), obj = t.closest('.lw-rahmen.lw-objekt:not(.lw-master)');
    var id = kasten ? kasten.getAttribute('data-objekt') : obj ? obj.getAttribute('data-rahmen') : null;
    if (!id) return;
    e.preventDefault(); e.stopPropagation();
    if (wahl.indexOf(id) < 0) O.waehle([id]);
    ui.menu(e.clientX, e.clientY, O.menue());
  }
  O.menue = function () {
    var liste = O.gewaehlteRahmen(), out = [];
    kontextHoerer.forEach(function (fn) { try { out = out.concat(fn(liste) || []); } catch (err) { console.error(err); } });
    if (out.length) out.push('trenner');
    out.push({ text: 'Lage und Grösse …', aktion: function () { LW.fuehreAus('objekt.lage'); } });
    out.push({ text: 'Duplizieren', kuerzel: '⌘D', aktion: O.duplizieren });
    out.push('trenner');
    out.push({ text: 'Ganz nach vorn', aktion: function () { O.reihenfolge('vorn'); } });
    out.push({ text: 'Eine Ebene nach vorn', aktion: function () { O.reihenfolge('vor'); } });
    out.push({ text: 'Eine Ebene nach hinten', aktion: function () { O.reihenfolge('zurueck'); } });
    out.push({ text: 'Ganz nach hinten', aktion: function () { O.reihenfolge('hinten'); } });
    out.push('trenner');
    var fa = liste.length && liste.every(function (r) { return r.fassung === liste[0].fassung; }) ? (liste[0].fassung || 'alle') : null;
    [['alle', 'Für beide Fassungen'], ['lehr', 'Nur für die Lehrperson'], ['lern', 'Nur für Lernende']].forEach(function (x) {
      out.push({ text: (fa === x[0] ? '✓ ' : '') + x[1], aktion: function () { O.fassung(x[0]); } });
    });
    out.push('trenner');
    out.push({ text: 'Löschen', kuerzel: 'Entf', aktion: O.loeschen });
    return out;
  };

  /* Fassung der gewählten Objekte: 'lehr' | 'lern' | 'alle' */
  O.fassung = function (welche) {
    if (!wahl.length) return false;
    var ok = O.aendere(welche === 'lehr' ? 'Nur für die Lehrperson' : welche === 'lern' ? 'Nur für Lernende' : 'Für beide Fassungen', function (liste) {
      liste.forEach(function (r) { if (welche === 'lehr' || welche === 'lern') r.fassung = welche; else delete r.fassung; });
    });
    if (ok) zeichneGriffe(true);
    return ok;
  };
  [['lehr', 'Objekt nur für die Lehrperson'], ['lern', 'Objekt nur für Lernende'], ['alle', 'Objekt für beide Fassungen']].forEach(function (x) {
    LW.befehl('objekt.fassung-' + x[0], { titel: x[1], aktiv: function () { var g = O.grund(); return g !== true ? g : wahl.length ? true : 'Wähle zuerst ein Objekt.'; }, ausfuehren: function () { return O.fassung(x[0]); } });
  });

  /* ---------- Dialog «Lage und Grösse» ---------- */
  function lageDialog() {
    var liste = O.gewaehlteRahmen();
    if (!liste.length) { ui.toast('Wähle zuerst ein Objekt: Klicke es an, oder drücke Esc in einem Textrahmen.', 'hinweis'); return false; }
    var r = liste[0], felder = {};
    function feld(k, name, wert, min, max) {
      var i = el('input', { class: 'lw-eingabe', type: 'number', step: '0.5', min: String(min), max: String(max), value: String(wert), data: { lage: k } });
      felder[k] = i;
      return el('label', { class: 'lw-feld' }, [el('span', { text: name }), i]);
    }
    var doc = LW.zustand.doc;
    var inhalt = el('div', { class: 'lw-feldgruppe' }, [
      el('p', { class: 'lw-text-leise', text: liste.length > 1 ? 'Die Werte gelten für alle ' + liste.length + ' gewählten Objekte.' : 'Alle Masse in Millimetern, gemessen von der linken oberen Ecke der ' + (doc.art === 'praesentation' ? 'Folie' : 'Seite') + '.' }),
      el('div', { class: 'lw-feld-reihe' }, [feld('x', 'Von links (mm)', r.x, -500, 2000), feld('y', 'Von oben (mm)', r.y, -500, 2000)]),
      el('div', { class: 'lw-feld-reihe' }, [feld('b', 'Breite (mm)', r.b, 2, 3000), feld('h', 'Höhe (mm)', r.h, 2, 3000)]),
      el('div', { class: 'lw-feld-reihe' }, [feld('drehung', 'Drehung (Grad)', +r.drehung || 0, -360, 360)])
    ]);
    ui.dialog({ titel: 'Lage und Grösse', breite: 440, klasse: 'lw-dialog--lage', inhalt: inhalt, knoepfe: [
      { text: 'Abbrechen', art: 'ghost' },
      { text: 'Übernehmen', art: 'haupt', aktion: function () {
        var w = {}; Object.keys(felder).forEach(function (k) { var z = parseFloat(String(felder[k].value).replace(',', '.')); if (isFinite(z)) w[k] = z; });
        if (liste.length > 1) { delete w.x; delete w.y; }
        O.setze(w); return true;
      } }
    ] });
    return true;
  }

  /* ---------- Foliennummer und Sprünge ----------
     doc.foliennummer = { an: true, ersteAuslassen: false, ort: 'ur' | 'um' | 'ul', form: 'n' | 'n/N' | 'Folie n' } (nur Präsentationen) */
  O.foliennummerText = function (doc, si) {
    var f = doc && doc.foliennummer;
    if (!f || !f.an || doc.art !== 'praesentation' || (f.ersteAuslassen && si === 0)) return null;
    var n = si + 1, N = doc.seiten.length;
    return f.form === 'n/N' ? n + ' / ' + N : f.form === 'Folie n' ? 'Folie ' + n : String(n);
  };
  O.schmuecke = function (sEl, seite, opt) {
    var doc = (opt && opt.doc) || LW.zustand.doc, alt = sEl.querySelector(':scope > .lw-foliennr');
    var si = doc.seiten.indexOf(seite); if (si < 0) doc.seiten.forEach(function (s, i) { if (s.id === seite.id) si = i; });
    var t = O.foliennummerText(doc, si);
    if (t == null) { if (alt) alt.remove(); return; }
    if (!alt) { alt = el('div', { class: 'lw-foliennr lw-beigabe', contenteditable: 'false' }); sEl.appendChild(alt); }
    alt.setAttribute('data-ort', (doc.foliennummer.ort || 'ur'));
    alt.style.color = LW.farbe(doc, '@text', '#2C100E');
    if (alt.textContent !== t) alt.textContent = t;
  };
  /* Linkziel eines Objekts: 'https://…' | 'mailto:…' | '#blockId' | '@seitenId' | 'naechste' | 'vorherige' | 'erste' | 'letzte' */
  O.SPRUENGE = { naechste: 'Nächste Folie', vorherige: 'Vorherige Folie', erste: 'Erste Folie', letzte: 'Letzte Folie' };
  O.folgeLink = function (link, vonSeitenId) {
    link = String(link || ''); if (!link) return false;
    var d = E.gezeigtesDoc(), i = -1, ziel = null;
    d.seiten.forEach(function (s, n) { if (s.id === (vonSeitenId || LW.zustand.seitenId)) i = n; });
    if (link === 'naechste') ziel = d.seiten[Math.min(d.seiten.length - 1, i + 1)];
    else if (link === 'vorherige') ziel = d.seiten[Math.max(0, i - 1)];
    else if (link === 'erste') ziel = d.seiten[0];
    else if (link === 'letzte') ziel = d.seiten[d.seiten.length - 1];
    else if (link.charAt(0) === '@') { ziel = d.seiten.filter(function (s) { return s.id === link.slice(1); })[0]; if (!ziel) { ui.toast('Das Ziel gibt es nicht mehr.', 'hinweis'); return false; } }
    else if (link.charAt(0) === '#') return E.springeZu(link.slice(1));
    else { LW.melde('link-klick', { href: link }); return true; }
    return ziel ? E.zeige(ziel.id) : false;
  };
  function beiKlick(e) {
    var t = e.target.closest ? e.target : e.target.parentNode; if (!t || !t.closest) return;
    var obj = t.closest('.lw-rahmen[data-link]'); if (!obj) return;
    if (bearbeitbar() && !(e.metaKey || e.ctrlKey)) return;   // im Bearbeiten nur mit ⌘ oder Ctrl
    var sEl = obj.closest('.lw-seite');
    e.preventDefault(); O.folgeLink(obj.getAttribute('data-link'), sEl && sEl.getAttribute('data-seite'));
  }

  /* ---------- Befehle ---------- */
  function aktivMitWahl() { var g = O.grund(); if (g !== true) return g; return wahl.length ? true : 'Wähle zuerst ein Objekt: Klicke es an, oder drücke Esc in einem Textrahmen.'; }
  LW.befehl('objekt.waehlen', { titel: 'Rahmen wählen (verschieben, Grösse)', kuerzel: 'Esc', aktiv: O.grund, ausfuehren: function () {
    var a = E.auswahl(); if (!a || !a.rahmenId) { ui.toast('Setze zuerst die Schreibmarke in einen Rahmen oder klicke ein Objekt an.', 'hinweis'); return false; }
    var f = O.finde(a.rahmenId);
    if (!f || !O.beweglich(f.rahmen)) { ui.toast('Der Textbereich einer Dokumentseite folgt den Seitenrändern. Die Ränder stellst du rechts unter «Eigenschaften» ein.', 'hinweis'); return false; }
    E.syncAusDom(); return O.waehle([a.rahmenId]);
  } });
  LW.befehl('objekt.zeige', { titel: 'Objekt zeigen und wählen', versteckt: true, ausfuehren: function (id) {
    var f = O.finde(id); if (!f) { ui.toast('Das Objekt gibt es nicht mehr.', 'hinweis'); return false; }
    E.zeige(f.seite.id); return O.waehle([id]);
  } });
  LW.befehl('objekt.einrasten', { titel: 'Einrasten und Hilfslinien ein oder aus', ausfuehren: function () {
    var an = O.einrasten(!O.einrasten());
    ui.toast(an ? 'Einrasten ist an: Objekte rasten beim Ziehen an Kanten und Mitten ein. Mit gedrückter Alt-Taste ziehst du frei.' : 'Einrasten ist aus.', 'ok'); return an;
  } });
  LW.befehl('objekt.lage', { titel: 'Lage und Grösse', aktiv: aktivMitWahl, ausfuehren: lageDialog });
  LW.befehl('objekt.duplizieren', { titel: 'Objekt duplizieren', kuerzel: '⌘D', aktiv: aktivMitWahl, ausfuehren: O.duplizieren });
  LW.befehl('objekt.loeschen', { titel: 'Objekt löschen', aktiv: aktivMitWahl, ausfuehren: O.loeschen });
  [['vorn', 'Ganz nach vorn'], ['vor', 'Eine Ebene nach vorn'], ['zurueck', 'Eine Ebene nach hinten'], ['hinten', 'Ganz nach hinten']].forEach(function (x) {
    LW.befehl('objekt.' + x[0], { titel: x[1], aktiv: aktivMitWahl, ausfuehren: function () { return O.reihenfolge(x[0]); } });
  });
  LW.befehl('textrahmen.neu', { titel: 'Textrahmen einfügen', aktiv: O.grund, ausfuehren: function () {
    var d = LW.zustand.doc, b = Math.min(120, d.format.b - 40);
    var r = LW.neuerRahmen(0, 0, b, 30); delete r.x; delete r.y;
    return !!O.einfuegen(r, { titel: 'Textrahmen einfügen' });
  } });

  /* ---------- Anschluss ---------- */
  LW.an('start', function () {
    var b = document.getElementById('lw-seiten'); if (!b) return;
    b.addEventListener('mousedown', beiMausAb, true);
    b.addEventListener('keydown', beiTaste, true);
    b.addEventListener('contextmenu', beiKontext, true);
    b.addEventListener('click', beiKlick);
    b.addEventListener('dblclick', function (e) {
      var t = e.target.closest ? e.target : e.target.parentNode; if (!t || !t.closest || !bearbeitbar()) return;
      var kasten = t.closest('.lw-griff-kasten'), obj = t.closest('.lw-rahmen.lw-objekt:not(.lw-master)');
      var id = kasten ? kasten.getAttribute('data-objekt') : obj ? obj.getAttribute('data-rahmen') : null;
      if (id) { e.preventDefault(); oeffne(id); }
    });
    /* Esc in einem beweglichen Textrahmen wählt den Rahmen (wie in PowerPoint) */
    E.taste(function (e, a) {
      if (e.key !== 'Escape' || e.defaultPrevented || ui.dialogOffen()) return false;
      var f = a && a.rahmenId ? O.finde(a.rahmenId) : null;
      if (!f || !O.beweglich(f.rahmen)) return false;
      e.preventDefault(); E.syncAusDom(); O.waehle([a.rahmenId]); return true;
    });
  });
  LW.an('doc-geaendert', function () {
    var a = document.activeElement, hatte = !!(a && a.classList && a.classList.contains('lw-griff-kasten'));
    zeichneGriffe(hatte); zeichneAnfasser();
  });
  LW.an('fokus-verloren', function () {
    if (!wahl.length) {
      /* Kein Objekt gewählt: Der Dialog kam aus dem Text, und der Textrahmen wurde inzwischen neu gezeichnet (z. B. «Prüfsprache» ändert den Absatz).
         Die Schreibmarke steht noch im neuen Rahmen: Dorthin geht der Fokus zurück, statt verloren zu gehen. */
      var akt = document.activeElement, sel = window.getSelection && window.getSelection(), n = sel && sel.rangeCount ? sel.anchorNode : null;
      if (akt && akt !== document.body) return;
      var ziel = n ? (n.nodeType === 1 ? n : n.parentNode) : null, r = ziel && ziel.closest ? ziel.closest('#lw-seiten .lw-rahmen[contenteditable]') : null;
      if (r) { try { r.focus({ preventScroll: true }); } catch (e) { /* egal */ } }
      return;
    }
    var k = document.querySelector('#lw-seiten .lw-griff-kasten'); if (k) k.focus({ preventScroll: true });
  });
  LW.an('doc-geladen', function () { wahl = []; wahlSeite = null; });
  LW.an('modus', function () { wahl = []; wahlSeite = null; raeumeGriffe(); });
  var anfTimer = null;
  LW.an('auswahl', function () { clearTimeout(anfTimer); anfTimer = setTimeout(zeichneAnfasser, 60); });
})();
