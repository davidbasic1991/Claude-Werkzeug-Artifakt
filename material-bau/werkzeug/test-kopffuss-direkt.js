/* test-kopffuss-direkt.js: Kopf- und Fusszeile direkt auf der Seite (Auftrag 29.11.2026), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-kopffuss-direkt.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft über die Befehle (ohne Bildschirm): Seitenzahl in sechs Lagen und fünf Formaten («1», «Seite 1», «Seite 1 von 3», «– 1 –», «i, ii, iii»)
   auf drei Seiten mit den richtigen Zahlen (D.kopfFuss), Formatwechsel nur bei reinen Seitenzahl-Feldern, «Erste Seite anders» und «Gerade und ungerade
   Seiten anders» je Abschnitt (zweiter Abschnitt erbt: Erste Seite bleibt eigen, Inhalte gehen in die Quelle), Abstand vom Rand (D.kopfOben/fussOben,
   ohne Wert wie bisher), Rückgängig, Kontextreiter-Daten (wennDa, Gruppen, Befehle) und dass Doppelklick die Zeile auf der Seite öffnet (Quelltext).
   Schreiben in den Feldern, Blass-Darstellung, gestrichelte Linien und Band: nur im Browser geprüft. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
function quelle(f) { return fs.readFileSync(path.join(P, 'src', f), 'utf8'); }

var hoerer = {};
var kontext = { console: { log: console.log, warn: function () {}, error: console.log }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { getElementById: function () { return null; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; }, createElement: function () { return { content: { textContent: '' }, setAttribute: function () {}, appendChild: function () {} }; }, head: { appendChild: function () {} }, addEventListener: function () {}, body: { setAttribute: function () {}, removeAttribute: function () {} } },
  navigator: {}, setTimeout: function () { return 0; }, clearTimeout: function () {}, requestAnimationFrame: function () {}, addEventListener: function () {} };
kontext.window = kontext;
vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '06c-kaskade.js', '07-dossier.js', '07b-abschnitte.js'].forEach(function (f) { vm.runInContext(quelle('js/' + f), kontext, { filename: f }); });
var LW = kontext.LW, D = LW.dossier;
var toasts = [];
LW.ui = { el: function () { return { setAttribute: function () {}, appendChild: function () {}, addEventListener: function () {}, style: {} }; }, toast: function (t) { toasts.push(t); }, knopf: function () { return {}; }, dialog: function () { return {}; }, symbolknopf: function () { return {}; } };
LW.hinweise = { melde: function () {} };
LW.funktionEcht = LW.funktionEcht || function () {};
LW.ablage = LW.ablage || {}; LW.ablage.gemerkt = function (k, v) { return v; }; LW.ablage.merke = function () {};
var bandO = { kontext: [] };
LW.BAND_O = bandO; LW.bandO_T = function (s) { return s; }; LW.bandO_G = function (id, teile, opt) { return { id: id, teile: teile, name: opt && opt.name }; };
var anOrig = LW.an; LW.an = function (n, fn) { (hoerer[n] = hoerer[n] || []).push(fn); return anOrig.apply(this, arguments); };
vm.runInContext(quelle('js/51-kopffuss.js'), kontext, { filename: '51-kopffuss.js' });
/* Ohne Editor verteilt niemand den Textstrom: je Rahmen ein Block (Rahmen r<i> zeigt Block i) */
LW.fluss = { teil: function (stId, rid) { var i = +String(rid).slice(1); return isFinite(i) ? [i, i + 1] : null; } };
(hoerer.start || []).forEach(function (fn) { try { fn(); } catch (e) { /* DOM-Teile ohne Browser */ } });

function abs(id, ab) { var b = { id: id, typ: 'absatz', vorlage: 'standard', html: id }; if (ab) b.abschnitt = ab; return b; }
function dok(n, marken) {
  var d = { v: 3, id: 'd', titel: 'Titel', art: 'dokument', fluss: 'an', format: { b: 210, h: 297 }, raender: { o: 25, r: 20, u: 25, l: 20 }, vorlagen: { standard: { id: 'standard', name: 'Standard' } },
    stories: { st: { id: 'st', art: 'text', rahmen: [], bloecke: [] } }, seiten: [] };
  for (var i = 0; i < n; i++) {
    var b = abs('b' + i, marken && marken[i]);
    d.seiten.push({ id: 's' + i, rahmen: [{ id: 'r' + i, typ: 'text', rolle: 'haupt', story: 'st', x: 20, y: 25, b: 170, h: 247, bloecke: [b] }] });
    d.stories.st.rahmen.push('r' + i); d.stories.st.bloecke.push(b);
  }
  return d;
}
function fuesse(d) { return d.seiten.map(function (s, i) { D.vergiss && D.vergiss(); var r = D.kopfFuss(d, i); return r.fuss ? [r.fuss.links, r.fuss.mitte, r.fuss.rechts].join('|') : '-'; }); }
function koepfe(d) { return d.seiten.map(function (s, i) { D.vergiss && D.vergiss(); var r = D.kopfFuss(d, i); return r.kopf ? [r.kopf.links, r.kopf.mitte, r.kopf.rechts].join('|') : '-'; }); }
LW.zustand.modus = 'bearbeiten'; LW.zustand.ansicht = 'editor';
LW.zustand.doc = dok(3); LW.zustand.seitenId = 's0';

/* --- Seitenzahl: Formate und Lagen --- */
pruefe('LW.kopffussDirekt vorhanden', !!(LW.kopffussDirekt && LW.kopffussDirekt.starten));
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-mitte', format: 'zahl' });
gleich('«1» unten Mitte auf drei Seiten', fuesse(LW.zustand.doc), ['|1|', '|2|', '|3|']);
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-rechts', format: 'seite' });
gleich('«Seite 1» unten rechts, die alte Zahl in der Mitte ist weg', fuesse(LW.zustand.doc), ['||Seite 1', '||Seite 2', '||Seite 3']);
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-links', format: 'von' });
gleich('«Seite 1 von 3» unten links', fuesse(LW.zustand.doc), ['Seite 1 von 3||', 'Seite 2 von 3||', 'Seite 3 von 3||']);
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'oben-rechts', format: 'strich' });
gleich('«– 1 –» oben rechts', koepfe(LW.zustand.doc), ['||– 1 –', '||– 2 –', '||– 3 –']);
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'oben-links', format: 'roemisch' });
gleich('«i, ii, iii» oben links', koepfe(LW.zustand.doc), ['i||', 'ii||', 'iii||']);
gleich('römisch: Zählformat des Abschnitts', LW.zustand.doc.kopffuss.zahl.abschnitt['0'], { format: 'roemisch' });
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'oben-mitte', format: 'zahl' });
gleich('zurück auf «1»: arabisch', [koepfe(LW.zustand.doc), LW.zustand.doc.kopffuss.zahl.abschnitt['0']], [['|1|', '|2|', '|3|'], { format: 'arabisch' }]);
['zahl', 'seite', 'von', 'strich', 'roemisch'].forEach(function (f, i) {
  LW.fuehreAus('kopffuss.zahlformat', { format: f });
  var soll = [['1', '2', '3'], ['Seite 1', 'Seite 2', 'Seite 3'], ['Seite 1 von 3', 'Seite 2 von 3', 'Seite 3 von 3'], ['– 1 –', '– 2 –', '– 3 –'], ['i', 'ii', 'iii']][i];
  gleich('Format «' + f + '» schreibt die Seitenzahl um', koepfe(LW.zustand.doc).map(function (z) { return z.split('|')[1]; }), soll);
});
/* gemischtes Feld bleibt */
LW.zustand.doc.kopfzeile.rechts = 'S. {seite}';
LW.fuehreAus('kopffuss.zahlformat', { format: 'seite' });
gleich('Formatwechsel lässt «S. {seite}» stehen', LW.zustand.doc.kopfzeile.rechts, 'S. {seite}');

/* --- Erste Seite anders / gerade und ungerade --- */
LW.zustand.doc = dok(3); LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-mitte', format: 'zahl' });
LW.fuehreAus('kopffuss.erste-anders');
gleich('Erste Seite anders: Seite 1 ohne Fusszeile', fuesse(LW.zustand.doc), ['-', '|2|', '|3|']);
pruefe('Schalter zeigt «gedrückt»', LW.befehle['kopffuss.erste-anders'].gedrueckt() === true);
LW.rueckgaengig();
gleich('Rückgängig', fuesse(LW.zustand.doc), ['|1|', '|2|', '|3|']);
LW.fuehreAus('kopffuss.gerade-anders');
gleich('Gerade anders: gerade Seiten übernehmen zuerst den Inhalt', fuesse(LW.zustand.doc), ['|1|', '|2|', '|3|']);
LW.zustand.doc.fusszeile.gerade.mitte = 'G {seite}';
gleich('… und lassen sich dann eigen setzen', fuesse(LW.zustand.doc), ['|1|', '|G 2|', '|3|']);
LW.fuehreAus('kopffuss.gerade-anders');
pruefe('Gerade anders aus: Feld gerade weg', !LW.zustand.doc.fusszeile.geradeAnders && !LW.zustand.doc.fusszeile.gerade);

/* --- Abschnitte: zweiter Abschnitt erbt --- */
var d2 = dok(4, [null, null, { angaben: {} }, null]);
LW.zustand.doc = d2; LW.zustand.seitenId = 's0';
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-mitte', format: 'zahl' });
var l2 = LW.abschnitte ? LW.abschnitte(d2) : [];
pruefe('Testdokument hat zwei Abschnitte', l2.length === 2);
LW.zustand.seitenId = 's2';
LW.fuehreAus('kopffuss.erste-anders');
var an = LW.abschnitte(LW.zustand.doc)[1].angaben;
pruefe('Abschnitt 2 erbt: «Erste Seite anders» eigen (fussErste), Inhalt nicht kopiert', !!(an.fussErste && an.fussErste.ersteAnders) && !an.fuss);
pruefe('Abschnitt 1 bleibt ohne «Erste Seite anders»', !LW.zustand.doc.fusszeile.ersteAnders);
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-rechts', format: 'seite' });
gleich('auf der ersten Seite des Abschnitts: in dessen «erste Seite» (wie Word)', LW.abschnitte(LW.zustand.doc)[1].angaben.fussErste.erste, { links: '', mitte: '', rechts: 'Seite {seite}' });
LW.zustand.seitenId = 's3';
LW.fuehreAus('kopffuss.seitenzahl', { lage: 'unten-links', format: 'zahl' });
pruefe('Seitenzahl im erbenden Abschnitt (Folgeseite) schreibt in die Quelle (verknüpft wie Word)', LW.zustand.doc.fusszeile.links === '{seite}' && !LW.abschnitte(LW.zustand.doc)[1].angaben.fuss);

/* --- Abstand vom Rand --- */
LW.zustand.doc = dok(2); LW.zustand.seitenId = 's0';
var vorK = D.kopfOben(LW.zustand.doc), vorF = D.fussOben(LW.zustand.doc);
gleich('ohne Abstand wie bisher', [vorK, vorF], [Math.max(3, 25 - D.KF_HOEHE - 4), Math.min(297 - D.KF_HOEHE - 3, 297 - 25 + 4)]);
LW.fuehreAus('kopffuss.abstand', { teil: 'kopf', mm: 12.5 });
LW.fuehreAus('kopffuss.abstand', { teil: 'fuss', mm: 10 });
gleich('Abstand gesetzt', [D.kopfOben(LW.zustand.doc), D.fussOben(LW.zustand.doc)], [12.5, 297 - 10 - D.KF_HOEHE]);
LW.fuehreAus('kopffuss.abstand', { teil: 'kopf', mm: 1 });
pruefe('unbrauchbarer Abstand wird abgelehnt', D.kopfOben(LW.zustand.doc) === 12.5);
LW.rueckgaengig(); LW.rueckgaengig();
gleich('Rückgängig: wieder wie bisher', [D.kopfOben(LW.zustand.doc), D.fussOben(LW.zustand.doc)], [vorK, vorF]);

/* --- Kontextreiter und Doppelklick (Daten / Quelltext) --- */
var r = bandO.kontext.filter(function (x) { return x.id === 'k-kopffuss'; })[0];
pruefe('Kontextreiter angemeldet', !!r && r.kontext === true && r.name === 'Kopf- und Fusszeile');
pruefe('Reiter nur während der Bearbeitung', r && r.wennDa() === false);
var befehle = JSON.stringify(r && r.gruppen);
pruefe('Reiter enthält Seitenzahl, Format, Feld, beide Schalter, Abstand, Dialog, Schliessen',
  ['kopffuss.seitenzahl', 'kopffuss.zahlformat', 'kopffuss.feld', 'kopffuss.erste-anders', 'kopffuss.gerade-anders', 'kf-abstand-kopf', 'kf-abstand-fuss', 'kopffuss.zeigen', 'kopffuss.schliessen'].every(function (b) { return befehle.indexOf(b) >= 0; }));
pruefe('Dialog bleibt erreichbar', !!LW.befehle['kopffuss.zeigen']);
var q51 = quelle('js/51-kopffuss.js');
pruefe('Doppelklick öffnet die Zeile auf der Seite (nicht mehr den Dialog)', /LW\.kopffussDirekt\.starten\(null, d && d\.teil\)/.test(q51));
pruefe('Esc, Doppelklick in den Körper und «Schliessen» beenden', /ev\.key === 'Escape'\) \{ ev\.preventDefault\(\); beenden\(false\)/.test(q51) && /imKoerper\) \{ e\.preventDefault\(\); beenden\(false\)/.test(q51) && !!LW.befehle['kopffuss.schliessen']);

console.log((fehler ? 'FEHLER: ' + fehler + ', ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
process.exit(fehler ? 1 : 0);
