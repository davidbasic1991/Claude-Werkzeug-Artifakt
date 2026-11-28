/* export_test.js: Test der reinen Umrechnungen in den drei Exporten (Runde 3, Paket «exporte»).
   Aufruf: node material-bau/werkzeug/export_test.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt 45-export-word.js, 42-export-pptx.js und 40-export-pdf.js mit Attrappen (ohne Browser) und die Bibliothek docx aus neu/lib.
   Prüft: ohne neue Felder dasselbe Ergebnis wie vorher; mit neuen Feldern die erwarteten Word-Eigenschaften (auch im XML der Datei),
   die Tabellen-, Listen-, Kopf-/Fusszeilen-Umrechnung, die Marken im PowerPoint-XML und Versalien/Kapitälchen/Schriftwahl im PDF. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

/* ---------- Attrappen ---------- */
var befehle = {};
var LW = {
  ui: { el: function () { return {}; } }, editor: {},
  befehl: function (id, def) { befehle[id] = def; }, funktionEcht: function () {},
  FARBEN_VORGABE: { hintergrund: '#FFFFFF', text: '#2C100E', ueberschrift: '#2C100E', akzent: '#9A4A22', flaeche: '#F3E9E1', linie: '#8A6F63' },
  dateiname: function (n) { return n; }
};
/* LW.farbe wie 06-modell.js (Stand Runde 2), ohne «~» */
LW.farbe = function (doc, wert, vorgabe) {
  if (typeof wert === 'string' && wert.charAt(0) === '@') { var rolle = wert.slice(1), f = (doc && doc.farben) || {}; wert = f[rolle] || LW.FARBEN_VORGABE[rolle]; }
  return typeof wert === 'string' && /^#[0-9a-fA-F]{6}$/.test(wert) ? wert.toUpperCase() : (vorgabe === undefined ? null : vorgabe);
};
var ctx = { window: null, console: console, LW: LW, Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView,
  TextEncoder: TextEncoder, TextDecoder: TextDecoder, setTimeout: setTimeout, Buffer: Buffer, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String };
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
function lade(datei) { vm.runInContext(fs.readFileSync(datei, 'utf8'), ctx, { filename: datei }); }
lade(path.join(P, 'neu/lib/docx.iife.js'));
vm.runInContext('globalThis.docx = docx;', ctx);
['45-export-word.js', '42-export-pptx.js', '40-export-pdf.js'].forEach(function (f) { lade(path.join(P, 'src/js', f)); });
var D = ctx.docx, W = LW.docxExport.intern, PP = LW.pptx.intern, PD = LW.pdf.intern;

/* ---------- Word: Formatvorlage ---------- */
var STANDARD = { id: 'u1', name: 'Überschrift 1', art: 'absatz', schrift: 'Inter', groesse: 18, fett: true, kursiv: false, farbe: '#2C100E', zeilenhoehe: 1.2, davor: 12, danach: 6, ebene: 1, fest: true };
var doc0 = { vorlagen: { u1: STANDARD } };
gleich('Word: Vorlage ohne neue Felder = wie bisher', W.vorlageEigenschaften(STANDARD, D, doc0), W.vorlageEigenschaften(STANDARD));
gleich('Word: Vorlage ohne neue Felder, Werte', W.vorlageEigenschaften(STANDARD), {
  run: { font: 'Arial', size: 36, bold: true, italics: false, color: '2C100E', language: { value: 'de-CH' } },
  paragraph: { spacing: { before: 240, after: 120, line: 288, lineRule: 'auto' } } });

var doc1 = { farben: { hintergrund: '#FFFFFF', text: '#241812', ueberschrift: '#5B3A29', akzent: '#976B3F', flaeche: '#F4EEE7', linie: '#C49A6C' },
  stil: { toene: { massstab: '#442B1E' } }, vorlagen: {} };
var V1 = Object.assign({}, STANDARD, { schrift: 'Century Gothic', farbe: '@ueberschrift', ausrichtung: 'block',
  linieUnten: { breite: 3, farbe: '@akzent', abstand: 2, stil: 'voll' }, linieLinks: { breite: 1, farbe: '~massstab', stil: 'gestrichelt' },
  flaeche: '#F4EEE7', innen: 4, einzugLinks: 10, einzugRechts: 5, einzugErste: -6.35, versal: 'gross', laufweite: 1.7, unterstrichen: true, nummer: '1.1' });
var e1 = W.vorlageEigenschaften(V1, D, doc1);
gleich('Word: Schrift als Name', e1.run.font, 'Century Gothic');
gleich('Word: Farbe @rolle', e1.run.color, '5B3A29');
gleich('Word: Blocksatz', e1.paragraph.alignment, 'both');
gleich('Word: Linie unten', e1.paragraph.border.bottom, { style: 'single', size: 24, color: '976B3F', space: 2 });
gleich('Word: Linie links ~ton gestrichelt, Abstand = innen', e1.paragraph.border.left, { style: 'dashed', size: 8, color: '442B1E', space: 4 });
gleich('Word: Fläche', e1.paragraph.shading, { type: 'clear', color: 'auto', fill: 'F4EEE7' });
gleich('Word: Innenabstand oben als unsichtbare Linie', e1.paragraph.border.top, { style: 'single', size: 2, color: 'F4EEE7', space: 4 });
gleich('Word: Einzüge', e1.paragraph.indent, { left: 567, right: 283, hanging: 360 });
gleich('Word: Grossbuchstaben, Laufweite, Unterstreichung', [e1.run.allCaps, e1.run.characterSpacing, e1.run.underline], [true, 34, {}]);
var e2 = W.vorlageEigenschaften(Object.assign({}, STANDARD, { versal: 'kapitaelchen', einzugErste: 5 }), D, doc1);
gleich('Word: Kapitälchen und Erstzeile', [e2.run.smallCaps, e2.run.allCaps, e2.paragraph.indent], [true, undefined, { firstLine: 283 }]);

/* Word-Datei mit diesen Vorlagen bauen und das XML ansehen */
function wordXml(doc, kinder) {
  var numbering = { konfig: [] };
  var ids = {}; Object.keys(doc.vorlagen).forEach(function (id) { ids[id] = 'LW' + id; });
  var stile = Object.keys(doc.vorlagen).map(function (id) {
    var v = doc.vorlagen[id], e = W.vorlageEigenschaften(v, D, doc), s = { id: ids[id], name: v.name, basedOn: 'Normal', run: e.run, paragraph: e.paragraph };
    if (v.nummer) { if (!numbering.konfig.length) numbering.konfig.push(W.nummerListe(D, doc)); s.paragraph.numbering = { reference: 'lw-ueberschrift', level: { '1': 0, '1.1': 1, '1.1.1': 2 }[v.nummer] }; }
    return s;
  });
  var kf = W.kopfFussStile(D, doc);
  var d = new D.Document({ styles: { paragraphStyles: stile.concat([kf.Header, kf.Footer]) },
    numbering: { config: numbering.konfig.concat([{ reference: 'lw-punkt', levels: W.listenEbenen(D, 'punkt', doc.stil && doc.stil.liste, doc) }]) },
    sections: [{ children: kinder || [new D.Paragraph({ style: 'LWu1', children: [new D.TextRun('Test')] })] }] });
  return D.Packer.toBuffer(d).then(function (buf) { return buf; });
}
var JSZip = null;
try { JSZip = require(path.join(P, 'neu/lib/jszip.min.js')); } catch (e) { JSZip = null; }

/* ---------- Word: Tabelle, Liste, Kopf-/Fusszeile ---------- */
var tf0 = W.tabStil(D, { vorlagen: {} }, { stil: 'standard' });
gleich('Word: Tabelle ohne Stil = wie bisher', tf0, { farbe: '2C100E', rand: '8C6542', kopfFlaeche: 'EFE6D8', size: 4, kopfText: null, band: null, nurWaagrecht: false });
var docT = Object.assign({}, doc1, { stil: { toene: {}, tabelle: { kopf: '@ueberschrift', kopfText: '#FFFFFF', band: '@flaeche', linie: '#DCDAD9', linienbreite: 0.5, nurWaagrecht: true } } });
var tf1 = W.tabStil(D, docT, { stil: 'standard' });
gleich('Word: Tabelle mit Stil', [tf1.kopfFlaeche, tf1.kopfText, tf1.band, tf1.rand, tf1.size, tf1.nurWaagrecht], ['5B3A29', 'FFFFFF', 'F4EEE7', 'DCDAD9', 4, true]);
var tf2 = W.tabStil(D, docT, { stil: 'gl' });
gleich('Word: Tabellenstil gl übernimmt nur die Linie', [tf2.rand, tf2.band, tf2.kopfText, tf2.nurWaagrecht], ['DCDAD9', null, null, false]);
var l0 = W.listenEbenen(D, 'punkt');
gleich('Word: Liste ohne Stil = wie bisher', l0.map(function (l) { return [l.text, l.style.run]; }), [['•', undefined], ['–', undefined], ['◦', undefined], ['▪', undefined]]);
var l1 = W.listenEbenen(D, 'punkt', { zeichen: ['▪', '–', '›', '▪'], farbe: '@ueberschrift', nummerFett: true }, doc1);
gleich('Word: Liste mit Stil', l1.map(function (l) { return [l.text, l.style.run]; }), [['▪', { color: '5B3A29' }], ['–', { color: '5B3A29' }], ['›', { color: '5B3A29' }], ['▪', { color: '5B3A29' }]]);
var l2 = W.listenEbenen(D, 'nummer', { farbe: '#5B3A29', nummerFett: true }, doc1);
gleich('Word: Nummern fett', l2[0].style.run, { color: '5B3A29', bold: true });
var kf0 = W.kopfFussStile(D, {});
gleich('Word: Kopf-/Fusszeile ohne Stil = wie bisher', [kf0.Header.run, kf0.Footer.run, kf0.Header.paragraph.border, kf0.Footer.paragraph.border], [{ size: 18, color: '5A4A40' }, { size: 18, color: '5A4A40' }, undefined, undefined]);
var kf1 = W.kopfFussStile(D, Object.assign({}, doc1, { stil: { kopfFuss: { groesse: 8, farbe: '@ueberschrift', linie: { wo: 'oben', breite: 0.5, farbe: '#C49A6C' } } } }));
gleich('Word: Fusszeile mit Linie oben', [kf1.Footer.run, kf1.Footer.paragraph.border, kf1.Header.paragraph.border], [{ size: 16, color: '5B3A29' }, { top: { style: 'single', size: 4, color: 'C49A6C', space: 4 } }, undefined]);

/* ---------- PowerPoint ---------- */
gleich('PowerPoint: Zeichencode', [PP.zeichenCode('▪'), PP.zeichenCode('–'), PP.zeichenCode('›'), PP.zeichenCode('')], ['25AA', '2013', '203A', null]);
var o = {}; PP.marke(o, null, null); gleich('PowerPoint: ohne Felder keine Marke', o, {});
o = {}; PP.marke(o, 'gross', '5B3A29'); gleich('PowerPoint: Marke', o.lang, 'x-lwm-gb');
var xml = '<a:p><a:pPr marL="228600" indent="-228600"><a:buSzPct val="100000"/><a:buChar char="&#x25AA;"/></a:pPr><a:r><a:rPr lang="x-lwm-gb" sz="2000"/><a:t>A</a:t></a:r></a:p>' +
  '<a:p><a:r><a:rPr lang="x-lwm-k" sz="2000"/><a:t>b</a:t></a:r></a:p><a:p><a:r><a:rPr lang="de-CH"/><a:t>c</a:t></a:r></a:p>';
var xn = PP.markenNachziehen(xml, '5B3A29', 'de-CH');
pruefe('PowerPoint: cap="all"', xn.indexOf('lang="de-CH" cap="all"') >= 0);
pruefe('PowerPoint: cap="small"', xn.indexOf('lang="de-CH" cap="small"') >= 0);
pruefe('PowerPoint: Farbe des Aufzählungszeichens vor buSzPct', xn.indexOf('<a:buClr><a:srgbClr val="5B3A29"/></a:buClr><a:buSzPct') >= 0);
pruefe('PowerPoint: keine Marke mehr', xn.indexOf('x-lwm') < 0);
gleich('PowerPoint: XML ohne Marken bleibt gleich', PP.markenNachziehen('<a:p><a:r><a:rPr lang="de-CH"/></a:r></a:p>', '5B3A29'), '<a:p><a:r><a:rPr lang="de-CH"/></a:r></a:p>');
var pt0 = PP.tabStil({}, { stil: 'standard' });
gleich('PowerPoint: Tabelle ohne Stil = wie bisher', [pt0.rand, pt0.kopfFlaeche, pt0.randPt, pt0.band, pt0.nurWaagrecht], ['8C6542', 'EFE6D8', 0.5, null, false]);
var pt1 = PP.tabStil(docT, {});
gleich('PowerPoint: Tabelle mit Stil', [pt1.rand, pt1.kopfFlaeche, pt1.kopfText, pt1.band, pt1.nurWaagrecht], ['DCDAD9', '5B3A29', 'FFFFFF', 'F4EEE7', true]);
gleich('PowerPoint: Layoutstil', [PP.layoutStil({ stil: { folie: { layouts: { abschnitt: { hintergrund: '#241812' } } } } }, 'abschnitt').hintergrund, PP.layoutStil({}, 'abschnitt')], ['#241812', null]);

/* ---------- PDF ---------- */
gleich('PDF: Versalien', [PD.umwandeln('Straße', 'uppercase'), PD.umwandeln('Abc', 'lowercase'), PD.umwandeln('wort', 'capitalize')], ['STRASSE', 'abc', 'Wort']);
gleich('PDF: Kapitälchen', PD.kapitaelchen('Inhalt 2a'), [{ t: 'I', k: false }, { t: 'NHALT', k: true }, { t: ' 2', k: false }, { t: 'A', k: true }]);
var CG = { normal: 'n.ttf', fett: 'f.ttf', kursiv: null, fettKursiv: null }, SS = { normal: 'n.ttf', fett: 'f.ttf', kursiv: 'k.ttf', fettKursiv: null };
gleich('PDF: Schnitt Century Gothic', [PD.eingebettetWahl(CG, false, false), PD.eingebettetWahl(CG, false, true), PD.eingebettetWahl(CG, true, false), PD.eingebettetWahl(CG, true, true)],
  [{ pfad: 'n.ttf', schraeg: false }, { pfad: 'f.ttf', schraeg: false }, { pfad: 'n.ttf', schraeg: true }, { pfad: 'f.ttf', schraeg: true }]);
gleich('PDF: Schnitt mit Kursivdatei', PD.eingebettetWahl(SS, true, false), { pfad: 'k.ttf', schraeg: false });
gleich('PDF: Schrift erkennen', [PD.eingebetteteSchrift('century gothic'), PD.eingebetteteSchrift('Inter'), PD.eingebetteteSchrift('Arial'), PD.eingebetteteSchrift('Poppins')], ['Century Gothic', null, null, 'Poppins']);
gleich('PDF: Familie direkt', [PD.familieVon({ fontFamily: '"Century Gothic", sans-serif' }), PD.familieVon({ fontFamily: 'Arial' }), PD.familieVon({ fontFamily: 'Inter' })], ['e:Century Gothic', 'h', '']);
gleich('PDF: gebrauchte Schriften', PD.gebrauchteSchriften({ vorlagen: { u1: { schrift: 'Century Gothic' } }, seiten: [{ rahmen: [{ bloecke: [{ html: '<span data-fmt style="font-family: Poppins">x</span>' }] }] }] }).sort(), ['Century Gothic', 'Poppins']);
gleich('PDF: altes Dokument braucht keine Schrift', PD.gebrauchteSchriften({ vorlagen: { u1: { schrift: 'Inter' } }, seiten: [] }), []);

/* ---------- Word-Datei bauen und XML prüfen ---------- */
var docW = Object.assign({}, doc1, { vorlagen: { u1: V1 }, stil: { toene: { massstab: '#442B1E' }, liste: { zeichen: ['▪', '–', '›', '▪'], farbe: '#5B3A29' }, kopfFuss: { linie: { wo: 'oben', breite: 0.5, farbe: '#C49A6C' } } } });
wordXml(docW).then(function (buf) {
  if (!JSZip) { console.log('Hinweis: JSZip fehlt, XML der Word-Datei nicht geprüft'); return; }
  return JSZip.loadAsync(buf).then(function (z) { return Promise.all([z.file('word/styles.xml').async('string'), z.file('word/numbering.xml').async('string')]); }).then(function (t) {
    var st = t[0], nu = t[1], u1 = (/<w:style [^>]*w:styleId="LWu1"[\s\S]*?<\/w:style>/.exec(st) || [''])[0];
    pruefe('Word-XML: Linie unten 3 pt', /<w:bottom w:val="single" w:color="976B3F" w:sz="24" w:space="2"\/>/.test(u1));
    pruefe('Word-XML: Linie links gestrichelt', /<w:left w:val="dashed" w:color="442B1E" w:sz="8" w:space="4"\/>/.test(u1));
    pruefe('Word-XML: Schattierung', /<w:shd w:fill="F4EEE7" w:color="auto" w:val="clear"\/>/.test(u1));
    pruefe('Word-XML: Einzug hängend', /<w:ind w:left="567" w:right="283" w:hanging="360"\/>/.test(u1));
    pruefe('Word-XML: Blocksatz', u1.indexOf('<w:jc w:val="both"/>') >= 0);
    pruefe('Word-XML: Grossbuchstaben', u1.indexOf('<w:caps/>') >= 0 || u1.indexOf('<w:caps w:val="true"/>') >= 0);
    pruefe('Word-XML: Laufweite', u1.indexOf('<w:spacing w:val="34"/>') >= 0);
    pruefe('Word-XML: unterstrichen', u1.indexOf('<w:u w:val="single"/>') >= 0);
    pruefe('Word-XML: Schrift Century Gothic', u1.indexOf('w:ascii="Century Gothic"') >= 0);
    pruefe('Word-XML: Überschrift gezählt (numPr)', /<w:numPr><w:ilvl w:val="1"\/><w:numId w:val="\d+"\/><\/w:numPr>/.test(u1));
    pruefe('Word-XML: Nummernformat %1.%2', nu.indexOf('w:val="%1.%2"') >= 0);
    pruefe('Word-XML: Aufzählungszeichen ▪ in Farbe', nu.indexOf('w:val="▪"') >= 0 && nu.indexOf('<w:color w:val="5B3A29"/>') >= 0);
    var ft = (/<w:style [^>]*w:styleId="Footer"[\s\S]*?<\/w:style>/.exec(st) || [''])[0];
    pruefe('Word-XML: Fusszeile mit Linie oben', /<w:top w:val="single" w:color="C49A6C" w:sz="4" w:space="4"\/>/.test(ft));
  });
}).then(function () { return VJL; }).then(function () {
  console.log((fehler ? 'FEHLER: ' + fehler : 'Alles in Ordnung') + ' (' + ok + ' Prüfungen bestanden)');
  process.exit(fehler ? 1 : 0);
}).catch(function (e) { console.log('Abbruch', e); process.exit(2); });

/* ---------- Runde 3, Nachtrag: PowerPoint Einzüge und Absatz-Fläche/Linien ---------- */
(function () {
  var fehlerVor = fehler;
  var x1 = '<a:p><a:pPr algn="l"><a:lnSpc/></a:pPr><a:r><a:rPr lang="x-lwm-e0"/><a:t>A</a:t></a:r></a:p>';
  var r1 = PP.einzugNachziehen(x1, [{ marL: 7.62, marR: 0, indent: -7.62, liste: false }]);
  pruefe('PPTX: Einzug hängend -> marL/indent in EMU\n   ' + r1, r1.indexOf('marL="274320"') > 0 && r1.indexOf('indent="-274320"') > 0 && r1.indexOf('lang="de-CH"') > 0);
  var x2 = '<a:p><a:pPr algn="l" marL="254000" indent="-254000"><a:buChar char="x"/></a:pPr><a:r><a:rPr lang="x-lwm-ge1"/><a:t>A</a:t></a:r></a:p>';
  var r2 = PP.einzugNachziehen(x2, [null, { marL: 5, marR: 2, indent: 0, liste: true }]);
  pruefe('PPTX: Einzug in Liste addiert, Versal bleibt\n   ' + r2, r2.indexOf('marL="434000"') > 0 && r2.indexOf('indent="-254000"') > 0 && r2.indexOf('marR="72000"') > 0 && r2.indexOf('cap="all"') > 0);
  var docD = { farben: {}, stil: { toene: { tan: '#C49A6C' } } };
  var d = PP.dekoVon(docD, { linieUnten: { breite: 3, farbe: '~tan', abstand: 1 } });
  gleich('PPTX: dekoVon Linie unten mit Ton', d && d.unten, { b: 3, ab: 1, farbe: 'C49A6C', strich: 'solid' });
  gleich('PPTX: dekoVon ohne Felder', PP.dekoVon(docD, { groesse: 11 }), null);
  var d2 = PP.dekoVon(docD, { flaeche: '#241812', innen: 4 });
  pruefe('PPTX: dekoVon Fläche', d2 && d2.fl === '241812' && d2.innen === 4);
  console.log(fehler === fehlerVor ? 'Nachtrag PowerPoint: in Ordnung' : 'Nachtrag PowerPoint: FEHLER');
})();

/* ---------- Runde 3, Nachtrag «Vorlage je Layout» (stil.folie.layouts[id].vorlagen / .platzhalter) ----------
   Eigene Umgebung: 06-modell.js, 68c-vorlagenpakete-daten.js, 68b-vorlagenpakete.js und 42-export-pptx.js mit PptxGenJS aus neu/lib.
   Prüft: alle anderen Präsentationspakete und Dokumente ohne Paket wie bisher (Folientitel/Folientext, kein Zusatz-Platzhalter);
   ls101-praesentation: Titelfolie «titel» 48 pt, Abschnittsfolie «abschnitt-titel» 60 pt und Kicker «abschnitt-kicker»; dasselbe im PowerPoint-XML. */
var VJL = (function () {
  var fehlerVor = fehler, n = 0;
  var c = { console: console, JSON: JSON, Object: Object, Array: Array, Math: Math, String: String, Number: Number, isFinite: isFinite, parseInt: parseInt, parseFloat: parseFloat,
    RegExp: RegExp, Error: Error, Promise: Promise, Uint8Array: Uint8Array, Uint16Array: Uint16Array, Uint32Array: Uint32Array, Int32Array: Int32Array, Float32Array: Float32Array,
    ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder, setTimeout: setTimeout, clearTimeout: clearTimeout, Buffer: Buffer, Date: Date,
    Blob: Blob, Map: Map, Set: Set, Symbol: Symbol, Function: Function, encodeURIComponent: encodeURIComponent, decodeURIComponent: decodeURIComponent, escape: escape, unescape: unescape,
    btoa: btoa, atob: atob, navigator: { userAgent: 'node' } };
  /* DOM-Attrappe: nur <template> mit reinem Text (zerlege in 42-export-pptx.js); andere Elemente sind leere Hüllen für PptxGenJS */
  var huelle = function () { return { style: {}, setAttribute: function () {}, appendChild: function () {}, removeChild: function () {} }; };
  c.document = { createElement: function (tag) {
    if (tag !== 'template') return huelle();
    var o = { content: { childNodes: [], querySelectorAll: function () { return []; }, normalize: function () {} } };
    Object.defineProperty(o, 'innerHTML', { set: function (h) { o.content.childNodes = h ? [{ nodeType: 3, nodeValue: String(h).replace(/&amp;/g, '&') }] : []; } });
    return o;
  }, getElementsByTagName: function () { return []; }, addEventListener: function () {} };
  c.document.documentElement = c.document.head = c.document.body = huelle();
  c.window = c; c.self = c; c.globalThis = c;
  vm.createContext(c);
  vm.runInContext('window.LW = {};', c);
  var L = c.LW;
  L.neueId = function (p) { return p + (++n); }; L.jetzt = function () { return 0; }; L.textAus = function (h) { return String(h).replace(/<[^>]*>/g, ''); };
  L.saeubern = function (h) { return String(h); }; L.ui = { el: function () { return {}; } }; L.befehl = function () {}; L.zustand = {}; L.funktionEcht = function () {};
  L.SCHRIFTEN = ['Inter', 'Century Gothic', 'TeX Gyre Adventor', 'Source Serif 4', 'Zilla Slab', 'Atkinson Hyperlegible', 'Poppins', 'Barlow Condensed', 'IBM Plex Mono'];
  L.ladeSkript = function (u) { vm.runInContext(fs.readFileSync(path.join(P, 'neu', u), 'utf8'), c, { filename: u }); return Promise.resolve(); };
  L.medien = { hole: function () { return Promise.resolve(null); } };
  L.dossier = { jederBlock: function (d, f) { (d.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(function (r) { (r.bloecke || []).forEach(function (b) { f(b, r, s); }); }); }); },
    index: function () { return { fussnoten: [], abbildungen: [], ueberschriften: [], nr: [], seiteVon: {} }; }, ueberschriften: function () { return []; },
    aufloesen: function (d) { return JSON.parse(JSON.stringify(d)); }, htmlStellen: function () { return []; }, zeileLeer: function () { return true; },
    textOhne: function (h) { return String(h).replace(/<[^>]*>/g, ''); }, verzeichnis: function () { return []; } };
  ['06-modell.js', '68c-vorlagenpakete-daten.js', '68b-vorlagenpakete.js', '42-export-pptx.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src/js', f), 'utf8'), c, { filename: f }); });
  var VP = L.vorlagenpakete, LAYS = ['titel', 'titel-inhalt', 'nur-titel', 'zwei-inhalte', 'abschnitt'];
  function probe(pid) {
    var d = L.neuesDokument('Probe', 'praesentation');
    d.seiten[0].rahmen[0].bloecke[0].html = 'Titel'; d.seiten[0].rahmen[1].bloecke[0].html = 'Untertitel';
    var s2 = L.neueSeite(d, 'titel-inhalt'); s2.rahmen[0].bloecke[0].html = 'Folientitel'; s2.rahmen[1].bloecke[0].html = 'Text'; d.seiten.push(s2);
    var s3 = L.neueSeite(d, 'abschnitt'); s3.rahmen[0].bloecke[0].html = 'Abschnitt'; d.seiten.push(s3);
    if (pid) VP.aufDoc(d, VP.finde(pid), {});
    var k = s3.rahmen.filter(function (r) { return r.platzhalter === 'kicker'; })[0]; if (k) k.bloecke[0].html = 'Teil 2';
    L.zustand.doc = d;
    return d;
  }
  function wieBisher(d) {
    return LAYS.every(function (l) { return L.layout(d, l).rahmen.every(function (r) { return r.rolle !== 'zusatz' && r.vorlage === (r.rolle === 'titel' ? 'folientitel' : 'folientext'); }); }) &&
      d.seiten.every(function (s) { return s.rahmen.every(function (r) { return !r.platzhalter || r.rolle !== 'zusatz' && r.bloecke.every(function (b) { return b.vorlage === (r.rolle === 'titel' ? 'folientitel' : 'folientext'); }); }); });
  }
  pruefe('Vorlage je Layout: ohne Paket wie bisher', wieBisher(probe(null)));
  var andere = VP.liste().filter(function (p) { return p.fuer === 'praesentation' && p.id !== 'ls101-praesentation'; });
  gleich('Vorlage je Layout: 16 andere Präsentationspakete', andere.length, 16);
  gleich('Vorlage je Layout: andere Pakete wie bisher', andere.filter(function (p) { return !wieBisher(probe(p.id)); }).map(function (p) { return p.id; }), []);
  var d = probe('ls101-praesentation'), lt = L.layout(d, 'titel'), la = L.layout(d, 'abschnitt');
  gleich('Vorlage je Layout: Titelfolie Titel', [lt.rahmen[0].vorlage, d.seiten[0].rahmen[0].bloecke[0].vorlage, d.vorlagen.titel.groesse], ['titel', 'titel', 48]);
  gleich('Vorlage je Layout: Abschnitt Titel', [la.rahmen[0].vorlage, d.seiten[2].rahmen[0].bloecke[0].vorlage, d.vorlagen['abschnitt-titel'].groesse], ['abschnitt-titel', 'abschnitt-titel', 60]);
  gleich('Vorlage je Layout: Kicker im Layout', la.rahmen[1], { rolle: 'zusatz', platzhalter: 'kicker', vorlage: 'abschnitt-kicker', x: 10.58, y: 46.57, b: 317.5, h: 9.17 });
  gleich('Vorlage je Layout: Kicker auf der Folie', d.seiten[2].rahmen.map(function (r) { return r.platzhalter + ':' + r.bloecke[0].vorlage; }), ['titel:abschnitt-titel', 'kicker:abschnitt-kicker']);
  gleich('Vorlage je Layout: Titel und Inhalt bleibt Folientitel', d.seiten[1].rahmen[0].bloecke[0].vorlage, 'folientitel');
  var f = L.neueSeite(d, 'titel-inhalt'); f.rahmen[0].bloecke[0].html = 'T'; d.seiten.push(f);
  L.layoutAnwenden(d, f, 'abschnitt'); var hin = f.rahmen.map(function (r) { return r.platzhalter + ':' + r.bloecke[0].vorlage; });
  L.layoutAnwenden(d, f, 'titel-inhalt'); var zur = f.rahmen.map(function (r) { return r.platzhalter + ':' + r.bloecke[0].vorlage; });
  gleich('Vorlage je Layout: Layoutwechsel hin und zurück', [hin, zur], [['titel:abschnitt-titel', 'kicker:abschnitt-kicker'], ['titel:folientitel', 'inhalt:folientext']]);
  VP.aufDoc(d, VP.finde('frei-folie-vortrag'), {});
  pruefe('Vorlage je Layout: anderes Paket danach setzt zurück', wieBisher(d));
  gleich('Vorlage je Layout: Kicker mit Text bleibt als freier Rahmen', d.seiten[2].rahmen.map(function (r) { return r.rolle + ':' + r.bloecke[0].html; }), ['titel:Abschnitt', 'frei:Teil 2']);
  /* PowerPoint-XML */
  if (!JSZip) { console.log('Hinweis: JSZip fehlt, PowerPoint-XML (Vorlage je Layout) nicht geprüft'); return Promise.resolve(); }
  function xmlVon(pid) {
    var dd = probe(pid);
    return L.pptx.erzeuge(dd).then(function (blob) { return blob.arrayBuffer(); }).then(function (ab) { return JSZip.loadAsync(Buffer.from(ab)); })
      .then(function (z) { return Promise.all([z.file('ppt/slides/slide1.xml').async('string'), z.file('ppt/slides/slide3.xml').async('string')]); });
  }
  function rpr(xml, text) {
    var sp = xml.split('<p:sp>').filter(function (s) { return s.indexOf('<a:t>' + text + '</a:t>') >= 0; })[0] || '';
    var r = (/<a:rPr [^>]*>/.exec(sp) || [''])[0], off = /<a:off x="(\d+)" y="(\d+)"\/><a:ext cx="(\d+)" cy="(\d+)"\/>/.exec(sp);
    var f = (/<a:solidFill><a:srgbClr val="([0-9A-F]{6})"\/>/.exec(sp.slice(sp.indexOf('<a:rPr'))) || [])[1];
    return { sz: (/ sz="(\d+)"/.exec(r) || [])[1], b: (/ b="(\d)"/.exec(r) || [])[1] || '0', cap: (/ cap="(\w+)"/.exec(r) || [])[1] || null, spc: (/ spc="(-?\d+)"/.exec(r) || [])[1] || null,
      farbe: f, schrift: (/<a:latin typeface="([^"]+)"/.exec(sp) || [])[1], titelPh: /<p:ph[^>]*type="(?:title|ctrTitle)"/.test(sp), lage: off ? off.slice(1).map(Number) : null };
  }
  return xmlVon('ls101-praesentation').then(function (t) {
    var t1 = rpr(t[0], 'Titel'), t3 = rpr(t[1], 'Abschnitt'), k3 = rpr(t[1], 'Teil 2');
    gleich('PPTX Vorlage je Layout: Titelfolie (slide1.xml)', [t1.sz, t1.b, t1.cap, t1.farbe, t1.schrift, t1.titelPh], ['4800', '1', null, '5B3A29', 'Century Gothic', true]);
    gleich('PPTX Vorlage je Layout: Abschnittstitel (slide3.xml)', [t3.sz, t3.b, t3.cap, t3.farbe, t3.titelPh], ['6000', '1', 'all', 'F4EEE7', true]);
    gleich('PPTX Vorlage je Layout: Kicker (slide3.xml)', [k3.sz, k3.b, k3.cap, k3.spc, k3.farbe, k3.schrift, k3.titelPh, k3.lage], ['2500', '0', 'all', '280', 'C49A6C', 'Century Gothic', false, [380880, 1676520, 11430000, 330120]]);
    return xmlVon('frei-folie-vortrag');
  }).then(function (t) {
    var t1 = rpr(t[0], 'Titel'), t3 = rpr(t[1], 'Abschnitt');
    gleich('PPTX Vorlage je Layout: anderes Paket Titel wie Folientitel', [t1.sz, t3.sz, t[1].indexOf('Teil 2') < 0], [String(d.vorlagen.folientitel.groesse * 100), String(d.vorlagen.folientitel.groesse * 100), true]);
  }).then(function () {
    console.log(fehler === fehlerVor ? 'Nachtrag Vorlage je Layout: in Ordnung' : 'Nachtrag Vorlage je Layout: FEHLER');
  }, function (e) { fehler++; console.log('FEHLER: Nachtrag Vorlage je Layout bricht ab: ' + (e && e.stack || e)); });
})();
