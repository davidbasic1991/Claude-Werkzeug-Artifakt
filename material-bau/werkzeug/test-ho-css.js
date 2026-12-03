/* test-ho-css.js: LW.hoCss (src/js/35j-ho-css.js), Task 4.2 «CSS-Regeln in <style> bearbeiten» (D13), reine Logik ohne Browser.
   Teil A: Leser (Kommentare, Strings, url(), verschachtelte @-Blöcke, Escapes, CRLF, mehrzeilige Selektoren, benutzerdefinierte Eigenschaften).
   Teil B: setze (ändern, neu, entfernen, !important, Fehler). Teil C: neueRegel. Teil D: Bytes ausserhalb der Änderung = 0 (exakter Vergleich).
   Teil E: Zufallstest, 200 Änderungen auf ho-proben/css-a|b|c.html. Teil F: Kopien echter Dossiers (nur lesen), falls vorhanden.
   Musterdateien selbst geschrieben. Aufruf: node material-bau/werkzeug/test-ho-css.js [Ordner-mit-Dossier-Kopien]  (Exit 1 bei Fehler) */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(n, b) { if (b) ok++; else { fehler++; console.log('FEHLER: ' + n); } }
function gleich(n, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(n + (x === y ? '' : '\n ist:  ' + x + '\n soll: ' + y), x === y); }
var ctx = { console: console, TextEncoder: TextEncoder }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'lib-neu', 'parse5.js'), 'utf8'), ctx);
ctx.LW = {};
vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '35b-ho-quelle.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '35j-ho-css.js'), 'utf8'), ctx);
var Q = ctx.LW.hoQuelle, C = ctx.LW.hoCss;
function probe(n) { return fs.readFileSync(path.join(__dirname, 'ho-proben', n), 'utf8'); }
function hole(src) { var a = Q.analysiere(src); return { a: a, r: C.regeln(a) }; }
function regelMit(r, sel, media) { for (var i = 0; i < r.length; i++) if (r[i].selektor === sel && (media === undefined || r[i].media === media)) return r[i]; return null; }
function eig(R, name) { for (var i = R.eigenschaften.length - 1; i >= 0; i--) if (R.eigenschaften[i].name === name) return R.eigenschaften[i]; return null; }
function ist(x) { return typeof x === 'string'; }
/* Bytes ausserhalb [s, eAlt) der alten Quelle sind in der neuen exakt gleich; gibt den neuen Mittelteil zurück (oder null) */
function mitte(alt, neu, s, eAlt) {
  var hinten = alt.length - eAlt;
  if (neu.length < s + hinten) return null;
  if (neu.slice(0, s) !== alt.slice(0, s)) return null;
  if (neu.slice(neu.length - hinten) !== alt.slice(eAlt)) return null;
  return neu.slice(s, neu.length - hinten);
}

/* ================= Teil A: Leser ================= */
var A = probe('css-a.html'), ha = hole(A), ra = ha.r;
gleich('A1 css-a: Anzahl Regeln', ra.length, 12);
gleich('A1 Nummern 1..n in Reihenfolge', ra.map(function (x) { return x.nr; }), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
gleich('A1 Selektoren', ra.map(function (x) { return x.selektor; }), [':root', 'body', '.band', 'h1, h2.titel, .band > p', '.band', '.raster', '@page', '@font-face', '@keyframes puls', '.zweit', '.leer', '.einzeilig']);
gleich('A1 styleQ: 2 verschiedene <style>', ra.map(function (x) { return x.styleQ === ra[0].styleQ ? 1 : 2; }), [1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2]);
pruefe('A1 styleQ zeigt auf ein style-Element', ha.a.el[ra[0].styleQ - 1].tagName === 'style' && ha.a.el[ra[9].styleQ - 1].tagName === 'style' && ra[0].styleQ !== ra[9].styleQ);
gleich('A2 media', ra.map(function (x) { return x.media || null; }), [null, null, null, null, '@media print', '@media print > @supports (display: grid)', null, null, null, null, null, null]);
gleich('A2 bearbeitbar', ra.map(function (x) { return x.bearbeitbar; }), [true, true, true, true, true, true, false, false, false, true, true, true]);
gleich('A3 Positionen: Text der Regel', ra.map(function (x) { return A.slice(x.s, x.e); }).slice(0, 3), [
  ':root {\n  --farbe: #336699;\n  --abstand: 8px;\n}', 'body {\n  margin: 0;\n  font-family: "Century Gothic", Arial, sans-serif;\n}',
  '.band {\n  background: var(--farbe) !important;\n  color: #fff;\n  padding: 4px 8px\n}']);
gleich('A3 mehrzeiliger Selektor, Rohtext', A.slice(ra[3].s, ra[3].s + 23), 'h1,\nh2.titel,\n.band > p');
var band = ra[2];
gleich('A4 .band Eigenschaften', band.eigenschaften.map(function (p) { return [p.name, p.wert, p.wichtig]; }), [['background', 'var(--farbe)', true], ['color', '#fff', false], ['padding', '4px 8px', false]]);
gleich('A4 Positionen der Eigenschaft', band.eigenschaften.map(function (p) { return A.slice(p.s, p.e); }), ['background: var(--farbe) !important', 'color: #fff', 'padding: 4px 8px']);
gleich('A5 Kommentar nach ; gehört nicht zur Eigenschaft', ra[3].eigenschaften.map(function (p) { return [p.name, p.wert]; }), [['font-size', '12pt'], ['margin', '0 0 4mm 0']]);
gleich('A6 @page/@font-face/@keyframes: Text mit eigenem Selektor', [A.slice(ra[6].s, ra[6].e), A.slice(ra[8].s, ra[8].e)], ['@page { size: A4; margin: 10mm; }', '@keyframes puls { from { opacity: 0 } to { opacity: 1 } }']);
gleich('A6 @keyframes ohne Eigenschaften, @page mit', [ra[8].eigenschaften.length, ra[6].eigenschaften.length], [0, 2]);
gleich('A7 Regel ohne Eigenschaften', ra[10].eigenschaften, []);
gleich('A7 letzte Eigenschaft ohne Semikolon', ra[11].eigenschaften.map(function (p) { return [p.name, p.wert, p.semi !== null]; }), [['color', 'blue', true], ['margin', '0', false]]);

var C1 = probe('css-c.html'), hc = hole(C1), rc = hc.r;
gleich('A8 css-c: Anzahl Regeln (@charset/@import zählen nicht)', rc.length, 13);
gleich('A8 Selektoren', rc.map(function (x) { return x.selektor; }), ['.a\\{b', '.s::before', '.u', '.u2', '.k , .k2', '.v', '.n', '.nokomma', '[data-x="a}b"] , a[href$=\';\']', '.m2', '.m1', '.l', '.last']);
gleich('A8 media verschachtelt', rc.map(function (x) { return x.media || null; }).slice(8), [null, '@media (min-width: 600px) and (max-width: 900px) > @media print', '@media (min-width: 600px) and (max-width: 900px)', '@layer base', null]);
function eigs(R) { return R.eigenschaften.map(function (p) { return [p.name, p.wert, p.wichtig]; }); }
gleich('A9 Escape im Selektor (.a\\{b)', eigs(rc[0]), [['color', 'red', false]]);
gleich('A9 Strings mit } ; {', eigs(rc[1]), [['content', '"}; {"', false], ['quotes', '\'"\' \'"\'', false]]);
gleich('A9 url() ohne Anführungszeichen mit ; \' <', eigs(rc[2]), [['background', 'url(data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M0 0h1;v1\'/></svg>) no-repeat', false], ['color', 'blue', false]]);
gleich('A9 url("…;…)…") mit Leerraum', eigs(rc[3]), [['background-image', 'url( "a;b)c.png" )', false], ['border', '1px solid', false]]);
gleich('A9 Kommentare im Selektor und im Wert, !IMPORTANT', eigs(rc[4]), [['margin', '0 /* ; } */ 1px', false], ['padding', '0', true]]);
gleich('A9 benutzerdefiniert mit {…;…}, leer, calc((…))', eigs(rc[5]), [['--obj', '{ a: b; c: d }', false], ['--leer', '', false], ['width', 'calc(100% - (2 * 4px))', false]]);
gleich('A9 verschachtelte Regel (&:hover) wird übersprungen', eigs(rc[6]), [['color', 'red', false], ['margin', '0', false]]);
gleich('A9 doppelte Semikolons', eigs(rc[7]), [['color', 'red', false], ['margin', '1px', false]]);
gleich('A9 Selektor mit } und ; in Strings', eigs(rc[8]), [['top', '0', false]]);
gleich('A9 .last nach allem', eigs(rc[12]), [['w', '1', false]]);
gleich('A9 Regel-Ende liegt hinter der Klammer', C1.slice(rc[6].s, rc[6].e), '.n { color: red; &:hover { color: blue; } margin: 0; }');

var B = probe('css-b.html'), hb = hole(B), rb = hb.r;
pruefe('A10 css-b hat CRLF', /\r\n/.test(B) && hb.a.zeilenende === '\r\n');
gleich('A10 CRLF: Regeln und Selektoren', rb.map(function (x) { return x.selektor; }), ['.band', '.rand', '.leer', '.eins']);
gleich('A10 CRLF: Eigenschaften', eigs(rb[0]), [['color', '#fff', false], ['margin', '0', false]]);
gleich('A10 Selektor in eigener Zeile, Klammer darunter: Rohtext', B.slice(rb[0].s, rb[0].s + 5), '.band');

// A11 style-Elemente, die nicht gelten: in <template> nicht; <style> im Body zählt; Reihenfolge der Datei
var T = '<head><style>.a{x:1}</style></head><body><template><style>.t{x:1}</style></template><style>.b{y:2}</style></body>';
gleich('A11 template-style zählt nicht, Body-style schon', hole(T).r.map(function (x) { return x.selektor; }), ['.a', '.b']);
gleich('A11 Datei ohne style', hole('<p>x</p>').r, []);
gleich('A11 leeres style', hole('<style></style>').r, []);
gleich('A11 Block nicht geschlossen: Regel endet am Textende', hole('<style>.a{x:1;y:2</style>').r.map(function (x) { return [x.selektor, x.eigenschaften.length]; }), [['.a', 2]]);
gleich('A11 CDO/CDC-Marken', hole('<style><!--\n.a{x:1}\n--></style>').r.map(function (x) { return x.selektor; }), ['.a']);

/* ================= Teil B: setze ================= */
// B1 Wert ändern: nur der Wert-Ausschnitt, !important bleibt
var n1 = C.setze(ha.a, 3, 'background', 'red');
gleich('B1 !important bleibt bei Wertänderung', mitte(A, n1, band.eigenschaften[0].wertS, band.eigenschaften[0].wertE), 'red');
pruefe('B1 Text', n1 === A.replace('background: var(--farbe) !important', 'background: red !important'));
var n2 = C.setze(ha.a, 3, 'background', 'blue !important');
pruefe('B1 Wert mit eigenem !important ersetzt auch das alte', n2 === A.replace('var(--farbe) !important', 'blue !important'));
var n3 = C.setze(ha.a, 3, 'color', '#000 !important');
pruefe('B1 !important neu dazu', n3 === A.replace('color: #fff;', 'color: #000 !important;'));
pruefe('B1 Gross/klein im Namen: COLOR findet color', C.setze(ha.a, 3, 'COLOR', 'red') === A.replace('color: #fff;', 'color: red;'));
pruefe('B1 letzte Eigenschaft ohne Semikolon', C.setze(ha.a, 3, 'padding', '0') === A.replace('padding: 4px 8px\n', 'padding: 0\n'));
pruefe('B1 gleicher Wert: Quelle unverändert', C.setze(ha.a, 3, 'color', '#fff') === A);
pruefe('B1 Wert mit Kommentar-Rest: nur Wert', C.setze(hc.a, 5, 'margin', '2px') === C1.replace('margin: 0 /* ; } */ 1px', 'margin: 2px'));
pruefe('B1 benutzerdefinierte Eigenschaft mit Klammern', C.setze(hc.a, 6, '--obj', '1') === C1.replace('--obj: { a: b; c: d }', '--obj: 1'));
pruefe('B1 Wert mit Semikolon im String ist erlaubt', C.setze(hc.a, 1, 'color', '"a;b}"') === C1.replace('.a\\{b { color: red;', '.a\\{b { color: "a;b}";'));
// B2 neu anlegen
pruefe('B2 neu, mehrzeilig: Einzug und Doppelpunkt wie vorhanden', C.setze(ha.a, 2, 'padding', '1px') === A.replace('sans-serif;\n}', 'sans-serif;\n  padding: 1px;\n}'));
pruefe('B2 neu, letzte Eigenschaft ohne Semikolon: Semikolon davor, keines dahinter', C.setze(ha.a, 3, 'margin', '0') === A.replace('padding: 4px 8px\n', 'padding: 4px 8px;\n  margin: 0\n'));
pruefe('B2 neu, einzeilig mit Semikolon', C.setze(ha.a, 5, 'margin', '0') === A.replace('.band { color: #000; }', '.band { color: #000; margin: 0; }'));
pruefe('B2 neu, einzeilig kompakt ohne Leerraum', C.setze(ha.a, 12, 'top', '1px') === A.replace('color:blue;margin:0}', 'color:blue;margin:0;top:1px}'));
pruefe('B2 neu, einzeilig ohne Semikolon am Ende', C.setze(ha.a, 10, 'top', '1px') === A.replace('.zweit { color: red }', '.zweit { color: red; top: 1px }'));
pruefe('B2 neu in leerer Regel {}', C.setze(ha.a, 11, 'top', '1px') === A.replace('.leer {}', '.leer {top: 1px;}'));
pruefe('B2 neu in Regel mit Klammer in eigener Zeile (css-b, CRLF)', C.setze(hb.a, 1, 'top', '1px') === B.replace('margin: 0;\r\n', 'margin: 0;\r\n\t\t\ttop: 1px;\r\n'));
pruefe('B2 neu in leerer Regel, mehrzeilig, CRLF, Tabs', C.setze(hb.a, 3, 'top', '1px') === B.replace('.leer\r\n\t\t{\r\n\t\t}', '.leer\r\n\t\t{\r\n\t\t\ttop: 1px;\r\n\t\t}'));
pruefe('B2 neu in .rand (einzeilig, ohne ; am Ende)', C.setze(hb.a, 2, 'top', '1px') === B.replace('padding: 2px }', 'padding: 2px; top: 1px }'));
pruefe('B2 neu nach verschachtelter Regel: nach der letzten Eigenschaft', C.setze(hc.a, 7, 'top', '1px') === C1.replace('margin: 0; }\n.nokomma', 'margin: 0; top: 1px; }\n.nokomma'));
pruefe('B2 neu mit benutzerdefiniertem Namen', C.setze(ha.a, 1, '--x', '1') === A.replace('--abstand: 8px;\n}', '--abstand: 8px;\n  --x: 1;\n}'));
// B3 entfernen
pruefe('B3 entfernen, eigene Zeile: Zeile samt Zeilenende weg', C.setze(ha.a, 3, 'color', null) === A.replace('  color: #fff;\n', ''));
pruefe('B3 entfernen, erste Eigenschaft', C.setze(ha.a, 2, 'margin', null) === A.replace('  margin: 0;\n  font-family', '  font-family'));
pruefe('B3 entfernen, letzte ohne Semikolon: ganze Zeile', C.setze(ha.a, 3, 'padding', null) === A.replace('  padding: 4px 8px\n', ''));
pruefe('B3 entfernen, einzeilig erste', C.setze(ha.a, 12, 'color', null) === A.replace('.einzeilig{color:blue;margin:0}', '.einzeilig{margin:0}'));
pruefe('B3 entfernen, einzeilig letzte ohne Semikolon', C.setze(ha.a, 12, 'margin', null) === A.replace('.einzeilig{color:blue;margin:0}', '.einzeilig{color:blue;}'));
pruefe('B3 entfernen, einzeilig einzige mit Leerraum', C.setze(ha.a, 10, 'color', null) === A.replace('.zweit { color: red }', '.zweit { }'));
pruefe('B3 entfernen, einzeilig mittendrin', C.setze(ha.a, 5, 'color', null) === A.replace('.band { color: #000; }', '.band { }'));
pruefe('B3 entfernen CRLF', C.setze(hb.a, 1, 'color', null) === B.replace('\t\t\tcolor: #fff;\r\n', ''));
pruefe('B3 entfernen, Kommentar hinter der Eigenschaft bleibt', C.setze(ha.a, 4, 'font-size', null) === A.replace('  font-size: 12pt; /* Kommentar mit } und ; */\n', '  /* Kommentar mit } und ; */\n'));
pruefe('B3 entfernen einer Eigenschaft mit !important', C.setze(ha.a, 3, 'background', null) === A.replace('  background: var(--farbe) !important;\n', ''));
// doppelte Eigenschaft: ändern trifft die letzte (sie gilt), entfernen alle
var D = '<style>\n.d {\n  display: -webkit-box;\n  display: flex;\n  color: red;\n}\n</style>', hd = hole(D);
pruefe('B4 doppelter Name: ändern trifft die letzte', C.setze(hd.a, 1, 'display', 'grid') === D.replace('display: flex;', 'display: grid;'));
pruefe('B4 doppelter Name: entfernen nimmt alle', C.setze(hd.a, 1, 'display', null) === D.replace('  display: -webkit-box;\n  display: flex;\n', ''));
// B5 Fehler
gleich('B5 Regel fehlt', C.setze(ha.a, 99, 'color', 'red'), { fehler: 'regel' });
gleich('B5 Regel 0', C.setze(ha.a, 0, 'color', 'red'), { fehler: 'regel' });
gleich('B5 nr keine Zahl', C.setze(ha.a, 'x', 'color', 'red'), { fehler: 'regel' });
gleich('B5 @page nicht bearbeitbar', C.setze(ha.a, 7, 'size', 'A5'), { fehler: 'nicht-bearbeitbar' });
gleich('B5 @font-face nicht bearbeitbar', C.setze(ha.a, 8, 'font-family', '"Y"'), { fehler: 'nicht-bearbeitbar' });
gleich('B5 @keyframes nicht bearbeitbar', C.setze(ha.a, 9, 'opacity', '1'), { fehler: 'nicht-bearbeitbar' });
gleich('B5 Eigenschaft zum Entfernen fehlt', C.setze(ha.a, 3, 'top', null), { fehler: 'eigenschaft' });
['a;b', 'a}b', 'a{b', 'red; x: 1', '"offen', '/* offen', 'url(offen', 'a)', 'x </style> y', '', '   '].forEach(function (w) {
  gleich('B5 ungültiger Wert «' + w + '»', C.setze(ha.a, 3, 'color', w), { fehler: 'wert' });
});
['', 'a b', 'a:b', 'a;', '1a', '{', 'a{'].forEach(function (nm) {
  gleich('B5 ungültiger Name «' + nm + '»', C.setze(ha.a, 3, nm, 'red'), { fehler: 'name' });
});

/* ================= Teil C: neueRegel ================= */
var nr1 = C.neueRegel(ha.a, '.neu');
pruefe('C1 am Ende des letzten <style>, Stil wie die letzte Regel (einzeilig, Leerraum vor {)', nr1 === A.replace('.einzeilig{color:blue;margin:0}\n</style>', '.einzeilig{color:blue;margin:0}\n.neu{}\n</style>'));
var hn = hole(nr1);
gleich('C1 neue Regel wird gelesen, ohne Eigenschaften', [hn.r.length, hn.r[12].selektor, hn.r[12].eigenschaften.length, hn.r[12].bearbeitbar], [13, '.neu', 0, true]);
gleich('C1 danach Eigenschaft anlegen geht', hole(C.setze(hn.a, 13, 'color', 'red')).r[12].eigenschaften.map(function (p) { return p.name + '=' + p.wert; }), ['color=red']);
var m1 = '<style>\n.a {\n  x: 1;\n}\n\n.b {\n  y: 2;\n}\n</style>';
pruefe('C2 mehrzeilig, Leerzeile zwischen Regeln wie vorher', C.neueRegel(Q.analysiere(m1), '.c') === '<style>\n.a {\n  x: 1;\n}\n\n.b {\n  y: 2;\n}\n\n.c {\n}\n</style>');
pruefe('C2 danach Eigenschaft: gleicher Einzug', C.setze(Q.analysiere(C.neueRegel(Q.analysiere(m1), '.c')), 3, 'z', '3') === '<style>\n.a {\n  x: 1;\n}\n\n.b {\n  y: 2;\n}\n\n.c {\n  z: 3;\n}\n</style>');
var m2 = '<head>\n  <style>\n    .a {\n      x: 1;\n    }\n  </style>\n</head>';
pruefe('C3 eingerückt: Einzug der Regel übernommen', C.neueRegel(Q.analysiere(m2), '.b') === '<head>\n  <style>\n    .a {\n      x: 1;\n    }\n    .b {\n    }\n  </style>\n</head>');
pruefe('C4 CRLF', C.neueRegel(hb.a, '.neu') === B.replace('.eins{color:red}\r\n', '.eins{color:red}\r\n\t\t.neu{}\r\n'));
pruefe('C5 leeres <style>', C.neueRegel(Q.analysiere('<style></style>'), '.a') === '<style>\n.a {\n}\n</style>');
pruefe('C5 style nur mit Leerraum', C.neueRegel(Q.analysiere('<style>\n</style>'), '.a') === '<style>\n.a {\n}\n</style>');
pruefe('C5 style nur mit Kommentar bleibt', C.neueRegel(Q.analysiere('<style>/* k */</style>'), '.a') === '<style>/* k */\n.a {\n}\n</style>');
pruefe('C6 nach der letzten Regel, auch wenn sie ein @media ist: ausserhalb', C.neueRegel(Q.analysiere('<style>\n@media print {\n  .a { x: 1 }\n}\n</style>'), '.b') === '<style>\n@media print {\n  .a { x: 1 }\n}\n.b {\n}\n</style>');
var kein = '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>t</title>\n</head>\n<body></body>\n</html>';
pruefe('C7 ohne <style>: neues <style> am Ende von <head>, Einzug der Kinder', C.neueRegel(Q.analysiere(kein), '.a') === kein.replace('  <title>t</title>\n</head>', '  <title>t</title>\n  <style>\n  .a {\n  }\n  </style>\n</head>'));
pruefe('C7 <head> in einer Zeile', C.neueRegel(Q.analysiere('<head><title>t</title></head><body></body>'), '.a') === '<head><title>t</title><style>\n.a {\n}\n</style></head><body></body>');
gleich('C7 kein <head> mit Endtag und kein <style>: Fehler statt Raten', C.neueRegel(Q.analysiere('<p>x</p>'), '.a'), { fehler: 'ort' });
['', '  ', '.a {', '.a }', '.a; .b', '@media x', '.a /* offen', '.a[x="', '</style>', '.a)'].forEach(function (sl) {
  gleich('C8 ungültiger Selektor «' + sl + '»', C.neueRegel(ha.a, sl), { fehler: 'selektor' });
});
pruefe('C8 Selektor mit Strings und Kommas', ist(C.neueRegel(ha.a, '.a[x="}"], .b:not(.c)')));
pruefe('C8 Selektor wird getrimmt', C.neueRegel(ha.a, '  .neu \n') === nr1);

/* ================= Teil D: Bytes ausserhalb = 0 (exakt) ================= */
// jede mögliche Änderung an jeder Eigenschaft jeder bearbeitbaren Regel in 4 Dateien: ausserhalb des Wert-Ausschnitts nichts anders
var dN = 0;
[A, B, C1, D, probe('a-lernpfad.html')].forEach(function (src, k) {
  var h = hole(src);
  h.r.forEach(function (R) {
    if (!R.bearbeitbar) return;
    R.eigenschaften.forEach(function (p, pi) {
      if (R.eigenschaften.slice(pi + 1).some(function (q) { return q.name === p.name; })) return;   // doppelter Name: setze trifft die letzte
      var neu = C.setze(h.a, R.nr, p.name, 'X1 "q;}" url(a;b)');
      if (!ist(neu)) { pruefe('D1 Datei ' + k + ' Regel ' + R.nr + ' ' + p.name + ' lieferte Fehler ' + JSON.stringify(neu), false); return; }
      var m = mitte(src, neu, p.wertS, p.wertE);
      dN++;
      pruefe('D1 Datei ' + k + ' Regel ' + R.nr + ' ' + p.name + ': ausserhalb [wertS, wertE) nichts anders', m === 'X1 "q;}" url(a;b)');
      var e = C.setze(h.a, R.nr, p.name, null);
      dN++;
      var Rr = R, ps = p, rest = ist(e) && e.length < src.length;
      pruefe('D1 Datei ' + k + ' Regel ' + R.nr + ' ' + p.name + ': Entfernen verkürzt, ausserhalb der Regel nichts anders', rest && e.slice(0, Rr.s) === src.slice(0, Rr.s) && e.endsWith(src.slice(Rr.e)));
    });
  });
});
console.log('Teil D: ' + dN + ' Änderungen einzeln geprüft');

/* ================= Teil E: Zufallstest ================= */
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var rnd = mulberry(20261203);
function wahl(l) { return l[Math.floor(rnd() * l.length)]; }
var NAMEN = ['color', 'margin', 'padding', 'top', 'background', 'font-size', '--v', 'display', 'content', 'border'];
var WERTE = ['red', '12px', '0', 'url(a;b.png) no-repeat', '"}"', 'calc(1px + (2 * 3px))', '1px !important', '#fff', "'a;b'", 'var(--x, {})'.replace('{}', '1')];
function kopie(R) { return R.eigenschaften.map(function (p) { return p.name + '|' + p.wert + '|' + p.wichtig; }); }
var Z = { change: 0, add: 0, remove: 0, regel: 0 }, zahl = 200, dateien = ['css-a.html', 'css-b.html', 'css-c.html'], src = {};
dateien.forEach(function (n) { src[n] = probe(n); });
for (var z = 0; z < zahl; z++) {
  var dn = dateien[z % 3], alt = src[dn], h = hole(alt), rl = h.r.filter(function (x) { return x.bearbeitbar; });
  var op = wahl(['change', 'add', 'remove', 'change', 'add', 'regel']), R = wahl(rl), neu, soll, nm;
  var ctxS = ' [' + z + ' ' + dn + ' ' + op + ' Regel ' + R.nr + ']';
  if (op === 'regel') {
    var sel = wahl(['.r' + z, 'p.x' + z + ', div > .y', '#i' + z + ':hover']);
    neu = C.neueRegel(h.a, sel); Z.regel++;
    if (!ist(neu)) { pruefe('E neueRegel Fehler' + ctxS, false); continue; }
    var pt = Q.patch(alt, neu), h2 = hole(neu);
    pruefe('E reine Einfügung' + ctxS, pt.alt === '' && pt.neu.indexOf(sel) >= 0 && neu.length === alt.length + pt.neu.length);
    pruefe('E eine Regel mehr, am Ende des letzten style, leer' + ctxS, h2.r.length === h.r.length + 1 && h2.r[h2.r.length - 1].selektor === sel && h2.r[h2.r.length - 1].eigenschaften.length === 0);
    pruefe('E alle alten Regeln unverändert' + ctxS, h.r.every(function (x, i) { return JSON.stringify(kopie(x)) === JSON.stringify(kopie(h2.r[i])) && x.selektor === h2.r[i].selektor; }));
    src[dn] = neu; continue;
  }
  var vorh = R.eigenschaften.filter(function (p) { return p.name === nm; });
  if (op === 'remove') {
    if (!R.eigenschaften.length) { z--; continue; }
    nm = wahl(R.eigenschaften).name; soll = R.eigenschaften.filter(function (p) { return p.name !== nm; });
    neu = C.setze(h.a, R.nr, nm, null); Z.remove++;
  } else {
    nm = op === 'change' && R.eigenschaften.length ? wahl(R.eigenschaften).name : wahl(NAMEN);
    var w = wahl(WERTE), alte = R.eigenschaften.filter(function (p) { return p.name === nm; }), L = alte[alte.length - 1];
    neu = C.setze(h.a, R.nr, nm, w);
    if (L) {
      Z.change++;
      var wImp = /!important$/.test(w), wBlank = w.replace(/\s*!important$/, '');
      soll = R.eigenschaften.map(function (p) { return p === L ? { name: p.name, wert: wBlank, wichtig: wImp || p.wichtig } : p; });
    } else { Z.add++; soll = R.eigenschaften.concat([{ name: nm, wert: w.replace(/\s*!important$/, ''), wichtig: /!important$/.test(w) }]); }
    if (L && ist(neu)) { var mm = mitte(alt, neu, L.wertS, /!important$/.test(w) ? L.e : L.wertE); pruefe('E Änderung nur im Wert-Ausschnitt' + ctxS, mm === w); }
  }
  if (!ist(neu)) { pruefe('E Fehler' + ctxS + ' ' + JSON.stringify(neu), false); continue; }
  pruefe('E ausserhalb der Regel Byte für Byte gleich' + ctxS, neu.slice(0, R.s) === alt.slice(0, R.s) && neu.endsWith(alt.slice(R.e)));
  var h3 = hole(neu), R3 = h3.r[R.nr - 1];
  pruefe('E Regelzahl gleich' + ctxS, h3.r.length === h.r.length);
  pruefe('E gleiche Regel gleicher Selektor' + ctxS, R3 && R3.selektor === R.selektor && R3.media === R.media);
  gleich('E Eigenschaften der Regel wie erwartet' + ctxS, R3.eigenschaften.map(function (p) { return p.name + '|' + p.wert + '|' + p.wichtig; }), soll.map(function (p) { return p.name + '|' + p.wert + '|' + p.wichtig; }));
  pruefe('E alle anderen Regeln unverändert' + ctxS, h.r.every(function (x, i) { return x.nr === R.nr || (JSON.stringify(kopie(x)) === JSON.stringify(kopie(h3.r[i])) && x.selektor === h3.r[i].selektor); }));
  src[dn] = neu;
}
console.log('Teil E: ' + zahl + ' Änderungen (' + JSON.stringify(Z) + ')');
pruefe('E Zufall deckt alle Arten ab', Z.change > 20 && Z.add > 20 && Z.remove > 20 && Z.regel > 5);
dateien.forEach(function (n) { var r = hole(src[n]).r; pruefe('E ' + n + ' lässt sich nach allen Änderungen noch lesen', r.length >= 4); });

/* ================= Teil F: Kopien echter Dossiers (nur lesen) ================= */
var ordner = process.argv[2] || '/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/6e312653-4326-4be7-8d2c-022f858d7018/scratchpad/t42';
var DOS = [['ls208.html', 'Lernpfad LS 2.08'], ['merkmal9.html', 'Modelllektion Merkmal 9']];
DOS.forEach(function (d) {
  var f = path.join(ordner, d[0]);
  if (!fs.existsSync(f)) { console.log('Teil F: ' + d[0] + ' nicht vorhanden, übersprungen'); return; }
  var s = fs.readFileSync(f, 'utf8'), t0 = Date.now(), a = Q.analysiere(s), t1 = Date.now(), r = C.regeln(a), t2 = Date.now(), r2 = C.regeln(Q.analysiere(s));
  console.log('Teil F ' + d[1] + ': ' + s.length + ' Zeichen, analysiere ' + (t1 - t0) + ' ms, regeln() ' + (t2 - t1) + ' ms (' + r.length + ' Regeln, ' + r.filter(function (x) { return !x.bearbeitbar; }).length + ' nicht bearbeitbar, ' + r.reduce(function (n, x) { return n + x.eigenschaften.length; }, 0) + ' Eigenschaften)');
  pruefe('F ' + d[1] + ': mehr als 10 Regeln', r.length > 10);
  pruefe('F ' + d[1] + ': zweiter Lauf gleich', JSON.stringify(r2.map(function (x) { return [x.selektor, x.s, x.e]; })) === JSON.stringify(r.map(function (x) { return [x.selektor, x.s, x.e]; })));
  pruefe('F ' + d[1] + ': jede Regel beginnt mit ihrem Selektor im Rohtext und endet mit }', r.every(function (x) { return s[x.e - 1] === '}' || s.slice(x.s, x.e).indexOf('{') > 0; }));
  var b = null; r.forEach(function (x) { if (x.selektor === '.band' && !b) b = x; });
  pruefe('F ' + d[1] + ': Regel .band gefunden', !!b);
  if (!b) return;
  var p = b.eigenschaften.filter(function (e) { return e.name === 'color'; })[0] || b.eigenschaften[0];
  var neu = C.setze(a, b.nr, p.name, 'hotpink'), m = mitte(s, neu, p.wertS, p.wertE);
  console.log('Teil F ' + d[1] + ': .band = Regel ' + b.nr + ', Eigenschaft ' + p.name + ' «' + p.wert + '» -> «hotpink», Länge ' + s.length + ' -> ' + neu.length + ', geänderte Stelle bei ' + p.wertS);
  pruefe('F ' + d[1] + ': nur der Wert ist anders (Bytes ausserhalb exakt gleich)', m === 'hotpink' && Buffer.from(neu).length - Buffer.from(s).length === Buffer.byteLength('hotpink') - Buffer.byteLength(p.wert));
  var pt = Q.patch(s, neu); pruefe('F ' + d[1] + ': Patch = genau der Wert', pt.start >= p.wertS && pt.start + pt.alt.length <= p.wertE && s.slice(0, p.wertS) === neu.slice(0, p.wertS));
  var neu2 = C.setze(a, b.nr, 'x-neu', '1'), neu3 = C.setze(a, b.nr, p.name, null), neu4 = C.neueRegel(a, '.neu-regel');
  pruefe('F ' + d[1] + ': Eigenschaft neu und weg: ausserhalb der Regel gleich', ist(neu2) && neu2.slice(0, b.s) === s.slice(0, b.s) && neu2.endsWith(s.slice(b.e)) && ist(neu3) && neu3.slice(0, b.s) === s.slice(0, b.s) && neu3.endsWith(s.slice(b.e)));
  var pt4 = Q.patch(s, neu4); pruefe('F ' + d[1] + ': neue Regel ist reine Einfügung', ist(neu4) && pt4.alt === '' && pt4.neu.indexOf('.neu-regel') >= 0);
  var rr = C.regeln(Q.analysiere(neu4)); pruefe('F ' + d[1] + ': neue Regel danach lesbar, eine mehr', rr.length === r.length + 1 && rr[rr.length - 1].selektor === '.neu-regel');
  console.log('Teil F ' + d[1] + ': neue Regel eingefügt: «' + JSON.stringify(pt4.neu) + '»');
});

console.log(ok + ' Prüfungen bestanden, ' + fehler + ' Fehler');
process.exit(fehler ? 1 : 0);
