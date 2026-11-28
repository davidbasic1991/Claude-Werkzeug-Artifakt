/* Q-01: hält die Dateiliste in browser-rundgang.js passend zu src/REIHENFOLGE.json und neu/index.html.
   Aufruf: node werkzeuge/q01/liste-pruefen.js            prüft (Exit 1, wenn die Liste veraltet ist)
           node werkzeuge/q01/liste-pruefen.js --schreiben  schreibt die Liste neu in browser-rundgang.js (nach «sh pruefen.sh») */
'use strict';
var fs = require('fs'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var folge = JSON.parse(fs.readFileSync(path.join(P, 'src', 'REIHENFOLGE.json'), 'utf8'));
var html = fs.existsSync(path.join(P, 'neu', 'index.html')) ? fs.readFileSync(path.join(P, 'neu', 'index.html'), 'utf8') : null;
function fingerabdruck(text) {   // längste Zeile (getrimmt, höchstens 90 Zeichen) als Merkmal der Datei im gebauten Werkzeug
  var best = '';
  text.split('\n').forEach(function (z) { z = z.trim(); if (z.length > best.length && z.indexOf('</script') < 0) best = z; });
  return best.slice(0, 90);
}
var liste = [];
folge.forEach(function (r) {
  if (!/^(js|css)\//.test(r)) return;
  var text = fs.readFileSync(path.join(P, 'src', r), 'utf8');
  liste.push([r, fingerabdruck(text)]);
});
var soll = JSON.stringify(liste);
var ziel = path.join(__dirname, 'browser-rundgang.js');
var quelle = fs.readFileSync(ziel, 'utf8');
var re = /\/\*LISTE-ANFANG\*\/[\s\S]*?\/\*LISTE-ENDE\*\//;
if (!re.test(quelle)) { console.error('Marke LISTE-ANFANG/LISTE-ENDE fehlt in browser-rundgang.js'); process.exit(2); }
var neu = quelle.replace(re, function () { return '/*LISTE-ANFANG*/' + soll + '/*LISTE-ENDE*/'; });
if (process.argv.indexOf('--schreiben') >= 0) { fs.writeFileSync(ziel, neu); console.log('Liste geschrieben: ' + liste.length + ' Dateien'); process.exit(0); }
var fehler = 0;
if (neu !== quelle) { console.error('Liste in browser-rundgang.js ist veraltet (src/REIHENFOLGE.json oder Dateiinhalt geändert): node werkzeuge/q01/liste-pruefen.js --schreiben'); fehler = 1; }
if (html) {
  var fehlt = liste.filter(function (e) { return html.indexOf(e[1]) < 0; });
  if (fehlt.length) { console.error('Nicht in neu/index.html gefunden (neu bauen?): ' + fehlt.map(function (e) { return e[0]; }).join(', ')); fehler = 1; }
}
if (!fehler) console.log(liste.length + ' Dateien, Liste aktuell');
process.exit(fehler);
