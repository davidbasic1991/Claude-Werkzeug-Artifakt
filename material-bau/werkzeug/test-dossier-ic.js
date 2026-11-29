/* test-dossier-ic.js: Datenvollständigkeit Piktogramme (64b) und Schnellformate (13i). Aufruf: node material-bau/werkzeug/test-dossier-ic.js */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path'), P = path.resolve(__dirname, '..', '..');
var ok = 0, fehler = 0;
function pruefe(n, b) { if (b) ok++; else { fehler++; console.log('FEHLER: ' + n); } }
var k = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, document: { createElement: function () { return { getContext: function () { return null; } }; } } };
k.window = k; vm.createContext(k);
k.LW = { vorrat: { symbole: [], symbol: function (n) { return this.symbole.filter(function (s) { return s.name === n; })[0] || null; }, symbolSvg: function (n, f) { var s = this.symbol(n); return s ? '<svg>' + s.pfad + '</svg>' : null; } } };
vm.runInContext(fs.readFileSync(path.join(P, 'src/js/64b-piktogramme.js'), 'utf8'), k);
var PK = k.LW.piktogramme;
pruefe('mindestens 60 Motive', PK.MOTIVE.length >= 60);
pruefe('zwölf Arbeitsauftrags-Symbole da', PK.ARBEITSAUFTRAG.length === 12 && PK.ARBEITSAUFTRAG.every(function (i) { return k.LW.vorrat.symbol('d-' + i); }));
PK.DARSTELLUNGEN.forEach(function (d) {
  var z = PK.baue('d-lesen', '#8B4303', d.id, 'Lesen');
  pruefe('Darstellung ' + d.id, z && /^<svg/.test(z.svg) && z.b > 0 && z.h > 0 && (d.id === 'b' ? z.b > z.h : z.b === z.h));
});
pruefe('Pille: Wort im Bild', PK.baue('d-zeit', '#000000', 'b', 'Mein Wort').svg.indexOf('Mein Wort') > 0);
pruefe('Wort wird maskiert', PK.baue('d-zeit', '#000000', 'b', '<x>').svg.indexOf('<x>') < 0);
console.log(ok + ' OK, ' + fehler + ' Fehler'); process.exit(fehler ? 1 : 0);
