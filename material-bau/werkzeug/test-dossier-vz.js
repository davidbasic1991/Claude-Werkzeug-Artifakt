/* test-dossier-vz.js: Datenvollständigkeit Nachschlagen-Bausteine und Verzeichnis-Stile. Aufruf: node material-bau/werkzeug/test-dossier-vz.js */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var P = path.resolve(__dirname, '..', '..'), f = 0, n = 0;
function ok(name, b) { n++; if (!b) { f++; console.log('FEHLER: ' + name); } }
var i = 0, LW = { neueId: function (p) { return p + (++i); }, neuerBlock: function (v, h) { return { id: 'b' + (++i), typ: 'absatz', vorlage: v, html: h || '' }; },
  befehl: function (id, d) { LW.befehle[id] = d; }, befehle: {}, editor: {}, dossier: {}, ui: { el: function () { return {}; } }, zustand: {} };
vm.runInNewContext(fs.readFileSync(path.join(P, 'src/js/53b-nachschlagen.js'), 'utf8'), { window: { LW: LW } });
var N = LW.nachschlagen, K = N.KATALOG, z = function (g) { return K.filter(function (k) { return k.gruppe === g; }).length; };
ok('Glossar 6', z('glossar') === 6); ok('Literatur 4', z('literatur') === 4); ok('Sprungkarten 4', z('sprungkarten') === 4);
K.forEach(function (k) {
  var b = N.bauen(k.id, { vorlagen: { u2: 1 } });
  ok(k.id + ' Blöcke', b && b.length > 0);
  b.forEach(function (x) { if (x.typ === 'tabelle') x.zeilen.forEach(function (r) { ok(k.id + ' Spaltenzahl', r.length === x.spalten.length); }); });
  ok(k.id + ' Befehl', !!LW.befehle[N.GRUPPEN.filter(function (g) { return g.id === k.gruppe; })[0].befehl]);
});
ok('Befehle', !!LW.befehle['nachschlagen.galerie'] && !!LW.befehle['nachschlagen.einfuegen']);
var css = fs.readFileSync(path.join(P, 'src/css/91b-dossier-a.css'), 'utf8');
['a', 'b', 'c', 'z', 'v1', 'v2', 'v3', 'v4'].forEach(function (s) { ok('CSS Stil ' + s, css.indexOf('data-stil="' + s + '"') >= 0); });
console.log(n + ' Prüfungen, ' + f + ' Fehler'); process.exit(f ? 1 : 0);
