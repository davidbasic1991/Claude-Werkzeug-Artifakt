/* == 51-kopffuss.js: Kopf- und Fusszeile mit Seitenzahl (W22). Besitzer: Paket A (Etappe 3) ==
   Gezeichnet und gerechnet wird im Kern (07-dossier.js, doc.kopfzeile / doc.fusszeile). Hier: Dialog, Befehl, Doppelklick, Hinweise.
   K-13b: je Abschnitt (Auswahl «Abschnitt n», «Wie vorheriger Abschnitt»), «Erste Seite anders», «Gerade und ungerade Seiten anders».
   Nicht drin (bewusst): Foliennummern für Präsentationen (später). */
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
  function einzeilig(t) { return String(t || '').replace(/[\r\n]+/g, ' '); }
  function drei(z) { z = z || {}; return { links: String(z.links || ''), mitte: String(z.mitte || ''), rechts: String(z.rechts || '') }; }
  /* Volle Form für den Dialog: Zeile, erste Seite, gerade Seiten (immer alle Felder) */
  function zeileKopie(z) {
    z = z || {};
    var k = drei(z); k.ersteAnders = !!z.ersteAnders; k.erste = drei(z.erste); k.geradeAnders = !!z.geradeAnders; k.gerade = drei(z.gerade);
    return k;
  }
  /* Wie gespeichert wird: Form wie bisher; erste nur mit Schalter und Text, gerade nur mit Schalter */
  function zeileSpeichern(k) {
    var o = drei(k); o.ersteAnders = !!k.ersteAnders;
    if (k.ersteAnders && (k.erste.links || k.erste.mitte || k.erste.rechts)) o.erste = drei(k.erste);   // ohne Text: wie bisher, auf der ersten Seite steht nichts
    if (k.geradeAnders) { o.geradeAnders = true; o.gerade = drei(k.gerade); }
    return o;
  }

  /* ================= Gestaltung (Dossier-Bau A, kf) =================
     Zusatzdaten am Dokument (alles optional; fehlt doc.kopffuss, bleibt alles wie bisher):
       doc.kopffuss = { vorlage: 'id',
         zahl: { format: 'arabisch'|'roemisch'|'ROEMISCH'|'buchstabe'|'BUCHSTABE', darst: 'zahl'|'seite'|'von'|'kreis'|'kasten'|'rand'|'pille',
                 farbe: '#RRGGBB', text: '#RRGGBB', groesse: pt, fett: bool, kursiv: bool,
                 abschnitt: { '0': { format, start }, '1': { … } } },          Startnummer und Format je Abschnitt (Nummer wie in LW.abschnitte)
         deko: { kopf: Deko, fuss: Deko },                                      Deko = { grund, farbe, groesse, akzent, akzent2, linie: { farbe, breite }, hoehe, zeilen, band, mittig }
         reiter: {…} (51b-randreiter.js) }
     Die Felder links/mitte/rechts bleiben gewöhnlicher Text mit Platzhaltern. Der Kern (07-dossier.js) rechnet {seite} {seiten} {titel} {kapitel} {datum};
     hier werden D.kopfFuss, D.schmuecke und D.stand ergänzt (Zählformat, Startnummer, Darstellung, {ls} {weiter} {weiterseite} {punkte},
     Auszeichnung **fett**, {br} {chip:Text} {marke:Titel|Zeile 2} {kapsel:Titel|Zeile 2} {logo}). Ohne Zusatz bleibt die Ausgabe des Kerns unverändert. */
  var FORMATE = [['arabisch', '1, 2, 3'], ['roemisch', 'i, ii, iii'], ['ROEMISCH', 'I, II, III'], ['buchstabe', 'a, b, c'], ['BUCHSTABE', 'A, B, C']];
  var DARST = [['zahl', '12'], ['seite', 'Seite 12'], ['von', '12 / 40'], ['kreis', 'Zahl im Kreis'], ['kasten', 'Zahl im Kasten'], ['rand', 'Zahl auf Farbfläche am Rand'], ['pille', 'Zahl in Pille']];
  var GRAFISCH = { kreis: 1, kasten: 1, rand: 1, pille: 1 };
  var RN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  function formatZahl(n, fmt) {
    n = Math.floor(+n);
    if (!(n >= 1)) return String(isFinite(n) ? n : 0);
    if (fmt === 'roemisch' || fmt === 'ROEMISCH') {
      if (n > 3999) return String(n);
      var s = '', r = n; RN.forEach(function (p) { while (r >= p[0]) { s += p[1]; r -= p[0]; } });
      return fmt === 'roemisch' ? s.toLowerCase() : s;
    }
    if (fmt === 'buchstabe' || fmt === 'BUCHSTABE') {
      var b = '', m = n; while (m > 0) { m--; b = String.fromCharCode(97 + m % 26) + b; m = Math.floor(m / 26); }
      return fmt === 'buchstabe' ? b : b.toUpperCase();
    }
    return String(n);
  }
  function hexOk(h) { return typeof h === 'string' && /^#[0-9a-fA-F]{6}$/.test(h) ? h : null; }
  function zahlIn(v, a, b) { v = +v; return isFinite(v) && v >= a && v <= b ? v : null; }
  function einst(doc) { var k = doc && doc.kopffuss; return k && typeof k === 'object' ? k : null; }
  function zahlEinst(doc) { var k = einst(doc); return k && k.zahl && typeof k.zahl === 'object' ? k.zahl : {}; }
  function dekoVon(doc, t) { var k = einst(doc), d = k && k.deko && k.deko[t]; return d && typeof d === 'object' ? d : null; }
  function abEinst(z, ab) {
    var a = z.abschnitt && typeof z.abschnitt === 'object' && z.abschnitt[ab] && typeof z.abschnitt[ab] === 'object' ? z.abschnitt[ab] : {};
    var f = a.format || z.format, st = Math.floor(+a.start);
    return { format: FORMATE.some(function (x) { return x[0] === f; }) ? f : 'arabisch', start: st >= 1 && st <= 9999 ? st : 1 };
  }
  var SONDER = /\{(?:ls|weiter|weiterseite|punkte|br|logo)\}|\{(?:chip|marke|kapsel):|\*\*/;
  function datumHeute() { var d = new Date(); return d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear(); }
  function saub(t) { return String(t == null ? '' : t).replace(/[{}\u0001]/g, ''); }
  function kapitelStand(ix, si) {
    var ab = ix.ab[si] || 0, l = ix.ueberschriften.filter(function (u) { return u.ebene === 1 && (u.ab || 0) === ab; }), cur = -1;
    l.forEach(function (u, i) { if (u.si <= si) cur = i; });
    return { liste: l, cur: cur, ab: ab };
  }
  function seitenWert(doc, si, ix) {
    var z = zahlEinst(doc), ab = ix.ab[si] || 0, e = abEinst(z, ab), nr = (ix.nr[si] || si + 1) + e.start - 1, ges = (ix.anzahl[si] || doc.seiten.length) + e.start - 1;
    return { nr: nr, text: formatZahl(nr, e.format), gesamt: formatZahl(ges, e.format), format: e.format, start: e.start, ab: ab };
  }
  function darstText(z, w) { var d = z.darst; return d === 'seite' ? 'Seite ' + w.text : d === 'von' ? w.text + ' / ' + w.gesamt : w.text; }
  /* Platzhalter ersetzen. rich = true: {seite} bleibt als Marke \u0001 (die Zahl wird dann als Knoten gebaut), sonst Text nach Darstellung */
  function ersetzeKF(doc, t, si, ix, rich) {
    var w = seitenWert(doc, si, ix), z = zahlEinst(doc), ks = null, weiter = null;
    function wl() {
      if (ks) return;
      ks = kapitelStand(ix, si); weiter = ks.liste[ks.cur + 1] || null;
    }
    return String(t || '').replace(/\{seite\}/g, rich ? '\u0001' : darstText(z, w)).replace(/\{seiten\}/g, w.gesamt)
      .replace(/\{titel\}/g, saub(doc.titel)).replace(/\{kapitel\}/g, saub(ix.kapitel[si])).replace(/\{datum\}/g, datumHeute())
      .replace(/\{ls\}/g, saub(doc.lernsituation))
      .replace(/\{weiterseite\}/g, function () { wl(); return weiter ? formatZahl(weiter.seite + w.start - 1, w.format) : ''; })
      .replace(/\{weiter\}/g, function () { wl(); return weiter ? saub(weiter.text) : ''; });
  }
  function plain(s) {
    return String(s).replace(/\u0001/g, '').replace(/\{br\}/g, ' ').replace(/\{(?:punkte|logo)\}/g, '').replace(/\{(?:chip|marke|kapsel):([^{}]*)\}/g, function (m, x) { return x.split('|').join(' '); })
      .replace(/\*\*(.+?)\*\*/g, '$1').replace(/ {2,}/g, ' ').replace(/^ +| +$/g, '');
  }
  function brauchtMein(doc, roh) {
    if (!roh) return false;
    var k = einst(doc);
    if (k && ((k.zahl && Object.keys(k.zahl).length) || (k.deko && Object.keys(k.deko).length))) return true;
    return SONDER.test([roh.links, roh.mitte, roh.rechts].join('\n'));
  }
  /* --- D.kopfFuss: Texte nach Format, Startnummer, Darstellung --- */
  if (D && D.kopfFuss && !D.kopfFuss.lwKF) {
    var kopfFussKern = D.kopfFuss;
    D.kopfFuss = function (doc, si) {
      var r = kopfFussKern.apply(this, arguments);
      try {
        if (!doc || doc.art !== 'dokument' || !r) return r;
        var ix = null;
        [['kopf', 'rohKopf'], ['fuss', 'rohFuss']].forEach(function (p) {
          var roh = r[p[1]];
          if (!r[p[0]] || !brauchtMein(doc, roh)) return;
          ix = ix || D.index(doc);
          var o = {}; ['links', 'mitte', 'rechts'].forEach(function (k) { o[k] = plain(ersetzeKF(doc, roh[k], si, ix, false)); });
          r[p[0]] = o;
        });
      } catch (e) { console.error('LW Kopf/Fuss', e); }
      return r;
    };
    D.kopfFuss.lwKF = true;
  }
  if (D && D.stand && !D.stand.lwKF) {   // eine Änderung der Zusatzdaten schmückt alle Seiten neu
    var standKern = D.stand;
    D.stand = function (doc) { var s = standKern.apply(this, arguments); return s === null ? null : s + JSON.stringify((doc && doc.kopffuss) || null) + (doc && doc.lernsituation || ''); };
    D.stand.lwKF = true;
  }

  /* --- Rich-Text einer Zelle bauen --- */
  var SVG = 'http://www.w3.org/2000/svg';
  function svgIcon(art, gr) {
    var s = document.createElementNS(SVG, 'svg'); s.setAttribute('viewBox', '0 0 20 20'); s.setAttribute('width', gr || 16); s.setAttribute('height', gr || 16); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'lw-kf-ico');
    function p(tag, a) { var n = document.createElementNS(SVG, tag); Object.keys(a).forEach(function (k) { n.setAttribute(k, a[k]); }); s.appendChild(n); }
    if (art === 'logo') { p('rect', { x: 1, y: 1, width: 18, height: 18, rx: 3, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }); p('path', { d: 'M5 14l4-8 3 5 3-3', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }); }
    else p('path', { d: 'M3 4h6a2 2 0 012 2v10a2 2 0 00-2-2H3zM17 4h-6a2 2 0 00-2 2v10a2 2 0 012-2h6z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round' });
    return s;
  }
  function tx(tag, klasse, text) { var e = document.createElement(tag); if (klasse) e.className = klasse; if (text != null) e.textContent = text; return e; }
  function zahlKnoten(doc, w, feld, rd) {
    var z = zahlEinst(doc), d = DARST.some(function (x) { return x[0] === z.darst; }) ? z.darst : 'zahl', s = tx('span', 'lw-kf-z lw-kf-z--' + d, darstText({ darst: d }, w));
    var f = hexOk(z.farbe), t = hexOk(z.text), g = zahlIn(z.groesse, 5, 40);
    if (GRAFISCH[d]) { s.style.background = f || '#A4502C'; s.style.color = t || '#FFFFFF'; } else if (f) s.style.color = f;
    if (g) s.style.fontSize = g + 'pt';
    if (z.fett === true) s.style.fontWeight = '700';
    if (z.kursiv === true) { s.style.fontStyle = 'italic'; s.style.letterSpacing = '.06em'; }
    if (d === 'rand' && rd) { if (feld === 'rechts') s.style.marginRight = -rd.r + 'mm'; else if (feld === 'links') s.style.marginLeft = -rd.l + 'mm'; }
    return s;
  }
  /* Füllt eine Zelle (span) mit dem Inhalt der Rohzeile roh (Text mit Platzhaltern). feld: 'links' | 'mitte' | 'rechts'. Gibt true zurück, wenn etwas Grafisches drin ist. */
  function fuelleZelle(zelle, doc, si, roh, feld, rd) {
    var ix = D.index(doc), s = ersetzeKF(doc, roh, si, ix, true), w = seitenWert(doc, si, ix), ks = kapitelStand(ix, si), grafisch = false, pos = 0, m, re = /\*\*(.+?)\*\*|\{(chip|marke|kapsel):([^{}]*)\}|\{(punkte|br|logo)\}|\u0001/g;
    zelle.textContent = '';
    function text(t) { if (t) zelle.appendChild(document.createTextNode(t)); }
    while ((m = re.exec(s))) {
      text(s.slice(pos, m.index)); pos = re.lastIndex;
      if (m[1] != null) zelle.appendChild(tx('b', null, m[1]));
      else if (m[2]) {
        var a = m[3].split('|'); grafisch = true;
        if (m[2] === 'chip') zelle.appendChild(tx('span', 'lw-kf-chip', a.join(' ')));
        else if (m[2] === 'marke') { var mk = tx('span', 'lw-kf-marke'); mk.appendChild(tx('b', null, a[0])); if (a[1]) mk.appendChild(tx('small', null, a[1])); zelle.appendChild(mk); }
        else { var kp = tx('span', 'lw-kf-kapsel'), ti = tx('span'); kp.appendChild(svgIcon('buch', 16)); ti.appendChild(tx('b', null, a[0])); if (a[1]) { ti.appendChild(document.createElement('br')); ti.appendChild(tx('small', null, a[1])); } kp.appendChild(ti); zelle.appendChild(kp); }
      } else if (m[4] === 'br') zelle.appendChild(document.createElement('br'));
      else if (m[4] === 'logo') zelle.appendChild(svgIcon('logo', 14));
      else if (m[4] === 'punkte') {
        grafisch = true; var pk = tx('span', 'lw-kf-punkte');
        ks.liste.forEach(function (u, i) { pk.appendChild(tx('i', i < ks.cur ? 'd' : i === ks.cur ? 'on' : '')); });
        zelle.appendChild(pk);
      } else { var zk = zahlKnoten(doc, w, feld, rd); if (GRAFISCH[zk.className.split('--')[1]]) grafisch = true; zelle.appendChild(zk); }
    }
    text(s.slice(pos));
    return grafisch;
  }
  /* Zeile (div) gestalten: Farben, Linie, Band, Höhe. rd/pf nur auf der Seite (mm), nicht in der Vorschau. */
  function dekoAuf(e, teil, doc, rd, pf) {
    var d = dekoVon(doc, teil); if (!d) return;
    var g = hexOk(d.grund), f = hexOk(d.farbe), gs = zahlIn(d.groesse, 5, 40), ak = hexOk(d.akzent), ak2 = hexOk(d.akzent2), l = d.linie && typeof d.linie === 'object' ? d.linie : null;
    if (g) e.style.background = g;
    if (f) e.style.color = f;
    if (gs) e.style.fontSize = rd ? gs + 'pt' : (gs / 9).toFixed(2) + 'em';   // auf der Seite in pt, in Vorschau und Galerie im Verhältnis zur dortigen Schrift
    if (ak) e.style.setProperty('--kf-ak', ak);
    if (ak2) e.style.setProperty('--kf-ak2', ak2);
    if (d.mittig === true) e.style.alignItems = 'center';
    if (l && hexOk(l.farbe)) { var lb = zahlIn(l.breite, 0.1, 6) || 0.75; e.style[teil === 'kopf' ? 'borderBottom' : 'borderTop'] = lb + 'pt solid ' + l.farbe; if (rd) e.style[teil === 'kopf' ? 'paddingBottom' : 'paddingTop'] = '1mm'; }
    if (rd && pf) {
      var h = zahlIn(d.hoehe, 5, 40), n = zahlIn(d.zeilen, 1, 4) || 1;
      if (h) {
        var alt = parseFloat(e.style.top) || 0;
        e.style.height = h + 'mm'; e.style.lineHeight = (h / n) + 'mm';
        e.style.top = (teil === 'kopf' ? Math.max(1, alt - (h - 5)) : Math.min(alt, pf.h - h - 2)) + 'mm';
      }
      if (d.band === true) { e.style.left = '0'; e.style.width = pf.b + 'mm'; e.style.paddingLeft = rd.l + 'mm'; e.style.paddingRight = rd.r + 'mm'; }
    }
    e.classList.add('lw-kf-deko');
  }
  function gestalte(sEl, seite, opt) {
    opt = opt || {};
    var doc = opt.doc || LW.zustand.doc; if (!doc || doc.art !== 'dokument' || !sEl) return;
    var si = doc.seiten.indexOf(seite);
    if (si < 0) for (var q = 0; q < doc.seiten.length; q++) if (doc.seiten[q].id === seite.id) { si = q; break; }
    if (si < 0) return;
    var kf = D.kopfFuss(doc, si), rd = D.seitenRaender(doc, si), pf = D.seitenFormat(doc, si);
    if (LW.bogenRaender) rd = LW.bogenRaender(doc, si, rd);
    [['kopf', 'rohKopf', '.lw-kopfzeile'], ['fuss', 'rohFuss', '.lw-fusszeile']].forEach(function (p) {
      var e = sEl.querySelector(':scope > ' + p[2]), roh = kf[p[1]];
      if (!e || !roh || !brauchtMein(doc, roh)) return;
      var zellen = ['links', 'mitte', 'rechts'], voll = 0, grafisch = false;
      zellen.forEach(function (k, i) {
        var zl = e.children[i]; if (!zl) return;
        if (String(roh[k] || '').trim()) voll++;
        if (fuelleZelle(zl, doc, si, roh[k], k, rd)) { grafisch = true; zl.style.overflow = 'visible'; zl.style.textOverflow = 'clip'; }
      });
      zellen.forEach(function (k, i) { var zl = e.children[i]; if (zl && voll === 1 && !String(roh[k] || '').trim()) zl.style.display = 'none'; });
      dekoAuf(e, p[0], doc, rd, pf);
      var dk = dekoVon(doc, p[0]);
      if (dk && zahlIn(dk.zeilen, 2, 4) && voll > 1) zellen.forEach(function (k, i) { var zl = e.children[i]; if (zl) zl.style.flex = '1 1 auto'; });   // mehrzeilig: Zellen nach Inhalt breit, nichts abschneiden
      if (grafisch || e.querySelector('.lw-kf-z--rand')) e.style.overflow = 'visible';
    });
  }
  if (D && D.schmuecke && !D.schmuecke.lwKF) {
    var schmueckeKern = D.schmuecke;
    D.schmuecke = function (sEl, seite, opt) {
      schmueckeKern.apply(this, arguments);
      try { gestalte(sEl, seite, opt); } catch (e) { console.error('LW Kopf/Fuss', e); }
    };
    D.schmuecke.lwKF = true;
  }

  /* ---------- Vorlagen (Muster a2, Abschnitt 2) ---------- */
  function Z(l, m, r) { return { links: l || '', mitte: m || '', rechts: r || '' }; }
  var VORLAGEN = [
    { id: 'bku-c', kennung: 'A3-03·C', name: 'Kompetenzzeilen BKU/HK', beschr: 'Zwei Zeilen oben, Seitenzahl unten zentriert (Stil C)',
      kopf: Z('**BKU1 | {ls}:** Beschreibung der Kompetenz{br}**HK c2:** Beschreibung der Handlungskompetenz'), fuss: Z('', '{seite}'),
      zahl: { darst: 'zahl', farbe: '#5B3A29', fett: true, groesse: 10 }, deko: { kopf: { farbe: '#6F5A4E', groesse: 8, hoehe: 9, zeilen: 2, akzent: '#5B3A29' }, fuss: {} } },
    { id: 'bku-b', kennung: 'A3-03·B', name: 'Kompetenzzeilen, Rostbraun', beschr: 'Zwei Zeilen oben (Stil A/B), Titelseiten',
      kopf: Z('**BKU1 | {ls}:** Beschreibung der Kompetenz{br}**HK c2:** Beschreibung der Handlungskompetenz'), fuss: Z('', '{seite}'),
      zahl: { darst: 'zahl', farbe: '#5A3D29', fett: true, groesse: 10 }, deko: { kopf: { farbe: '#A4502C', groesse: 8, hoehe: 9, zeilen: 2, akzent: '#5A3D29' }, fuss: {} } },
    { id: 'fuss-c', kennung: 'A3-04·C', name: 'Seitenzahl zentriert', beschr: 'Nur die Seitenzahl unten in der Mitte, fett',
      kopf: null, fuss: Z('', '{seite}'), zahl: { darst: 'zahl', farbe: '#5B3A29', fett: true, groesse: 10 }, deko: { kopf: {}, fuss: {} } },
    { id: 'nav-b', kennung: 'A3-05·B', name: 'Navigationsfusszeile', beschr: '«Sie sind hier … als Nächstes …», Teil-Chip, Fortschrittspunkte, grosse Seitenzahl',
      kopf: null, fuss: Z('{chip:Teil 1}{br}Sie sind hier: **{kapitel}**', '{punkte}', '{seite}{br}als Nächstes: **{weiter}** · S. {weiterseite} →'),
      zahl: { darst: 'zahl', farbe: '#5B3726', fett: true, groesse: 16 },
      deko: { kopf: {}, fuss: { band: true, grund: '#FBF6F1', farbe: '#6B5F58', groesse: 8.5, hoehe: 16, zeilen: 2, akzent: '#A4502C', akzent2: '#5B3726', linie: { farbe: '#EADFD5', breite: 0.75 } } } },
    { id: 'ls-a', kennung: 'A3-06·A', name: 'LS-Marke und Kapsel', beschr: 'Marke «LS 1.05 / 5 Teile» links, Kapsel «Nachschlagen» rechts, ohne Seitenzahl',
      kopf: null, fuss: Z('{marke:{ls}|5 Teile}', '', '{kapsel:Nachschlagen|Glossar und Quellen}'), zahl: {},
      deko: { kopf: {}, fuss: { band: true, grund: '#FBF5E9', hoehe: 12, mittig: true, akzent: '#B99268', akzent2: '#8B4303', linie: { farbe: '#D8C9B4', breite: 0.75 } } } },
    { id: 'v1', kennung: 'A3-04·V1', name: 'Seite 12, warme Linien', beschr: 'Logo und Titel oben, «Seite 12» unten, Linien warm',
      kopf: Z('{logo} **{titel}** · {kapitel}', '', '{ls}'), fuss: Z('{kapitel}', '{ls}', '{seite}'),
      zahl: { darst: 'seite', farbe: '#8B4303', fett: true }, deko: { kopf: { farbe: '#391809', linie: { farbe: '#8B4303', breite: 1.5 } }, fuss: { linie: { farbe: '#8B4303', breite: 1.5 } } } },
    { id: 'v2', kennung: 'A3-04·V2', name: '12 / 40, eckig', beschr: 'Seitenzahl «12 / 40», dünne schwarze Linien',
      kopf: Z('{logo} **{titel}** · {kapitel}', '', '{ls}'), fuss: Z('{kapitel}', '{ls}', '{seite}'),
      zahl: { darst: 'von', farbe: '#222222' }, deko: { kopf: { linie: { farbe: '#000000', breite: 0.75 } }, fuss: { linie: { farbe: '#000000', breite: 0.75 } } } },
    { id: 'v3', kennung: 'A3-04·V3', name: 'Zahl im Kreis', beschr: 'Seitenzahl in orangem Kreis',
      kopf: Z('{logo} **{titel}** · {kapitel}', '', '{ls}'), fuss: Z('{kapitel}', '{ls}', '{seite}'),
      zahl: { darst: 'kreis', farbe: '#ECA204', text: '#391809', fett: true }, deko: { kopf: { linie: { farbe: '#ECA204', breite: 0.75 } }, fuss: { mittig: true } } },
    { id: 'v4', kennung: 'A3-04·V4', name: 'Zahl im Kasten', beschr: 'Kopfband hell, Seitenzahl im gefüllten Kasten',
      kopf: Z('{logo} **{titel}** · {kapitel}', '', '{ls}'), fuss: Z('{kapitel}', '{ls}', '{seite}'),
      zahl: { darst: 'kasten', farbe: '#A4502C', text: '#FFFFFF', fett: true }, deko: { kopf: { band: true, grund: '#EFE8E0', farbe: '#5B3726', hoehe: 8 }, fuss: { mittig: true } } },
    { id: 'v5', kennung: 'A3-04·V5', name: 'Zahl auf Farbfläche am Rand', beschr: 'Seitenzahl auf grüner Fläche, bündig zum Seitenrand',
      kopf: Z('{logo} **{titel}** · {kapitel}', '', '{ls}'), fuss: Z('{kapitel}', '{ls}', '{seite}'),
      zahl: { darst: 'rand', farbe: '#2F5228', text: '#FFFFFF', fett: true }, deko: { kopf: { linie: { farbe: '#2F5228', breite: 0.75 } }, fuss: { mittig: true } } },
    { id: 'v6', kennung: 'A3-04·V6', name: 'Römisch, dunkel', beschr: 'Seitenzahl «xii» kursiv, dunkle Bänder',
      kopf: Z('{logo} **{titel}** · {kapitel}', '', '{ls}'), fuss: Z('{kapitel}', '{ls}', '{seite}'),
      zahl: { darst: 'zahl', format: 'roemisch', farbe: '#ECA204', kursiv: true },
      deko: { kopf: { band: true, grund: '#2B2622', farbe: '#F3ECE2', hoehe: 8, akzent: '#ECA204', linie: { farbe: '#6B5E52', breite: 0.75 } }, fuss: { band: true, grund: '#2B2622', farbe: '#F3ECE2', hoehe: 8, mittig: true, linie: { farbe: '#6B5E52', breite: 0.75 } } } }
  ];
  function klon(x) { return JSON.parse(JSON.stringify(x)); }
  /* Leere Teile der Zusatzdaten weglassen; null, wenn nichts übrig bleibt */
  function zusatzAufraeumen(x) {
    var o = klon(x);
    if (o.zahl) {
      if (o.zahl.abschnitt) { Object.keys(o.zahl.abschnitt).forEach(function (k) { if (!Object.keys(o.zahl.abschnitt[k]).length) delete o.zahl.abschnitt[k]; }); if (!Object.keys(o.zahl.abschnitt).length) delete o.zahl.abschnitt; }
      if (!Object.keys(o.zahl).length) delete o.zahl;
    }
    if (o.deko && !Object.keys(o.deko).length) delete o.deko;
    return Object.keys(o).length ? o : null;
  }

  /* Ein Vorschaublatt (Kopf, Körper, Fuss) einer Dokumentkopie, mit Auszeichnung und Gestaltung */
  function blattEl(kopie, si, name) {
    var kf = D.kopfFuss(kopie, si);
    function zeile(z, art, roh) {
      var r = el('div', { class: 'lw-kfd-zeile', 'data-art': art });
      if (!z) { r.appendChild(el('span', { class: 'lw-kfd-leer', text: art === 'kopf' ? 'keine Kopfzeile' : 'keine Fusszeile' })); return r; }
      var kl = [['lw-kfd-l', 'links', z.links], ['lw-kfd-m', 'mitte', z.mitte], ['lw-kfd-r', 'rechts', z.rechts]];
      kl.forEach(function (k) {
        var sp = el('span', { class: k[0], text: k[2] });
        if (roh && brauchtMein(kopie, roh)) { try { if (fuelleZelle(sp, kopie, si, roh[k[1]], k[1], null)) { sp.style.overflow = 'visible'; sp.style.textOverflow = 'clip'; } } catch (e) { console.error('LW Kopf/Fuss', e); } }
        r.appendChild(sp);
      });
      if (roh && brauchtMein(kopie, roh)) { r.classList.add('lw-kf-vorz'); dekoAuf(r, art, kopie, null, null); }
      return r;
    }
    return el('div', { class: 'lw-kfd-blatt lw-hell', 'data-seite-nr': String(si + 1) }, [
      el('div', { class: 'lw-kfd-blattname', text: name }), zeile(kf.kopf, 'kopf', kf.rohKopf), el('div', { class: 'lw-kfd-koerper', 'aria-hidden': 'true' }), zeile(kf.fuss, 'fuss', kf.rohFuss)
    ]);
  }

  /* ---------- Dialog ---------- */
  var DREI = [['links', 'Links'], ['mitte', 'Mitte'], ['rechts', 'Rechts']];
  var ZUSATZ_PLATZ = [['{ls}', 'Lernsituation'], ['{weiter}', 'Nächstes Kapitel'], ['{weiterseite}', 'Seite des nächsten Kapitels'], ['{punkte}', 'Fortschrittspunkte'], ['{br}', 'Zeilenwechsel'],
    ['**fett**', 'Fett'], ['{chip:Teil 1}', 'Chip'], ['{marke:LS 1.05|5 Teile}', 'Marke'], ['{kapsel:Nachschlagen|Glossar und Quellen}', 'Kapsel'], ['{logo}', 'Logo']];
  function dialog(arg) {
    var g = sperrGrund();
    if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var doc = LW.zustand.doc;
    var teil = typeof arg === 'string' ? arg : (arg && arg.teil);
    teil = teil === 'fuss' ? 'fuss' : 'kopf';

    /* Abschnitte (K-13b): Abschnitt 1 liegt im Dokument, ab 2 in den Angaben der Marke im Text. Nur änderbare Abschnitte stehen zur Wahl. */
    var liste = LW.abschnitte ? LW.abschnitte(doc) : [], wahl = [];
    liste.forEach(function (a) { if (a.nr === 0 || (a.imText && a.angaben && typeof a.angaben === 'object')) wahl.push(a.nr); });
    var mehrere = wahl.length > 1, cur = 0;
    if (mehrere) {
      var si = doc.seiten.map(function (s) { return s.id; }).indexOf(LW.zustand.seitenId);
      liste.forEach(function (a) { if (si >= a.vonSeite && si <= a.bisSeite && wahl.indexOf(a.nr) >= 0) cur = a.nr; });
    }
    var state = {};   // state[nr][t] = { verk: erbt vom vorigen, z: zeileKopie }
    wahl.forEach(function (nr) {
      state[nr] = {};
      ['kopf', 'fuss'].forEach(function (t) {
        var eig = nr > 0 ? liste[nr].angaben[t] : (t === 'kopf' ? doc.kopfzeile : doc.fusszeile), verk = nr > 0 && !(eig && typeof eig === 'object');
        state[nr][t] = { verk: verk, z: zeileKopie(verk ? D.abschnittZeile(doc, liste, nr, t) : eig) };
      });
    });
    var start = JSON.stringify(state);
    var extra = klon(einst(doc) || {}), extraStart = JSON.stringify(extra);   // Zusatzdaten (Zählformat, Darstellung, Gestaltung), siehe oben
    function gilt(nr, t) {   // die Zeile, deren Inhalte im Abschnitt nr gelten (Vererbung über die Angaben im Dialog); «erste Seite anders» erbt nicht, das steht je Abschnitt in state[nr][t].z
      for (var k = nr; k > 0; k--) if (state[k] && !state[k][t].verk) return state[k][t].z;
      return state[0][t].z;
    }

    var bogenAn = !!(LW.bogenAktiv && LW.bogenAktiv(doc));   // NF-04: mit Doppelseiten gilt «gerade» für die linken Seiten (11b-bogen.js)
    var felder = { kopf: {}, fuss: {} }, schalter = {}, letztes = null, verkSchalter = {}, gruppen = {};
    function feldReihe(t, vor, quelle, text) {
      var reihe = el('div', { class: 'lw-kfd-felder' });
      DREI.forEach(function (p) {
        var T = TEILE[t];
        var i = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '120', value: '', 'aria-label': T.name + ' ' + (text ? text + ' ' : '') + p[1].toLowerCase(), 'data-feld': t + '-' + (vor ? vor + '-' : '') + p[0] });
        i.addEventListener('focus', function () { letztes = i; });
        i.addEventListener('input', vorschau);
        (vor ? felder[t][vor] : felder[t])[p[0]] = i;
        reihe.appendChild(el('label', { class: 'lw-kfd-feld' }, [el('span', { text: p[1] }), i]));
      });
      return reihe;
    }
    function gruppe(t) {
      var T = TEILE[t];
      felder[t].erste = {}; felder[t].gerade = {};
      var haupt = feldReihe(t, '', null, '');
      var rErste = feldReihe(t, 'erste', null, 'erste Seite'), rGerade = feldReihe(t, 'gerade', null, bogenAn ? 'linke Seiten' : 'gerade Seiten');
      rErste.setAttribute('data-reihe', t + '-erste'); rGerade.setAttribute('data-reihe', t + '-gerade');
      var sE = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': t + '-erste' });
      var sG = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': t + '-gerade' });
      sE.addEventListener('change', function () { zeigeReihen(); vorschau(); });
      sG.addEventListener('change', function () { zeigeReihen(); vorschau(); });
      schalter[t] = { erste: sE, gerade: sG, rErste: rErste, rGerade: rGerade };
      var kinder = [el('legend', { text: T.name })];
      var vk = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': t + '-verknuepft' });
      vk.addEventListener('change', function () { verknuepfen(t, vk.checked); });
      verkSchalter[t] = vk;
      var vkZeile = el('label', { class: 'lw-schalter-zeile', 'data-zeile': t + '-verknuepft' }, [vk, 'Wie vorheriger Abschnitt']);
      vkZeile.hidden = true;
      kinder.push(vkZeile, haupt,
        el('label', { class: 'lw-schalter-zeile' }, [sE, 'Erste Seite anders']), rErste,
        el('label', { class: 'lw-schalter-zeile' }, [sG, bogenAn ? 'Linke und rechte Seiten anders' : 'Gerade und ungerade Seiten anders']), rGerade);
      var f = el('fieldset', { class: 'lw-feldgruppe lw-kfd-gruppe', 'data-gruppe': t }, kinder);
      gruppen[t] = vkZeile;
      return f;
    }
    var gKopf = gruppe('kopf'), gFuss = gruppe('fuss');
    letztes = felder[teil].links;
    function zeigeReihen() {
      ['kopf', 'fuss'].forEach(function (t) { schalter[t].rErste.hidden = !schalter[t].erste.checked; schalter[t].rGerade.hidden = !schalter[t].gerade.checked; });
    }
    /* Eingaben -> Zustand (nur wenn der Abschnitt eigene Zeilen hat) */
    function lies(t) {
      var z = zeileKopie(null), f = felder[t];
      DREI.forEach(function (p) { z[p[0]] = einzeilig(f[p[0]].value); z.erste[p[0]] = einzeilig(f.erste[p[0]].value); z.gerade[p[0]] = einzeilig(f.gerade[p[0]].value); });
      z.ersteAnders = !!schalter[t].erste.checked; z.geradeAnders = !!schalter[t].gerade.checked;
      return z;
    }
    function speichere() {
      ['kopf', 'fuss'].forEach(function (t) {
        var st = state[cur][t], z = lies(t);
        if (!st.verk) st.z = z;
        else { st.z.ersteAnders = z.ersteAnders; st.z.erste = z.erste; }   // erbender Abschnitt: nur «erste Seite anders» ist eigen
      });
    }
    function lade() {
      ['kopf', 'fuss'].forEach(function (t) {
        var st = state[cur][t], z = zeileKopie(st.verk ? gilt(cur, t) : st.z), f = felder[t];
        if (st.verk) { z.ersteAnders = !!st.z.ersteAnders; z.erste = drei(st.z.erste); }   // «erste Seite anders» gilt nur in diesem Abschnitt
        DREI.forEach(function (p) { f[p[0]].value = z[p[0]]; f.erste[p[0]].value = z.erste[p[0]]; f.gerade[p[0]].value = z.gerade[p[0]]; f[p[0]].disabled = f.gerade[p[0]].disabled = st.verk; f.erste[p[0]].disabled = false; });
        schalter[t].erste.checked = z.ersteAnders; schalter[t].gerade.checked = z.geradeAnders;
        schalter[t].gerade.disabled = st.verk; schalter[t].erste.disabled = false;
        verkSchalter[t].checked = st.verk;
        gruppen[t].hidden = cur === 0;
      });
      zeigeReihen(); ladeZahl();
    }
    function verknuepfen(t, an) {
      var st = state[cur][t], ez = lies(t);
      if (!st.verk) st.z = ez; else { st.z.ersteAnders = ez.ersteAnders; st.z.erste = ez.erste; }
      var vorher = st.verk; st.verk = an;
      if (vorher && !an) { var eig = st.z; st.z = zeileKopie(gilt(cur, t)); st.z.ersteAnders = !!eig.ersteAnders; st.z.erste = drei(eig.erste); }   // lösen: der geerbte Inhalt wird zur eigenen Zeile, «erste Seite anders» bleibt
      lade(); vorschau();
    }

    /* Knöpfe für Platzhalter: setzen den Platzhalter an die Schreibmarke im zuletzt benutzten Feld */
    var platz = el('div', { class: 'lw-kfd-platz', role: 'group', 'aria-label': 'Platzhalter einsetzen' });
    D.PLATZHALTER.forEach(function (p) {
      var b = ui.knopf(p[1], 'klein', function () { setzePlatzhalter(p[0]); });
      b.setAttribute('data-platzhalter', p[0]); b.title = 'Setzt ' + p[0] + ' in das Feld, in dem du zuletzt warst.';
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });   // Schreibmarke im Feld behalten
      platz.appendChild(b);
    });
    ZUSATZ_PLATZ.forEach(function (p) {
      var b = ui.knopf(p[1], 'klein', function () { setzePlatzhalter(p[0]); });
      b.setAttribute('data-platzhalter', p[0]); b.title = 'Setzt ' + p[0] + ' in das Feld, in dem du zuletzt warst.';
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      platz.appendChild(b);
    });
    function setzePlatzhalter(p) {
      var i = letztes || felder.kopf.links;
      if (i.disabled) return;
      var a = typeof i.selectionStart === 'number' ? i.selectionStart : i.value.length, b = typeof i.selectionEnd === 'number' ? i.selectionEnd : a;
      i.value = i.value.slice(0, a) + p + i.value.slice(b);
      i.focus(); try { i.setSelectionRange(a + p.length, a + p.length); } catch (e) { /* egal */ }
      vorschau();
    }
    var schnell = ui.knopf('Seitenzahl unten in der Mitte', 'ghost', function () {
      if (felder.fuss.mitte.disabled) { ui.toast('Dieser Abschnitt übernimmt die Fusszeile des vorigen. Schalte «Wie vorheriger Abschnitt» aus.', 'hinweis'); return; }
      felder.fuss.mitte.value = 'Seite {seite} von {seiten}';
      letztes = felder.fuss.mitte; felder.fuss.mitte.focus();
      vorschau();
    });
    schnell.setAttribute('data-knopf', 'schnell-seitenzahl');

    /* Seitenzahl: Format und Startnummer je Abschnitt, Darstellung und Farben für das ganze Dokument. Zusatzdaten entstehen erst, wenn etwas geändert wird. */
    function zz() { if (!extra.zahl || typeof extra.zahl !== 'object') extra.zahl = {}; return extra.zahl; }
    function abEintrag() { var z = zz(); if (!z.abschnitt || typeof z.abschnitt !== 'object') z.abschnitt = {}; if (!z.abschnitt[cur]) z.abschnitt[cur] = {}; return z.abschnitt[cur]; }
    function opt(l) { return l.map(function (x) { return el('option', { value: x[0], text: x[1] }); }); }
    var zFormat = el('select', { class: 'lw-auswahl', 'data-feld': 'zahl-format', 'aria-label': 'Zählformat der Seitenzahl' }, opt(FORMATE));
    var zDarst = el('select', { class: 'lw-auswahl', 'data-feld': 'zahl-darst', 'aria-label': 'Darstellung der Seitenzahl' }, opt(DARST));
    var zStart = el('input', { class: 'lw-eingabe', type: 'number', min: '1', max: '9999', step: '1', value: '1', 'data-feld': 'zahl-start', 'aria-label': 'Startnummer in diesem Abschnitt' });
    var zFarbe = el('input', { class: 'lw-eingabe', type: 'color', value: '#a4502c', 'data-feld': 'zahl-farbe', 'aria-label': 'Farbe der Seitenzahl oder ihrer Fläche' });
    var zText = el('input', { class: 'lw-eingabe', type: 'color', value: '#ffffff', 'data-feld': 'zahl-text', 'aria-label': 'Schriftfarbe auf der Fläche' });
    var zGr = el('input', { class: 'lw-eingabe', type: 'number', min: '6', max: '40', step: '0.5', placeholder: 'wie Zeile', 'data-feld': 'zahl-groesse', 'aria-label': 'Schriftgrösse der Seitenzahl in Punkt' });
    var zFett = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'zahl-fett' });
    var zFarbeGesetzt = false, zTextGesetzt = false;
    function ladeZahl() {
      var z = extra.zahl || {}, e = abEinst(z, cur);
      zFormat.value = e.format; zStart.value = String(e.start);
      zDarst.value = DARST.some(function (x) { return x[0] === z.darst; }) ? z.darst : 'zahl';
      zFarbe.value = (hexOk(z.farbe) || (GRAFISCH[zDarst.value] ? '#A4502C' : '#6B5548')).toLowerCase(); zFarbeGesetzt = !!hexOk(z.farbe);
      zText.value = (hexOk(z.text) || '#FFFFFF').toLowerCase(); zTextGesetzt = !!hexOk(z.text);
      zGr.value = z.groesse ? String(z.groesse) : ''; zFett.checked = z.fett === true;
      zText.disabled = !GRAFISCH[zDarst.value];
    }
    zFormat.addEventListener('change', function () { abEintrag().format = zFormat.value; vorschau(); });
    zStart.addEventListener('input', function () { var n = Math.floor(+zStart.value), e = abEintrag(); if (n >= 1 && n <= 9999 && n !== 1) e.start = n; else delete e.start; vorschau(); });
    zDarst.addEventListener('change', function () { zz().darst = zDarst.value; if (!zFarbeGesetzt && GRAFISCH[zDarst.value]) zz().farbe = '#A4502C'; ladeZahl(); vorschau(); });
    zFarbe.addEventListener('input', function () { zz().farbe = zFarbe.value.toUpperCase(); zFarbeGesetzt = true; vorschau(); });
    zText.addEventListener('input', function () { zz().text = zText.value.toUpperCase(); zTextGesetzt = true; vorschau(); });
    zGr.addEventListener('input', function () { var g = zahlIn(zGr.value, 6, 40); if (g) zz().groesse = g; else delete zz().groesse; vorschau(); });
    zFett.addEventListener('change', function () { if (zFett.checked) zz().fett = true; else delete zz().fett; vorschau(); });
    function zf(text, c) { return el('label', { class: 'lw-feld lw-kf-zfeld' }, [el('span', { text: text }), c]); }
    var zahlBlock = el('fieldset', { class: 'lw-feldgruppe lw-kfd-gruppe lw-kf-zahlblock', 'data-gruppe': 'seitenzahl' }, [
      el('legend', { text: 'Seitenzahl' }),
      el('div', { class: 'lw-kf-zraster' }, [zf('Zählformat (dieser Abschnitt)', zFormat), zf('Startnummer (dieser Abschnitt)', zStart), zf('Darstellung', zDarst), zf('Farbe / Fläche', zFarbe), zf('Schrift auf Fläche', zText), zf('Schriftgrösse (pt)', zGr),
        el('label', { class: 'lw-schalter-zeile' }, [zFett, 'Fett'])]),
      el('p', { class: 'lw-text-leise', text: 'Gilt für jede Stelle mit {seite}. Soll die Zahl «Seite 12» oder «12 / 40» heissen, wähle die Darstellung und schreibe nur {seite} ins Feld.' })
    ]);

    /* Galerie der Vorlagen (Muster A3-03 bis A3-06): ein Klick füllt die Felder, danach ist alles frei änderbar */
    var galBox = el('div', { class: 'lw-kf-gal', 'data-galerie': 'kopffuss', role: 'group', 'aria-label': 'Vorlagen für Kopf- und Fusszeile' });
    function galerieMarkieren() { Array.prototype.forEach.call(galBox.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vorlage') === extra.vorlage ? 'true' : 'false'); }); }
    function waehleVorlage(v) {
      speichere();
      ['kopf', 'fuss'].forEach(function (t) { var st = state[cur][t]; st.verk = false; st.z = zeileKopie(v[t] || null); });
      var alt = extra.zahl || {}, nz = klon(v.zahl || {});
      if (alt.abschnitt) { nz.abschnitt = klon(alt.abschnitt); if (nz.format) Object.keys(nz.abschnitt).forEach(function (k) { delete nz.abschnitt[k].format; }); }
      extra.zahl = nz; extra.deko = klon(v.deko || {}); extra.vorlage = v.id;
      lade(); ladeZahl(); vorschau(); galerieMarkieren();
      ui.toast('Vorlage «' + v.name + '» eingesetzt. Alle Felder lassen sich weiter ändern.', 'ok');
    }
    function galerieBauen() {
      galBox.textContent = '';
      VORLAGEN.forEach(function (v) {
        var b = el('button', { type: 'button', class: 'lw-kf-gal-knopf', 'data-vorlage': v.id, 'aria-pressed': 'false', title: v.beschr });
        b.appendChild(el('span', { class: 'lw-kf-gal-name' }, [el('b', { text: v.name }), el('small', { text: v.kennung })]));
        var mini = el('div', { class: 'lw-kf-gal-mini', 'aria-hidden': 'true' });
        try {
          var seiten = doc.seiten.slice(0, 1);
          var kopie = { art: 'dokument', titel: doc.titel || 'Titel', lernsituation: doc.lernsituation || 'LS 1.05', raender: doc.raender, format: doc.format, vorlagen: doc.vorlagen, fussnoten: {}, seiten: seiten,
            kopfzeile: v.kopf ? Object.assign({ ersteAnders: false }, v.kopf) : undefined, fusszeile: v.fuss ? Object.assign({ ersteAnders: false }, v.fuss) : undefined, kopffuss: { zahl: klon(v.zahl || {}), deko: klon(v.deko || {}) } };
          if (!kopie.kopfzeile) delete kopie.kopfzeile; if (!kopie.fusszeile) delete kopie.fusszeile;
          mini.appendChild(blattEl(kopie, 0, ''));
        } catch (e) { console.error('LW Kopf/Fuss', e); }
        b.appendChild(mini);
        b.addEventListener('click', function () { waehleVorlage(v); });
        galBox.appendChild(b);
      });
      galerieMarkieren();
    }

    /* Vorschau: Seite 1 und Seite 2 (mit «Gerade und ungerade anders»: Seite 1 bis 3), gerechnet mit dem Rechenteil des Kerns an einer Kopie */
    var vorBox = el('div', { class: 'lw-kfd-vorschau', 'data-vorschau': '' });
    function lesenAlle() {
      var out = {};
      ['kopf', 'fuss'].forEach(function (t) { out[t] = zeileSpeichern(lies(t)); });   // die Felder zeigen schon, was im Abschnitt gilt
      return out;
    }
    function vorschau() {
      var w = lesenAlle();
      var a = mehrere ? liste[cur] : null, quellen = a ? doc.seiten.slice(a.vonSeite, a.bisSeite + 1) : doc.seiten.slice();
      var n = w.kopf.geradeAnders || w.fuss.geradeAnders ? 3 : 2, pages = [];
      for (var q = 0; q < n; q++) {
        var qs = quellen[Math.min(q, quellen.length - 1)];
        pages.push(mehrere ? Object.assign({}, qs, { abschnitt: false }) : qs);
      }
      var kopie = kopieFuer(w, n, quellen, pages);
      vorBox.textContent = '';
      for (var p = 0; p < n; p++) vorBox.appendChild(blattEl(kopie, p, 'Seite ' + (p + 1) + (bogenAn && LW.bogenLage ? ' (' + LW.bogenLage(kopie, p) + ')' : '')));
    }
    /* Kopie des Dokuments mit den Zeilen und Zusatzdaten, wie sie jetzt im Dialog stehen (Abschnitt cur zählt hier als Abschnitt 1) */
    function kopieFuer(w, n, quellen, pages) {
      var ex = klon(extra);
      if (cur !== 0 && ex.zahl && ex.zahl.abschnitt) { var ab = ex.zahl.abschnitt; ex.zahl.abschnitt = ab[cur] ? { '0': ab[cur] } : {}; }
      var kopie = { art: 'dokument', titel: doc.titel, lernsituation: doc.lernsituation, raender: doc.raender, format: doc.format, vorlagen: doc.vorlagen, fussnoten: doc.fussnoten, seiten: mehrere ? pages : doc.seiten.slice(), kopfzeile: w.kopf, fusszeile: w.fuss, bogen: doc.bogen, kopffuss: Object.keys(ex).length ? ex : undefined };
      if (!mehrere) while (kopie.seiten.length < n) kopie.seiten.push(kopie.seiten[0]);
      return kopie;
    }

    /* Auswahl des Abschnitts (nur wenn es mehr als einen gibt) */
    var wahlEl = null, wahlZeile = null;
    if (mehrere) {
      wahlEl = el('select', { class: 'lw-auswahl', 'aria-label': 'Abschnitt', 'data-feld': 'abschnitt' }, wahl.map(function (nr) {
        var op = el('option', { value: String(nr), text: 'Abschnitt ' + (nr + 1) }); if (nr === cur) op.selected = true; return op;
      }));
      wahlEl.addEventListener('change', function () { speichere(); cur = +wahlEl.value; lade(); vorschau(); });
      wahlZeile = el('label', { class: 'lw-feld lw-kfd-abschnitt' }, [el('span', { text: 'Abschnitt' }), wahlEl]);
    }
    lade(); vorschau(); galerieBauen();
    var reiterKnopf = ui.knopf('Rand-Reiter einstellen …', 'ghost', function () {
      if (uebernehmen() === false) return;
      dlg.schliessen(); setTimeout(function () { LW.fuehreAus('randreiter.zeigen'); }, 0);
    });
    reiterKnopf.setAttribute('data-knopf', 'reiter');

    var inhalt = el('div', { class: 'lw-kfd' }, [
      el('p', { class: 'lw-text-leise', text: 'Schreibe, was oben und unten auf jeder Seite stehen soll. Mit den Knöpfen setzt du Platzhalter ein: Sie werden auf jeder Seite durch den richtigen Wert ersetzt. Eine leere Zeile bleibt weg.' })
    ].concat(wahlZeile ? [wahlZeile] : [], [
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'Vorlagen' }), galBox]),
      gKopf, gFuss, zahlBlock,
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'Platzhalter einsetzen' }), platz, schnell]),
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'Rand-Reiter' }), reiterKnopf]),
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'So sehen die ersten Seiten aus' }), vorBox])
    ]));
    var dlg = ui.dialog({ eingabe: true,
      titel: 'Kopf- und Fusszeile', breite: 640, klasse: 'lw-dialog--kopffuss', inhalt: inhalt,
      knoepfe: [
        { text: 'Abbrechen', art: 'ghost', id: 'abbrechen' },
        { text: 'Übernehmen', art: 'haupt', id: 'ok', aktion: function () { return uebernehmen(); } }
      ]
    });
    function uebernehmen() {
          speichere();
          var geaendert = {};
          wahl.forEach(function (nr) { ['kopf', 'fuss'].forEach(function (t) {
            if (JSON.stringify(JSON.parse(start)[nr][t]) !== JSON.stringify(state[nr][t])) geaendert[nr + t] = true;
          }); });
          LW.aendern('Kopf- und Fusszeile', function (d) {
            var l = LW.abschnitte && mehrere ? LW.abschnitte(d) : [];
            wahl.forEach(function (nr) {
              ['kopf', 'fuss'].forEach(function (t) {
                if (mehrere && !geaendert[nr + t]) return;
                var st = state[nr][t], z = zeileSpeichern(st.z);
                if (nr === 0) {
                  var f = TEILE[t].feld;
                  if (D.zeileLeer(z)) delete d[f];   // leere Zeile: Feld im Modell entfernen
                  else d[f] = z;
                } else {
                  var an = l[nr] && l[nr].imText ? l[nr].angaben : null;
                  if (!an) return;
                  if (st.verk) {   // erbt die Inhalte; «erste Seite anders» gilt nur hier (kopfErste / fussErste)
                    delete an[t];
                    var ez = zeileKopie(st.z);
                    if (ez.ersteAnders) an[t + 'Erste'] = { ersteAnders: true, erste: drei(ez.erste) }; else delete an[t + 'Erste'];
                  } else { an[t] = z; delete an[t + 'Erste']; }   // leere eigene Zeile bleibt als Objekt: «hier keine Zeile»
                }
              });
            });
            if (JSON.stringify(extra) !== extraStart) { var ek = zusatzAufraeumen(extra); if (ek) d.kopffuss = ek; else delete d.kopffuss; }
          });
          return true;
    }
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
      var abl = LW.abschnitte ? LW.abschnitte(doc) : [];
      function gibt(feld, t) { return !D.zeileLeer(doc[feld]) || abl.some(function (a) { return a.angaben && a.angaben[t] && !D.zeileLeer(a.angaben[t]); }); }
      if (gibt('kopfzeile', 'kopf') && doc.raender.o < MIN_RAND) {
        liste.push({ id: 'kopf-rand', art: 'hinweis', text: 'Der obere Seitenrand ist zu klein für die Kopfzeile (' + doc.raender.o + ' mm). Mach ihn mindestens ' + MIN_RAND + ' mm gross oder lösche die Kopfzeile.', seitenId: erste });
      }
      if (gibt('fusszeile', 'fuss') && doc.raender.u < MIN_RAND) {
        liste.push({ id: 'fuss-rand', art: 'hinweis', text: 'Der untere Seitenrand ist zu klein für die Fusszeile (' + doc.raender.u + ' mm). Mach ihn mindestens ' + MIN_RAND + ' mm gross oder lösche die Fusszeile.', seitenId: erste });
      }
      /* Hohe Vorlagen (Band mit mehreren Zeilen, z. B. Navigationsfusszeile): Der Seitenrand muss die Höhe des Bandes plus 2 mm Abstand fassen, sonst liegt Text darunter */
      [['kopf', 'kopfzeile', 'o', 'oberer'], ['fuss', 'fusszeile', 'u', 'unterer']].forEach(function (t) {
        var dk = dekoVon(doc, t[0]), h = dk ? zahlIn(dk.hoehe, 5, 40) : null;
        if (h && gibt(t[1], t[0]) && doc.raender[t[2]] >= MIN_RAND && doc.raender[t[2]] < h + 2) {
          liste.push({ id: t[0] + '-hoch', art: 'hinweis', text: 'Die gewählte Vorlage braucht oben bzw. unten Platz: Der ' + t[3] + ' Seitenrand (' + doc.raender[t[2]] + ' mm) ist zu klein für die ' + (t[0] === 'kopf' ? 'Kopfzeile' : 'Fusszeile') + ' (mindestens ' + Math.ceil(h + 2) + ' mm). Sonst liegt Text darunter.', seitenId: erste });
        }
      });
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

  /* Für den Word-Export (45-export-word.js): Zählformat und Startnummer eines Abschnitts, Platzhalter-Werte einer Seite, Gestaltung der Zeile */
  function wordZahl(doc, ab) { var e = abEinst(zahlEinst(doc), ab || 0); return { format: e.format, start: e.start }; }
  function wordPlatz(doc, si) {
    var ix = D.index(doc), ks = kapitelStand(ix, si), w = seitenWert(doc, si, ix), weiter = ks.liste[ks.cur + 1] || null;
    return { ls: String(doc.lernsituation || ''), weiter: weiter ? String(weiter.text || '') : '', weiterseite: weiter ? formatZahl(weiter.seite + w.start - 1, w.format) : '',
      punkte: ks.liste.map(function (u, i) { return i <= ks.cur ? 1 : 0; }) };
  }
  function wordGestalt(doc, teil) { return { zahl: zahlEinst(doc), deko: dekoVon(doc, teil) || {} }; }
  LW.kopffuss = { wordZahl: wordZahl, wordPlatz: wordPlatz, wordGestalt: wordGestalt, dialog: dialog, hinweise: hinweise, VORLAGEN: VORLAGEN, FORMATE: FORMATE, DARST: DARST, formatZahl: formatZahl, zusatzAufraeumen: zusatzAufraeumen, fuelleZelle: fuelleZelle };
})();
