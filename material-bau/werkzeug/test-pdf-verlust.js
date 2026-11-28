/* test-pdf-verlust.js (A4): Was beim Einbetten der Seiten (Broschüre, Doppelseiten) verloren geht, wird erkannt und gemeldet.
   Aufruf: node material-bau/werkzeug/test-pdf-verlust.js   Braucht neu/lib/pdf-lib.min.js (entsteht mit sh pruefen.sh). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
var L = require(path.join(P, 'neu', 'lib', 'pdf-lib.min.js'));
var LW = { ui: { el: function () { return {}; } }, editor: {}, befehl: function () {}, funktionEcht: function () {}, dateiname: function (n) { return n; }, zustand: {} };
var ctx = { console: console, LW: LW, Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder,
  setTimeout: setTimeout, clearTimeout: clearTimeout, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String, Number: Number, RegExp: RegExp, Error: Error, PDFLib: L };
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'src/js/40-export-pdf.js'), 'utf8'), ctx, { filename: '40-export-pdf.js' });
var PDF = LW.pdf;

function probe(mitLink, mitLesezeichen, mitFeld) {
  return L.PDFDocument.create().then(function (pdf) {
    var page = pdf.addPage([595, 842]), c = pdf.context;
    if (mitLink) page.node.set(L.PDFName.of('Annots'), c.obj([c.register(c.obj({ Type: 'Annot', Subtype: 'Link', Rect: [0, 0, 10, 10], A: { S: 'URI', URI: L.PDFString.of('https://example.org') } }))]));
    if (mitLesezeichen) pdf.catalog.set(L.PDFName.of('Outlines'), c.register(c.obj({ Type: 'Outlines', Count: 0 })));
    if (mitFeld) pdf.getForm().createTextField('name').addToPage(page, { x: 50, y: 50, width: 100, height: 20 });
    return pdf.save();
  }).then(function (b) { return L.PDFDocument.load(b); });
}
Promise.all([probe(false, false, false), probe(true, true, true), probe(false, false, true), probe(true, false, false)]).then(function (q) {
  var j = function (x) { return JSON.stringify(Array.from(x)); };
  pruefe('leeres PDF: nichts verloren', j(PDF.verlustBeimEinbetten(q[0], L)) === '[]');
  pruefe('alles: Links, Lesezeichen, Formularfelder', j(PDF.verlustBeimEinbetten(q[1], L)) === '["Links","Lesezeichen","Formularfelder"]');
  pruefe('nur Feld: Widget zählt nicht als Link', j(PDF.verlustBeimEinbetten(q[2], L)) === '["Formularfelder"]');
  pruefe('nur Link', j(PDF.verlustBeimEinbetten(q[3], L)) === '["Links"]');
  pruefe('Satz leer -> null', PDF.verlustSatz([], 'in der Broschüre') === null);
  pruefe('Satz eins', PDF.verlustSatz(['Links'], 'in der Broschüre') === 'Links fehlen in der Broschüre. Brauchst du sie, speichere mit ‹Als PDF speichern›.');
  pruefe('Satz drei', PDF.verlustSatz(['Links', 'Lesezeichen', 'Formularfelder'], 'im PDF mit Doppelseiten') === 'Links, Lesezeichen und Formularfelder fehlen im PDF mit Doppelseiten. Brauchst du sie, speichere mit ‹Als PDF speichern›.');
  console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' FEHLER' : ''));
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER: ' + e.message); process.exit(1); });
