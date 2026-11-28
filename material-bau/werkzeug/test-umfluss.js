/* test-umfluss.js: Test der Rechenfunktionen des Textumflusses (K-07a/b): hindernisse, platzhalter, Ebenenregel, Daten bleiben v2.
   Aufruf: node material-bau/werkzeug/test-umfluss.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt 00-kern.js, 06-modell.js, 06b-story.js, 13f-ebenen.js, 13e-umfluss.js ohne Browser. Anzeige (Floats im DOM) und Mausbedienung sind hier NICHT geprüft. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
var kontext = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: setTimeout, Promise: Promise };
kontext.window = kontext; vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '13f-ebenen.js', '13e-umfluss.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kontext, { filename: f }); });
var LW = kontext.LW, U = LW.umfluss;
function r(id, extra) { var o = { id: id, typ: 'form', x: 0, y: 0, b: 10, h: 10, bloecke: [] }; for (var k in extra || {}) o[k] = extra[k]; return o; }
function txt(id, extra) { var o = r(id, { typ: 'text', x: 20, y: 20, b: 100, h: 200 }); for (var k in extra || {}) o[k] = extra[k]; return o; }
function doc(rahmen) { return LW.migriere({ v: 2, id: 'd', titel: 'T', art: 'dokument', format: { b: 210, h: 297 }, raender: { o: 20, r: 20, u: 20, l: 25 }, vorlagen: {}, seiten: [{ id: 's1', notizen: '', rahmen: rahmen }] }); }

/* Rechnen: Hindernis, Abstand */
var t = txt('t'), o = r('o', { x: 30, y: 50, b: 20, h: 30, umfluss: 'rechteck', umflussAbstand: 2 });
var d = doc([t, o]);
gleich('Hindernis mit Abstand, Rahmenkoordinaten', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), [{ id: 'o', art: 'rechteck', x: 8, y: 28, b: 24, h: 34 }]);
pruefe('Standardabstand 3', U.abstand(r('x')) === 3);
pruefe('Abstand begrenzt 0..50', U.abstand(r('x', { umflussAbstand: 99 })) === 50 && U.abstand(r('x', { umflussAbstand: -5 })) === 0);

/* Stapelfolge: Objekt hinter dem Textrahmen wirkt nicht */
d = doc([o, t]); gleich('Objekt hinter dem Text: kein Umfluss', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[1]), []);
/* ohne umfluss, verborgen, ignorieren, ausserhalb */
d = doc([t, r('o', { x: 30, y: 50 })]); gleich('ohne umfluss: nichts', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);
d = doc([t, r('o', { x: 30, y: 50, umfluss: 'rechteck', verborgen: true })]); gleich('verborgen: nichts', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);
d = doc([txt('t', { umflussIgnorieren: true }), r('o', { x: 30, y: 50, umfluss: 'rechteck' })]); gleich('Text ignoriert Umfluss', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);
d = doc([t, r('o', { x: 150, y: 50, umfluss: 'rechteck', umflussAbstand: 0 })]); gleich('ausserhalb des Textrahmens', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);
d = doc([t, r('o', { x: 30, y: 50, umfluss: 'blabla' })]); gleich('unbekannte Art: nichts', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);
d = doc([t, r('o', { x: 30, y: 50, b: 20, h: 20, drehung: 90, umfluss: 'rechteck', umflussAbstand: 0 })]); pruefe('gedrehtes Objekt: Hülle (quadratisch, gleiche Lage)', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]).length === 1);
d = doc([txt('t', { drehung: 10 }), r('o', { x: 30, y: 50, umfluss: 'rechteck' })]); gleich('gedrehter Textrahmen: kein Umfluss', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);

/* Ebenen: Umfluss wirkt auf Text derselben Ebene und darunter */
d = doc([t, r('o', { x: 30, y: 50, umfluss: 'rechteck' })]);
LW.zustand.doc = d; LW.zustand.modus = 'bearbeiten'; LW.ebenen.neu(); d = LW.zustand.doc;
var e1 = d.ebenen[0].id, e2 = d.ebenen[1].id;
LW.aendern('x', function (dd) { dd.seiten[0].rahmen[0].ebene = e2; dd.seiten[0].rahmen[1].ebene = e1; }, { seiten: ['s1'] });
d = LW.zustand.doc;
gleich('Text auf höherer Ebene: Objekt darunter wirkt nicht', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]), []);
LW.aendern('x', function (dd) { dd.seiten[0].rahmen[0].ebene = e1; dd.seiten[0].rahmen[1].ebene = e2; }, { seiten: ['s1'] });
d = LW.zustand.doc;
pruefe('Objekt auf höherer Ebene wirkt (trotz Stapelfolge hinten)', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen[0]).length === 1);
LW.aendern('x', function (dd) { dd.seiten[0].rahmen[1].ebene = e2; dd.seiten[0].rahmen.reverse(); }, { seiten: ['s1'] });
d = LW.zustand.doc;
pruefe('Objekt auf höherer Ebene wirkt auch bei Stapelfolge vor dem Text', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen.filter(function (x) { return x.id === 't'; })[0]).length === 1);
LW.ebenen.setzeSichtbar(e2, false); d = LW.zustand.doc;
gleich('Ebene ausgeblendet: kein Umfluss', U.hindernisse(d, d.seiten[0], d.seiten[0].rahmen.filter(function (x) { return x.id === 't'; })[0]), []);

/* Platzhalter */
var feld = { b: 100, h: 200 };
gleich('Objekt links: Float links, Halter davor', U.platzhalter([{ art: 'rechteck', x: 0, y: 28, b: 24, h: 34 }], feld),
  [{ art: 'halter', seite: 'l', b: 0, h: 28 }, { art: 'hindernis', seite: 'l', b: 24, h: 34 }]);
gleich('Objekt rechts: Float rechts', U.platzhalter([{ art: 'rechteck', x: 70, y: 0, b: 30, h: 20 }], feld),
  [{ art: 'hindernis', seite: 'r', b: 30, h: 20 }]);
gleich('Mitte, links mehr Platz: Float rechts über Mitte bis Rand', U.platzhalter([{ art: 'rechteck', x: 45, y: 10, b: 20, h: 20 }], feld),
  [{ art: 'halter', seite: 'r', b: 0, h: 10 }, { art: 'hindernis', seite: 'r', b: 55, h: 20 }]);
gleich('Mitte, rechts mehr Platz: Float links', U.platzhalter([{ art: 'rechteck', x: 30, y: 10, b: 20, h: 20 }], feld),
  [{ art: 'halter', seite: 'l', b: 0, h: 10 }, { art: 'hindernis', seite: 'l', b: 50, h: 20 }]);
gleich('Oben und unten: volle Breite', U.platzhalter([{ art: 'oben-unten', x: 30, y: 10, b: 20, h: 20 }], feld),
  [{ art: 'halter', seite: 'b', b: 0, h: 10 }, { art: 'hindernis', seite: 'b', b: 100, h: 20 }]);
gleich('über den Rand hinaus: auf Inhaltsfeld gekappt', U.platzhalter([{ art: 'rechteck', x: -10, y: -5, b: 30, h: 20 }], feld),
  [{ art: 'hindernis', seite: 'l', b: 20, h: 15 }]);
gleich('ganz ausserhalb: nichts', U.platzhalter([{ art: 'rechteck', x: 120, y: 0, b: 30, h: 20 }], feld), []);
/* zwei Hindernisse: links bei 10..30, rechts bei 50..70 */
gleich('zwei Seiten, Halter mit tatsächlicher Oberkante', U.platzhalter([{ art: 'rechteck', x: 60, y: 50, b: 40, h: 20 }, { art: 'rechteck', x: 0, y: 10, b: 20, h: 20 }], feld),
  [{ art: 'halter', seite: 'l', b: 0, h: 10 }, { art: 'hindernis', seite: 'l', b: 20, h: 20 },
   { art: 'halter', seite: 'r', b: 0, h: 40 }, { art: 'hindernis', seite: 'r', b: 40, h: 20 }]);   // rechter Halter steht auf Höhe 10 (letzte Oberkante), +40 = 50
/* zwei auf derselben Seite hintereinander */
gleich('zweimal links hintereinander', U.platzhalter([{ art: 'rechteck', x: 0, y: 0, b: 20, h: 20 }, { art: 'rechteck', x: 0, y: 60, b: 20, h: 10 }], feld),
  [{ art: 'hindernis', seite: 'l', b: 20, h: 20 }, { art: 'halter', seite: 'l', b: 0, h: 40 }, { art: 'hindernis', seite: 'l', b: 20, h: 10 }]);
/* oben-unten nach einem Float */
gleich('oben-unten unterhalb eines linken Floats', U.platzhalter([{ art: 'rechteck', x: 0, y: 0, b: 20, h: 20 }, { art: 'oben-unten', x: 10, y: 10, b: 20, h: 30 }], feld),
  [{ art: 'hindernis', seite: 'l', b: 20, h: 20 }, { art: 'hindernis', seite: 'b', b: 100, h: 20 }]);   // wird unter den ersten Float geschoben und gekürzt

/* Daten */
d = doc([t, r('o', { x: 30, y: 50, umfluss: 'rechteck', umflussAbstand: 5 })]);
pruefe('migriere behält umfluss und Abstand', d.seiten[0].rahmen[1].umfluss === 'rechteck' && d.seiten[0].rahmen[1].umflussAbstand === 5);
pruefe('Modellversion bleibt v2 (braucheV3 falsch)', !LW.braucheV3(d));
pruefe('Befehle da', ['umfluss.keiner', 'umfluss.rechteck', 'umfluss.oben-unten', 'umfluss.abstand', 'umfluss.ignorieren', 'umfluss.zeigen'].every(function (b) { return LW.befehle[b]; }));

console.log(fehler ? fehler + ' FEHLER, ' + ok + ' ok' : 'test-umfluss: alle ' + ok + ' Prüfungen bestanden');
process.exit(fehler ? 1 : 0);
