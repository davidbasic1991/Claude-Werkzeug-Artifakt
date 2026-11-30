/* test-dokumenttabs.js: Dokument-Tabs (16c-tabs.js), reine Logik mit Attrappen, ohne Browser: Tab anlegen, kein Doppel, Reihenfolge, Verlauf parken/holen,
   Prüfen gegen die Ablage, Merken/Lesen, ⌃Tab. Darstellung und Ziehen mit der Maus sind hier NICHT geprüft (Browser).
   Aufruf: node material-bau/werkzeug/test-dokumenttabs.js */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

function bauen(gemerkt, ablageListe) {
  var hoerer = {}, speicher = {}, toasts = [], geoeffnet = [], tasten = [];
  if (gemerkt) speicher.tabs = gemerkt;
  var LW = {
    an: function (n, f) { (hoerer[n] = hoerer[n] || []).push(f); },
    melde: function (n, d) { (hoerer[n] || []).forEach(function (f) { f(d); }); },
    zustand: { doc: null, ansicht: 'editor' },
    ui: { toast: function (t, a) { toasts.push([t, a]); } },
    oeffne: function (id) { geoeffnet.push(id); var d = { id: id, titel: id, art: 'dokument', geaendert: 1 }; LW.zustand.doc = d; LW.melde('doc-geladen', d); return Promise.resolve(d); },
    ablage: ablageListe === undefined ? null : {
      liste: function () { return Promise.resolve(ablageListe.slice()); },
      merke: function (k, v) { speicher[k] = JSON.parse(JSON.stringify(v)); },
      gemerkt: function (k, vor) { return k in speicher ? JSON.parse(JSON.stringify(speicher[k])) : vor; }
    }
  };
  var ctx = { console: console, Promise: Promise, JSON: JSON, Array: Array, Object: Object, String: String,
    document: { getElementById: function () { return null; } },
    addEventListener: function (t, f) { if (t === 'keydown') tasten.push(f); } };
  LW.tabs = { layout: 'tabstopps' };   // wie nach 12-text.js: 16c darf das Objekt nur ergänzen
  ctx.window = ctx; ctx.LW = LW; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '16c-tabs.js'), 'utf8'), ctx, { filename: '16c-tabs.js' });
  return { LW: LW, speicher: speicher, toasts: toasts, geoeffnet: geoeffnet, tasten: tasten };
}
function ids(w) { return w.LW.dokTabs.liste().map(function (t) { return t.id; }); }
function laden(w, d) { w.LW.zustand.doc = d; w.LW.melde('doc-geladen', d); }
function dok(id, titel, extra) { var d = { id: id, titel: titel || id, art: 'dokument', geaendert: 5 }; for (var k in extra || {}) d[k] = extra[k]; return d; }

(function () {
  var w = bauen(null, []);
  var T = w.LW.dokTabs;
  gleich('LW.tabs aus 12-text.js bleibt erhalten', w.LW.tabs.layout, 'tabstopps');
  pruefe('Schnittstelle', !!(T.parke && T.hole && T.liste && T.neuZeichnen));
  gleich('Start ohne Tabs', T.liste(), []);

  /* anlegen, kein Doppel, Nachführen */
  laden(w, dok('a', 'Eins')); laden(w, dok('b', 'Zwei', { art: 'praesentation' })); laden(w, dok('c', 'Drei', { lernpfad: {} }));
  gleich('drei Tabs in Reihenfolge des Öffnens', ids(w), ['a', 'b', 'c']);
  gleich('Art je Tab', T.liste().map(function (t) { return t.art; }), ['dokument', 'praesentation', 'lernpfad']);
  laden(w, dok('a', 'Eins neu'));
  gleich('kein Doppel, Titel nachgeführt', [ids(w), T.liste()[0].titel], [['a', 'b', 'c'], 'Eins neu']);
  laden(w, dok('x', 'Original', { art: 'htmldossier' }));
  gleich('htmldossier bekommt keinen Tab', ids(w), ['a', 'b', 'c']);
  w.LW.zustand.doc = dok('a', 'Eins geändert'); w.LW.melde('doc-geaendert');
  gleich('doc-geaendert führt Titel nach', T.liste()[0].titel, 'Eins geändert');
  w.LW.melde('doc-geladen', null);
  gleich('doc-geladen null ändert nichts', ids(w), ['a', 'b', 'c']);

  /* Merken */
  gleich('gemerkt unter «tabs»', w.speicher.tabs.map(function (t) { return t.id; }), ['a', 'b', 'c']);
  gleich('gemerkt hat nur id/titel/art', Object.keys(w.speicher.tabs[0]).sort(), ['art', 'id', 'titel']);

  /* Reihenfolge */
  pruefe('verschiebe c vor a', T.verschiebe('c', 'a', false));
  gleich('c vor a', ids(w), ['c', 'a', 'b']);
  pruefe('verschiebe c hinter b', T.verschiebe('c', 'b', true));
  gleich('c am Ende', ids(w), ['a', 'b', 'c']);
  pruefe('gleicher Platz ändert nichts', !T.verschiebe('b', 'a', true) && !T.verschiebe('b', 'c', false) && !T.verschiebe('b', 'b', true));
  gleich('Reihenfolge unverändert', ids(w), ['a', 'b', 'c']);
  T.verschiebe('a', 'c', true);
  gleich('Reihenfolge gemerkt', w.speicher.tabs.map(function (t) { return t.id; }), ['b', 'c', 'a']);
})();

/* parke / hole */
(function () {
  var w = bauen(null, []), T = w.LW.dokTabs;
  var v = { rueck: [1, 2], vor: [] };
  T.parke(dok('a'), v);
  var h = T.hole(dok('a'));
  pruefe('gleicher Stempel: Verlauf zurück', h === v);
  pruefe('hole löscht den Eintrag', T.hole(dok('a')) === null);
  T.parke(dok('a'), v);
  pruefe('anderer Stempel: null', T.hole(dok('a', 'a', { geaendert: 6 })) === null);
  gleich('Hinweis wegen Schritten', [w.toasts.length, w.toasts[0] && w.toasts[0][1], w.toasts[0] && w.toasts[0][0]],
    [1, 'hinweis', 'Rückgängig für «a» geht nicht mehr: Das Dokument wurde inzwischen anderswo geändert.']);
  T.parke(dok('b'), { rueck: [], vor: [] });
  T.hole(dok('b', 'b', { geaendert: 9 }));
  gleich('kein Hinweis ohne Schritte', w.toasts.length, 1);
  pruefe('unbekanntes Dokument: null', T.hole(dok('zz')) === null);
})();

/* Prüfen */
(async function () {
  var w = bauen([{ id: 'a', titel: 'alt', art: 'dokument' }, { id: 'b', titel: 'B', art: 'dokument' }, { id: 'c', titel: 'C', art: 'dokument' }, { id: 'a', titel: 'doppelt' }, { id: 'x', art: 'htmldossier' }],
    [{ id: 'a', titel: 'Neu A' }, { id: 'b', titel: 'B', korb: true }]);
  var T = w.LW.dokTabs;
  gleich('Lesen der Liste beim Start (ohne Doppel/htmldossier)', ids(w), ['a', 'b', 'c']);
  laden(w, dok('c', 'C'));   // aktiv, aber nicht in der Ablage
  await T.pruefen();
  gleich('Prüfen: gelöscht und Papierkorb weg, aktiver bleibt', ids(w), ['a', 'c']);
  gleich('Titel aus der Liste', T.liste()[0].titel, 'Neu A');
  gleich('Prüfen merkt', w.speicher.tabs.map(function (t) { return t.id; }), ['a', 'c']);
  T.parke(dok('q'), { rueck: [1], vor: [] });
  await T.pruefen();
  pruefe('Verlauf entfernter Tabs verworfen', T.hole(dok('q')) === null);

  /* Schliessen */
  var w2 = bauen(null, [{ id: 'a', titel: 'a' }, { id: 'b', titel: 'b' }, { id: 'c', titel: 'c' }]);
  laden(w2, dok('a')); laden(w2, dok('b')); laden(w2, dok('c')); laden(w2, dok('b'));
  w2.LW.dokTabs.parke(dok('a'), { rueck: [1], vor: [] });
  pruefe('nicht aktiven Tab schliessen', await w2.LW.dokTabs.schliesse('a'));
  gleich('a weg', ids(w2), ['b', 'c']);
  pruefe('geparkter Verlauf von a verworfen', w2.LW.dokTabs.hole(dok('a')) === null);
  pruefe('aktiven Tab schliessen', await w2.LW.dokTabs.schliesse('b'));
  gleich('Nachbar rechts geöffnet, b weg', [w2.geoeffnet, ids(w2)], [['c'], ['c']]);
  var w3 = bauen(null, []); w3.LW.dokumentSchliessen = function () { w3.LW.zustand.doc = null; return Promise.resolve(true); };
  laden(w3, dok('a'));
  pruefe('letzten Tab schliessen: dokumentSchliessen', await w3.LW.dokTabs.schliesse('a') && ids(w3).length === 0);

  /* ⌃Tab */
  var w4 = bauen(null, []); laden(w4, dok('a')); laden(w4, dok('b')); laden(w4, dok('a'));
  var ev = { key: 'Tab', ctrlKey: true, shiftKey: false, altKey: false, metaKey: false, gestoppt: false, verhindert: false, preventDefault: function () { this.verhindert = true; }, stopPropagation: function () { this.gestoppt = true; } };
  w4.tasten[0](ev); await Promise.resolve(); await Promise.resolve();
  gleich('⌃Tab öffnet nächsten Tab', [w4.geoeffnet, ev.verhindert, ev.gestoppt], [['b'], true, true]);
  w4.LW.zustand.ansicht = 'bibliothek';
  var ev2 = { key: 'Tab', ctrlKey: true, shiftKey: true, altKey: false, metaKey: false, preventDefault: function () { this.verhindert = true; }, stopPropagation: function () {} };
  w4.tasten[0](ev2);
  pruefe('⌃Tab ausserhalb des Editors nicht abgefangen', !ev2.verhindert);

  /* ohne Ablage keine Fehler */
  var w5 = bauen(null, undefined); laden(w5, dok('a'));
  await w5.LW.dokTabs.pruefen();
  gleich('ohne LW.ablage läuft es', ids(w5), ['a']);

  /* «+»: zuletzt geöffnete Dokumente ohne Tab */
  var liste6 = [{ id: 'a', titel: 'A', geaendert: '2026-11-30T10' }, { id: 'k', titel: 'K', geaendert: '2026-11-30T11', korb: 1 }, { id: 'h', titel: 'H', geaendert: '2026-11-30T12', art: 'htmldossier' }];
  for (var n = 1; n <= 10; n++) liste6.push({ id: 'x' + n, titel: 'X' + n, geaendert: '2026-11-29T' + (n < 10 ? '0' + n : n) });
  var w6 = bauen(null, liste6); laden(w6, dok('a'));
  var z6 = await w6.LW.dokTabs.zuletztOhneTab();
  gleich('«+»: ohne offene, Papierkorb, Original-Dossier; neueste zuerst; höchstens 8', z6.map(function (e) { return e.id; }), ['x10', 'x9', 'x8', 'x7', 'x6', 'x5', 'x4', 'x3']);
  var w7 = bauen(null, undefined);
  gleich('«+» ohne Ablage: leer', await w7.LW.dokTabs.zuletztOhneTab(), []);

  console.log((fehler ? 'FEHLER: ' + fehler + ' von ' : '') + (ok + fehler) + ' Prüfungen' + (fehler ? '' : ' bestanden'));
  process.exit(fehler ? 1 : 0);
})();
