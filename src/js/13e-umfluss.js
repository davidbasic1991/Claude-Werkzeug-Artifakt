/* == 13e-umfluss.js: Textumfluss um Objekte (K-07a Rechnen und Anzeige, K-07b Bedienung) ==
   Daten (alle optional; fehlen sie, ist alles wie bisher, das Dokument bleibt v2):
   - rahmen.umfluss = 'rechteck' | 'oben-unten' am Objekt (fehlt = Text läuft darunter durch, wie heute);
     'rechteck' = Text fliesst um das umgebende Rechteck (bei Drehung die Hülle), 'oben-unten' = Text nur über und unter dem Objekt.
     Liegt das Objekt mitten im Text, steht der Text nur auf der grösseren Seite (CSS fliesst nicht beidseitig, Entscheid K-07).
   - rahmen.umflussAbstand = Abstand zum Text in mm (fehlt = 3).
   - rahmen.umflussIgnorieren = true am Textrahmen: dieser Text weicht keinem Objekt aus.
   Wirkung (Bauplan, recherche.md:351): auf Text derselben Ebene und darunter; ohne Ebenen: auf Textrahmen, die in seite.rahmen VOR dem Objekt stehen.
   Anzeige: Vorne im Textrahmen stehen unsichtbare, nicht beschreibbare Platzhalter (Klasse lw-umfluss): je Hindernis ein Abstandhalter
   (Breite 0, Höhe = Weg zur Oberkante) und das Hindernis selbst (float links/rechts, oder über die ganze Breite). Der Browser macht daraus den Umfluss.
   Sie sind nie Teil des Modells: 10-editor.js (ordneRahmen, leseRahmen) überspringt sie; 10d-fluss.js misst mit ihnen (messkopie).
   Gerechnet wird in mm im Inhaltsfeld des Textrahmens (ohne Rand und Innenabstand). == */
(function () {
  'use strict';
  var LW = window.LW, U = LW.umfluss = {};
  var ART = { 'rechteck': 'Quadrat', 'oben-unten': 'Oben und unten' };   // ENTWURF Wörter (Word: Quadrat, Oben und unten)
  var ABSTAND = 3, ABSTAENDE = [0, 2, 3, 5, 10];
  U.arten = ART;

  /* ---------- Reine Rechenfunktionen (ohne DOM, getestet in test-umfluss.js) ---------- */
  function huelle(r) {   // achsenparalleles Rechteck um das (vielleicht gedrehte) Objekt, wie huelle in 13-objekte.js
    var w = (+r.drehung || 0) * Math.PI / 180;
    if (!w) return { x: +r.x, y: +r.y, b: +r.b, h: +r.h };
    var c = Math.abs(Math.cos(w)), s = Math.abs(Math.sin(w)), b = r.b * c + r.h * s, h = r.b * s + r.h * c;
    return { x: r.x + r.b / 2 - b / 2, y: r.y + r.h / 2 - h / 2, b: b, h: h };
  }
  U.huelle = huelle;
  U.abstand = function (r) { var a = r && r.umflussAbstand; return a != null && isFinite(+a) ? Math.max(0, Math.min(50, +a)) : ABSTAND; };
  U.art = function (r) { return r && (r.umfluss === 'rechteck' || r.umfluss === 'oben-unten') ? r.umfluss : null; };

  /* Rahmen, die dem Textrahmen t auf dieser Seite im Weg stehen: [{ id, art, x, y, b, h }] in mm, Rahmenkoordinaten von t (Rand von t = 0), Abstand schon eingerechnet */
  U.hindernisse = function (doc, seite, t) {
    var aus = [];
    if (!doc || !seite || !t || t.umflussIgnorieren || +t.drehung) return aus;
    var folge = LW.ebenen ? LW.ebenen.zeichenfolge(doc, seite) : (seite.rahmen || []), ti = folge.indexOf(t);
    if (ti < 0) return aus;
    for (var i = ti + 1; i < folge.length; i++) {
      var r = folge[i], art = U.art(r);
      if (!art || r === t || r.verborgen) continue;
      if (LW.ebenen && LW.ebenen.sichtbar && !LW.ebenen.sichtbar(doc, r)) continue;
      var h = huelle(r), a = U.abstand(r);
      if (!isFinite(h.x + h.y + h.b + h.h) || h.b <= 0 || h.h <= 0) continue;
      var x = h.x - a - t.x, y = h.y - a - t.y, b = h.b + 2 * a, hh = h.h + 2 * a;
      if (x >= t.b || y >= t.h || x + b <= 0 || y + hh <= 0) continue;   // trifft den Textrahmen nicht
      aus.push({ id: r.id, art: art, x: x, y: y, b: b, h: hh });
    }
    return aus;
  };

  /* Aus Hindernissen (mm, relativ zum Inhaltsfeld) die Platzhalter: [{ art: 'halter'|'hindernis', seite: 'l'|'r'|'b', b, h }] in Quellreihenfolge.
     feld = { b, h } = Inhaltsfeld. Reihenfolge nach Oberkante; ein Float darf nie höher stehen als ein früherer, darum rechnet der Abstandhalter
     mit der tatsächlichen Oberkante (letzteOben) und dem Ende der eigenen Seite (unten.l / unten.r). */
  U.platzhalter = function (hind, feld) {
    var B = feld.b, H = feld.h, liste = [];
    (hind || []).forEach(function (o) {
      var x0 = Math.max(0, o.x), y0 = Math.max(0, o.y), x1 = Math.min(B, o.x + o.b), y1 = Math.min(H, o.y + o.h);
      if (x1 - x0 <= 0.01 || y1 - y0 <= 0.01) return;
      var seite, breite;
      if (o.art === 'oben-unten') { seite = 'b'; breite = B; }
      else if (B - x1 >= x0) { seite = 'l'; breite = x1; }   // rechts ist mehr Platz: Hindernis links, Text rechts
      else { seite = 'r'; breite = B - x0; }
      liste.push({ seite: seite, breite: breite, y0: y0, y1: y1 });
    });
    liste.sort(function (a, b) { return a.y0 - b.y0; });
    var unten = { l: 0, r: 0 }, letzteOben = 0, aus = [];
    liste.forEach(function (o) {
      var kette = o.seite === 'b' ? Math.max(unten.l, unten.r) : unten[o.seite];
      var halterOben = Math.max(letzteOben, kette), oben = Math.max(o.y0, halterOben), hoehe = o.y1 - oben;
      if (hoehe <= 0.01) return;
      if (oben - halterOben > 0.01) aus.push({ art: 'halter', seite: o.seite, b: 0, h: oben - halterOben });
      aus.push({ art: 'hindernis', seite: o.seite, b: o.breite, h: hoehe });
      letzteOben = oben;
      if (o.seite === 'b') { unten.l = unten.r = oben + hoehe; } else unten[o.seite] = oben + hoehe;
    });
    return aus;
  };

  /* ---------- Anzeige (nur im Browser) ---------- */
  var MM = 25.4 / 96;
  function mmVon(px) { return (parseFloat(px) || 0) * MM; }
  function el(p) {
    var e = document.createElement('div');
    e.className = 'lw-umfluss'; e.setAttribute('contenteditable', 'false'); e.setAttribute('aria-hidden', 'true');
    e.setAttribute('data-umfluss', p.art);
    var s = e.style;
    s.float = p.seite === 'r' ? 'right' : 'left';
    s.clear = p.seite === 'b' ? 'both' : p.seite === 'r' ? 'right' : 'left';
    s.width = p.b.toFixed(3) + 'mm'; s.height = p.h.toFixed(3) + 'mm';
    return e;
  }
  /* Platzhalter für einen angehängten Textrahmen; leere Liste = keine nötig */
  function baue(rEl, rahmen, seite, doc) {
    if (!rEl || !rEl.isConnected || !rahmen || rahmen.typ !== 'text') return [];
    var hind = U.hindernisse(doc, seite, rahmen);
    if (!hind.length) return [];
    var cs = getComputedStyle(rEl);
    if (/flex/.test(cs.display)) return [];   // «Text unten/mittig» (rahmen.stil.vertikal) macht den Rahmen zum Flex-Behälter: dort gibt es keine Floats
    var ol = mmVon(cs.borderLeftWidth) + mmVon(cs.paddingLeft), ot = mmVon(cs.borderTopWidth) + mmVon(cs.paddingTop);
    var fb = rahmen.b - ol - mmVon(cs.borderRightWidth) - mmVon(cs.paddingRight), fh = rahmen.h - ot - mmVon(cs.borderBottomWidth) - mmVon(cs.paddingBottom);
    var rel = hind.map(function (o) { return { art: o.art, x: o.x - ol, y: o.y - ot, b: o.b, h: o.h }; });
    return U.platzhalter(rel, { b: fb, h: fh }).map(function (p) { return el(p); });
  }
  function ctxVon(rEl) {
    var doc = LW.editor && LW.editor.gezeigtesDoc ? LW.editor.gezeigtesDoc() : LW.zustand.doc, sEl = rEl.closest && rEl.closest('.lw-seite');
    if (!doc || !sEl) return null;
    var sid = sEl.getAttribute('data-seite'), rid = rEl.getAttribute('data-rahmen'), seite = null, rahmen = null;
    (doc.seiten || []).forEach(function (s) { if (s.id === sid) seite = s; });
    if (!seite) return null;
    (seite.rahmen || []).forEach(function (r) { if (r.id === rid) rahmen = r; });
    return rahmen ? { doc: doc, seite: seite, rahmen: rahmen } : null;
  }
  function entferne(rEl) { Array.prototype.forEach.call(rEl.querySelectorAll(':scope > .lw-umfluss'), function (k) { k.remove(); }); }
  function setzeJetzt(rEl, rahmen, seite, doc) {
    entferne(rEl);
    var neu = baue(rEl, rahmen, seite, doc);
    for (var i = neu.length - 1; i >= 0; i--) rEl.insertBefore(neu[i], rEl.firstChild);
    var fs = rEl.querySelector(':scope > .lw-fortsetzung');   // Fortsetzung (K-04b) steht direkt hinter den Platzhaltern
    if (fs && neu.length) rEl.insertBefore(fs, neu[neu.length - 1].nextSibling);
  }
  var wartend = [];
  function leere() {
    var l = wartend; wartend = [];
    l.forEach(function (w) { if (w.rEl.isConnected) { try { setzeJetzt(w.rEl, w.rahmen, w.seite, w.doc); } catch (e) { console.error('LW Umfluss', e); } } });
  }
  /* Haken von 10-editor.js (rendereSeite), nachdem der Textrahmen gezeichnet ist. Der Rahmen hängt dann noch nicht im Dokument
     (Randbreite und Innenabstand sind erst dort lesbar): darum erst kurz danach. */
  U.setze = function (rEl, rahmen, seite, doc) {
    if (!rEl || !rahmen || rahmen.typ !== 'text') return;
    if (!U.hindernisse(doc, seite, rahmen).length) return;   // Regelfall: nichts zu tun, nichts im DOM
    if (rEl.isConnected) { setzeJetzt(rEl, rahmen, seite, doc); return; }
    wartend.push({ rEl: rEl, rahmen: rahmen, seite: seite, doc: doc });
    if (wartend.length === 1) Promise.resolve().then(leere);
  };
  /* 10d-fluss.js (messe): dieselben Platzhalter in die unsichtbare Messkopie c des Rahmens rEl */
  U.messkopie = function (c, rEl) {
    var x = ctxVon(rEl);
    if (!x) return;
    var neu = baue(rEl, x.rahmen, x.seite, x.doc);
    for (var i = neu.length - 1; i >= 0; i--) c.insertBefore(neu[i], c.firstChild);
  };
  /* Einfügestelle für Fortsetzungen und erste Blöcke: hinter den Platzhaltern */
  U.hinter = function (rEl) {
    var k = rEl.firstChild;
    while (k && k.nodeType === 1 && k.classList.contains('lw-umfluss')) k = k.nextSibling;
    return k;
  };
  /* Platzhalter sind nie Text: Rückschritt am Textanfang darf sie nicht löschen; sonst fehlende wieder herstellen */
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Backspace') return;
      var s = window.getSelection(); if (!s.rangeCount || !s.isCollapsed) return;
      var an = s.anchorNode, p = an && (an.nodeType === 3 ? an.parentElement : an), rEl = p && p.closest && p.closest('.lw-rahmen');
      if (!rEl || !rEl.querySelector(':scope > .lw-umfluss')) return;
      var b = p.closest('.lw-rahmen > *'); if (!b || b.classList.contains('lw-umfluss')) return;
      var vor = b.previousSibling; while (vor && vor.nodeType === 3 && !vor.nodeValue.trim()) vor = vor.previousSibling;
      if (!vor || !vor.classList || !vor.classList.contains('lw-umfluss')) return;
      var r = document.createRange(); r.selectNodeContents(b); r.setEnd(s.anchorNode, s.anchorOffset);
      if (r.toString().length === 0) e.preventDefault();
    }, true);
  }

  /* ---------- K-07b: Bedienung ---------- */
  var O = function () { return LW.objekte; };
  function grund() {
    var o = O(); if (!o) return 'Noch nicht vorhanden.';
    var g = o.grund(); if (g !== true) return g;
    return o.gewaehlteRahmen().length ? true : 'Wähle zuerst ein Objekt.';
  }
  function setzeArt(art, titel) {
    var o = O(), g = grund(); if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; }
    if (o.sperreMeldet(o.gewaehlteRahmen(), 'geändert')) return false;
    LW.editor.syncAusDom();
    return o.aendere(titel, function (liste) {
      liste.forEach(function (r) { if (art) r.umfluss = art; else delete r.umfluss; });
    }) !== false;
  }
  U.setzeArt = setzeArt;
  U.setzeAbstand = function (mm) {
    var o = O(), g = grund(); if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; }
    if (o.sperreMeldet(o.gewaehlteRahmen(), 'geändert')) return false;
    mm = Math.max(0, Math.min(50, +mm));
    if (!isFinite(mm)) return false;
    LW.editor.syncAusDom();
    return o.aendere('Abstand zum Text', function (liste) {
      liste.forEach(function (r) { if (mm === ABSTAND) delete r.umflussAbstand; else r.umflussAbstand = mm; });
    }) !== false;
  };
  U.ignorieren = function (an) {
    var o = O(), g = grund(); if (g !== true) { LW.ui.toast(g, 'hinweis'); return false; }
    var texte = o.gewaehlteRahmen().filter(function (r) { return r.typ === 'text'; });
    if (!texte.length) { LW.ui.toast('Das gilt für Textrahmen: Wähle einen Textrahmen.', 'hinweis'); return false; }
    if (o.sperreMeldet(texte, 'geändert')) return false;
    if (an === undefined) an = !texte.every(function (r) { return r.umflussIgnorieren; });
    LW.editor.syncAusDom();
    return o.aendere(an ? 'Umfluss ignorieren' : 'Umfluss beachten', function (liste) {
      liste.forEach(function (r) { if (r.typ !== 'text') return; if (an) r.umflussIgnorieren = true; else delete r.umflussIgnorieren; });
    }) !== false;
  };
  function gewaehlt() { return O() ? O().gewaehlteRahmen() : []; }
  function gemeinsam(fn) { var l = gewaehlt(); if (!l.length) return null; var w = fn(l[0]); return l.every(function (r) { return fn(r) === w; }) ? w : null; }
  U.stand = function () {
    return { art: gemeinsam(function (r) { return U.art(r) || 'keiner'; }), abstand: gemeinsam(function (r) { return U.abstand(r); }),
      ignorieren: gewaehlt().some(function (r) { return r.typ === 'text'; }) ? gewaehlt().filter(function (r) { return r.typ === 'text'; }).every(function (r) { return !!r.umflussIgnorieren; }) : null };
  };
  LW.befehl('umfluss.keiner', { titel: 'Kein Umfluss (Text läuft darunter durch)', aktiv: grund, ausfuehren: function () { return setzeArt(null, 'Kein Umfluss'); } });
  LW.befehl('umfluss.rechteck', { titel: 'Umfluss: Quadrat', aktiv: grund, ausfuehren: function () { return setzeArt('rechteck', 'Umfluss: Quadrat'); } });
  LW.befehl('umfluss.oben-unten', { titel: 'Umfluss: Oben und unten', aktiv: grund, ausfuehren: function () { return setzeArt('oben-unten', 'Umfluss: Oben und unten'); } });
  LW.befehl('umfluss.abstand', { titel: 'Abstand zum Text', aktiv: grund, ausfuehren: function (mm) { return U.setzeAbstand(mm); } });
  LW.befehl('umfluss.ignorieren', { titel: 'Text umfliessen ignorieren', aktiv: function () {
    var g = grund(); if (g !== true) return g;
    return gewaehlt().some(function (r) { return r.typ === 'text'; }) ? true : 'Das gilt für Textrahmen.';
  }, ausfuehren: function () { return U.ignorieren(); } });
  LW.befehl('umfluss.zeigen', { titel: 'Textumbruch', aktiv: grund, ausfuehren: function () { return true; } });

  /* Menüeinträge (Band und Rechtsklick) */
  U.eintraege = function (anBand) {
    var st = U.stand(), bild = gewaehlt().length === 1 && gewaehlt()[0].typ === 'bild' && LW.befehle['bild.einsetzen'];
    function e(befehl, arg, text, an) {
      var a = LW.befehlAktiv(befehl);
      return { text: text, gewaehlt: an, gesperrt: a === true ? null : (typeof a === 'string' && a ? a : 'Das geht gerade nicht.'), aktion: function () { LW.fuehreAus(befehl, arg); } };
    }
    var l = [];
    if (bild) l.push({ text: 'Mit Text in Zeile', gewaehlt: false, aktion: function () { LW.fuehreAus('bild.einsetzen'); } });
    l.push(e('umfluss.rechteck', undefined, 'Quadrat', st.art === 'rechteck'));
    l.push(e('umfluss.oben-unten', undefined, 'Oben und unten', st.art === 'oben-unten'));
    l.push(e('umfluss.keiner', undefined, 'Kein Umfluss', st.art === 'keiner'));
    l.push('trenner');
    ABSTAENDE.forEach(function (mm) { l.push(e('umfluss.abstand', mm, 'Abstand ' + mm + ' mm' + (mm === ABSTAND ? ' (Standard)' : ''), st.abstand === mm)); });
    if (st.ignorieren !== null) { l.push('trenner'); l.push(e('umfluss.ignorieren', undefined, 'Text umfliessen ignorieren', st.ignorieren)); }
    return l;
  };
  if (LW.objekte && LW.objekte.kontext) LW.objekte.kontext(function (liste) {
    if (!liste.length) return [];
    return U.eintraege().filter(function (x) { return x !== 'trenner' && /^(Quadrat|Oben und unten|Kein Umfluss)$/.test(x.text); })
      .map(function (x) { x.text = 'Textumbruch: ' + x.text; return x; });
  });
})();
