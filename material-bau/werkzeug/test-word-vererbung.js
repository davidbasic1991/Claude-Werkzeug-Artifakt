/* test-word-vererbung.js: X-01a Teil 2, Word-Export: Vererbung (basedOn, next, nur Abweichung), Zeichenvorlagen (characterStyles), XOR fett/kursiv.
   Aufruf: node material-bau/werkzeug/test-word-vererbung.js   (aus dem Ordner des Lernwerkzeugs; braucht neu/lib/docx.iife.js, also vorher sh pruefen.sh) */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function sortiert(x) { return Array.isArray(x) ? x.map(sortiert) : (x && typeof x === 'object' ? Object.keys(x).sort().reduce(function (o, k) { o[k] = sortiert(x[k]); return o; }, {}) : x); }
function gleich(name, a, b) { var x = JSON.stringify(sortiert(a)), y = JSON.stringify(sortiert(b)); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
var LW = { ui: { el: function () { return {}; } }, editor: {}, befehl: function () {}, funktionEcht: function () {}, dateiname: function (n) { return n; },
  schriftCss: function (s) { return s; } };
LW.farbe = function (doc, w, v) { return typeof w === 'string' && /^#[0-9a-fA-F]{6}$/.test(w) ? w.toUpperCase() : (v === undefined ? null : v); };
var ctx = { window: null, console: console, LW: LW, Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView,
  TextEncoder: TextEncoder, TextDecoder: TextDecoder, setTimeout: setTimeout, Buffer: Buffer, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String };
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
function lade(f) { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); }
lade(path.join(P, 'neu/lib/docx.iife.js')); vm.runInContext('globalThis.docx = docx;', ctx);
lade(path.join(P, 'src/js/06c-kaskade.js')); lade(path.join(P, 'src/js/45-export-word.js'));
var D = ctx.docx, W = LW.docxExport.intern;
function v(id, extra) { return Object.assign({ id: id, name: id, art: 'absatz', schrift: 'Inter', groesse: 11, fett: false, kursiv: false, farbe: '#2C100E', zeilenhoehe: 1.4, davor: 0, danach: 6, ebene: 0 }, extra || {}); }
function stile(doc, alt) {
  LW.docxExport.alt = !!alt;
  var ids = W.vorlagenIds(doc), liste = W.baueStile(doc, ids, D, { konfig: [] });
  LW.docxExport.alt = false;
  var m = {}; liste.forEach(function (s) { m[s.id] = s; });
  return { ids: ids, liste: liste, m: m };
}
/* Kind steht VOR dem Elternstil im Dokument; Enkel hinten */
var doc = { vorlagen: {
  klein: { id: 'klein', name: 'klein', art: 'absatz', basis: 'merk', groesse: 9, folge: 'merk' },
  standard: v('standard'),
  merk: { id: 'merk', name: 'merk', art: 'absatz', basis: 'standard', fett: true, farbe: '#C62828', folge: 'standard' },
  zyk1: v('zyk1', { basis: 'zyk2' }), zyk2: v('zyk2', { basis: 'zyk1', fett: true }),
  zf: { id: 'zf', name: 'zf', art: 'zeichen', kursiv: true }, zn: { id: 'zn', name: 'Normal-Wort', art: 'zeichen', fett: false, basis: 'zf' }
} };
var s = stile(doc);
gleich('Zeichenvorlagen nicht als Absatzstil', Object.keys(s.ids).sort(), ['klein', 'merk', 'standard', 'zyk1', 'zyk2']);
var reihe = s.liste.map(function (x) { return x.id; });
pruefe('Eltern vor Kindern: standard < merk < klein', reihe.indexOf('LWstandard') < reihe.indexOf('LWmerk') && reihe.indexOf('LWmerk') < reihe.indexOf('LWklein'));
gleich('basedOn: Kind -> Eltern, Wurzel -> Normal', [s.m.LWklein.basedOn, s.m.LWmerk.basedOn, s.m.LWstandard.basedOn], ['LWmerk', 'LWstandard', 'Normal']);
gleich('next aus der Folgevorlage', [s.m.LWklein.next, s.m.LWmerk.next, s.m.LWstandard.next], ['LWmerk', 'LWstandard', 'LWstandard']);
gleich('Kind: nur die Abweichung (nur Grösse)', [s.m.LWklein.run, s.m.LWklein.paragraph], [{ size: 18 }, undefined]);
gleich('Kind: Abweichung zum Standard (fett, Farbe, Abstand unten bleibt geerbt)', [s.m.LWmerk.run, s.m.LWmerk.paragraph], [{ bold: true, color: 'C62828' }, undefined]);
pruefe('Wurzel: vollständig', s.m.LWstandard.run.font === 'Arial' && s.m.LWstandard.run.size === 22 && !!s.m.LWstandard.paragraph.spacing);
pruefe('Zyklus: beide kommen genau einmal vor, Wurzeln mit Normal', s.liste.filter(function (x) { return /^LWzyk/.test(x.id); }).length === 2 && s.m.LWzyk1.basedOn === 'Normal' && s.m.LWzyk2.basedOn === 'Normal');
/* Zurücksetzen: Eltern hat Rand/Ausrichtung, Kind nicht -> ausdrücklich aus */
var doc2 = { vorlagen: { standard: v('standard'), a: { id: 'a', art: 'absatz', basis: 'standard', ausrichtung: 'mitte', versal: 'gross', flaeche: '#EEEEEE' }, b: { id: 'b', art: 'absatz', basis: 'a', ausrichtung: 'links', versal: '', flaeche: '' } } };
var s2 = stile(doc2);
gleich('Zurückgesetzt: Ausrichtung links, Versalien aus, Fläche leer', [s2.m.LWb.paragraph.alignment, s2.m.LWb.run.allCaps, s2.m.LWb.paragraph.shading.fill], ['left', false, 'auto']);
/* alter Weg */
var sa = stile(doc, true);
gleich('alt: alle basedOn/next Normal, Zeichenvorlagen als Absatzstile wie früher', [sa.liste.every(function (x) { return x.basedOn === 'Normal' && x.next === 'Normal'; }), Object.keys(sa.ids).length], [true, 7]);
gleich('alt: Kind enthält nur seine Felder wie früher (kein Erbe)', sa.m.LWklein.run.bold, false);
/* Zeichenvorlagen */
var doc3 = { vorlagen: doc.vorlagen, stories: { s1: { bloecke: [{ typ: 'absatz', vorlage: 'standard', html: 'a <span data-zv="z-betont">b</span> <span data-zv="zn">c</span>' }] } } };
var z = W.zeichenIds(doc3, s.ids);
gleich('Zeichen-Ids: Dokument + benutzte eingebaute (z-betont), nicht z-hervorgehoben', Object.keys(z.ids).sort(), ['z-betont', 'zf', 'zn']);
gleich('Zeichen-Ids Schreibweise', [z.ids.zf, z.ids['z-betont']], ['LWZzf', 'LWZzbetont']);
var zs = W.zeichenStile(doc3, z), zm = {}; zs.forEach(function (x) { zm[x.id] = x; });
gleich('Zeichenstil: nur gesetzte Felder; Basis; Eltern vor Kind', [zm.LWZzf.run, zm.LWZzn.basedOn, zm.LWZzn.run, zs.map(function (x) { return x.id; }).indexOf('LWZzf') < zs.map(function (x) { return x.id; }).indexOf('LWZzn')], [{ italics: true }, 'LWZzf', { bold: false }, true]);
gleich('Zeichenvorlage ohne Benutzung und ohne Dokumenteintrag: nicht gebaut', W.zeichenIds({ vorlagen: { standard: v('standard') } }, {}).ids, {});
/* XOR */
function lauf(vorlage, zid, st, basis) {
  var d = { vorlagen: Object.assign({}, doc.vorlagen, { ue: v('ue', { fett: true, kursiv: true }), zb: { id: 'zb', art: 'zeichen', fett: true, kursiv: true }, zk: { id: 'zk', art: 'zeichen', fett: false, kursiv: false }, zs: { id: 'zs', art: 'zeichen', farbe: '#112233' } }) };
  var zz = W.zeichenIds(Object.assign({ x: '<span data-zv="zb"><span data-zv="zk"><span data-zv="zs">' }, d), {});
  var c = { doc: d, zids: zz.ids, zwerte: zz.werte }, o = {};
  if (st.fett) o.bold = true; if (st.kursiv) o.italics = true;
  W.zeichenLauf(o, Object.assign({ zv: zid }, st), c, basis, vorlage);
  return o;
}
gleich('XOR: Überschrift fett + Zeichenvorlage fett: Word zeigt normal wie das Werkzeug, kein direkter Wert nötig', lauf('ue', 'zb', {}), { style: 'LWZzb' });
gleich('XOR: Standard + Zeichenvorlage fett: fett über den Stil, kein direkter Wert', lauf('standard', 'zb', {}), { style: 'LWZzb' });
gleich('Zeichenvorlage fett:false im fetten Absatz: Werkzeug normal, Word fett -> direkt aus', lauf('ue', 'zk', {}), { style: 'LWZzk', bold: false, italics: false });
gleich('Zeichenvorlage fett:false im normalen Absatz: nichts direkt', lauf('standard', 'zk', {}), { style: 'LWZzk' });
gleich('Zeichenvorlage ohne fett: nichts direkt', lauf('ue', 'zs', {}), { style: 'LWZzs' });
gleich('direktes fett innerhalb der Zeichenvorlage gewinnt in beiden', lauf('ue', 'zk', { fett: true, fettIn: true }), { style: 'LWZzk', bold: true, italics: false });
gleich('direktes fett ausserhalb: Werkzeug normal (Zeichenvorlage setzt 400), Word fett -> direkt aus', lauf('standard', 'zk', { fett: true }), { style: 'LWZzk', bold: false });
gleich('Tabellenkopf (basis.bold gesetzt): nichts überschrieben', lauf('ue', 'zk', {}, { bold: true }), { style: 'LWZzk', italics: false });
/* Datei lässt sich packen, XML prüfen */
var d = new D.Document({ styles: { paragraphStyles: s.liste, characterStyles: zs }, sections: [{ children: [new D.Paragraph({ style: 'LWklein', children: [new D.TextRun({ text: 'x', style: 'LWZzf' })] })] }] });
D.Packer.toBuffer(d).then(function (buf) {
  var t = buf.toString('latin1'); pruefe('Datei gepackt', buf.length > 1000);
  console.log(fehler ? 'test-word-vererbung: ' + fehler + ' FEHLER, ' + ok + ' ok' : 'test-word-vererbung: alle ' + ok + ' Prüfungen ok'); process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER Packen: ' + e); process.exit(1); });
