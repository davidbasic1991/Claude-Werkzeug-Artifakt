/* Prüft: CSS-Variablen, die in src/css benutzt (var(--x)), aber nirgends definiert werden.
   Als «definiert» zählt: «--x:» in src/css/*.css, oder der Name steht als Zeichenkette '--x' in src/js/*.js
   (setProperty, Inline-Stile, Vorlagen) oder in src/css/*.css als Eigenschaft einer @property-Regel.
   Aufruf: node werkzeuge/q01/css-variablen.js
   Ausgabe: je Variable Name, Anzahl Stellen, erste Fundstelle; mit Rückfallwert var(--x, ...) getrennt aufgeführt.
   Exit 1, wenn eine Variable ohne Rückfallwert benutzt, aber nie definiert wird. */
'use strict';
var fs = require('fs'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
function dateien(dir, endung) {
  return fs.readdirSync(path.join(P, dir)).filter(function (f) { return f.slice(-endung.length) === endung; }).sort()
    .map(function (f) { return { name: dir + '/' + f, text: fs.readFileSync(path.join(P, dir, f), 'utf8') }; });
}
var css = dateien('src/css', '.css'), js = dateien('src/js', '.js');
var definiert = {};
css.forEach(function (d) {
  var t = d.text.replace(/\/\*[\s\S]*?\*\//g, function (m) { return m.replace(/[^\n]/g, ' '); });
  var re = /(^|[;{\s])(--[A-Za-z0-9_-]+)\s*:/g, m;
  while ((m = re.exec(t))) definiert[m[2]] = true;
});
js.forEach(function (d) {
  var re = /['"`](--[A-Za-z0-9_-]+)\s*:?/g, m;
  while ((m = re.exec(d.text))) definiert[m[1]] = true;
  var re2 = /(^|[;{\s'"`])(--[A-Za-z0-9_-]+)\s*:/g;
  while ((m = re2.exec(d.text))) definiert[m[2]] = true;
});
/* zur Laufzeit zusammengesetzte Namen: '--lw-d-' + k  → alle Namen mit diesem Anfang gelten als definiert */
var vorsilben = [];
js.forEach(function (d) {
  var re = /['"`](--[A-Za-z0-9_-]+-)['"`]\s*\+/g, m;
  while ((m = re.exec(d.text))) vorsilben.push(m[1]);
});
Object.keys(definiert).forEach(function (n) { if (/-$/.test(n)) delete definiert[n]; });
function istDefiniert(n) { return definiert[n] || vorsilben.some(function (v) { return n.indexOf(v) === 0; }); }
var ohne = {}, mit = {};
css.forEach(function (d) {
  var t = d.text.replace(/\/\*[\s\S]*?\*\//g, function (m) { return m.replace(/[^\n]/g, ' '); });
  var re = /var\(\s*(--[A-Za-z0-9_-]+)\s*(,)?/g, m;
  while ((m = re.exec(t))) {
    if (istDefiniert(m[1])) continue;
    var z = t.slice(0, m.index).split('\n').length, ziel = m[2] ? mit : ohne;
    (ziel[m[1]] = ziel[m[1]] || []).push(d.name + ':' + z);
  }
});
function ausgabe(titel, o) {
  var k = Object.keys(o).sort();
  console.log(titel + ': ' + k.length);
  k.forEach(function (n) { console.log('  ' + n + '  (' + o[n].length + ' Stellen, z. B. ' + o[n].slice(0, 3).join(', ') + ')'); });
}
console.log('Definierte Variablen: ' + Object.keys(definiert).length);
ausgabe('Benutzt ohne Rückfallwert, nie definiert', ohne);
ausgabe('Benutzt mit Rückfallwert, nie definiert', mit);
process.exit(Object.keys(ohne).length ? 1 : 0);
