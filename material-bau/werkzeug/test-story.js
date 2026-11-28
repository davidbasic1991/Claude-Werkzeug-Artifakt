/* test-story.js: Test des Story-Modells (K-01a bis K-01c): Schnittstelle, Ansicht rahmen.bloecke, Rückgängig mit Einheit «Story».
   Aufruf: node material-bau/werkzeug/test-story.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt src/js/00-kern.js, 06-modell.js und 06b-story.js ohne Browser (kleine Attrappen). Anzeige und Tippen im Browser sind hier NICHT geprüft. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

var toasts = [], meldungen = [];
var kontext = { console: { log: console.log, warn: function () {}, error: function () {} }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: setTimeout };
kontext.window = kontext;
vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kontext, { filename: f }); });
var LW = kontext.LW;
LW.ui.toast = function (t) { toasts.push(t); };
LW.textAus = function (h) { return String(h || '').replace(/<[^>]*>/g, ''); };
LW.an('doc-geaendert', function (d) { meldungen.push(d); });

function abs(id, t) { return { id: id, typ: 'absatz', vorlage: 'standard', html: t }; }
function neuDok() {
  return { v: 2, id: 'd1', titel: 'T', art: 'dokument', format: { b: 210, h: 297 }, raender: { o: 20, r: 20, u: 20, l: 25 }, vorlagen: {},
    stories: { st_1: { id: 'st_1', art: 'text', rahmen: ['ra', 'rb'], bloecke: [abs('b1', 'Eins'), abs('b2', 'Zwei')] } },
    seiten: [
      { id: 's1', notizen: '', rahmen: [{ id: 'ra', typ: 'text', story: 'st_1', x: 0, y: 0, b: 50, h: 50 }, { id: 'rx', typ: 'text', x: 0, y: 60, b: 50, h: 50, bloecke: [abs('bx', 'Allein')] }] },
      { id: 's2', notizen: '', rahmen: [{ id: 'rb', typ: 'text', story: 'st_1', x: 0, y: 0, b: 50, h: 50 }] }
    ] };
}

/* --- K-01a: Schnittstelle --- */
var d = LW.migriere(neuDok());
var ra = d.seiten[0].rahmen[0], rx = d.seiten[0].rahmen[1], rb = d.seiten[1].rahmen[0];
pruefe('ist: verketteter Rahmen', LW.story.ist(d, ra) === true);
pruefe('ist: einzelner Rahmen', LW.story.ist(d, rx) === false);
gleich('von: implizite Story', JSON.parse(JSON.stringify(LW.story.von(d, rx))), { id: null, bloecke: [abs('bx', 'Allein')], rahmen: ['rx'] });
gleich('von: Story mit zwei Rahmen', LW.story.von(d, rb).rahmen, ['ra', 'rb']);
gleich('rahmenListe in Kettenfolge, mit Seite', LW.story.rahmenListe(d, 'st_1').map(function (x) { return x.rahmen.id + '@' + x.si; }), ['ra@0', 'rb@1']);
pruefe('braucheV3 mit Story', LW.braucheV3(d) === true);
var ohne = LW.migriere({ v: 2, seiten: [{ id: 's', rahmen: [{ id: 'r', typ: 'text', bloecke: [] }] }] });
pruefe('braucheV3 ohne Story', LW.braucheV3(ohne) === false);
pruefe('Dokument ohne Story: bloecke bleibt eigenes Feld', Object.getOwnPropertyDescriptor(ohne.seiten[0].rahmen[0], 'bloecke').enumerable === true);
var luecke = neuDok(); luecke.stories.st_1.rahmen = ['ra', 'weg', 'rb'];
var dl = LW.migriere(luecke);
gleich('fehlender Rahmen wird aus der Kette genommen', dl.stories.st_1.rahmen, ['ra', 'rb']);

/* --- K-01b: Ansicht --- */
gleich('erster Rahmen zeigt alles (noch keine Verteilung)', ra.bloecke.map(function (b) { return b.id; }), ['b1', 'b2']);
gleich('zweiter Rahmen ist leer, solange es keine Verteilung gibt', rb.bloecke.length, 0);
pruefe('Seite als JSON enthält keine Story-Blöcke', JSON.stringify(d.seiten[0]).indexOf('b1') < 0 && JSON.stringify(d.seiten[0]).indexOf('Allein') >= 0);
var warf = false; try { ra.bloecke.push(abs('b9', 'x')); } catch (e) { warf = true; }
pruefe('push auf die Ansicht wirft', warf);
gleich('push hat nichts verändert', d.stories.st_1.bloecke.length, 2);
ra.bloecke = [abs('b1', 'Eins neu')];
gleich('Setter ersetzt den Anteil in der Story', d.stories.st_1.bloecke.map(function (b) { return b.html; }), ['Eins neu']);
rb.bloecke = [abs('b3', 'Drei')];
gleich('Setter am leeren Folgerahmen hängt hinten an', d.stories.st_1.bloecke.map(function (b) { return b.id; }), ['b1', 'b3']);
ra.bloecke[0].html = 'direkt';
gleich('Block-Inhalt bleibt änderbar (gleiche Objekte)', d.stories.st_1.bloecke[0].html, 'direkt');
var n0 = d.stories.st_1.bloecke.length;
var leerRahmen = { id: 'rc', typ: 'text', story: 'st_1' }; d.seiten[1].rahmen.push(leerRahmen); d.stories.st_1.rahmen.push('rc'); LW.story.ansichtAnbringen(d);
leerRahmen.bloecke = [abs('leer', '<br>')]; leerRahmen.bloecke = [abs('leer2', '')];
gleich('Leere Zeile eines leeren Kettenrahmens landet nicht in der Story', d.stories.st_1.bloecke.length, n0);
d.seiten[1].rahmen.pop(); LW.story.ansichtAnbringen(d);
var gespeichert = JSON.parse(JSON.stringify(d));
pruefe('Gespeichertes JSON: Text nur in stories', !gespeichert.seiten[0].rahmen[0].bloecke && gespeichert.stories.st_1.bloecke.length === 2);
var wieder = LW.migriere(gespeichert);
gleich('Neu geladen: Ansicht wieder da', wieder.seiten[0].rahmen[0].bloecke.map(function (b) { return b.id; }), ['b1', 'b3']);
var kopie = JSON.parse(JSON.stringify(ra)); kopie.id = 'rk'; d.seiten[1].rahmen.push(kopie);
LW.story.ansichtAnbringen(d);
pruefe('Kopie eines verketteten Rahmens wird einzelner Rahmen', !kopie.story && Array.isArray(kopie.bloecke) && kopie.bloecke.length === 0);
gleich('Kette bleibt dabei unverändert', d.stories.st_1.rahmen, ['ra', 'rb']);

/* --- K-01c: Rückgängig mit Einheit «Story» --- */
LW.zustand.doc = d = LW.migriere(neuDok());
LW.editor.syncAusDom = null;
LW.verlaufLeeren();
ra = d.seiten[0].rahmen[0];
var t0 = Date.now();
LW.aendern('Tippen', function () { ra.bloecke[0].html = 'E'; }, { tippen: true });
LW.aendern('Tippen', function () { ra.bloecke[0].html = 'Ei'; }, { tippen: true });
LW.aendern('Tippen', function () { ra.bloecke[0].html = 'Ein'; }, { tippen: true });
var st = LW.verlaufStand();
gleich('Tippen in verkettetem Rahmen wird zusammengefasst (1 Schritt)', st.rueck, 1);
var m = meldungen[meldungen.length - 1];
pruefe('Meldung: keine Kopfänderung, Seite der Story wird neu gezeichnet', m.kopf === false && m.seitenIds.indexOf('s1') >= 0 && m.seitenIds.indexOf('s2') >= 0);
LW.rueckgaengig();
gleich('Rückgängig stellt die Story her', d.stories.st_1.bloecke[0].html, 'Eins');
pruefe('Nach Rückgängig: Ansicht wieder angebracht', d.seiten[0].rahmen[0].bloecke[0].html === 'Eins' && !Object.getOwnPropertyDescriptor(d.seiten[0].rahmen[0], 'bloecke').enumerable);
LW.wiederholen();
gleich('Wiederholen', d.seiten[0].rahmen[0].bloecke[0].html, 'Ein');
// Einzelner Rahmen wie bisher
LW.aendern('Tippen', function (doc) { doc.seiten[0].rahmen[1].bloecke[0].html = 'Allein!'; }, { tippen: true });
LW.rueckgaengig();
gleich('Einzelner Rahmen: Rückgängig wie bisher', d.seiten[0].rahmen[1].bloecke[0].html, 'Allein');
// Story löschen und zurück
LW.aendern('Seite löschen', function (doc) { doc.seiten.splice(1, 1); doc.seiten[0].rahmen.splice(0, 1); delete doc.stories; });
pruefe('Story weg', !d.stories);
LW.rueckgaengig();
pruefe('Rückgängig bringt Seite und Story zurück', d.seiten.length === 2 && d.stories && d.stories.st_1.bloecke.length === 2 && d.seiten[1].rahmen[0].bloecke.length === 0 && d.seiten[0].rahmen[0].bloecke.length === 2);
// mit opt.seiten: nur Stories dieser Seiten
LW.aendern('Seite 1', function (doc) { doc.seiten[0].rahmen[0].bloecke[0].html = 'S'; }, { seiten: ['s1'] });
LW.rueckgaengig();
gleich('opt.seiten: Story mit Rahmen auf der Seite wird mit aufgenommen', d.stories.st_1.bloecke[0].html, 'Ein');
// Fehler im Befehl: Story auf Vorher-Stand
LW.aendern('Fehler', function (doc) { doc.stories.st_1.bloecke.push(abs('z', 'z')); doc.stories.st_2 = { id: 'st_2', rahmen: [], bloecke: [abs('q', 'q')] }; throw new Error('absichtlich'); });
pruefe('Fehler: Story zurück, neue Story weg', d.stories.st_1.bloecke.length === 2 && !d.stories.st_2);
// Ohne Stories: Abbild unverändert gegenüber früher (kein stories-Feld entsteht)
LW.zustand.doc = d = LW.migriere({ v: 2, id: 'd2', seiten: [{ id: 's', rahmen: [{ id: 'r', typ: 'text', bloecke: [abs('a', 'x')] }] }] });
LW.verlaufLeeren();
LW.aendern('Tippen', function (doc) { doc.seiten[0].rahmen[0].bloecke[0].html = 'y'; }, { tippen: true });
LW.rueckgaengig();
pruefe('Dokument ohne Story: Rückgängig wie bisher, kein stories-Feld', d.seiten[0].rahmen[0].bloecke[0].html === 'x' && !('stories' in d));
gleich('v bleibt 2', d.v, 2);

/* --- K-01d: Kopie und Rückweg als Modell 2 --- */
var dk = LW.migriere(neuDok());
var kk = LW.story.kopie(dk);
gleich('kopie: verketteter Rahmen hat seine Blöcke als Feld', kk.seiten[0].rahmen[0].bloecke.map(function (b) { return b.id; }), ['b1', 'b2']);
pruefe('kopie: Stories bleiben', kk.stories && kk.stories.st_1.rahmen.length === 2);
var v2 = LW.alsV2(dk);
pruefe('alsV2: keine Stories, v 2', !v2.stories && v2.v === 2);
pruefe('alsV2: kein Rahmen trägt story', v2.seiten.every(function (s) { return s.rahmen.every(function (r) { return !r.story; }); }));
gleich('alsV2: erster Rahmen hat den Text', v2.seiten[0].rahmen[0].bloecke.map(function (b) { return b.html; }), ['Eins', 'Zwei']);
gleich('alsV2: zweiter Rahmen leer (noch keine Verteilung)', v2.seiten[1].rahmen[0].bloecke, []);
pruefe('alsV2: Original unverändert', dk.stories && dk.seiten[0].rahmen[0].story === 'st_1');
var waise = LW.migriere(neuDok()); waise.seiten[0].rahmen.splice(0, 1); waise.seiten[1].rahmen.splice(0, 1); LW.story.ansichtAnbringen(waise);
var v2w = LW.alsV2(waise);
pruefe('alsV2: Story ohne Rahmen landet als neuer Rahmen auf Seite 1', v2w.seiten[0].rahmen.some(function (r) { return r.bloecke && r.bloecke.length === 2 && r.bloecke[0].html === 'Eins'; }));
var ohneK = LW.migriere({ v: 2, seiten: [{ id: 's', rahmen: [{ id: 'r', typ: 'text', bloecke: [abs('a', 'x')] }] }] });
gleich('kopie ohne Stories = JSON-Kopie', LW.story.kopie(ohneK), JSON.parse(JSON.stringify(ohneK)));

console.log(ok + ' Prüfungen bestanden, ' + fehler + ' fehlgeschlagen.');
process.exit(fehler ? 1 : 0);
