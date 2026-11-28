/* test-word-gespiegelt.js: NF-04 / M2-F – w:mirrorMargins in word/settings.xml an der Stelle, die CT_Settings verlangt (spiegelSettings, 45-export-word.js).
   Aufruf: node material-bau/werkzeug/test-word-gespiegelt.js. NICHT geprüft: die ganze Datei und Word selbst (Browser, siehe STAND.md). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { pruefe(name + (a === b ? '' : '\n   ist:  ' + a + '\n   soll: ' + b), a === b); }
var LW = { ui: { el: function () { return {}; } }, editor: {}, befehl: function () {}, funktionEcht: function () {}, dateiname: function (n) { return n; } };
var ctx = { window: null, console: console, LW: LW, Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder,
  setTimeout: setTimeout, clearTimeout: clearTimeout, Buffer: Buffer, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String };
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'neu/lib/docx.iife.js'), 'utf8'), ctx); vm.runInContext('globalThis.docx = docx;', ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'src/js/45-export-word.js'), 'utf8'), ctx, { filename: '45-export-word.js' });
var f = LW.docxExport.intern.spiegelSettings, K = '<w:settings xmlns:w="x">';
gleich('wie docx: nach displayBackgroundShape, vor defaultTabStop', f(K + '<w:displayBackgroundShape/><w:defaultTabStop w:val="720"/><w:evenAndOddHeaders/><w:compat><w:compatSetting/></w:compat></w:settings>'),
  K + '<w:displayBackgroundShape/><w:mirrorMargins/><w:defaultTabStop w:val="720"/><w:evenAndOddHeaders/><w:compat><w:compatSetting/></w:compat></w:settings>');
gleich('leer: vor dem Ende', f(K + '</w:settings>'), K + '<w:mirrorMargins/></w:settings>');
gleich('vor compat, erstes Kind', f(K + '<w:compat><w:compatSetting/></w:compat></w:settings>'), K + '<w:mirrorMargins/><w:compat><w:compatSetting/></w:compat></w:settings>');
gleich('nach zoom mit Inhalt', f(K + '<w:zoom w:percent="100"></w:zoom><w:proofState/></w:settings>'), K + '<w:zoom w:percent="100"></w:zoom><w:mirrorMargins/><w:proofState/></w:settings>');
var schon = K + '<w:mirrorMargins/></w:settings>'; gleich('schon da: unverändert', f(schon), schon);
gleich('ohne settings: unverändert', f('<x/>'), '<x/>');
console.log(fehler ? 'FEHLER: ' + fehler + ' von ' + (ok + fehler) : 'test-word-gespiegelt: alle ' + ok + ' Prüfungen ok');
process.exit(fehler ? 1 : 0);
