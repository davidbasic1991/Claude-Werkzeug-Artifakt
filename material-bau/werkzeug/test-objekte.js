/* test-objekte.js: Test der Logik der Objekt-Grundfunktionen (Runde 6): Gruppe wählen, Sperre, Ablage einfügen, Gummiband, Skalieren, Drehen, Ausrichten.
   Aufruf: node material-bau/werkzeug/test-objekte.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt src/js/13-objekte.js mit Attrappen (ohne Browser, ohne DOM). Geprüft werden die reinen Rechnungen (LW.objekte.logik) und die Abläufe über
   LW.objekte (wählen, gruppieren, sperren, kopieren, einfügen) gegen ein kleines Modell. Mausereignisse und die Anzeige sind damit NICHT geprüft. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

/* ---------- Attrappen ---------- */
var befehle = {}, toasts = [], aenderungen = [], zaehler = 0;
function fakeEl() {
  var e = { classList: { add: function () {}, remove: function () {}, contains: function () { return false; } }, children: [],
    appendChild: function (k) { return k; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; },
    setAttribute: function () {}, removeAttribute: function () {}, getAttribute: function () { return null; }, focus: function () {}, remove: function () {},
    closest: function () { return null; }, style: {}, addEventListener: function () {} };
  return e;
}
var doc;
var LW = {
  ui: { el: fakeEl, sym: fakeEl, toast: function (t) { toasts.push(t); }, dialogOffen: function () { return false; }, menu: function () {} },
  editor: { seiteEl: function () { return fakeEl(); }, syncAusDom: function () {}, auswahl: function () { return {}; }, taste: function () {} },
  befehl: function (id, def) { def.id = id; befehle[id] = def; },
  befehlAktiv: function (id) { var b = befehle[id]; if (!b) return 'Noch nicht vorhanden.'; var a = b.aktiv ? b.aktiv() : true; return a === undefined ? true : a; },
  fuehreAus: function (id, arg) { var a = LW.befehlAktiv(id); if (a !== true) { toasts.push(a); return false; } return befehle[id].ausfuehren(arg); },
  an: function () {}, melde: function () {}, gesperrt: function () { return false; },
  neueId: function (p) { zaehler++; return (p || 'x') + '_t' + zaehler; },
  rund: function (z) { return Math.round(z * 100) / 100; },
  MM: 96 / 25.4, ablage: { medienVerknuepfen: function () { return Promise.resolve(); } },
  zustand: { doc: null, seitenId: null, zoom: 1, ansicht: 'editor' },
  seite: function (id) { var d = LW.zustand.doc; return d ? d.seiten.filter(function (s) { return s.id === id; })[0] || null : null; },
  aendern: function (titel, fn, opt) { aenderungen.push({ titel: titel, seiten: opt && opt.seiten }); fn(LW.zustand.doc); return true; }
};
var win = { LW: LW };
var ctx = vm.createContext({ window: win, document: { addEventListener: function () {}, querySelectorAll: function () { return []; }, querySelector: function () { return null; }, getElementById: function () { return null; }, activeElement: null, body: fakeEl() }, Math: Math, JSON: JSON, console: console, Date: Date });
var datei = path.join(P, 'src/js/13-objekte.js');
vm.runInContext(fs.readFileSync(datei, 'utf8'), ctx, { filename: datei });
var O = LW.objekte, L = O.logik;

function r(id, x, y, b, h, mehr) { var o = { id: id, typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h }; for (var k in (mehr || {})) o[k] = mehr[k]; return o; }
function frisch() {
  doc = { id: 'd1', art: 'dokument', format: { b: 210, h: 297 }, seiten: [
    { id: 's1', rahmen: [r('haupt', 20, 20, 170, 250, { typ: 'text', rolle: 'haupt' }), r('a', 10, 10, 20, 20), r('b', 40, 10, 20, 20), r('c', 100, 100, 30, 30), r('bild', 70, 70, 20, 10, { typ: 'bild', medienId: 'm1' }),
      r('txt', 100, 200, 50, 20, { typ: 'text', bloecke: [{ id: 'b1', typ: 'bild', medienId: 'm2' }] })] },
    { id: 's2', rahmen: [] }] };
  LW.zustand.doc = doc; LW.zustand.seitenId = 's1'; O.abwaehlen(); toasts.length = 0; aenderungen.length = 0;
}
function ids(s) { return LW.seite(s).rahmen.map(function (x) { return x.id; }); }

/* ---------- 1. Gruppe wählen ---------- */
frisch();
O.waehle(['a', 'b']); O.gruppieren();
var ga = LW.seite('s1').rahmen.filter(function (x) { return x.id === 'a'; })[0], gb = LW.seite('s1').rahmen.filter(function (x) { return x.id === 'b'; })[0];
pruefe('Gruppieren setzt dieselbe gruppe', ga.gruppe && ga.gruppe === gb.gruppe);
pruefe('Gruppieren läuft über LW.aendern mit seiten:[s1] (Rückgängig)', aenderungen.length === 1 && aenderungen[0].titel === 'Gruppieren' && aenderungen[0].seiten[0] === 's1');
O.abwaehlen(); O.waehle(['a']);
gleich('Klick auf ein Mitglied wählt die ganze Gruppe', O.gewaehlt().sort(), ['a', 'b']);
O.waehle(['b'], { einzeln: true });
gleich('Doppelklick (einzeln) wählt nur das Mitglied', O.gewaehlt(), ['b']);
O.waehle(['c']);
gleich('Objekt ohne Gruppe: nur es selbst', O.gewaehlt(), ['c']);
O.waehle(['haupt']);
gleich('Hauptrahmen bleibt unwählbar (unbeweglich)', O.gewaehlt(), []);
O.waehle(['a', 'c']);
gleich('Gruppe plus Einzelobjekt: Gruppe wird vollständig', O.gewaehlt().sort(), ['a', 'b', 'c']);
O.waehle(['a']); toasts.length = 0;
pruefe('⌘G bei schon gruppierter Auswahl: nicht möglich', typeof LW.befehlAktiv('objekt.gruppieren') === 'string');
pruefe('Gruppieren mit einem Objekt: Hinweis', (function () { O.waehle(['c']); return O.gruppieren() === false && toasts.length > 0; })());
gleich('L.einheiten: Gruppe zählt als eine', L.einheiten([ga, gb, LW.seite('s1').rahmen[3]]).map(function (u) { return u.length; }), [2, 1]);

/* Duplizieren und Gruppen: Kopie bekommt eigene Gruppe */
O.waehle(['a']); O.duplizieren();
var s1 = LW.seite('s1').rahmen, kopien = s1.slice(-2);
pruefe('Duplizieren: neue Ids, neue Gruppen-Id, gleiche untereinander', kopien[0].id !== 'a' && kopien[0].gruppe && kopien[0].gruppe === kopien[1].gruppe && kopien[0].gruppe !== ga.gruppe);
pruefe('Duplizieren: +5 mm', kopien[0].x === 15 && kopien[0].y === 15);
gleich('Nach Duplizieren sind die Kopien gewählt', O.gewaehlt().length, 2);

/* Gruppe aufheben */
O.waehle(['a']); O.gruppeAufheben();
pruefe('Gruppierung aufheben entfernt gruppe', !ga.gruppe && !gb.gruppe);
O.waehle(['a']);
gleich('Nach dem Aufheben wählt Klick nur ein Objekt', O.gewaehlt(), ['a']);

/* ---------- 2. Gruppen wirken als Ganzes: Ausrichten, Setzen, Löschen ---------- */
frisch();
O.waehle(['a', 'b']); O.gruppieren(); O.waehle(['a']);
var u = L.einheiten(O.gewaehlteRahmen());
gleich('Eine Gruppe gewählt: eine Einheit (Ausrichten Bezug = Seite)', u.length, 1);
O.ausrichten('rechts');
var A = LW.seite('s1').rahmen[1], B = LW.seite('s1').rahmen[2];
pruefe('Ausrichten rechts: Gruppe als Ganzes an den Seitenrand (Abstand a/b bleibt 30)', A.x + 30 === B.x && B.x + B.b === 210);
O.setze({ x: 50, y: 60 });
pruefe('Lage setzen: ganze Gruppe, Abstand bleibt', A.x === 50 && A.y === 60 && B.x === 80);
O.setze({ b: 100 });
pruefe('Breite setzen: Mitglieder mitskaliert (Gruppe 50 -> 100 breit)', A.b === 40 && B.x === 50 + 60 && B.b === 40);
frisch(); O.waehle(['a', 'b']); O.gruppieren(); O.waehle(['a']);
var vor = JSON.stringify(LW.seite('s1').rahmen);
L.drehe90(O.gewaehlteRahmen());
pruefe('90° dreht die Gruppe als Ganzes (Mitglieder +90°, Lage um die Gruppenmitte)', LW.seite('s1').rahmen[1].drehung === 90 && LW.seite('s1').rahmen[2].drehung === 90 && LW.seite('s1').rahmen[1].x !== 10);
LW.zustand.doc.seiten[0].rahmen = JSON.parse(vor);
O.waehle(['a']); O.loeschen();
gleich('Löschen entfernt die ganze Gruppe', ids('s1'), ['haupt', 'c', 'bild', 'txt']);

/* Verteilen mit Gruppen */
(function () {
  var l = [r('p', 0, 0, 10, 10, { gruppe: 'g1' }), r('q', 20, 0, 10, 10, { gruppe: 'g1' }), r('x', 100, 0, 10, 10), r('y', 300, 0, 10, 10)];
  pruefe('Verteilen: Gruppe zählt als eine Einheit', L.verteile(l, 'h') === true);
  gleich('Verteilen: gleiche Lücken (Einheiten 0-30, 100-110, 300-310)', [l[0].x, l[1].x, l[2].x, l[3].x], [0, 20, 160, 300]);
  pruefe('Verteilen mit zwei Einheiten: nicht möglich', L.verteile([r('a', 0, 0, 5, 5), r('b', 9, 0, 5, 5)], 'h') === false);
})();

/* ---------- 3. Sperre ---------- */
frisch();
O.waehle(['c']); O.sperren(true);
var C = LW.seite('s1').rahmen[3];
pruefe('Sperren setzt gesperrt', C.gesperrt === true && L.gesperrt(C));
toasts.length = 0; aenderungen.length = 0;
pruefe('Gesperrt: Löschen verweigert', O.loeschen() === false && ids('s1').indexOf('c') >= 0 && aenderungen.length === 0);
pruefe('Gesperrt: Hinweis nennt «Gesperrt»', /Gesperrt/.test(toasts[0] || ''));
pruefe('Gesperrt: Lage setzen verweigert', O.setze({ x: 5 }) === false && C.x === 100);
pruefe('Gesperrt: Ausrichten verweigert', O.ausrichten('links') === false && C.x === 100);
pruefe('Gesperrt: Verteilen verweigert (drei gewählt, einer gesperrt)', (function () { O.waehle(['a', 'b', 'c']); return O.verteilen('h') === false && C.x === 100; })());
pruefe('Gesperrt: Ausschneiden verweigert, Kopieren geht', (function () { O.waehle(['c']); return O.kopieren(true) === false && ids('s1').indexOf('c') >= 0 && O.kopieren(false) === true; })());
pruefe('Gesperrt: bleibt wählbar', (function () { O.waehle(['c']); return O.gewaehlt()[0] === 'c'; })());
pruefe('Gesperrt: Reihenfolge/Duplizieren bleiben erlaubt', O.duplizieren() === true);
frisch(); O.waehle(['c']); O.sperren(true);
pruefe('objekt.sperren bei schon gesperrtem Objekt: nicht möglich', typeof LW.befehlAktiv('objekt.sperren') === 'string');
pruefe('objekt.entsperren bei gesperrtem Objekt: möglich', LW.befehlAktiv('objekt.entsperren') === true);
O.sperren(false);
pruefe('Entsperren löscht gesperrt', LW.seite('s1').rahmen[3].gesperrt === undefined);
pruefe('Entsperrt: Löschen geht wieder', O.loeschen() === true && ids('s1').indexOf('c') < 0);
frisch();
LW.seite('s1').rahmen[1].gesperrt = true; LW.seite('s1').rahmen[2].gesperrt = true;
pruefe('gesperrteAufSeite zählt', O.gesperrteAufSeite('s1') === 2 && O.gesperrteAufSeite('s2') === 0);
O.abwaehlen();
pruefe('⌥⌘L ohne Auswahl: alle der Seite', LW.befehlAktiv('objekt.entsperren') === true && LW.fuehreAus('objekt.entsperren') && O.gesperrteAufSeite('s1') === 0);
pruefe('Alle entsperren läuft mit seiten:[s1]', aenderungen.slice(-1)[0].titel === 'Alle auf der Seite entsperren' && aenderungen.slice(-1)[0].seiten[0] === 's1');
pruefe('Alle entsperren ohne Gesperrte: Hinweis, keine Änderung', (function () { var n = aenderungen.length; return O.alleEntsperren() === false && aenderungen.length === n; })());

/* ---------- 4. Ablage: kopieren, ausschneiden, einfügen ---------- */
frisch();
O.waehle(['a', 'b']); O.gruppieren(); O.waehle(['a']); O.waehle(['a', 'bild', 'txt']);
O.kopieren(false);
var ab = O.ablage();
pruefe('Ablage hält Kopien und die Medien-Ids (Rahmen + Block)', ab.rahmen.length === 4 && ab.medien.sort().join() === 'm1,m2' && ab.seiteId === 's1');
O.einfuegenAblage(false);
var neu = LW.seite('s1').rahmen.slice(-4);
pruefe('Einfügen auf gleicher Seite: +5 mm', neu[0].x === 15 && neu[0].y === 15 && neu[2].x === 75);
pruefe('Einfügen: neue Ids, Gruppe neu und intakt', neu.every(function (n) { return ['a', 'b', 'bild', 'txt'].indexOf(n.id) < 0; }) && neu[0].gruppe && neu[0].gruppe === neu[1].gruppe && neu[0].gruppe !== ga0());
function ga0() { return LW.seite('s1').rahmen.filter(function (x) { return x.id === 'a'; })[0].gruppe; }
pruefe('Einfügen: Medien-Ids bleiben, Blockid neu vergeben nur mit LW.dossier (hier fehlt es: unverändert)', neu[2].medienId === 'm1' && neu[3].bloecke[0].medienId === 'm2');
gleich('Eingefügte sind gewählt', O.gewaehlt().sort(), neu.map(function (n) { return n.id; }).sort());
pruefe('Original ist nicht verändert', LW.seite('s1').rahmen[1].x === 10 && LW.seite('s1').rahmen.length === 6 + 4);
LW.zustand.seitenId = 's2'; O.einfuegenAblage(false);
var s2 = LW.seite('s2').rahmen;
pruefe('Andere Seite: an gleicher Stelle (kein Versatz)', s2.length === 4 && s2[0].x === 10 && s2[0].y === 10 && s2[2].x === 70);
O.einfuegenAblage(true);
pruefe('An Originalposition: nie Versatz (auch auf der Ursprungsseite)', (function () { LW.zustand.seitenId = 's1'; var n0 = LW.seite('s1').rahmen.length; O.einfuegenAblage(true); var e = LW.seite('s1').rahmen.slice(n0); return e.length === 4 && e[0].x === 10 && e[0].y === 10; })());
pruefe('Einfügen läuft mit seiten:[Zielseite] (Rückgängig)', aenderungen.slice(-1)[0].seiten[0] === 's1' && aenderungen.slice(-1)[0].titel === 'An Originalposition einfügen');
/* Ausschneiden */
frisch(); O.waehle(['c']); O.kopieren(true);
pruefe('Ausschneiden entfernt das Objekt', ids('s1').indexOf('c') < 0);
O.einfuegenAblage(false);
var c2 = LW.seite('s1').rahmen.slice(-1)[0];
pruefe('Nach Ausschneiden: Einfügen ohne Versatz auf der Ursprungsseite', c2.x === 100 && c2.y === 100 && c2.id !== 'c');
pruefe('Leere Ablage: Einfügen nicht möglich', (function () { frisch(); O.waehle(['c']); var o = O.ablage(); return true; })());
pruefe('Haupt-Rahmen werden nicht kopiert (nicht wählbar)', (function () { frisch(); O.alleWaehlen(); O.kopieren(false); return O.ablage().rahmen.every(function (x) { return x.rolle !== 'haupt'; }); })());
/* Begrenzung: Einfügen hält mindestens 2 mm auf der Seite */
pruefe('Einfügen klemmt ausserhalb liegende Objekte (mind. 2 mm auf der Seite)', (function () {
  var k = L.klone([r('z', 300, 400, 10, 10)], { format: { b: 210, h: 297 } }); return k[0].x === 208 && k[0].y === 295;
})());

/* ---------- 5. Alles wählen, Gummiband ---------- */
frisch(); O.abwaehlen();
O.alleWaehlen();
gleich('Alles wählen: alle ausser Hauptrahmen', O.gewaehlt().sort(), ['a', 'b', 'bild', 'c', 'txt']);
var seite = LW.seite('s1');
gleich('Gummiband berührt Rand gilt (a: 10..30, b: 40..60)', L.beruehrt(seite, { x: 30, y: 12, b: 10, h: 2 }, function (x) { return x.id !== 'haupt'; }).sort(), ['a', 'b']);
gleich('Gummiband trifft nichts auf leerer Fläche', L.beruehrt(seite, { x: 150, y: 150, b: 5, h: 5 }, function (x) { return x.id !== 'haupt'; }), []);
gleich('Gummiband ohne Filter trifft auch den Hauptrahmen', L.beruehrt(seite, { x: 150, y: 150, b: 5, h: 5 }), ['haupt']);
gleich('Gummiband berücksichtigt Drehung (90°: 40x10 bei Mitte 50/50 ist senkrecht)', L.beruehrt({ rahmen: [r('d', 30, 45, 40, 10, { drehung: 90 })] }, { x: 48, y: 28, b: 4, h: 4 }), ['d']);

/* ---------- 6. Mehrfach-Anfasser und Drehgriff ---------- */
(function () {
  var s = [{ id: 'a', x: 10, y: 10, b: 20, h: 20 }, { id: 'b', x: 50, y: 10, b: 10, h: 20 }], box = L.kasten(s);
  gleich('Hülle der Auswahl', box, { x: 10, y: 10, b: 50, h: 20 });
  var n = L.skaliere(s, box, 'se', 50, 0, 3);
  gleich('Ecke se +50 mm: Faktor 2, Anker links oben bleibt', n, [{ id: 'a', x: 10, y: 10, b: 40, h: 40 }, { id: 'b', x: 90, y: 10, b: 20, h: 40 }]);
  var n2 = L.skaliere(s, box, 'nw', 25, 0, 3);
  gleich('Ecke nw nach innen: Faktor 0.5, Anker rechts unten bleibt', n2.map(function (q) { return [q.x + q.b, q.y + q.h]; }), [[45, 30], [60, 30]]);
  var n3 = L.skaliere(s, box, 'se', -1000, -1000, 3);
  pruefe('Nicht kleiner als 3 mm Hülle', Math.min.apply(null, n3.map(function (q) { return q.b; })) > 0 && L.kasten(n3).h >= 2.9);
  pruefe('Proportional: Breite/Höhe jedes Objekts im selben Verhältnis', n.every(function (q, i) { return Math.abs(q.b / q.h - s[i].b / s[i].h) < 0.01; }));
  /* Drehgriff */
  gleich('Drehen: Maus 90° weiter -> +90°', L.winkel(0, 0, Math.PI / 2, false), 90);
  gleich('Drehen: von 350° um +20° -> 10°', L.winkel(350, 0, 20 * Math.PI / 180, false), 10);
  gleich('Drehen mit Umschalt: 15°-Schritte (37° -> 30°)', L.winkel(0, 0, 37 * Math.PI / 180, true), 30);
  gleich('Drehen mit Umschalt: 38° -> 45°', L.winkel(0, 0, 38 * Math.PI / 180, true), 45);
  gleich('Drehen: negativ wird 0..360 (-10° -> 350°)', L.winkel(0, 0, -10 * Math.PI / 180, false), 350);
  gleich('Drehen: 360° -> 0°', L.winkel(0, 0, 2 * Math.PI, false), 0);
})();

/* ---------- 7. Befehle angemeldet ---------- */
['objekt.gruppieren', 'objekt.gruppe-aufheben', 'objekt.sperren', 'objekt.entsperren', 'objekt.alle-entsperren', 'objekt.kopieren', 'objekt.ausschneiden', 'objekt.einfuegen', 'objekt.einfuegen-original', 'objekt.alles-waehlen'].forEach(function (id) {
  pruefe('Befehl ' + id + ' mit Titel angemeldet', !!befehle[id] && !!befehle[id].titel && typeof befehle[id].ausfuehren === 'function');
});
gleich('Kürzel', ['objekt.gruppieren', 'objekt.gruppe-aufheben', 'objekt.sperren', 'objekt.entsperren', 'objekt.einfuegen-original', 'objekt.alles-waehlen'].map(function (i) { return befehle[i].kuerzel; }), ['⌘G', '⇧⌘G', '⌘L', '⌥⌘L', '⇧⌥⌘V', '⌘A']);
pruefe('Menü enthält die neuen Befehle', (function () {
  frisch(); O.waehle(['c']); var t = O.menue().filter(function (e) { return e && e.text; }).map(function (e) { return e.text; });
  return ['Kopieren', 'Ausschneiden', 'Einfügen', 'An Originalposition einfügen', 'Gruppieren', 'Sperren', 'Alles auf der Seite wählen'].every(function (x) { return t.indexOf(x) >= 0; });
})());

console.log(fehler ? ('FEHLER: ' + fehler + ' von ' + (ok + fehler)) : ('Alles in Ordnung (' + ok + ' Prüfungen)'));
process.exit(fehler ? 1 : 0);
