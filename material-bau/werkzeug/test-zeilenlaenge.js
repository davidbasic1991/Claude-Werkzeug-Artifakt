/* test-zeilenlaenge.js: A10 – Vorgabe «Ohne Vorlage»: Standardtext 12 pt, Seitenränder wie Davids Word-Vorlage (oben 25, unten 20, links/rechts 25 mm; Wunsch 30.11.2026, vorher 35 mm für 60 bis 70 Zeichen).
   Rechnung: mittlere Zeichenbreite Inter ≈ 0,5 em (gemessen: 165 mm bei 11 pt ≈ 85 Zeichen). Reine Prüfung, kein Browser.
   Aufruf: node material-bau/werkzeug/test-zeilenlaenge.js */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
var kontext = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: function () { return 0; }, clearTimeout: function () {} };
kontext.window = kontext; vm.createContext(kontext);
['00-kern.js', '06-modell.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kontext, { filename: f }); });
var LW = kontext.LW;
function zeichen(doc) {
  var haupt = doc.seiten[0].rahmen.filter(function (r) { return r.rolle === 'haupt'; })[0];
  return haupt.b / (0.5 * doc.vorlagen.standard.groesse * 25.4 / 72);
}
/* Eichung: alte Vorgabe 165 mm, 11 pt ergibt 85 Zeichen */
var alt = LW.neuesDokument('Alt', 'dokument');
pruefe('Eichung: alte Vorgabe 11 pt, 165 mm ≈ 85 Zeichen (' + zeichen(alt).toFixed(1) + ')', Math.abs(zeichen(alt) - 85) < 1);

var neu = LW.neuesDokument('Neu', 'dokument', { ohneVorlage: true });
gleich('Ohne Vorlage: Standard 12 pt', neu.vorlagen.standard.groesse, 12);
gleich('Ohne Vorlage: Ränder o/r/u/l', neu.raender, { o: 25, r: 25, u: 20, l: 25 });
gleich('Ohne Vorlage: Satzspiegel 160 mm', neu.seiten[0].rahmen[0].b, 160);
pruefe('Ohne Vorlage: 70 bis 80 Zeichen je Zeile wie in Word (' + zeichen(neu).toFixed(1) + ')', zeichen(neu) >= 70 && zeichen(neu) <= 80);
gleich('Ohne Vorlage: Überschrift 1 unverändert', neu.vorlagen.u1.groesse, 18);

/* ohne Option (Vorlagenpaket, Importe, Lernpfad): unverändert */
gleich('Ohne Option: Standard 11 pt', alt.vorlagen.standard.groesse, 11);
gleich('Ohne Option: Ränder', alt.raender, { o: 20, r: 20, u: 20, l: 25 });
/* Präsentation: nie */
var pr = LW.neuesDokument('Pr', 'praesentation', { ohneVorlage: true });
gleich('Präsentation: Standard 11 pt', pr.vorlagen.standard.groesse, 11);
gleich('Präsentation: Ränder', pr.raender, { o: 20, r: 20, u: 20, l: 25 });
gleich('Präsentation: Folientext 20 pt', pr.vorlagen.folientext.groesse, 20);

console.log((fehler ? 'FEHLER ' : 'OK ') + ok + ' Prüfungen gut, ' + fehler + ' Fehler');
process.exit(fehler ? 1 : 0);
