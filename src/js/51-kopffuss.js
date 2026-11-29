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
    /* Auftrag 29.11.2026: Doppelklick bearbeitet die Zeile direkt auf der Seite (unten, LW.kopffussDirekt); der Dialog bleibt über den Befehl */
    if (LW.kopffussDirekt) { setTimeout(function () { if (!LW.kopffussDirekt.offen()) LW.kopffussDirekt.starten(null, d && d.teil); }, 0); return; }   // die Seite kennt der Doppelklick-Hörer unten; dies ist der Rückfall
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

/* ===== Kopf- und Fusszeile direkt auf der Seite (Auftrag 29.11.2026, wie Word) =====
   Doppelklick in den oberen bzw. unteren Seitenrand (oder auf eine Kopf-/Fusszeile) öffnet die Zeile zum Schreiben auf der Seite:
   drei Felder (links, Mitte, rechts) mit der Schreibmarke, der Textkörper wird blass, gestrichelte Linien mit «Kopfzeile» / «Fusszeile».
   Beenden: Doppelklick in den Textkörper, Esc oder «Schliessen». Gespeichert wird beim Beenden als ein Schritt (Rückgängig).
   Daten wie bisher: doc.kopfzeile / doc.fusszeile (Abschnitt 1), angaben.kopf / .fuss / .kopfErste / .fussErste (ab Abschnitt 2, 07b-abschnitte.js);
   ein erbender Abschnitt («Wie vorheriger») schreibt in die Zeile, von der er erbt (wie verknüpfte Kopfzeilen in Word), nur «Erste Seite» bleibt eigen.
   Felder {seite} {seiten} {titel} {kapitel} {datum} erscheinen als graue Feldmarke mit dem Wert dieser Seite und bleiben im Modell Platzhalter.
   Kontextreiter «Kopf- und Fusszeile» über LW.BAND_O.kontext (wennDa, 14e-band-kontext.js); das Band wird beim Ein- und Ausschalten neu gezeichnet.
   Befehle: kopffuss.bearbeiten {seite, teil}, kopffuss.schliessen, kopffuss.seitenzahl {lage, format}, kopffuss.zahlformat {format}, kopffuss.feld {ph},
   kopffuss.erste-anders, kopffuss.gerade-anders, kopffuss.abstand {teil, mm}. Der Dialog bleibt (kopffuss.zeigen). */
(function () {
  'use strict';
  var LW = window.LW, D = LW.dossier, ui = LW.ui, el = ui.el, KF = LW.kopffuss;
  var FELD = 'kopfzeile', TEILNAME = { kopf: 'Kopfzeile', fuss: 'Fusszeile' };
  var PH = ['{seite}', '{seiten}', '{titel}', '{kapitel}', '{datum}'];
  var PH_NAME = { '{seite}': 'Seitenzahl', '{seiten}': 'Anzahl Seiten', '{titel}': 'Titel', '{kapitel}': 'Kapitel', '{datum}': 'Datum' };
  var FORMATE = [['zahl', '1', '{seite}'], ['seite', 'Seite 1', 'Seite {seite}'], ['von', 'Seite 1 von 3', 'Seite {seite} von {seiten}'], ['strich', '– 1 –', '– {seite} –'], ['roemisch', 'i, ii, iii', '{seite}']];
  var LAGEN = [['oben-links', 'Oben links'], ['oben-mitte', 'Oben Mitte'], ['oben-rechts', 'Oben rechts'], ['unten-links', 'Unten links'], ['unten-mitte', 'Unten Mitte'], ['unten-rechts', 'Unten rechts']];
  var K = null;        // laufende Bearbeitung
  var NUR_ZAHL = /^(?:\{seite\}|Seite \{seite\}|Seite \{seite\} von \{seiten\}|– \{seite\} –)$/;   // ein Feld, das nur eine Seitenzahl eines der fünf Formate enthält
  var format = LW.ablage && LW.ablage.gemerkt ? LW.ablage.gemerkt('kf-zahlformat', 'zahl') : 'zahl';
  if (!FORMATE.some(function (f) { return f[0] === format; })) format = 'zahl';

  function feldVon(teil) { return teil === 'fuss' ? 'fusszeile' : FELD; }
  function drei(z) { z = z || {}; return { links: String(z.links || ''), mitte: String(z.mitte || ''), rechts: String(z.rechts || '') }; }
  function grund() {
    var doc = LW.zustand.doc;
    if (!doc) return 'Öffne zuerst ein Dokument.';
    if (doc.art !== 'dokument') return 'Kopf- und Fusszeile gibt es nur in Dokumenten.';
    if (LW.zustand.modus !== 'bearbeiten') return 'Kopf- und Fusszeile lassen sich nur im Modus «Bearbeiten» ändern.';
    if (LW.gesperrt && LW.gesperrt()) return LW.gesperrt();
    return true;
  }
  function seiteIndex(doc, id) { for (var i = 0; i < doc.seiten.length; i++) if (doc.seiten[i].id === id) return i; return -1; }
  function seiteEl(id) { return LW.editor && LW.editor.seiteEl ? LW.editor.seiteEl(id) : document.querySelector('#lw-seiten .lw-seite[data-seite="' + id + '"]'); }
  function abschnittListe(doc) { return LW.abschnitte ? LW.abschnitte(doc) : []; }
  /* Welche Zeile gilt auf der Seite si für teil: { ab, zeile, variante: 'haupt'|'erste'|'gerade', roh: {links,mitte,rechts} } */
  function lage(doc, si, teil) {
    var ix = D.index(doc), ab = ix.ab[si] || 0, nr = ix.nr[si] || si + 1, liste = ab > 0 ? abschnittListe(doc) : null;
    var z = D.abschnittZeile(doc, liste, ab, teil) || {};
    var gerade = LW.bogenAktiv && LW.bogenLage && LW.bogenAktiv(doc) ? LW.bogenLage(doc, si) === 'links' : nr % 2 === 0;   // mit Bogen: linke Seiten (11b-bogen.js)
    var v = z.ersteAnders && nr === 1 ? 'erste' : z.geradeAnders && gerade ? 'gerade' : 'haupt';
    return { ab: ab, nr: nr, zeile: z, variante: v, roh: drei(v === 'haupt' ? z : z[v]) };
  }
  /* Ändert die Zeile, die im Abschnitt ab für teil gilt (in LW.aendern aufrufen). fn(z) bekommt ein Zeilenobjekt zum Ändern. ersteEigen: nur «erste Seite». */
  function zeileAendern(d, ab, teil, fn, ersteEigen) {
    var f = feldVon(teil);
    function speichern(z, halter, schluessel, leerWeg) {
      var o = drei(z); if (z.ersteAnders) { o.ersteAnders = true; if (z.erste && (z.erste.links || z.erste.mitte || z.erste.rechts)) o.erste = drei(z.erste); }
      if (z.geradeAnders) { o.geradeAnders = true; o.gerade = drei(z.gerade); }
      if (leerWeg && D.zeileLeer(o) && !o.ersteAnders && !o.geradeAnders) delete halter[schluessel]; else halter[schluessel] = o;
    }
    if (ab === 0) { var z0 = JSON.parse(JSON.stringify(d[f] || {})); fn(z0); speichern(z0, d, f, true); return true; }
    var l = abschnittListe(d), a = l[ab];
    if (!a || !a.imText || !a.angaben) return false;
    var an = a.angaben;
    if (an[teil] && typeof an[teil] === 'object') { var z1 = JSON.parse(JSON.stringify(an[teil])); fn(z1); speichern(z1, an, teil, false); return true; }
    if (ersteEigen) {   // erbender Abschnitt: «erste Seite anders» ist eigen (kopfErste / fussErste)
      var e = an[teil + 'Erste'] && typeof an[teil + 'Erste'] === 'object' ? JSON.parse(JSON.stringify(an[teil + 'Erste'])) : {};
      var ze = { ersteAnders: !!e.ersteAnders, erste: drei(e.erste) }; fn(ze);
      if (ze.ersteAnders) an[teil + 'Erste'] = { ersteAnders: true, erste: drei(ze.erste) }; else delete an[teil + 'Erste'];
      return true;
    }
    for (var k = ab - 1; k > 0; k--) {   // erbt: in die Quelle schreiben (verknüpft wie in Word)
      var ak = l[k] && l[k].angaben;
      if (ak && ak[teil] && typeof ak[teil] === 'object') { if (!l[k].imText) return false; var z2 = JSON.parse(JSON.stringify(ak[teil])); fn(z2); speichern(z2, ak, teil, false); return true; }
    }
    var z3 = JSON.parse(JSON.stringify(d[f] || {})); fn(z3); speichern(z3, d, f, true); return true;
  }
  function setzeVariante(z, variante, werte) {
    if (variante === 'haupt') { z.links = werte.links; z.mitte = werte.mitte; z.rechts = werte.rechts; }
    else if (variante === 'erste') { z.ersteAnders = true; z.erste = drei(werte); }
    else { z.geradeAnders = true; z.gerade = drei(werte); }
  }

  /* ---------- Felder darstellen und zurücklesen ---------- */
  function feldWert(doc, si, ph) {
    var ix = D.index(doc);
    var r = String(ph);
    if (ph === '{seite}') r = String(ix.nr[si] || si + 1);
    if (ph === '{seiten}') r = String(ix.anzahl[si] || doc.seiten.length);
    if (ph === '{titel}') r = doc.titel || '';
    if (ph === '{kapitel}') r = ix.kapitel[si] || '';
    if (ph === '{datum}') { var dt = new Date(); r = dt.getDate() + '.' + (dt.getMonth() + 1) + '.' + dt.getFullYear(); }
    if ((ph === '{seite}' || ph === '{seiten}') && KF && KF.wordZahl && KF.formatZahl) {
      var w = KF.wordZahl(doc, ix.ab[si] || 0), n = +r + w.start - 1;
      r = KF.formatZahl(n, w.format);
    }
    return r || PH_NAME[ph];
  }
  function chip(doc, si, ph) {
    return el('span', { class: 'lw-kf-feld', contenteditable: 'false', 'data-ph': ph, title: 'Feld: ' + PH_NAME[ph], text: feldWert(doc, si, ph) });
  }
  function fuelle(zelle, text, doc, si) {
    zelle.textContent = '';
    var re = /\{seite\}|\{seiten\}|\{titel\}|\{kapitel\}|\{datum\}/g, m, i = 0, t = String(text || '');
    while ((m = re.exec(t))) { if (m.index > i) zelle.appendChild(document.createTextNode(t.slice(i, m.index))); zelle.appendChild(chip(doc, si, m[0])); i = m.index + m[0].length; }
    if (i < t.length) zelle.appendChild(document.createTextNode(t.slice(i)));
  }
  function lies(zelle) {
    var s = '';
    Array.prototype.forEach.call(zelle.childNodes, function (n) {
      if (n.nodeType === 3) s += n.nodeValue;
      else if (n.nodeType === 1 && n.getAttribute('data-ph')) s += n.getAttribute('data-ph');
      else if (n.nodeType === 1 && n.nodeName !== 'BR') s += lies(n);
    });
    return s.replace(/​/g, '').replace(/[\r\n\t]+/g, ' ').replace(/ /g, ' ');
  }
  function werte() { var o = {}; if (!K || !K.zellen) return o; ['links', 'mitte', 'rechts'].forEach(function (k) { o[k] = lies(K.zellen[k]).replace(/^ +| +$/g, function (x) { return x; }); }); return o; }

  /* ---------- Anzeigen ---------- */
  function raenderVon(doc, si) { var rd = D.seitenRaender(doc, si); if (LW.bogenRaender) rd = LW.bogenRaender(doc, si, rd); return rd; }
  function baueEdit() {
    var doc = LW.zustand.doc, si = seiteIndex(doc, K.seite), sEl = seiteEl(K.seite);
    if (si < 0 || !sEl) return false;
    var rd = raenderVon(doc, si), pf = D.seitenFormat(doc, si), lg = lage(doc, si, K.teil);
    K.ab = lg.ab; K.variante = lg.variante;
    var puffer = K.puffer || lg.roh;
    if (!K.start) K.start = JSON.stringify(lg.roh);
    var top = K.teil === 'kopf' ? D.kopfOben(doc, rd) : D.fussOben(doc, rd, pf);
    var e = el('div', { class: 'lw-kf-edit ' + (K.teil === 'kopf' ? 'lw-kopfzeile' : 'lw-fusszeile'), 'data-kf-edit': K.teil, role: 'group', 'aria-label': TEILNAME[K.teil] + ' bearbeiten' });
    e.style.left = rd.l + 'mm'; e.style.width = (pf.b - rd.l - rd.r) + 'mm'; e.style.top = top + 'mm';
    var zellen = {};
    [['links', 'links'], ['mitte', 'in der Mitte'], ['rechts', 'rechts']].forEach(function (k) {
      var z = el('span', { class: 'lw-kf-zelle lw-kf-' + k[0], contenteditable: 'true', spellcheck: 'true', role: 'textbox', 'aria-label': TEILNAME[K.teil] + ' ' + k[1], 'data-lage': k[0] });
      fuelle(z, puffer[k[0]], doc, si); zellen[k[0]] = z; e.appendChild(z);
    });
    ['keydown', 'keypress', 'keyup', 'beforeinput', 'input', 'paste', 'cut', 'copy', 'compositionstart', 'compositionend', 'mousedown', 'mouseup', 'click', 'dblclick'].forEach(function (typ) {
      e.addEventListener(typ, function (ev) { ev.stopPropagation(); if (typ === 'input' || typ === 'compositionend') K && (K.puffer = werte()); }, false);
    });
    e.addEventListener('keydown', taste);
    e.addEventListener('paste', function (ev) {
      ev.preventDefault();
      var t = (ev.clipboardData && ev.clipboardData.getData('text/plain')) || '';
      document.execCommand('insertText', false, t.replace(/[\r\n\t]+/g, ' '));
    });
    if (K.el && K.el.parentNode) K.el.remove();
    sEl.appendChild(e); sEl.setAttribute('data-kf-edit', K.teil);
    K.el = e; K.zellen = zellen;
    return true;
  }
  function grenzen() {
    var doc = LW.zustand.doc; if (!K || !doc) return;
    Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-kf-grenze'), function (g) { g.remove(); });
    doc.seiten.forEach(function (s, si) {
      var sEl = seiteEl(s.id); if (!sEl) return;
      var rd = raenderVon(doc, si), pf = D.seitenFormat(doc, si);
      [['kopf', D.kopfOben(doc, rd) + D.KF_HOEHE + 1.5], ['fuss', D.fussOben(doc, rd, pf) - 1.5]].forEach(function (t) {
        var lg = lage(doc, si, t[0]), zusatz = lg.variante === 'erste' ? ' – erste Seite' : lg.variante === 'gerade' ? ' – gerade Seite' : '';
        if (lg.ab > 0) zusatz += ' – Abschnitt ' + (lg.ab + 1);
        var g = el('div', { class: 'lw-kf-grenze lw-kf-grenze--' + t[0], 'aria-hidden': 'true' }, [el('span', { class: 'lw-kf-grenze-name', text: TEILNAME[t[0]] + zusatz })]);
        g.style.top = t[1] + 'mm';
        sEl.appendChild(g);
      });
    });
  }
  function auffrischen() {
    if (!K) return;
    var doc = LW.zustand.doc;
    if (!doc || seiteIndex(doc, K.seite) < 0) { beenden(true); return; }   // Seite oder Dokument weg: nichts mehr zu speichern
    if (LW.zustand.ansicht !== 'editor' || LW.zustand.modus !== 'bearbeiten') { beenden(false); return; }   // Ansicht/Modus gewechselt: erst speichern
    var aktiv = document.activeElement, lageAlt = aktiv && K.el && K.el.contains(aktiv) ? aktiv.getAttribute('data-lage') : null;
    if (!K.el || !document.contains(K.el)) { baueEdit(); if (lageAlt) fokus(lageAlt, true); }
    document.getElementById('lw-seiten') && document.getElementById('lw-seiten').classList.add('lw-kf-modus');
    grenzen();
  }
  function fokus(lageName, ende) {
    if (!K || !K.zellen) return;
    var z = K.zellen[lageName] || K.zellen.links;
    try { z.focus({ preventScroll: true }); } catch (e) { z.focus(); }
    var r = document.createRange(); r.selectNodeContents(z); r.collapse(!ende ? true : false);
    var sl = window.getSelection(); sl.removeAllRanges(); sl.addRange(r);
  }

  /* ---------- Band ---------- */
  function bandNeu(auf) {
    var B = LW.bandO; if (!B || !B.neuZeichnen) return;
    try {
      if (auf) B.setzeAktivOhneFokus('k-kopffuss');
      else if (B.aktiv && B.aktiv() === 'k-kopffuss') { var z = B.zurueck ? B.zurueck() : 'start'; B.setzeAktivOhneFokus(z && z !== 'k-kopffuss' ? z : 'start'); }
      B.neuZeichnen(true);
    } catch (e) { console.error('LW Kopf/Fuss Band', e); }
  }

  /* ---------- Starten / Beenden ---------- */
  function starten(seiteId, teil, x) {
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var doc = LW.zustand.doc;
    seiteId = seiteId || LW.zustand.seitenId || (doc.seiten[0] && doc.seiten[0].id);
    teil = teil === 'fuss' ? 'fuss' : 'kopf';
    if (K && K.seite === seiteId && K.teil === teil) { fokus(K.letzte || 'links', true); return true; }
    if (K) beenden(false, true);
    if (LW.editor && LW.editor.syncAusDom) LW.editor.syncAusDom();
    K = { seite: seiteId, teil: teil, start: null, puffer: null };
    if (!baueEdit()) { K = null; return false; }
    document.getElementById('lw-seiten').classList.add('lw-kf-modus');
    document.body.setAttribute('data-lw-kf', teil);
    grenzen();
    var lg = 'links';
    if (x != null && K.el) { var r = K.el.getBoundingClientRect(), q = (x - r.left) / Math.max(1, r.width); lg = q < 1 / 3 ? 'links' : q < 2 / 3 ? 'mitte' : 'rechts'; }
    fokus(lg, true); K.letzte = lg;
    bandNeu(true);
    LW.melde('kopffuss-bearbeiten', { an: true, teil: teil });
    return true;
  }
  /* speichert, was in den drei Feldern steht (ein Schritt), ohne die Bearbeitung zu beenden. true, wenn etwas gespeichert wurde. */
  function speichern() {
    if (!K || !K.zellen) return false;
    var w = werte(), neu = JSON.stringify(w);
    if (neu === K.start) return false;
    var ab = K.ab, teil = K.teil, variante = K.variante, ok = false;
    var r = LW.aendern(TEILNAME[teil] + ' bearbeiten', function (d) {
      ok = zeileAendern(d, ab, teil, function (z) { setzeVariante(z, variante, w); }, variante === 'erste');
    });
    if (r === false || !ok) { ui.toast('Die ' + TEILNAME[teil] + ' liess sich hier nicht speichern' + (ok ? '.' : ' (dieser Abschnitt hat keine eigene Marke im Text). Ändere sie über «Alle Einstellungen …».'), 'hinweis'); return false; }
    if (K) { K.start = neu; K.puffer = null; }
    return ok;
  }
  function beenden(verwerfen, still) {
    if (!K) return false;
    if (!verwerfen) speichern();
    var s = K; K = null;
    if (s.el && s.el.parentNode) s.el.remove();
    Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-kf-grenze'), function (g) { g.remove(); });
    Array.prototype.forEach.call(document.querySelectorAll('#lw-seiten .lw-seite[data-kf-edit]'), function (e) { e.removeAttribute('data-kf-edit'); });
    var sp = document.getElementById('lw-seiten'); if (sp) sp.classList.remove('lw-kf-modus');
    document.body.removeAttribute('data-lw-kf');
    if (!still) bandNeu(false);
    LW.melde('kopffuss-bearbeiten', { an: false });
    if (!still) { var r = document.querySelector('#lw-seiten .lw-seite[data-seite="' + s.seite + '"] .lw-rahmen[data-rolle="haupt"]'); if (r) { try { r.focus({ preventScroll: true }); } catch (e) { /* egal */ } } }
    return true;
  }
  /* Eine Änderung am Modell während der Bearbeitung: erst das Getippte sichern, dann ändern, dann die Felder neu aufbauen */
  function mitBearbeitung(titel, fn) {
    var g = grund(); if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var lageAlt = K ? (document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-lage')) || K.letzte || 'links' : null;
    if (K) speichern();
    var ok = LW.aendern(titel, fn);
    if (K) { K.start = null; K.puffer = null; if (K.el) K.el.remove(); K.el = null; auffrischen(); fokus(lageAlt, true); }
    return ok;
  }
  function taste(ev) {
    if (!K) return;
    var z = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-lage') : null; if (z) K.letzte = z;
    if (ev.key === 'Escape') { ev.preventDefault(); beenden(false); return; }
    if (ev.key === 'Enter') { ev.preventDefault(); return; }   // eine Zeile je Feld
    if (ev.key === 'Tab') {
      ev.preventDefault();
      var reihe = ['links', 'mitte', 'rechts'], i = reihe.indexOf(z) + (ev.shiftKey ? -1 : 1);
      if (i >= 0 && i < 3) { fokus(reihe[i], true); K.letzte = reihe[i]; }
      return;
    }
    if ((ev.metaKey || ev.ctrlKey) && /^[sp]$/i.test(ev.key)) { speichern(); }   // Speichern/Drucken: erst übernehmen, dann wie gewohnt
  }

  /* ---------- Doppelklick auf der Seite ---------- */
  LW.an('start', function () {
    var b = document.getElementById('lw-seiten'); if (!b) return;
    b.addEventListener('dblclick', function (e) {
      if (!LW.zustand.doc || LW.zustand.doc.art !== 'dokument' || LW.zustand.modus !== 'bearbeiten') return;
      var t = e.target && e.target.closest ? e.target : e.target && e.target.parentNode;
      if (!t || !t.closest || t.closest('.lw-kf-edit')) return;
      var sEl = t.closest('.lw-seite'); if (!sEl) return;
      var kfz = t.closest('.lw-kopfzeile, .lw-fusszeile');
      if (kfz) { e.preventDefault(); starten(sEl.getAttribute('data-seite'), kfz.classList.contains('lw-kopfzeile') ? 'kopf' : 'fuss', e.clientX); return; }
      var doc = LW.zustand.doc, si = seiteIndex(doc, sEl.getAttribute('data-seite')); if (si < 0) return;
      var r = sEl.getBoundingClientRect(), pf = D.seitenFormat(doc, si), mm = (e.clientY - r.top) / (r.height / pf.h), rd = raenderVon(doc, si);
      var imKoerper = !!t.closest('.lw-rahmen, .lw-objekt, [data-rahmen]');
      if (K) {
        if (mm > rd.o && mm < pf.h - rd.u || imKoerper) { e.preventDefault(); beenden(false); }
        else { e.preventDefault(); starten(sEl.getAttribute('data-seite'), mm <= rd.o ? 'kopf' : 'fuss', e.clientX); }
        return;
      }
      if (imKoerper) return;
      if (mm <= rd.o) { e.preventDefault(); starten(sEl.getAttribute('data-seite'), 'kopf', e.clientX); }
      else if (mm >= pf.h - rd.u) { e.preventDefault(); starten(sEl.getAttribute('data-seite'), 'fuss', e.clientX); }
    });
    /* Während der Bearbeitung: ein einfacher Klick in den Textkörper setzt keine Schreibmarke dorthin (wie Word); Doppelklick beendet */
    b.addEventListener('mousedown', function (e) {
      if (!K) return;
      var t = e.target && e.target.closest ? e.target : null;
      if (!t || t.closest('.lw-kf-edit')) return;
      if (t.closest('.lw-seite')) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  });
  ['doc-geaendert', 'doc-geladen', 'ansicht', 'modus', 'zoom'].forEach(function (ev) {
    LW.an(ev, function () { if (K) setTimeout(function () { if (K) auffrischen(); }, 0); });
  });
  LW.an('doc-geladen', function () { if (K && seiteIndex(LW.zustand.doc || { seiten: [] }, K.seite) < 0) beenden(true); });

  /* ---------- Befehle ---------- */
  function imModus() { var g = grund(); if (g !== true) return g; return K ? true : 'Doppelklicke zuerst in den oberen oder unteren Seitenrand.'; }
  LW.befehl('kopffuss.bearbeiten', { titel: 'Kopfzeile auf der Seite bearbeiten', aktiv: grund, ausfuehren: function (a) {
    a = a || {}; return starten(a.seite, typeof a === 'string' ? a : a.teil);
  } });
  LW.befehl('fusszeile.bearbeiten', { titel: 'Fusszeile auf der Seite bearbeiten', aktiv: grund, ausfuehren: function (a) { return starten(a && a.seite, 'fuss'); } });
  LW.befehl('kopffuss.schliessen', { titel: 'Kopf- und Fusszeile schliessen', aktiv: function () { return K ? true : 'Es ist keine Kopf- oder Fusszeile offen.'; }, ausfuehren: function () { return beenden(false); } });
  function lageTeile(l) { var p = String(l || 'unten-mitte').split('-'); return { teil: p[0] === 'oben' ? 'kopf' : 'fuss', pos: ['links', 'mitte', 'rechts'].indexOf(p[1]) >= 0 ? p[1] : 'mitte' }; }
  function formatSetzen(d, ab, fmt) {
    var k = d.kopffuss && typeof d.kopffuss === 'object' ? d.kopffuss : (d.kopffuss = {});
    k.zahl = k.zahl && typeof k.zahl === 'object' ? k.zahl : {};
    if (k.zahl.darst === 'seite' || k.zahl.darst === 'von') delete k.zahl.darst;   // die Wahl schreibt den Text selbst («Seite 1 von 3»)
    k.zahl.abschnitt = k.zahl.abschnitt && typeof k.zahl.abschnitt === 'object' ? k.zahl.abschnitt : {};
    var a = k.zahl.abschnitt[ab] && typeof k.zahl.abschnitt[ab] === 'object' ? k.zahl.abschnitt[ab] : {};
    var istRoem = a.format === 'roemisch' || (!a.format && k.zahl.format === 'roemisch');
    var jetzt = a.format || k.zahl.format || 'arabisch';
    if (fmt === 'roemisch') a.format = 'roemisch';
    else if (istRoem || jetzt !== 'arabisch') a.format = 'arabisch';   // «1», «Seite 1» …: arabisch, auch nach I/II oder a/b
    if (Object.keys(a).length) k.zahl.abschnitt[ab] = a; else delete k.zahl.abschnitt[ab];
    var sauber = KF && KF.zusatzAufraeumen ? KF.zusatzAufraeumen(k) : k;
    if (sauber) d.kopffuss = sauber; else delete d.kopffuss;
  }
  function fmtText(f) { for (var i = 0; i < FORMATE.length; i++) if (FORMATE[i][0] === f) return FORMATE[i][2]; return '{seite}'; }
  LW.befehl('kopffuss.seitenzahl', { titel: 'Seitenzahl einfügen', aktiv: grund, ausfuehren: function (a) {
    a = a || {}; var lt = lageTeile(a.lage), fmt = FORMATE.some(function (f) { return f[0] === a.format; }) ? a.format : format;
    var doc = LW.zustand.doc, si = seiteIndex(doc, K ? K.seite : LW.zustand.seitenId); if (si < 0) si = 0;
    var lg = lage(doc, si, lt.teil), variante = lg.variante;   // die Zeile, die auf dieser Seite für oben bzw. unten gilt
    var ok = mitBearbeitung('Seitenzahl einfügen', function (d) {
      zeileAendern(d, lg.ab, lt.teil, function (z) {
        var w = drei(variante === 'haupt' ? z : z[variante]);
        ['links', 'mitte', 'rechts'].forEach(function (k) { if (k !== lt.pos && NUR_ZAHL.test(String(w[k] || '').trim())) w[k] = ''; });   // eine Seitenzahl je Zeile: die alte an anderer Stelle weg
        w[lt.pos] = fmtText(fmt);
        setzeVariante(z, variante, w);
      }, variante === 'erste');
      formatSetzen(d, lg.ab, fmt);
    });
    if (ok !== false) { format = fmt; if (LW.ablage && LW.ablage.merke) LW.ablage.merke('kf-zahlformat', fmt); }
    if (!K) ui.toast('Seitenzahl eingefügt (' + LAGEN.filter(function (l) { return l[0] === (a.lage || 'unten-mitte'); }).map(function (l) { return l[1]; })[0] + ', «' + FORMATE.filter(function (f) { return f[0] === fmt; })[0][1] + '»).', 'ok');
    return ok;
  } });
  LW.befehl('kopffuss.zahlformat', { titel: 'Format der Seitenzahl', aktiv: grund, gedrueckt: function () { return false; }, ausfuehren: function (a) {
    var fmt = a && (a.format || a); if (!FORMATE.some(function (f) { return f[0] === fmt; })) return false;
    format = fmt; if (LW.ablage && LW.ablage.merke) LW.ablage.merke('kf-zahlformat', fmt);
    /* vorhandene Seitenzahlen der Zeilen dieses Abschnitts umschreiben */
    var doc = LW.zustand.doc, si = seiteIndex(doc, K ? K.seite : LW.zustand.seitenId); if (si < 0) si = 0;
    var ab = lage(doc, si, 'kopf').ab;
    return mitBearbeitung('Format der Seitenzahl', function (d) {
      ['kopf', 'fuss'].forEach(function (teil) {
        zeileAendern(d, ab, teil, function (z) {
          [z, z.erste, z.gerade].forEach(function (w) { if (!w) return; ['links', 'mitte', 'rechts'].forEach(function (k) { if (NUR_ZAHL.test(String(w[k] || '').trim())) w[k] = fmtText(fmt); }); });
        });
      });
      formatSetzen(d, ab, fmt);
    });
  } });
  LW.befehl('kopffuss.feld', { titel: 'Seitenzahl an der Schreibmarke', aktiv: imModus, ausfuehren: function (a) {
    var ph = (a && (a.ph || a)) || '{seite}'; if (PH.indexOf(ph) < 0) ph = '{seite}';
    if (!K) return false;
    var sl = window.getSelection(), r = sl && sl.rangeCount ? sl.getRangeAt(0) : null, zelle = r && r.startContainer && (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentNode);
    zelle = zelle && zelle.closest ? zelle.closest('.lw-kf-zelle') : null;
    if (!zelle || !K.el.contains(zelle)) { zelle = K.zellen[K.letzte || 'links']; r = document.createRange(); r.selectNodeContents(zelle); r.collapse(false); }
    var doc = LW.zustand.doc, c = chip(doc, seiteIndex(doc, K.seite), ph);
    r.deleteContents(); r.insertNode(c);
    var nach = document.createTextNode('​'); c.parentNode.insertBefore(nach, c.nextSibling);
    var r2 = document.createRange(); r2.setStart(nach, 1); r2.collapse(true); sl.removeAllRanges(); sl.addRange(r2);
    try { zelle.focus({ preventScroll: true }); } catch (e) { /* egal */ }
    K.puffer = werte();
    return true;
  } });
  function schalter(id, titel, feld) {
    LW.befehl(id, { titel: titel, aktiv: grund,
      gedrueckt: function () { var doc = LW.zustand.doc; if (!doc || doc.art !== 'dokument') return false; var si = seiteIndex(doc, K ? K.seite : LW.zustand.seitenId); if (si < 0) si = 0; return !!lage(doc, si, K ? K.teil : 'kopf').zeile[feld]; },
      ausfuehren: function () {
        var doc = LW.zustand.doc, si = seiteIndex(doc, K ? K.seite : LW.zustand.seitenId); if (si < 0) si = 0;
        var lg = lage(doc, si, K ? K.teil : 'kopf'), an = !lg.zeile[feld];
        return mitBearbeitung(titel, function (d) {
          ['kopf', 'fuss'].forEach(function (teil) {
            zeileAendern(d, lg.ab, teil, function (z) {
              if (feld === 'ersteAnders') { z.ersteAnders = an; if (!an) delete z.erste; else z.erste = drei(z.erste); }
              else { z.geradeAnders = an; if (!an) delete z.gerade; else z.gerade = drei(z.gerade || z); }   // wie Word: die geraden Seiten beginnen mit dem bisherigen Inhalt
            }, feld === 'ersteAnders');
          });
        });
      } });
  }
  schalter('kopffuss.erste-anders', 'Erste Seite anders', 'ersteAnders');
  schalter('kopffuss.gerade-anders', 'Gerade und ungerade Seiten anders', 'geradeAnders');
  LW.befehl('kopffuss.abstand', { titel: 'Abstand der Kopf- oder Fusszeile vom Seitenrand', versteckt: true, aktiv: grund, ausfuehren: function (a) {
    if (!a || (a.teil !== 'kopf' && a.teil !== 'fuss')) return false;
    var mm = Math.round(+a.mm * 10) / 10; if (!(mm >= 3 && mm <= 60)) { ui.toast('Der Abstand muss zwischen 0,3 und 6 cm liegen.', 'hinweis'); return false; }
    return mitBearbeitung(a.teil === 'kopf' ? 'Abstand der Kopfzeile' : 'Abstand der Fusszeile', function (d) {
      var k = d.kopffuss && typeof d.kopffuss === 'object' ? d.kopffuss : (d.kopffuss = {});
      k.abstand = k.abstand && typeof k.abstand === 'object' ? k.abstand : {};
      k.abstand[a.teil] = mm;
    });
  } });
  function abstandJetzt(teil) {
    var doc = LW.zustand.doc; if (!doc || doc.art !== 'dokument') return 0;
    var si = seiteIndex(doc, K ? K.seite : LW.zustand.seitenId); if (si < 0) si = 0;
    var rd = D.seitenRaender(doc, si), pf = D.seitenFormat(doc, si);
    var mm = teil === 'kopf' ? D.kopfOben(doc, rd) : pf.h - D.fussOben(doc, rd, pf) - D.KF_HOEHE;
    return Math.round(mm * 10) / 100;
  }

  /* ---------- Kontextreiter «Kopf- und Fusszeile» ---------- */
  function menuSeitenzahl() {
    var e = LAGEN.map(function (l) { return { text: l[1] + ' («' + FORMATE.filter(function (f) { return f[0] === format; })[0][1] + '»)', aktion: function () { LW.fuehreAus('kopffuss.seitenzahl', { lage: l[0], format: format }); } }; });
    e.push('trenner');
    e.push({ text: 'Seitenzahl an der Schreibmarke', aktion: function () { LW.fuehreAus('kopffuss.feld', { ph: '{seite}' }); } });
    return e;
  }
  function menuFormat() {
    return FORMATE.map(function (f) { return { text: (f[0] === format ? '✓ ' : '') + f[1], aktion: function () { LW.fuehreAus('kopffuss.zahlformat', { format: f[0] }); } }; });
  }
  function menuFeld() {
    return PH.map(function (ph) { return { text: PH_NAME[ph], aktion: function () { LW.fuehreAus('kopffuss.feld', { ph: ph }); } }; });
  }
  function reiter() {
    var T = LW.bandO_T, G = LW.bandO_G;
    return { id: 'k-kopffuss', name: 'Kopf- und Fusszeile', kontext: true, taste: 'KF', wennDa: function () { return !!K; }, gruppen: [
      G('k-kf-zahl', [
        T({ b: 'kopffuss.seitenzahl', gr: 'g', kurz: 'Seitenzahl', sym: 'liste-nummer', pfeil: true, menu: menuSeitenzahl, tipp: 'Seitenzahl einfügen: oben oder unten, links, Mitte oder rechts', taste: 'SZ' }),
        { stapel: [
          T({ b: 'kopffuss.zahlformat', gr: 'k', kurz: 'Format', sym: 'liste-nummer', pfeil: true, menu: menuFormat, tipp: 'Format der Seitenzahl: 1, Seite 1, Seite 1 von 3, – 1 –, i, ii, iii', taste: 'FO' }),
          T({ b: 'kopffuss.feld', gr: 'k', kurz: 'Feld', sym: 'text', pfeil: true, menu: menuFeld, tipp: 'Feld an der Schreibmarke: Seitenzahl, Anzahl Seiten, Titel, Kapitel, Datum', taste: 'FE' })
        ] }
      ], { name: 'Seitenzahl', sym: 'liste-nummer', prio: 2 }),
      G('k-kf-optionen', [
        { stapel: [
          { haken: 'kopffuss.erste-anders', kurz: 'Erste Seite anders', taste: 'ES' },
          { haken: 'kopffuss.gerade-anders', kurz: 'Gerade und ungerade Seiten anders', taste: 'GU' }
        ] }
      ], { name: 'Optionen', sym: 'seite', prio: 3 }),
      G('k-kf-lage', [
        { titel: 'Abstand vom Rand', zahlen: [
          { zahl: 'kf-abstand-kopf', label: 'Kopfzeile oben:', einheit: 'cm', min: 0.3, max: 6, schritt: 0.1, taste: 'KO',
            lese: function () { return abstandJetzt('kopf'); }, schreibe: function (w) { return LW.fuehreAus('kopffuss.abstand', { teil: 'kopf', mm: w * 10 }); }, tipp: function () { return 'Abstand der Kopfzeile vom oberen Seitenrand'; } },
          { zahl: 'kf-abstand-fuss', label: 'Fusszeile unten:', einheit: 'cm', min: 0.3, max: 6, schritt: 0.1, taste: 'FU',
            lese: function () { return abstandJetzt('fuss'); }, schreibe: function (w) { return LW.fuehreAus('kopffuss.abstand', { teil: 'fuss', mm: w * 10 }); }, tipp: function () { return 'Abstand der Fusszeile vom unteren Seitenrand'; } }
        ] }
      ], { name: 'Position', sym: 'einzug', prio: 4 }),
      G('k-kf-mehr', [
        T({ b: 'kopffuss.zeigen', gr: 'k', kurz: 'Alle Einstellungen …', sym: 'einstellungen', tipp: 'Dialog «Kopf- und Fusszeile»: Vorlagen, Gestaltung, Abschnitte', taste: 'DE' })
      ], { name: 'Einstellungen', sym: 'einstellungen', prio: 5 }),
      G('k-kf-schliessen', [
        T({ b: 'kopffuss.schliessen', gr: 'g', kurz: 'Schliessen', sym: 'schliessen', tipp: 'Kopf- und Fusszeile schliessen (Esc)', taste: 'C' })
      ], { name: 'Schliessen', sym: 'schliessen', prio: 1, fest: true })
    ] };
  }
  LW.an('start', function () {
    if (LW.BAND_O && Array.isArray(LW.BAND_O.kontext) && LW.bandO_T && LW.bandO_G && !LW.BAND_O.kontext.some(function (r) { return r.id === 'k-kopffuss'; })) {
      try { LW.BAND_O.kontext.push(reiter()); } catch (e) { console.error('LW Kopf/Fuss Reiter', e); }
    }
  });
  /* Der Dialog arbeitet am Modell: vorher das Getippte übernehmen und die Bearbeitung schliessen, sonst überschriebe sie später seine Änderungen */
  if (LW.befehle['kopffuss.zeigen']) { var dialogAlt = LW.befehle['kopffuss.zeigen'].ausfuehren; LW.befehle['kopffuss.zeigen'].ausfuehren = function (arg) { var t = K ? K.teil : null; if (K) beenden(false); return dialogAlt.call(this, arg || t); }; }
  LW.kopffussDirekt = { starten: starten, beenden: beenden, speichern: speichern, offen: function () { return K ? { seite: K.seite, teil: K.teil, variante: K.variante, ab: K.ab } : null; }, werte: werte, FORMATE: FORMATE };
})();
