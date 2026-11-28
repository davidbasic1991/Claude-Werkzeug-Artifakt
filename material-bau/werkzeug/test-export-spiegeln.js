/* test-export-spiegeln.js: Spiegeln (spiegelH/spiegelV, K-11a) in den Exporten, reine Rechnung ohne Browser.
   Aufruf: node material-bau/werkzeug/test-export-spiegeln.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Geprüft: PDF-Matrix (erst spiegeln, dann drehen, Punkt für Punkt gegen die Rechnung R(d)*S), PowerPoint-Optionen (flipH/flipV, Drehung unverändert,
   ohne Felder nichts), das XML, das die Bibliothek docx für transformation.flip schreibt (Attribute flipH/flipV neben rot).
   NICHT geprüft (nur im Browser, siehe Bericht): die Zeichnung, das Bild der Form mit Text, das fertige PowerPoint-XML. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
var befehle = {};
var LW = { ui: { el: function () { return {}; } }, editor: {}, befehl: function (id, def) { befehle[id] = def; }, funktionEcht: function () {}, dateiname: function (n) { return n; } };
var ctx = { window: null, console: console, LW: LW, Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView,
  TextEncoder: TextEncoder, TextDecoder: TextDecoder, setTimeout: setTimeout, setImmediate: setImmediate, clearTimeout: clearTimeout, queueMicrotask: queueMicrotask, Buffer: Buffer, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String };
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function lade(datei) { vm.runInContext(fs.readFileSync(datei, 'utf8'), ctx, { filename: datei }); }
lade(path.join(P, 'neu/lib/docx.iife.js')); vm.runInContext('globalThis.docx = docx;', ctx);
['45-export-word.js', '42-export-pptx.js', '40-export-pdf.js'].forEach(function (f) { lade(path.join(P, 'src/js', f)); });
var PD = LW.pdf.intern, PP = LW.pptx.intern, D = ctx.docx;

/* ---------- PDF ---------- */
function X(v) { return v * 2; } function Y(v) { return 800 - v * 2; }
function mal(m, p) { return { x: m[0] * p.x + m[2] * p.y + m[4], y: m[1] * p.x + m[3] * p.y + m[5] }; }
var box = { x: 40, y: 30, w: 60, h: 20 }, cx = X(box.x + box.w / 2), cy = Y(box.y + box.h / 2);
function nah(a, b) { return Math.abs(a - b) < 1e-6; }
pruefe('PDF: ohne Spiegel keine Matrix', PD.spiegelMatrix({ box: box }, X, Y) === null);
pruefe('PDF: ohne Info keine Matrix', PD.spiegelMatrix(null, X, Y) === null);
var P0 = { x: cx + 30, y: cy + 10 };   // rechts oben vom Mittelpunkt (PDF: y nach oben)
var mh = PD.spiegelMatrix({ box: box, spiegelH: true }, X, Y), mv = PD.spiegelMatrix({ box: box, spiegelV: true }, X, Y), mhv = PD.spiegelMatrix({ box: box, spiegelH: true, spiegelV: true }, X, Y);
var q = mal(mh, P0); pruefe('PDF: H spiegelt x um die Mitte, y bleibt', nah(q.x, cx - 30) && nah(q.y, cy + 10));
q = mal(mv, P0); pruefe('PDF: V spiegelt y um die Mitte, x bleibt', nah(q.x, cx + 30) && nah(q.y, cy - 10));
q = mal(mhv, P0); pruefe('PDF: H und V = Drehung um 180 Grad', nah(q.x, cx - 30) && nah(q.y, cy - 10));
q = mal(mh, { x: cx, y: cy }); pruefe('PDF: Mitte bleibt', nah(q.x, cx) && nah(q.y, cy));
/* Reihenfolge: im Inhaltsstrom steht erst die Drehung (cm), dann die Spiegelung (cm); der Punkt läuft erst durch die Spiegelung. Gesamtmatrix = Drehung nach Spiegelung. */
var dm = PD.drehMatrix({ drehung: 30, box: box }, X, Y);
q = mal(dm, mal(mh, P0));
var w = -30 * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), sp = { x: cx - 30 - cx, y: cy + 10 - cy };
var soll = { x: cx + c * sp.x - s * sp.y, y: cy + s * sp.x + c * sp.y };
pruefe('PDF: erst spiegeln, dann drehen (30 Grad)', nah(q.x, soll.x) && nah(q.y, soll.y));
var umgekehrt = mal(mh, mal(dm, P0)); pruefe('PDF: andere Reihenfolge wäre etwas anderes (Prüfung ist wirksam)', !(nah(umgekehrt.x, soll.x) && nah(umgekehrt.y, soll.y)));

/* ---------- PowerPoint ---------- */
var o = PP.spiegelSetzen({ rotate: 30 }, {}); gleich('PPT: ohne Felder unverändert', o, { rotate: 30 });
o = PP.spiegelSetzen({ rotate: 30 }, { spiegelH: true }); gleich('PPT: flipH, Drehung bleibt', o, { rotate: 30, flipH: true });
o = PP.spiegelSetzen({}, { spiegelV: true }); gleich('PPT: flipV', o, { flipV: true });
o = PP.spiegelSetzen({}, { spiegelH: true, spiegelV: true }); gleich('PPT: beide', o, { flipH: true, flipV: true });

/* ---------- Word: so schreibt docx transformation.flip ---------- */
var png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
var JSZip = null; try { var jz = fs.readFileSync(path.join(P, 'neu/lib/jszip.min.js'), 'utf8'); var c2 = { setImmediate: setImmediate, setTimeout: setTimeout, clearTimeout: clearTimeout, window: {}, self: {}, module: { exports: {} } }; c2.exports = c2.module.exports; vm.createContext(c2); vm.runInContext(jz, c2); JSZip = c2.module.exports && c2.module.exports.loadAsync ? c2.module.exports : (c2.window.JSZip || c2.self.JSZip); } catch (e) { JSZip = null; }
function docXml(trans) {
  var run = new D.ImageRun({ type: 'png', data: new Uint8Array(png), transformation: trans, altText: { name: 'x', title: '', description: '' } });
  return D.Packer.toBuffer(new D.Document({ sections: [{ children: [new D.Paragraph({ children: [run] })] }] })).then(function (b) { return JSZip.loadAsync(b); }).then(function (z) { return z.file('word/document.xml').async('string'); });
}
(JSZip ? docXml({ width: 10, height: 10, flip: { horizontal: true, vertical: false }, rotation: 30 }) : Promise.resolve(null)).then(function (x) {
  if (x === null) { pruefe('Word: JSZip ladbar', false); return; }
  pruefe('Word: flipH="true" und rot nebeneinander im xfrm', /<a:xfrm [^>]*flipH="true"[^>]*rot="1800000"/.test(x) || /<a:xfrm [^>]*rot="1800000"[^>]*flipH="true"/.test(x));
  return docXml({ width: 10, height: 10 }).then(function (y) { pruefe('Word: ohne flip kein flipH/flipV im XML', !/flip[HV]/.test(y)); });
}).then(function () {
  console.log((fehler ? 'FEHLER: ' + fehler + ' von ' + (ok + fehler) : 'OK: ' + ok + ' Prüfungen') + ' (test-export-spiegeln)');
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER: ' + e); process.exit(1); });
