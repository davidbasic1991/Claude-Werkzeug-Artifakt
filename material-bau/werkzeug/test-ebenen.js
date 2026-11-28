/* test-ebenen.js: Test der Ebenen (K-08a/b): gedachte Ebene, Zeichenfolge, ausgeblendet/gesperrt, v3-Erkennung, Rückgängig, Löschen, Ausgabe.
   Aufruf: node material-bau/werkzeug/test-ebenen.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt 00-kern.js, 06-modell.js, 06b-story.js, 13f-ebenen.js ohne Browser. Anzeige und Mausbedienung sind hier NICHT geprüft. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
var kontext = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: setTimeout };
kontext.window = kontext; vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '13f-ebenen.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kontext, { filename: f }); });
var LW = kontext.LW, E = LW.ebenen;
LW.ui.toast = function () {};
function r(id, extra) { var o = { id: id, typ: 'form', x: 0, y: 0, b: 10, h: 10, bloecke: [] }; for (var k in extra || {}) o[k] = extra[k]; return o; }
function neu() { return LW.migriere({ v: 2, id: 'd', titel: 'T', art: 'dokument', format: { b: 210, h: 297 }, raender: { o: 20, r: 20, u: 20, l: 25 }, vorlagen: {},
  seiten: [{ id: 's1', notizen: '', rahmen: [r('a'), r('b'), r('c')] }, { id: 's2', notizen: '', rahmen: [r('d')] }] }); }
function ids(l) { return l.map(function (x) { return x.id; }); }

var d = neu(); LW.zustand.doc = d; LW.zustand.modus = 'bearbeiten';
var vorher = JSON.stringify(d);
pruefe('ohne Ebenen: hat', E.hat(d) === false);
gleich('ohne Ebenen: gedachte Ebene', E.liste(d).map(function (e) { return e.id; }), ['e_1']);
pruefe('ohne Ebenen: Zeichenfolge = seite.rahmen', E.zeichenfolge(d, d.seiten[0]) === d.seiten[0].rahmen);
pruefe('ohne Ebenen: bleibt v2 (braucheV3 falsch)', !LW.braucheV3(d));
pruefe('ohne Ebenen: ausgabe(doc) = doc', E.ausgabe(d) === d);
pruefe('ohne Ebenen: nichts geschrieben', JSON.stringify(d) === vorher);

/* anlegen */
pruefe('neu', E.neu() === true);
d = LW.zustand.doc;
gleich('zwei Ebenen, hinten zuerst', d.ebenen.map(function (e) { return e.name; }), ['Ebene 1', 'Ebene 2']);
pruefe('braucheV3 mit Ebenen', LW.braucheV3(d) === true);
pruefe('rahmen ohne Feld ebene (nichts gestempelt)', d.seiten[0].rahmen.every(function (x) { return !x.ebene; }));
pruefe('aktive Ebene = neue', E.aktiv(d) === d.ebenen[1].id);

/* Zeichenfolge: a auf Ebene 2 liegt über b, c obwohl es in seite.rahmen vorn steht */
var e2 = d.ebenen[1].id;
LW.aendern('x', function (doc) { doc.seiten[0].rahmen[0].ebene = e2; }, { seiten: ['s1'] });
gleich('Zeichenfolge', ids(E.zeichenfolge(d, d.seiten[0])), ['b', 'c', 'a']);
gleich('seite.rahmen unverändert', ids(d.seiten[0].rahmen), ['a', 'b', 'c']);

/* ausblenden / sperren / Ausgabe */
E.setzeSichtbar(e2, false);
pruefe('a nicht sichtbar', E.sichtbar(d, d.seiten[0].rahmen[0]) === false && E.sichtbar(d, d.seiten[0].rahmen[1]) === true);
gleich('Ausgabe ohne ausgeblendete Ebene', ids(E.ausgabe(d).seiten[0].rahmen), ['b', 'c']);
pruefe('Ausgabe ändert das Dokument nicht', d.seiten[0].rahmen.length === 3);
E.setzeSichtbar(e2, true);
E.setzeGesperrt(e2, true);
pruefe('a gesperrt, b nicht', E.gesperrt(d, d.seiten[0].rahmen[0]) === true && E.gesperrt(d, d.seiten[0].rahmen[1]) === false);
pruefe('gesperrte Ebene bleibt in der Ausgabe', E.ausgabe(d).seiten[0].rahmen.length === 3);
d.ebenen[1].druck = false;
pruefe('nicht druckbar: nicht in der Ausgabe', E.ausgabe(d, d.seiten[0].rahmen[0]) === false);
d.ebenen[1].druck = true;

/* Rückgängig */
LW.rueckgaengig ? LW.rueckgaengig() : null;
pruefe('⌘Z nimmt Sperre zurück', LW.zustand.doc.ebenen[1].gesperrt === false);

/* verborgene Objekte: v3 */
var d2 = neu(); d2.seiten[0].rahmen[1].verborgen = true;
pruefe('verborgenes Objekt verlangt v3', LW.braucheV3(d2) === true);
gleich('verborgenes Objekt fehlt in der Ausgabe', ids(E.ausgabe(d2).seiten[0].rahmen), ['a', 'c']);

/* umordnen: Zuordnung bleibt stabil (fehlt = e_1, auch wenn e_1 nicht mehr unten steht) */
LW.zustand.doc = d; var d3 = LW.zustand.doc;
E.verschiebe('e_1', 1);
gleich('Ebenen umgeordnet', ids(d3.ebenen), [e2, 'e_1']);
gleich('Zeichenfolge nach Umordnen (a liegt jetzt unter b, c)', ids(E.zeichenfolge(d3, d3.seiten[0])), ['a', 'b', 'c']);

/* löschen: Objekte wandern, eine unveränderte Restebene -> v2 */
pruefe('löschen', E.loesche(e2) === true);
d3 = LW.zustand.doc;
pruefe('wieder ohne doc.ebenen', d3.ebenen === undefined);
pruefe('rahmen.ebene entfernt', d3.seiten[0].rahmen.every(function (x) { return x.ebene === undefined; }));
pruefe('wieder v2', !LW.braucheV3(d3));
pruefe('letzte Ebene nicht löschbar', E.loesche('e_1') === false);

/* Gruppen: Mitglieder wandern gemeinsam */
E.neu(); d3 = LW.zustand.doc; var e3 = d3.ebenen[1].id;
d3.seiten[0].gruppen = { g_1: { id: 'g_1', eltern: null } }; d3.seiten[0].rahmen[0].gruppe = 'g_1'; d3.seiten[0].rahmen[1].gruppe = 'g_1';
LW.objekte = { finde: function (id, doc) { doc = doc || LW.zustand.doc; var t = null; doc.seiten.forEach(function (s) { s.rahmen.forEach(function (x) { if (x.id === id) t = { rahmen: x, seite: s }; }); }); return t; },
  logik: { mitGruppen: function (seite, l) { var g = seite.rahmen.filter(function (x) { return x.id === l[0]; })[0].gruppe; return seite.rahmen.filter(function (x) { return x.gruppe === g; }).map(function (x) { return x.id; }); } } };
LW.aendern('g', function (doc) { E.legeAuf(doc, [doc.seiten[0].rahmen[0]], e3); }, { seiten: ['s1'] });
gleich('Gruppe: a und b auf Ebene 2', d3.seiten[0].rahmen.map(function (x) { return x.ebene || '-'; }), [e3, e3, '-']);

console.log(fehler ? fehler + ' FEHLER, ' + ok + ' ok' : 'test-ebenen: alle ' + ok + ' Prüfungen ok');
process.exit(fehler ? 1 : 0);
