/* test-export-formate.js: Runde 7, EX-NF03 – Objekt-, Tabellen- und Zellenformate in Word und PowerPoint (reine Planung, ohne Browser).
   Aufruf: node material-bau/werkzeug/test-export-formate.js
   Lädt 00-kern, 06-modell, 06b-story, 06c-kaskade, 30-tabellen (mit Attrappen für Editor und Oberfläche), die Bibliothek docx und 45-export-word.js, 42-export-pptx.js.
   Geprüft: formateAufloesen (Rahmen mit Format bekommen die Werte, ohne Format dasselbe Dokument, Modell unverändert), Formen im PowerPoint (formAufFolie liest fuellung/linie nach der Auflösung),
   tabStil (Word und PowerPoint: Format vor doc.stil.tabelle, ohne Format wie bisher), zellPlan (Zelle vor Tabelle, Kopf, Streifen), die echte Word-Tabelle im XML (Füllung, Linie,
   Innenabstand, Ausrichtung, w:tblStyle), Tabellenformatvorlagen (styles.xml-Text, basedOn, Einfügen), Regression ohne Formate.
   NICHT geprüft (nur im Browser/Office): die fertige Datei in Word und PowerPoint, Bilder und Textfelder mit Format (kein Export von rahmen.stil, siehe Bericht). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

/* ---------- Umgebung ---------- */
var k = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, RegExp: RegExp, String: String, Promise: Promise,
  Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder, Buffer: Buffer,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} }, createDocumentFragment: function () { return { appendChild: function () {} }; } },
  navigator: {}, setTimeout: setTimeout };
k.window = k; k.self = k; k.globalThis = k; vm.createContext(k);
function lade(f, voll) { vm.runInContext(fs.readFileSync(voll ? f : path.join(P, 'src', 'js', f), 'utf8'), k, { filename: f }); }
['00-kern.js', '06-modell.js', '06b-story.js', '06c-kaskade.js'].forEach(function (f) { lade(f); });
var LW = k.LW;
function leerFn() { return function () {}; }
var E = new Proxy({}, { get: function (o, n) { return n in o ? o[n] : leerFn(); }, set: function (o, n, v) { o[n] = v; return true; } });
LW.editor = E; LW.ui = new Proxy({ el: function () { return { appendChild: function () {}, setAttribute: function () {} }; } }, { get: function (o, n) { return n in o ? o[n] : leerFn(); } });
LW.befehl = leerFn(); LW.funktionEcht = leerFn(); LW.an = leerFn(); LW.objekte = { gewaehlteRahmen: function () { return []; }, finde: function () { return null; } };
LW.dateiname = function (n) { return n; };
lade('30-tabellen.js');
lade(path.join(P, 'neu/lib/docx.iife.js'), true); vm.runInContext('globalThis.docx = docx;', k);
['45-export-word.js', '42-export-pptx.js'].forEach(function (f) { lade(f); });
var D = k.docx, W = LW.docxExport.intern, PP = LW.pptx.intern;

function klon(x) { return JSON.parse(JSON.stringify(x)); }
function fmt(d, id, art, werte, basis, name) { d.objektformate = d.objektformate || {}; d.objektformate[id] = { id: id, name: name || id, art: art, basis: basis || null, werte: werte }; }
function zelle(t, extra) { return Object.assign({ html: t }, extra || {}); }
function tabelle(id, extra) {
  return Object.assign({ id: id, typ: 'tabelle', kopfzeilen: 1, spalten: [1, 1], zeilen: [[zelle('K1'), zelle('K2')], [zelle('a'), zelle('b')], [zelle('c'), zelle('d')], [zelle('e'), zelle('f')]] }, extra || {});
}
function neuDok() { var d = LW.neuesDokument('T', 'dokument'); return d; }

/* ---------- 1. Rahmen auflösen (beide Exporte) ---------- */
var d1 = neuDok();
fmt(d1, 'of', 'objekt', { fuellung: '#FF0000', konturFarbe: '#00FF00', konturBreite: 2, radius: 3 });
var form = { id: 'f1', typ: 'form', form: 'rechteck', x: 1, y: 2, b: 30, h: 20, objektformat: 'of' }, form2 = { id: 'f2', typ: 'form', form: 'rechteck', x: 1, y: 2, b: 30, h: 20, objektformat: 'of', fuellung: '#0000FF' };
var txt = { id: 't1', typ: 'text', x: 0, y: 0, b: 50, h: 30, objektformat: 'of', bloecke: [] }, plain = { id: 'p1', typ: 'text', x: 0, y: 0, b: 50, h: 30, bloecke: [] };
d1.seiten[0].rahmen = [form, form2, txt, plain];
var vorher = JSON.stringify(d1);
[['Word', W], ['PowerPoint', PP]].forEach(function (e) {
  var n = e[1].formateAufloesen(d1), r = n.seiten[0].rahmen;
  pruefe(e[0] + ': Kopie des Dokuments, Modell unverändert', n !== d1 && JSON.stringify(d1) === vorher);
  gleich(e[0] + ': Form bekommt fuellung/linie/linienbreite', [r[0].fuellung, r[0].linie, r[0].linienbreite, r[0].objektformat], ['#FF0000', '#00FF00', 2, undefined]);
  gleich(e[0] + ': eigene Füllung der Form geht vor dem Format', [r[1].fuellung, r[1].linie], ['#0000FF', '#00FF00']);
  pruefe(e[0] + ': Textrahmen bekommt stil aus dem Format', r[2].stil && r[2].stil.fuellung === '#FF0000' && r[2].stil.kontur.farbe === '#00FF00' && r[2].stil.radius === 3);
  pruefe(e[0] + ': Rahmen ohne Format bleibt derselbe', r[3] === plain);
  pruefe(e[0] + ': Seiten bleiben gleich lang', n.seiten.length === d1.seiten.length && n.seiten[0] !== d1.seiten[0]);
  var d0 = neuDok(); d0.seiten[0].rahmen = [plain];
  pruefe(e[0] + ': ohne Formate dasselbe Dokument', e[1].formateAufloesen(d0) === d0);
  var dl = neuDok(); fmt(dl, 'x', 'objekt', { radius: 1 }); dl.seiten[0].rahmen = [plain];
  pruefe(e[0] + ': Formate, aber kein Rahmen mit Format: dasselbe Dokument', e[1].formateAufloesen(dl) === dl);
});
var dm = neuDok(); fmt(dm, 'of', 'objekt', { fuellung: '#123456' }); dm.master = { elemente: [{ id: 'm1', typ: 'form', form: 'rechteck', objektformat: 'of' }] };
dm.seiten[0].rahmen = [];
gleich('PowerPoint: Masterelement bekommt das Format', PP.formateAufloesen(dm).master.elemente[0].fuellung, '#123456');
gleich('Word: Masterelement bekommt das Format', W.formateAufloesen(dm).master.elemente[0].fuellung, '#123456');
pruefe('Master im Modell unverändert', dm.master.elemente[0].fuellung === undefined && dm.master.elemente[0].objektformat === 'of');

/* ---------- 2. tabStil: Format vor doc.stil.tabelle, ohne Format wie bisher ---------- */
var d2 = neuDok(); d2.stil = { tabelle: { kopf: '#111111', kopfText: '#EEEEEE', band: '#DDDDDD', linie: '#333333', linienbreite: 1 } };
fmt(d2, 'tf', 'tabelle', { kopf: '#223344', kopfText: '#FFFFFF', band: '#EEEEEE', linie: '#999999', linienbreite: 2, nurWaagrecht: true });
var tPlain = tabelle('tp'), tFmt = tabelle('tf1', { format: 'tf' });
var wOhne = W.tabStil(D, d2, tPlain), pOhne = PP.tabStil(d2, tPlain);
gleich('Word: ohne Format = doc.stil.tabelle', [wOhne.kopfFlaeche, wOhne.kopfText, wOhne.band, wOhne.rand, wOhne.size, wOhne.nurWaagrecht, !!wOhne.ohneLinien], ['111111', 'EEEEEE', 'DDDDDD', '333333', 8, false, false]);
var wFmt = W.tabStil(D, d2, tFmt), pFmt = PP.tabStil(d2, tFmt);
gleich('Word: Format geht vor doc.stil.tabelle', [wFmt.kopfFlaeche, wFmt.kopfText, wFmt.band, wFmt.rand, wFmt.size, wFmt.nurWaagrecht], ['223344', 'FFFFFF', 'EEEEEE', '999999', 16, true]);
gleich('PowerPoint: ohne Format = doc.stil.tabelle', [pOhne.kopfFlaeche, pOhne.kopfText, pOhne.band, pOhne.rand, pOhne.randPt, pOhne.nurWaagrecht], ['111111', 'EEEEEE', 'DDDDDD', '333333', 1, false]);
gleich('PowerPoint: Format geht vor doc.stil.tabelle', [pFmt.kopfFlaeche, pFmt.kopfText, pFmt.band, pFmt.rand, pFmt.randPt, pFmt.nurWaagrecht], ['223344', 'FFFFFF', 'EEEEEE', '999999', 2, true]);
/* ohne doc.stil: Format allein */
var d2b = neuDok(); fmt(d2b, 'tf', 'tabelle', { kopf: '#223344', band: '#EEEEEE' });
gleich('Word: Format ohne doc.stil', [W.tabStil(D, d2b, tFmt).kopfFlaeche, W.tabStil(D, d2b, tFmt).band], ['223344', 'EEEEEE']);
gleich('PowerPoint: Format ohne doc.stil', [PP.tabStil(d2b, tFmt).kopfFlaeche, PP.tabStil(d2b, tFmt).band], ['223344', 'EEEEEE']);
/* ohne Format und ohne doc.stil: genau wie vor Runde 7 (tabFarben) */
var d2c = neuDok(), c0 = W.tabStil(D, d2c, tPlain), c1 = PP.tabStil(d2c, tPlain);
gleich('Word: ohne alles', [c0.kopfText, c0.band, c0.nurWaagrecht, c0.size, !!c0.ohneLinien], [null, null, false, 4, false]);
gleich('PowerPoint: ohne alles', [c1.kopfText, c1.band, c1.nurWaagrecht, c1.randPt], [null, null, false, 0.5]);
/* Linienbreite 0 im Format: keine Linien; Tabellenstil gl bleibt bei seinem Aussehen */
fmt(d2, 'tl', 'tabelle', { linienbreite: 0 });
pruefe('Word: Linienbreite 0 = ohneLinien', W.tabStil(D, d2, tabelle('x', { format: 'tl' })).ohneLinien === true);
pruefe('PowerPoint: Linienbreite 0 = ohneLinien', PP.tabStil(d2, tabelle('x', { format: 'tl' })).ohneLinien === true);
fmt(d2, 'tg', 'tabelle', { stil: 'gl', kopf: '#ABCDEF', linie: '#777777' });
var wg = W.tabStil(D, d2, tabelle('x', { format: 'tg' })), pg = PP.tabStil(d2, tabelle('x', { format: 'tg' }));
gleich('Word: Format mit Stil «gl» übernimmt nur Linie, nicht Kopf', [wg.kopfFlaeche, wg.rand], [W.tabStil(D, d2c, tPlain).kopfFlaeche, '777777']);
gleich('PowerPoint: Format mit Stil «gl» übernimmt nur Linie, nicht Kopf', [pg.kopfFlaeche, pg.rand], [PP.tabStil(d2c, tPlain).kopfFlaeche, '777777']);
/* eigene Werte der Tabelle (abw) ohne Format */
var ta = tabelle('ta', { abw: { band: '#0A0B0C' } });
gleich('Word: abw ohne Format', W.tabStil(D, d2c, ta).band, '0A0B0C');

/* ---------- 3. zellPlan ---------- */
var d3 = neuDok();
fmt(d3, 'tf', 'tabelle', { kopf: '#223344', band: '#EEEEEE', fuellung: '#F0F0F0', linie: '#999999', linienbreite: 1, ausrichtung: 'rechts', senkrecht: 'mitte', innenV: 2, innenH: 3 });
fmt(d3, 'zf', 'zelle', { fuellung: '#FFFF00', farbe: '#FF0000', fett: true, ausrichtung: 'mitte', linienbreite: 0 });
fmt(d3, 'zk', 'zelle', { fuellung: '' });
var b3 = tabelle('b3', { format: 'tf' }); b3.zeilen[1][0].format = 'zf'; b3.zeilen[2][1].format = 'zk';
d3.seiten[0].rahmen = [{ id: 'r', typ: 'text', bloecke: [b3] }]; LW.zustand.doc = d3;
[['Word', W], ['PowerPoint', PP]].forEach(function (e) {
  var R = e[1], isW = R === W, TF = isW ? R.tabStil(D, d3, b3) : R.tabStil(d3, b3);
  function zp(r, c) { return R.zellPlan(d3, b3, r, c, TF, LW.tabellen.zellStil(b3, r, c, d3)); }
  var kopf = zp(0, 0), zel = zp(1, 0), band = zp(2, 0), keinF = zp(2, 1), fuell = zp(1, 1), fuell2 = zp(3, 0);
  pruefe(e[0] + ': Kopfzeile: Füllung bleibt bei der alten Reihenfolge (Kopf)', kopf.fill === undefined && TF.kopfFlaeche === '223344');
  gleich(e[0] + ': Zelle mit Format: Füllung, Farbe, fett, Mitte, Linie 0', [zel.fill, zel.color, zel.bold, zel.align, zel.linienbreite], ['FFFF00', 'FF0000', true, 'center', 0]);
  gleich(e[0] + ': Zelle erbt Senkrecht und Innenabstand der Tabelle', [zel.valign, zel.innenV, zel.innenH, zel.linie], [isW ? 'center' : 'middle', 2, 3, '999999']);
  gleich(e[0] + ': Zelle ohne eigenes Format: Ausrichtung rechts der Tabelle', fuell.align, 'right');
  gleich(e[0] + ': Streifenzeile (2. Datenzeile) vor der Füllung der Tabelle', band.fill, 'EEEEEE');
  gleich(e[0] + ': Zelle ohne Füllung (leer) beats Streifen: keine Füllung', keinF.fill, null);
  pruefe(e[0] + ': Datenzeile 1 ohne Streifen: bisherige Reihenfolge (Füllung der Tabelle aus zs.fuellung)', fuell.fill === undefined && LW.tabellen.zellStil(b3, 1, 1, d3).fuellung === 'F0F0F0');
  gleich(e[0] + ': Datenzeile 3 (ungerade): Füllung der Tabelle', fuell2.fill, undefined);
  /* Tabelle ohne Format und ohne eigene Werte: kein Plan */
  var bp = tabelle('bp'); pruefe(e[0] + ': Zelle ohne Format: kein Plan', R.zellPlan(d3, bp, 1, 0, TF, LW.tabellen.zellStil(bp, 1, 0, d3)) === null);
  pruefe(e[0] + ': zellStil ohne Format ohne zf', LW.tabellen.zellStil(bp, 1, 0, d3).zf === undefined);
});

/* ---------- 4. Word: echte Tabelle im XML (docx 9.16) ---------- */
/* ---------- 5. Tabellenformatvorlagen (styles.xml) ---------- */
var d5 = neuDok();
fmt(d5, 'basis', 'tabelle', { kopf: '#223344', kopfText: '#FFFFFF', band: '#EEEEEE', linie: '#999999', linienbreite: 1 }, null, 'Basis & «Tabelle»');
fmt(d5, 'kind', 'tabelle', { nurWaagrecht: true, innenV: 2, innenH: 3, fuellung: '#F0F0F0', senkrecht: 'mitte', ausrichtung: 'rechts' }, 'basis', 'Kind');
fmt(d5, 'null', 'tabelle', { linienbreite: 0 }, null, 'Ohne Linien');
fmt(d5, 'obj', 'objekt', { fuellung: '#FF0000' }, null, 'Objekt');
fmt(d5, 'zel', 'zelle', { fuellung: '#FF0000' }, null, 'Zelle');
var ts = W.tabellenStile(d5);
gleich('Tabellenstile: nur Tabellenformate, Kennungen', ts.ids, { basis: 'LWTbasis', kind: 'LWTkind', 'null': 'LWTnull' });
pruefe('Tabellenstile: Zahl', ts.n === 3);
var xb = /<w:style [^>]*w:styleId="LWTbasis"[\s\S]*?<\/w:style>/.exec(ts.xml)[0], xk = /<w:style [^>]*w:styleId="LWTkind"[\s\S]*?<\/w:style>/.exec(ts.xml)[0], xn = /<w:style [^>]*w:styleId="LWTnull"[\s\S]*?<\/w:style>/.exec(ts.xml)[0];
pruefe('Vorlage: Art Tabelle, Name mit Escape', /w:type="table"/.test(xb) && /<w:name w:val="Basis &amp; «Tabelle»"\/>/.test(xb));
pruefe('Vorlage: Basis hängt an TableNormal, Kind an der Basis', /<w:basedOn w:val="TableNormal"\/>/.test(xb) && /<w:basedOn w:val="LWTbasis"\/>/.test(xk));
pruefe('Vorlage Basis: Kopfzeile Füllung und Schriftfarbe', /<w:tblStylePr w:type="firstRow"><w:rPr><w:color w:val="FFFFFF"\/><\/w:rPr><w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="223344"\/><\/w:tcPr><\/w:tblStylePr>/.test(xb));
pruefe('Vorlage Basis: Streifen (band2Horz)', /<w:tblStylePr w:type="band2Horz"><w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="EEEEEE"\/><\/w:tcPr>/.test(xb));
pruefe('Vorlage Basis: Linie 1 pt = sz 8, Farbe', /<w:tblBorders><w:top w:val="single" w:sz="8" w:space="0" w:color="999999"\/>/.test(xb) && /<w:insideV w:val="single" w:sz="8"/.test(xb));
pruefe('Vorlage Kind: nur waagrecht (links, rechts, innen senkrecht nil)', /<w:left w:val="nil"\/>/.test(xk) && /<w:right w:val="nil"\/>/.test(xk) && /<w:insideV w:val="nil"\/>/.test(xk) && /<w:top w:val="single"/.test(xk));
pruefe('Vorlage Kind: Zellrand 2 mm = 113 Twips, 3 mm = 170 Twips', /<w:tblCellMar><w:top w:w="113" w:type="dxa"\/><w:left w:w="170" w:type="dxa"\/><w:bottom w:w="113" w:type="dxa"\/><w:right w:w="170" w:type="dxa"\/><\/w:tblCellMar>/.test(xk));
pruefe('Vorlage Kind: Füllung und senkrecht in tcPr, Ausrichtung in pPr', /<w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="F0F0F0"\/><w:vAlign w:val="center"\/><\/w:tcPr>/.test(xk) && /<w:pPr><w:jc w:val="right"\/><\/w:pPr>/.test(xk));
pruefe('Vorlage Kind: keine Kopf- und Streifenwerte (erbt sie über basedOn)', xk.indexOf('tblStylePr') < 0);
pruefe('Vorlage «Ohne Linien»: Linienbreite 0 = nil', /<w:top w:val="nil"\/>/.test(xn) && xn.indexOf('w:val="single"') < 0);
pruefe('Reihenfolge der Elemente: name, basedOn, uiPriority, qFormat, pPr, tblPr, tcPr, tblStylePr', (function () {
  var o = ['<w:name', '<w:basedOn', '<w:uiPriority', '<w:qFormat', '<w:pPr>', '<w:tblPr>', '<w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="F0F0F0"', '<w:tblStylePr'], p = -1;
  var x = xk + '<w:tblStylePr/>'; return o.every(function (t) { var i = x.indexOf(t); if (i <= p) return false; p = i; return true; });
})());
/* Einfügen in styles.xml */
var sx = '<?xml version="1.0"?><w:styles xmlns:w="x"><w:style w:type="paragraph" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>';
var neu = W.stilNachziehen(sx, ts);
pruefe('Einfügen: vor dem Ende von w:styles, Rest unverändert', neu.indexOf('w:styleId="Normal"') > 0 && neu.indexOf('</w:style></w:styles>') === neu.length - '</w:style></w:styles>'.length && (neu.match(/w:type="table"/g) || []).length === 3);
gleich('Einfügen zweimal: keine doppelten Kennungen', (W.stilNachziehen(neu, ts).match(/w:styleId="LWTbasis"/g) || []).length, 1);
gleich('ohne Tabellenformate: styles.xml unverändert', W.stilNachziehen(sx, W.tabellenStile(neuDok())), sx);
gleich('ohne Tabellenformate: n = 0, kein XML', W.tabellenStile(neuDok()), { xml: '', ids: {}, n: 0 });
/* Vorlage ist wohlgeformtes XML (einfache Klammerprüfung) */
function wohlgeformt(x) { var st = [], re = /<(\/?)([\w:]+)([^>]*?)(\/?)>/g, m; while ((m = re.exec(x))) { if (m[4]) continue; if (m[1]) { if (st.pop() !== m[2]) return false; } else st.push(m[2]); } return st.length === 0; }
pruefe('Vorlagen wohlgeformt', wohlgeformt(ts.xml));

/* ---------- 6. Word: Tabelle mit Format als echte Bibliotheks-Tabelle (w:tblStyle, tableLook) ---------- */
var JSZip = require(path.join(P, 'neu/lib/jszip.min.js'));
var tbl = new D.Table({ rows: [new D.TableRow({ children: [new D.TableCell({ children: [new D.Paragraph('x')], verticalAlign: D.VerticalAlignTable.CENTER, shading: { type: D.ShadingType.CLEAR, color: 'auto', fill: 'ABCDEF' },
  margins: { top: 113, bottom: 113, left: 170, right: 170 } })] })], style: 'LWTbasis', tableLook: { firstRow: true, lastRow: false, firstColumn: false, lastColumn: false, noHBand: false, noVBand: true } });
var dd = new D.Document({ sections: [{ children: [tbl] }] });
var warte = D.Packer.toBuffer(dd).then(function (buf) { return JSZip.loadAsync(buf); }).then(function (zip) {
  return Promise.all([zip.file('word/document.xml').async('string'), zip.file('word/styles.xml').async('string')]).then(function (t) {
    var x = t[0];
    pruefe('Bibliothek: w:tblStyle LWTbasis', /<w:tblStyle w:val="LWTbasis"\/>/.test(x));
    pruefe('Bibliothek: w:tblLook firstRow', /<w:tblLook [^>]*w:firstRow="true"|<w:tblLook [^>]*w:firstRow="1"/.test(x));
    pruefe('Bibliothek: vAlign center, Zellrand 113/170', /<w:vAlign w:val="center"\/>/.test(x) && /w:w="113"/.test(x) && /w:w="170"/.test(x));
    var st = W.stilNachziehen(t[1], ts);
    pruefe('styles.xml der Bibliothek: Vorlagen vor </w:styles>, TableNormal bleibt', /TableNormal/.test(st) && st.indexOf('w:styleId="LWTkind"') > 0 && st.lastIndexOf('</w:styles>') === st.length - 11 && wohlgeformt(st.replace(/<\?xml[^>]*\?>/, '')));
  });
});

/* ---------- 7. Regression: Gold-Seite ohne Formate ---------- */
var dg = neuDok(); dg.seiten[0].rahmen = [{ id: 'g1', typ: 'text', x: 0, y: 0, b: 20, h: 20, bloecke: [tabelle('tg')] }];
var zsA = LW.tabellen.zellStil(dg.seiten[0].rahmen[0].bloecke[0], 1, 0, dg);
gleich('Regression: zellStil ohne Format = bisheriges Ergebnis', zsA, { stil: 'standard', fett: false, ausrichtung: null, fuellung: null, minHoeheMm: 0, gestrichelt: false, ampel: null });
pruefe('Regression: formateAufloesen ohne Formate liefert dasselbe Dokument (beide)', W.formateAufloesen(dg) === dg && PP.formateAufloesen(dg) === dg);
var tgl = tabelle('tgl', { stil: 'gl' }), zgl = LW.tabellen.zellStil(tgl, 1, 0, dg);
gleich('Regression: Tabellenstil «gl» wie bisher (fett, Fläche) und kein zf', [zgl.fett, !!zgl.fuellung, zgl.zf], [true, true, undefined]);
pruefe('Regression: Word-tabStil ohne Format gibt dieselben Werte wie PowerPoint-tabStil (Farben)', W.tabStil(D, dg, tPlain).kopfFlaeche === PP.tabStil(dg, tPlain).kopfFlaeche);

warte.then(function () {
  console.log(ok + ' Prüfungen bestanden, ' + fehler + ' Fehler');
  if (fehler) process.exit(1);
}, function (e) { console.log('FEHLER: ' + e); process.exit(1); });
