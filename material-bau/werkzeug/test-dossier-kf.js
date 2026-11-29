/* test-dossier-kf.js: Kopf/Fuss-Vorlagen, Zählformate, Rand-Reiter-Stile (ohne Browser, nur Daten). Aufruf: node material-bau/werkzeug/test-dossier-kf.js */
'use strict';
var fs = require('fs'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(n, b) { if (b) ok++; else { fehler++; console.log('FEHLER: ' + n); } }
function lade(f) {
  var src = fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8');
  var m = {}; // nur Tabellen und reine Funktionen auslesen
  return src;
}
var k = lade('51-kopffuss.js'), r = lade('51b-randreiter.js');
var ids = (k.match(/\{ id: '[a-z0-9-]+', kennung: '/g) || []);
pruefe('11 Vorlagen', ids.length === 11);
['A3-03·C', 'A3-03·B', 'A3-04·C', 'A3-05·B', 'A3-06·A', 'A3-04·V1', 'A3-04·V6'].forEach(function (c) { pruefe('Kennung ' + c, k.indexOf("kennung: '" + c + "'") > 0); });
['kreis', 'kasten', 'rand', 'pille', 'von', 'seite'].forEach(function (d) { pruefe('Darstellung ' + d, k.indexOf("['" + d + "',") > 0); });
['original', 'rund', 'eckig', 'stufen', 'mitte-nr', 'mitte-dunkel', 'balken'].forEach(function (s) { pruefe('Reiterstil ' + s, r.indexOf("'" + s + "'") > 0); });
// Zählformate: Funktion aus dem Quelltext ziehen
var fn = k.slice(k.indexOf('var RN ='), k.indexOf('function hexOk'));
var formatZahl = new Function(fn + '; return formatZahl;')();
pruefe('roemisch', formatZahl(12, 'roemisch') === 'xii' && formatZahl(4, 'ROEMISCH') === 'IV');
pruefe('buchstabe', formatZahl(1, 'buchstabe') === 'a' && formatZahl(27, 'BUCHSTABE') === 'AA');
pruefe('arabisch', formatZahl(12, 'arabisch') === '12');
console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' Fehler' : ''));
process.exit(fehler ? 1 : 0);
