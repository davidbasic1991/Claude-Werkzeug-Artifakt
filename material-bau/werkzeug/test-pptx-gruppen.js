/* test-pptx-gruppen.js: X-02a Stufe 1, die reine Einhüll-Funktion LW.pptx.intern.gruppenNachziehen (Gruppen als <p:grpSp>), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-pptx-gruppen.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Geprüft: Einhüllen von 3 Mitgliedern (Form, Bild, Tabelle) an der Stelle des untersten Kinds, Umhüllende in EMU (auch mit gedrehtem Kind),
   off = chOff, ext = chExt, neue Id, Gruppe mit einem Kind und Platzhalter bleiben, ohne Gruppe bleibt die XML gleich, zwei Gruppen. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
var LW = { ui: { el: function () { return {}; } }, editor: {}, befehl: function () {}, funktionEcht: function () {}, dateiname: function (n) { return n; } };
var ctx = { window: null, console: console, LW: LW, Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView,
  TextEncoder: TextEncoder, TextDecoder: TextDecoder, setTimeout: setTimeout, Buffer: Buffer, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String };
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'src/js/42-export-pptx.js'), 'utf8'), ctx, { filename: '42-export-pptx.js' });
var G = LW.pptx.intern.gruppenNachziehen;
pruefe('gruppenNachziehen ist vorhanden', typeof G === 'function');
if (typeof G !== 'function') { console.log('0 von 1 bestanden, 1 Fehler'); process.exit(1); }

function sp(id, x, y, w, h, extra, kenn) { return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="LWOBJ_' + id + '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm' + (extra || '') + '><a:off x="' + x + '" y="' + y + '"/><a:ext cx="' + w + '" cy="' + h + '"/></a:xfrm></p:spPr></p:sp>'; }
function pic(id, x, y, w, h) { return '<p:pic><p:nvPicPr><p:cNvPr id="' + id + '" name="LWOBJ_' + id + '"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill/><p:spPr><a:xfrm><a:off x="' + x + '" y="' + y + '"/><a:ext cx="' + w + '" cy="' + h + '"/></a:xfrm></p:spPr></p:pic>'; }
function tab(id, x, y, w, h) { return '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="' + id + '" name="LWOBJ_' + id + '"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="' + x + '" y="' + y + '"/><a:ext cx="' + w + '" cy="' + h + '"/></p:xfrm></p:graphicFrame>'; }
function ph(id) { return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="Titel"/><p:cNvSpPr/><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="100" cy="100"/></a:xfrm></p:spPr></p:sp>'; }
var KOPF = '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
var FUSS = '</p:spTree></p:cSld>';
function folie(teile) { return KOPF + teile.join('') + FUSS; }
var ZUORD = { 2: 'a', 3: 'a', 4: null, 5: 'a', 6: 'b', 7: 'b', 8: 'c', 9: 'a' };
function von(xml) { var m = /name="LWOBJ_(\d+)"/.exec(xml); return m ? (ZUORD[+m[1]] || null) : null; }
function anz(t, tag) { return (t.match(new RegExp('<' + tag + '>', 'g')) || []).length; }

// 1. drei Mitglieder (Form, Bild, Tabelle) mit ungruppiertem Objekt dazwischen
var t1 = folie([ph(1), sp(2, 1000, 2000, 3000, 1000), sp(4, 500, 500, 100, 100), pic(3, 5000, 1500, 2000, 4000), tab(5, 200, 7000, 1000, 800)]);
var r1 = G(t1, von, 10);
gleich('1: eine Gruppe', anz(r1, 'p:grpSp'), 1);
var gm = /<p:grpSp>[\s\S]*<\/p:grpSp>/.exec(r1)[0];
pruefe('1: Gruppen-Id 10, Name Gruppe 1', /<p:nvGrpSpPr><p:cNvPr id="10" name="Gruppe 1"\/><p:cNvGrpSpPr\/><p:nvPr\/><\/p:nvGrpSpPr>/.test(gm));
// Umhüllende: x 200..7000, y 1500..7800  (Tabelle bis y 7800, Bild bis x 7000)
pruefe('1: off = chOff', /<a:xfrm><a:off x="200" y="1500"\/><a:ext cx="6800" cy="6300"\/><a:chOff x="200" y="1500"\/><a:chExt cx="6800" cy="6300"\/><\/a:xfrm>/.test(gm));
gleich('1: drei Kinder in der Gruppe', [anz(gm, 'p:sp'), anz(gm, 'p:pic'), anz(gm, 'p:graphicFrame')], [1, 1, 1]);
gleich('1: Reihenfolge der Kinder', gm.match(/name="LWOBJ_(\d+)"/g), ['name="LWOBJ_2"', 'name="LWOBJ_3"', 'name="LWOBJ_5"']);
// Stapel: Platzhalter, Gruppe (an Stelle von LWOBJ_2), dann das Ungruppierte
var rest = r1.replace(gm, '#G#');
pruefe('1: Gruppe steht an der Stelle des untersten Kinds, Ungruppiertes folgt', rest.indexOf('name="Titel"') < rest.indexOf('#G#') && rest.indexOf('#G#') < rest.indexOf('LWOBJ_4'));
pruefe('1: Platzhalter nicht in der Gruppe', gm.indexOf('<p:ph') < 0);
pruefe('1: Wurzelgruppe bleibt (p:grpSpPr zweimal, Wurzel + Gruppe)', anz(r1, 'p:grpSpPr') === 2);

// 2. ohne Gruppen unverändert
ZUORD = { 2: null, 3: null, 4: null };
var t2 = folie([sp(2, 1, 2, 3, 4), pic(3, 5, 6, 7, 8), sp(4, 9, 9, 9, 9)]);
pruefe('2: ohne Gruppe bleibt die XML gleich', G(t2, von, 10) === t2);
// 3. Gruppe mit einem Kind bleibt
ZUORD = { 2: 'a', 3: 'b', 4: null };
pruefe('3: Gruppen mit nur einer Form werden nicht eingehüllt', G(t2, von, 10) === t2);
// 4. Platzhalter nie in Gruppe, auch wenn gruppeVon etwas liefert
var t4 = folie([ph(1), sp(2, 1, 2, 3, 4), sp(3, 5, 6, 7, 8)]);
ZUORD = { 1: 'a', 2: 'a', 3: 'a' }; var von1 = function () { return 'a'; };
var r4 = G(t4, von1, 10);
pruefe('4: Platzhalter bleibt ausserhalb, zwei andere in der Gruppe', anz(r4, 'p:grpSp') === 1 && /<p:grpSp>(?:(?!<\/p:grpSp>)[\s\S])*<\/p:grpSp>/.exec(r4)[0].indexOf('<p:ph') < 0 && r4.indexOf('<p:ph') < r4.indexOf('<p:grpSp>'));
// 5. gedrehtes Kind: 90 Grad (5400000) vertauscht Breite und Höhe um die Mitte
ZUORD = { 2: 'a', 3: 'a' };
var t5 = folie([sp(2, 1000, 1000, 2000, 1000, ' rot="5400000"'), sp(3, 0, 0, 100, 100)]);
var r5 = G(t5, von, 10);
// Mitte (2000,1500); gedreht 1000 x 2000 -> x 1500..2500, y 500..2500; mit zweitem Kind: x 0..2500, y 0..2500
pruefe('5: Umhüllende mit gedrehtem Kind', r5.indexOf('<a:off x="0" y="0"/><a:ext cx="2500" cy="2500"/><a:chOff x="0" y="0"/><a:chExt cx="2500" cy="2500"/>') >= 0);
pruefe('5: Kind behält seine rot-Angabe und Lage', r5.indexOf('<a:xfrm rot="5400000"><a:off x="1000" y="1000"/><a:ext cx="2000" cy="1000"/>') >= 0);
// 6. zwei Gruppen, Ids und Namen
ZUORD = { 2: 'a', 3: 'b', 4: 'a', 5: 'b' };
var t6 = folie([sp(2, 0, 0, 10, 10), sp(3, 100, 100, 10, 10), sp(4, 20, 20, 10, 10), sp(5, 120, 120, 10, 10)]);
var r6 = G(t6, von, 7);
gleich('6: zwei Gruppen', anz(r6, 'p:grpSp'), 2);
pruefe('6: Ids 7 und 8, Namen Gruppe 1 und 2', r6.indexOf('id="7" name="Gruppe 1"') >= 0 && r6.indexOf('id="8" name="Gruppe 2"') >= 0);
var ids = (r6.match(/<p:cNvPr id="(\d+)"/g) || []).map(function (s) { return s.replace(/\D/g, ''); }); gleich('6: keine doppelten Ids im Test mit neuen Ids', ids.length, ids.filter(function (v, i) { return ids.indexOf(v) === i; }).length + 0);
// 7. wohlgeformt (einfache Klammerprüfung der Tags)
function balanciert(x) { var st = [], re = /<(\/?)([\w:]+)[^>]*?(\/?)>/g, m; while ((m = re.exec(x))) { if (m[3]) continue; if (m[1]) { if (st.pop() !== m[2]) return false; } else st.push(m[2]); } return st.length === 0; }
pruefe('7: Tags ausgeglichen', balanciert(r1) && balanciert(r5) && balanciert(r6));
console.log(ok + ' von ' + (ok + fehler) + ' bestanden' + (fehler ? ', ' + fehler + ' Fehler' : ''));
process.exit(fehler ? 1 : 0);
