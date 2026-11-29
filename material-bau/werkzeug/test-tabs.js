/* test-tabs.js: Tabstopps (Auftrag 29.11.2026), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-tabs.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft: LW.normTabs (Arten, Füllzeichen, Sortierung, doppelte Stellen, Grenzen), LW.absatzTabs (eigene vor Formatvorlage, «basiert auf», [] überdeckt),
   LW.standardTab (Vorgabe 12,5 mm), LW.modellFelderBereinigen (nur vorhandene Felder, Dokument ohne Tabs unverändert), Befehle tabs.setzen / verschieben /
   loeschen / alle-loeschen am markierten Absatz mit Rückgängig, Format übertragen nimmt die Stopps mit (Quelltext), PDF-Anschluss (Quelltext).
   Messen und Setzen der Breiten (LW.tabs.layout), Tab-Taste, Lineal und Dialog: nur im Browser geprüft. Word: test-word-tabs.js. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
function quelle(f) { return fs.readFileSync(path.join(P, 'src', f), 'utf8'); }

var kontext = { console: { log: console.log, warn: function () {}, error: console.log }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { getElementById: function () { return null; }, createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} }, addEventListener: function () {} },
  navigator: {}, setTimeout: function () { return 0; }, clearTimeout: function () {}, requestAnimationFrame: function () {}, addEventListener: function () {} };
kontext.window = kontext;
vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '06c-kaskade.js'].forEach(function (f) { vm.runInContext(quelle('js/' + f), kontext, { filename: f }); });
var LW = kontext.LW;

/* --- normTabs --- */
gleich('normTabs: sortiert, Vorgaben, doppelte Stelle weg', LW.normTabs([{ pos: 80, art: 'rechts', fuell: 'punkte' }, { pos: 40 }, { pos: 40, art: 'mitte' }, { pos: 20.123, art: 'xx', fuell: 'yy' }]),
  [{ pos: 20.12, art: 'links', fuell: 'keine' }, { pos: 40, art: 'links', fuell: 'keine' }, { pos: 80, art: 'rechts', fuell: 'punkte' }]);
gleich('normTabs: unbrauchbare Stellen fallen weg', LW.normTabs([{ pos: -1 }, { pos: 700 }, { pos: 'x' }, null, 5, { pos: 10, art: 'linie', fuell: 'linie' }]), [{ pos: 10, art: 'linie', fuell: 'linie' }]);
gleich('normTabs: kein Feld = null', LW.normTabs(undefined), null);
gleich('normTabs: alle fünf Arten und vier Füllzeichen', LW.normTabs(LW.TAB_ARTEN.map(function (a, i) { return { pos: 10 + i, art: a, fuell: LW.TAB_FUELL[i % 4] }; })).map(function (t) { return t.art + '/' + t.fuell; }),
  ['links/keine', 'mitte/punkte', 'rechts/striche', 'dezimal/linie', 'linie/keine']);
gleich('TAB_HTML', LW.TAB_HTML, '<span data-tab="1">\t</span>');

/* --- absatzTabs / standardTab --- */
var doc = { v: 3, id: 'd', titel: 'T', art: 'dokument', format: { b: 210, h: 297 }, raender: { o: 20, r: 20, u: 20, l: 20 },
  vorlagen: { standard: { id: 'standard', name: 'Standard', tabs: [{ pos: 50, art: 'links', fuell: 'keine' }] }, kind: { id: 'kind', name: 'Kind', basis: 'standard' }, leer: { id: 'leer', name: 'Leer' } },
  seiten: [{ id: 's1', rahmen: [{ id: 'r1', typ: 'text', rolle: 'haupt', x: 20, y: 20, b: 170, h: 257, bloecke: [
    { id: 'b1', typ: 'absatz', vorlage: 'standard', html: 'A' + LW.TAB_HTML + 'B' },
    { id: 'b2', typ: 'absatz', vorlage: 'kind', html: 'x' },
    { id: 'b3', typ: 'absatz', vorlage: 'standard', html: 'y', tabs: [] },
    { id: 'b4', typ: 'absatz', vorlage: 'standard', html: 'z', tabs: [{ pos: 30, art: 'dezimal', fuell: 'punkte' }] },
    { id: 'b5', typ: 'absatz', vorlage: 'leer', html: 'w' }] }] }] };
function blk(id) { var r = null; doc.seiten[0].rahmen[0].bloecke.forEach(function (b) { if (b.id === id) r = b; }); return r; }
gleich('absatzTabs: aus der Formatvorlage', LW.absatzTabs(doc, blk('b1')), [{ pos: 50, art: 'links', fuell: 'keine' }]);
gleich('absatzTabs: über «basiert auf» geerbt', LW.absatzTabs(doc, blk('b2')), [{ pos: 50, art: 'links', fuell: 'keine' }]);
gleich('absatzTabs: [] überdeckt die Vorlage', LW.absatzTabs(doc, blk('b3')), []);
gleich('absatzTabs: eigene gewinnen', LW.absatzTabs(doc, blk('b4')), [{ pos: 30, art: 'dezimal', fuell: 'punkte' }]);
gleich('absatzTabs: ohne alles leer', LW.absatzTabs(doc, blk('b5')), []);
pruefe('absatzTabs liefert eine Kopie', (function () { var l = LW.absatzTabs(doc, blk('b4')); l[0].pos = 99; return blk('b4').tabs[0].pos === 30; })());
pruefe('standardTab: Vorgabe 12,5 mm', LW.standardTab(doc) === 12.5);
pruefe('standardTab: eigener Wert', LW.standardTab({ standardTab: 10 }) === 10);
pruefe('standardTab: unbrauchbar = Vorgabe', LW.standardTab({ standardTab: 0 }) === 12.5 && LW.standardTab({ standardTab: 'x' }) === 12.5);

/* --- Bereinigen --- */
var ohne = { v: 3, id: 'o', art: 'dokument', vorlagen: { standard: { id: 'standard' } }, seiten: [{ id: 's', rahmen: [{ id: 'r', typ: 'text', bloecke: [{ id: 'b', typ: 'absatz', vorlage: 'standard', html: 'a' }] }] }] };
var ohneVorher = JSON.stringify(ohne);
pruefe('Bereinigen: Dokument ohne Tabs bleibt gleich', LW.modellFelderBereinigen(ohne) === false && JSON.stringify(ohne) === ohneVorher);
var schmutzig = JSON.parse(JSON.stringify(doc)); schmutzig.standardTab = 500; schmutzig.vorlagen.leer.tabs = 'kaputt'; schmutzig.seiten[0].rahmen[0].bloecke[3].tabs = [{ pos: 30, art: 'quer' }, { pos: 30 }];
pruefe('Bereinigen meldet Änderung', LW.modellFelderBereinigen(schmutzig) === true);
pruefe('Bereinigen: unbrauchbarer Standardabstand weg', !('standardTab' in schmutzig));
pruefe('Bereinigen: kaputte Vorlagen-Tabs weg', !('tabs' in schmutzig.vorlagen.leer));
gleich('Bereinigen: Absatz-Tabs normiert', schmutzig.seiten[0].rahmen[0].bloecke[3].tabs, [{ pos: 30, art: 'links', fuell: 'keine' }]);

/* --- Befehle am markierten Absatz (12-text.js, Abschnitt Tabulatoren) --- */
var t12 = quelle('js/12-text.js'), i0 = t12.indexOf('/* ===== Tabulatoren wie in Word');
pruefe('12-text.js enthält den Tabulator-Teil', i0 > 0);
var auswahl = { blockIds: ['b1'], seitenId: 's1', rahmenId: 'r1' };
LW.zustand.doc = JSON.parse(JSON.stringify(doc)); LW.zustand.modus = 'bearbeiten'; LW.zustand.ansicht = 'editor';
LW.editor = { auswahl: function () { return auswahl; }, syncAusDom: function () { return false; }, markiereSchmutzig: function () {} };
LW.ui = { el: function () { return {}; }, toast: function () {}, knopf: function () { return {}; }, dialog: function () { return {}; } };
LW.ablage = LW.ablage || {}; LW.ablage.gemerkt = function (k, v) { return v; }; LW.ablage.merke = function () {};
LW.aendereBloecke = function (titel, fn) {
  return LW.aendern(titel, function () { auswahl.blockIds.forEach(function (id) { var f = LW.block(id); if (f && f.block.typ === 'absatz') fn(f.block, f); }); });
};
vm.runInContext(t12.slice(i0), kontext, { filename: '12-text.js (Tabulatoren)' });
function tabsVon(id) { return LW.absatzTabs(LW.zustand.doc, LW.block(id).block); }
pruefe('LW.tabs vorhanden', !!(LW.tabs && LW.tabs.layout && LW.tabs.dialog && LW.tabs.einfuegen));
LW.fuehreAus('tabs.setzen', { pos: 80, art: 'dezimal', fuell: 'punkte' });
gleich('tabs.setzen: kopiert die Vorlage und ergänzt', tabsVon('b1'), [{ pos: 50, art: 'links', fuell: 'keine' }, { pos: 80, art: 'dezimal', fuell: 'punkte' }]);
gleich('tabs.setzen: Vorlage bleibt unberührt', LW.zustand.doc.vorlagen.standard.tabs, [{ pos: 50, art: 'links', fuell: 'keine' }]);
LW.fuehreAus('tabs.setzen', { pos: 80, art: 'rechts', fuell: 'linie' });
gleich('tabs.setzen: gleiche Stelle ersetzt', tabsVon('b1'), [{ pos: 50, art: 'links', fuell: 'keine' }, { pos: 80, art: 'rechts', fuell: 'linie' }]);
LW.fuehreAus('tabs.verschieben', { von: 50, nach: 62.5 });
gleich('tabs.verschieben: Art und Füllung bleiben', tabsVon('b1'), [{ pos: 62.5, art: 'links', fuell: 'keine' }, { pos: 80, art: 'rechts', fuell: 'linie' }]);
LW.fuehreAus('tabs.loeschen', { pos: 80 });
gleich('tabs.loeschen', tabsVon('b1'), [{ pos: 62.5, art: 'links', fuell: 'keine' }]);
LW.rueckgaengig();
gleich('Rückgängig holt den gelöschten Stopp zurück', tabsVon('b1'), [{ pos: 62.5, art: 'links', fuell: 'keine' }, { pos: 80, art: 'rechts', fuell: 'linie' }]);
auswahl.blockIds = ['b1', 'b2'];
LW.fuehreAus('tabs.setzen', { pos: 100, art: 'mitte', fuell: 'striche' });
gleich('mehrere Absätze: jeder bekommt den Stopp', [tabsVon('b1').length, tabsVon('b2').map(function (t) { return t.pos; })], [3, [50, 100]]);
LW.fuehreAus('tabs.alle-loeschen');
gleich('alle löschen: [] (überdeckt die Vorlage)', [LW.block('b1').block.tabs, LW.block('b2').block.tabs], [[], []]);
LW.rueckgaengig();
pruefe('Rückgängig nach «alle löschen»', tabsVon('b2').length === 2);
pruefe('jede Art wählbar (Lineal)', ['mitte', 'rechts', 'dezimal', 'linie', 'links'].every(function (a) { return LW.tabs.naechsteWahl() === a; }));

/* --- Quelltext-Anschlüsse --- */
pruefe('Format übertragen nimmt tabs mit (nach dem Abgleich, an denselben Schritt angehängt)', /tabs: Array\.isArray\(f\.block\.tabs\)/.test(t12) && /f\.block\.tabs = JSON\.parse\(JSON\.stringify\(p\.tabs\)\)/.test(t12) && /anhaengen: true/.test(t12) && t12.indexOf("E.syncAusDom('Format übertragen');") < t12.indexOf('var tabIds'));
pruefe('Tab-Breite als Klasse, kein style-Attribut (10-editor.js unsauber)', /function setzeBreite/.test(t12) && !/sp\.style\.width/.test(t12));
pruefe('PDF setzt Tabulatoren vor dem Vermessen', /LW\.tabs\.layout\(s, doc, \{ pdf: true \}\)/.test(quelle('js/40-export-pdf.js')));
pruefe('Tabs in Tabellenzellen werden gesetzt (Ursprung = Zellrand, Standardabstand)', /querySelectorAll\('table\.lw-tabelle td, table\.lw-tabelle th'\)/.test(t12) && /var par = istZelle\(pEl\) \? pEl : pEl\.parentNode/.test(t12));
pruefe('Tab-Taste: Listen und Tabellen ausgenommen', /data-liste'\) \|\| k\.closest\('td, th, table, \.lw-kf-edit'\)/.test(t12));
var l79 = quelle('js/79-lineal.js');
pruefe('Lineal: Wahlknopf, Zone, Marken, Ziehen, Doppelklick', ['tab-wahl', 'tab-zone', "'data-lineal': 'tab'", 'tabs.verschieben', 'tabs.loeschen', "LW.fuehreAus('tabs.dialog'"].every(function (s) { return l79.indexOf(s) >= 0; }));
pruefe('CSS: Füllzeichen als Linie (Punkte, Striche, Linie)', /lw-tab--punkte\{border-bottom:1px dotted/.test(quelle('css/79b-lineal-marken.css')) && /lw-tab--striche\{border-bottom:1px dashed/.test(quelle('css/79b-lineal-marken.css')));

console.log((fehler ? 'FEHLER: ' + fehler + ', ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
process.exit(fehler ? 1 : 0);
