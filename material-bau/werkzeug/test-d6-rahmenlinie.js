/* test-d6-rahmenlinie.js: D6 Stufe 1, Rahmenlinien oben/unten am Absatz (block.rahmenlinie 'o' | 'u' | 'ou'), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-d6-rahmenlinie.js   (braucht neu/lib nach `sh pruefen.sh`)
   Geprüft:
   1. Modell: neuerBlock hat kein Feld (alte Dokumente unverändert); gesetztes Feld überlebt JSON (Speichern/Laden).
   2. Word-Export: <w:pBdr> mit top/bottom single sz=6 space=1 color=auto; Reihenfolge der pPr-Kinder nach Schema (pStyle, keepNext, numPr, pBdr, shd, tabs, spacing, ind, jc);
      oben nur top, unten nur bottom, ohne Feld kein pBdr.
   3. Word-Import: dokumentPlan setzt den Marker «rlo» / «rlu» / «rlou» (nur bei einfacher Linie; doppelte Linie: kein Marker).
   4. PowerPoint: LW.pptx.vorabVerlust meldet den Verlust (Zählung per LW.dossier.jederBlock).
   NICHT geprüft (braucht den Browser): Darstellung (data-rl, CSS), Befehle, Rückgängig, Format übertragen, PDF-Linien. */
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
function anz(s, re) { return (s.match(re) || []).length; }
function bibPfad(n) { var a = path.join(P, 'neu/lib', n), b = path.join(P, 'original/lib', n); return fs.existsSync(a) ? a : b; }
var JSZip = require(bibPfad('jszip.min.js'));
var PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
var SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="red"/></svg>';
var SRC44 = process.env.LW_SRC44 ? path.resolve(process.env.LW_SRC44) : path.join(P, 'src/js/44-import-word.js');
var SRC45 = process.env.LW_SRC45 ? path.resolve(process.env.LW_SRC45) : path.join(P, 'src/js/45-export-word.js');

/* ---------- Export-Umgebung (wie test-word-runde14.js) ---------- */
function umgebung(datei45) {
  var k = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, RegExp: RegExp, String: String, Promise: Promise,
    Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder, Buffer: Buffer, setTimeout: setTimeout, clearTimeout: clearTimeout,
    atob: function (s) { return Buffer.from(s, 'base64').toString('binary'); },
    document: { addEventListener: function () {}, getElementById: function () { return null; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; },
      body: { appendChild: function () {}, classList: { add: function () {} } }, documentElement: { style: {} }, head: { appendChild: function () {} }, createDocumentFragment: function () { return { appendChild: function () {} }; },
      createElement: function () {
        var e = { content: { textContent: '', childNodes: [] }, style: {}, setAttribute: function () {}, appendChild: function () {} };
        Object.defineProperty(e, 'innerHTML', { set: function (h) { e.content.childNodes = h ? [{ nodeType: 3, nodeValue: String(h) }] : []; }, get: function () { return ''; } });
        return e;
      } },
    navigator: {}, addEventListener: function () {}, matchMedia: function () { return { matches: false, addEventListener: function () {} }; } };
  k.window = k; k.self = k; k.globalThis = k; vm.createContext(k);
  function lade(f, voll) { vm.runInContext(fs.readFileSync(voll ? f : path.join(P, 'src', 'js', f), 'utf8'), k, { filename: voll ? path.basename(f) : f }); }
  ['00-kern.js', '06-modell.js', '06b-story.js', '06c-kaskade.js'].forEach(function (f) { lade(f); });
  var LW = k.LW;
  function leerFn() { return function () {}; }
  LW.editor = new Proxy({}, { get: function (o, n) { return n in o ? o[n] : leerFn(); }, set: function (o, n, v) { o[n] = v; return true; } });
  LW.ui = new Proxy({ el: function () { return { appendChild: function () {}, setAttribute: function () {} }; } }, { get: function (o, n) { return n in o ? o[n] : leerFn(); } });
  LW.befehl = leerFn(); LW.funktionEcht = leerFn(); LW.an = leerFn(); LW.dateiname = function (n) { return n; };
  var reihe = JSON.parse(fs.readFileSync(path.join(P, 'src/REIHENFOLGE.json'), 'utf8')).filter(function (x) { return /^js\//.test(x); }).map(function (x) { return x.slice(3); });
  reihe.slice(4, reihe.indexOf('45-export-word.js')).forEach(function (f) { try { lade(f); } catch (e) { /* braucht DOM: für den Export nicht nötig */ } });
  LW.saeubern = function (h) { return h; };
  LW.objekte = { gewaehlteRahmen: function () { return []; }, finde: function () { return null; }, alsPng: function () { return Promise.resolve({ bytes: PNG, mime: 'image/png' }); } };
  lade(bibPfad('docx.iife.js'), true); vm.runInContext('globalThis.docx = docx;', k);
  var D = k.docx, PB = D.Packer.toBuffer.bind(D.Packer);
  function blob(b) { return { type: 'application/octet-stream', arrayBuffer: function () { return Promise.resolve(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); } }; }
  D.Packer.toBlob = function (x) { return PB(x).then(blob); };
  k.JSZip = { loadAsync: function (bl) {
    return bl.arrayBuffer().then(function (ab) { return JSZip.loadAsync(Buffer.from(ab)); }).then(function (z) {
      return { file: function (n, c) { return arguments.length > 1 ? z.file.apply(z, arguments) : z.file(n); }, generateAsync: function () { return z.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }).then(blob); } };
    });
  } };
  lade(datei45, true);
  return { LW: LW, D: D, W: LW.docxExport.intern };
}

var AUFGABEN = [];
function aufgabe(f) { AUFGABEN.push(f); }
var neu = umgebung(SRC45), LW = neu.LW;
function bl(id, t, v) { return { id: id, typ: 'absatz', vorlage: v || 'standard', html: t, liste: null, ausrichtung: null }; }
function medium(typ, daten) { return { id: 'm1', typ: typ, name: 'a', bpx: 10, hpx: 10, b64: Buffer.from(daten).toString('base64'), bytes: function () { return new Uint8Array(Buffer.from(daten)); } }; }
function dokument(L, extra) {
  var d = L.neuesDokument('T', 'dokument'), b = [bl('t0', 'Titel', 'titel')];
  for (var i = 1; i <= 7; i++) b.push(bl('p' + i, 'Absatz ' + i));
  d.seiten[0].rahmen[0].bloecke = b.concat((extra && extra.bloecke) || []);
  ((extra && extra.rahmen) || []).forEach(function (r) { d.seiten[0].rahmen.push(r); });
  return d;
}
function frei(extra) { return Object.assign({ id: 'img1', typ: 'bild', rolle: 'frei', medienId: 'm1', x: 120, y: 150, b: 50, h: 30, alt: 'Ein Bild', dekorativ: false }, extra || {}); }
function docx(U, d) { return U.LW.docxExport.erzeuge(d).then(function (b) { return b.arrayBuffer(); }).then(function (ab) { return Buffer.from(ab); }); }
function datei(buf, name) { return JSZip.loadAsync(buf).then(function (z) { return z.file(name).async('string'); }); }
function stub(U, typ, daten) {
  U.LW.medien = { hole: function () { return Promise.resolve(medium(typ, daten)); } };
  U.LW.objekte = { gewaehlteRahmen: function () { return []; }, finde: function () { return null; },
    alsPng: function (r) { var m = medium(typ, daten); return Promise.resolve({ bytes: m.bytes(), mime: m.typ }); },
    svgZuPng: function () { return Promise.resolve({ bytes: PNG, mime: 'image/png' }); } };
}

/* ---------- 1. Export ---------- */
var EXPORT = null;
aufgabe(function () {
  stub(neu, 'image/png', PNG);
  return docx(neu, dokument(LW, { rahmen: [frei()] })).then(function (buf) {
    EXPORT = buf;
    return datei(buf, 'word/document.xml');
  }).then(function (x) {
    EXPORT_XML = x;
    var ab = x.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
    gleich('1 Export: Trägerabsatz + Titel + 7 Absätze', ab.length, 9);
    pruefe('1 Export: das freie Bild steht als wp:anchor im ersten Absatz, relativ zur Seite', ab[0].indexOf('<wp:anchor') > 0 && anz(x, /<wp:anchor/g) === 1 && /relativeFrom="page"><wp:posOffset>4320000/.test(ab[0]) && /relativeFrom="page"><wp:posOffset>5400000/.test(ab[0]));
    pruefe('1 Export: der Trägerabsatz hat keinen Text', !/<w:t[ >]/.test(ab[0]));
  });
});
var EXPORT_XML = '';

/* ---------- 2. Import: XML-Ersatz für den DOM ---------- */
function miniDom(xml) {
  var ns = [{ xml: 'http://www.w3.org/XML/1998/namespace' }], re = /<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<(\/?)([A-Za-z_][\w.:-]*)((?:\s+[\w.:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g, m, wurzel = null, kell = [];
  function el(qn, attrs, parent) {
    var map = {}, a, ar = /([\w.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, nsm = {};
    while ((a = ar.exec(attrs))) { var v = a[2] !== undefined ? a[2] : a[3]; map[a[1]] = v; if (a[1] === 'xmlns') nsm[''] = v; else if (a[1].indexOf('xmlns:') === 0) nsm[a[1].slice(6)] = v; }
    var pre = qn.indexOf(':') > 0 ? qn.slice(0, qn.indexOf(':')) : '', e = { nodeType: 1, tagName: qn, localName: qn.slice(qn.indexOf(':') + 1), parentNode: parent || null, childNodes: [], children: [], attrs: map, nsDecl: nsm };
    e.namespaceURI = (function () { for (var n = e; n; n = n.parentNode) if (n.nsDecl && pre in n.nsDecl) return n.nsDecl[pre]; return null; })();
    Object.defineProperty(e, 'firstElementChild', { get: function () { return e.children[0] || null; } });
    Object.defineProperty(e, 'nextElementSibling', { get: function () { var s = e.parentNode ? e.parentNode.children : []; return s[s.indexOf(e) + 1] || null; } });
    Object.defineProperty(e, 'textContent', { get: function () { return e.childNodes.map(function (c) { return c.nodeType === 3 ? c.nodeValue : c.textContent; }).join(''); }, set: function (t) { e.childNodes = [{ nodeType: 3, nodeValue: String(t), parentNode: e }]; e.children = []; } });
    e.getAttribute = function (n) { return n in map ? map[n] : null; };
    e.getAttributeNS = function (u, n) { return null; };
    e.setAttributeNS = function (u, n, v) { map[n] = v; };
    e.getElementsByTagNameNS = function (u, ln) { var out = []; (function g(n) { n.children.forEach(function (c) { if (c.localName === ln && c.namespaceURI === u) out.push(c); g(c); }); })(e); return out; };
    e.insertBefore = function (k, ref) { var i = ref ? e.childNodes.indexOf(ref) : e.childNodes.length; if (i < 0) i = e.childNodes.length; e.childNodes.splice(i, 0, k); k.parentNode = e; e.children = e.childNodes.filter(function (c) { return c.nodeType === 1; }); return k; };
    e.appendChild = function (k) { return e.insertBefore(k, null); };
    e.removeChild = function (k) { var i = e.childNodes.indexOf(k); if (i >= 0) { e.childNodes.splice(i, 1); k.parentNode = null; e.children = e.childNodes.filter(function (c) { return c.nodeType === 1; }); } return k; };
    Object.defineProperty(e, 'nextSibling', { get: function () { var s = e.parentNode ? e.parentNode.childNodes : []; return s[s.indexOf(e) + 1] || null; } });
    return e;
  }
  while ((m = re.exec(xml))) {
    if (m[2] !== undefined) {
      if (m[1]) { kell.pop(); continue; }
      var e = el(m[2], m[3] || '', kell[kell.length - 1]);
      if (kell.length) { kell[kell.length - 1].childNodes.push(e); kell[kell.length - 1].children.push(e); } else wurzel = e;
      if (!m[4]) kell.push(e);
    } else if (m[5] !== undefined && kell.length) kell[kell.length - 1].childNodes.push({ nodeType: 3, nodeValue: m[5], parentNode: kell[kell.length - 1] });
  }
  var doc = { documentElement: wurzel, getElementsByTagName: function () { return []; }, getElementsByTagNameNS: function (u, ln) { var out = []; (function g(n) { n.children.forEach(function (c) { if (c.localName === ln && c.namespaceURI === u) out.push(c); g(c); }); })(wurzel); return out; },
    createElementNS: function (u, qn) { var e = el(qn, '', null); e.namespaceURI = u; return e; } };
  return doc;
}
function serial(n) { if (n.nodeType === 3) return n.nodeValue; return '<' + n.tagName + Object.keys(n.attrs).map(function (a) { return ' ' + a + '="' + n.attrs[a] + '"'; }).join('') + '>' + n.childNodes.map(serial).join('') + '</' + n.tagName + '>'; }

var kontext = { console: { log: console.log, warn: function () {}, error: function () {} }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, Promise: Promise, Uint8Array: Uint8Array,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: setTimeout, clearTimeout: clearTimeout,
  DOMParser: function () { this.parseFromString = function (x) { return miniDom(x); }; }, XMLSerializer: function () { this.serializeToString = function (d) { return serial(d.documentElement); }; } };
kontext.window = kontext; vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '06c-kaskade.js', '10d-fluss.js'].forEach(function (f) {
  var p = path.join(P, 'src', 'js', f);
  if (fs.existsSync(p)) try { vm.runInContext(fs.readFileSync(p, 'utf8'), kontext, { filename: f }); } catch (e) { console.log('Laden ' + f + ': ' + e.message); }
});
var IL = kontext.LW;
IL.ui = IL.ui || {}; IL.ui.el = function () { return {}; }; IL.befehl = IL.befehl || function () {}; IL.funktionEcht = IL.funktionEcht || function () {}; IL.ladeSkript = IL.ladeSkript || function () { return Promise.resolve(); };
IL.saeubern = function (h) { return h; };
if (!IL.neuerBildrahmen) IL.neuerBildrahmen = function (medium, x, y, b) {   // wie 13-objekte.js (braucht dort den DOM)
  var v = medium.hpx && medium.bpx ? medium.hpx / medium.bpx : 0.75;
  return { id: IL.neueId('r'), typ: 'bild', platzhalter: null, rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: Math.round(b * v * 100) / 100, medienId: medium.id, alt: '', dekorativ: false };
};
vm.runInContext(fs.readFileSync(SRC44, 'utf8'), kontext, { filename: '44-import-word.js' });
var T = IL.wordImport._t;
pruefe('Import: dokumentPlan ist vorhanden', !!T && typeof T.dokumentPlan === 'function');
if (!T || typeof T.dokumentPlan !== 'function') { console.log('0 von 1 bestanden, 1 Fehler'); process.exit(1); }
var STILE = { nachId: {}, liste: [] };

/* ---------- 1. Modell ---------- */
aufgabe(function () {
  var b = LW.neuerBlock('standard', 'x');
  pruefe('1 neuer Block hat kein Feld rahmenlinie', !('rahmenlinie' in b));
  b.rahmenlinie = 'ou';
  gleich('1 Feld übersteht JSON (Speichern/Laden)', JSON.parse(JSON.stringify(b)).rahmenlinie, 'ou');
  return null;
});

/* ---------- 2. Word-Export ---------- */
var XML = '';
aufgabe(function () {
  stub(neu, 'image/png', PNG);
  var d = dokument(LW, {});
  var bs = d.seiten[0].rahmen[0].bloecke;
  bs[1].rahmenlinie = 'o'; bs[2].rahmenlinie = 'u'; bs[3].rahmenlinie = 'ou'; bs[4].liste = null; bs[4].rahmenlinie = 'ou'; bs[4].ausrichtung = 'mitte'; bs[4].zeilenhoehe = 1.5;
  return docx(neu, d).then(function (buf) { return datei(buf, 'word/document.xml'); }).then(function (x) {
    XML = x;
    var ab = x.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
    function ppr(i) { var m = /<w:pPr>([\s\S]*?)<\/w:pPr>/.exec(ab[i] || ''); return m ? m[1] : ''; }
    gleich('2 acht Absätze', ab.length, 8);
    pruefe('2 Titel ohne Feld: kein pBdr', ppr(0).indexOf('pBdr') < 0);
    pruefe('2 oben: nur top', /^<w:pBdr><w:top (?=[^>]*w:val="single")(?=[^>]*w:sz="6")(?=[^>]*w:space="1")(?=[^>]*w:color="auto")[^>]*\/><\/w:pBdr>/.test((/<w:pBdr>[\s\S]*?<\/w:pBdr>/.exec(ppr(1)) || [''])[0]));
    pruefe('2 unten: nur bottom', /^<w:pBdr><w:bottom (?=[^>]*w:val="single")(?=[^>]*w:sz="6")(?=[^>]*w:space="1")(?=[^>]*w:color="auto")[^>]*\/><\/w:pBdr>/.test((/<w:pBdr>[\s\S]*?<\/w:pBdr>/.exec(ppr(2)) || [''])[0]));
    pruefe('2 beide: top und bottom', /<w:pBdr><w:top [^>]*w:val="single"[^>]*\/><w:bottom [^>]*w:val="single"[^>]*\/><\/w:pBdr>/.test(ppr(3)));
    pruefe('2 Absatz ohne Feld: kein pBdr', ppr(5).indexOf('pBdr') < 0);
    var p4 = ppr(4), reihe = ['<w:pStyle', '<w:pBdr', '<w:spacing', '<w:jc'], pos = reihe.map(function (t) { return p4.indexOf(t); });
    pruefe('2 Schema-Reihenfolge pStyle < pBdr < spacing < jc (' + pos.join(',') + ')', pos.every(function (n) { return n >= 0; }) && pos[0] < pos[1] && pos[1] < pos[2] && pos[2] < pos[3]);
  });
});

/* ---------- 3. Word-Import ---------- */
aufgabe(function () {
  var r = T.dokumentPlan(XML, STILE, { rahmenZeichen: {}, numbering: null, rels: {} });
  var ab = (r && r.xml || '').match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
  pruefe('3 Plan liefert XML mit Markern', ab.length === 8);
  function marker(i) { var m = /([^]*)/.exec(ab[i] || ''); return m ? m[1] : ''; }
  pruefe('3 oben -> rlo', /(^|;)rlo(;|$)/.test(marker(1)));
  pruefe('3 unten -> rlu', /(^|;)rlu(;|$)/.test(marker(2)));
  pruefe('3 beide -> rlou', /(^|;)rlou(;|$)/.test(marker(3)));
  pruefe('3 ohne Linie: kein rl-Marker', !/rl/.test(marker(5)) && !/rl/.test(marker(0)));
  var dopp = XML.replace(/<w:top w:val="single"/g, '<w:top w:val="double"');
  var r2 = T.dokumentPlan(dopp, STILE, { rahmenZeichen: {}, numbering: null, rels: {} });
  var ab2 = (r2 && r2.xml || '').match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
  pruefe('3 doppelte obere Linie wird nicht übernommen (Absatz 1 ohne Marker)', !/rl/.test((/([^]*)/.exec(ab2[1] || '') || ['', ''])[1]));
  return null;
});

/* ---------- 4. PowerPoint-Verlust ---------- */
aufgabe(function () {
  var kn = { dossier: { jederBlock: function (doc, fn) { doc.seiten.forEach(function (s) { s.rahmen.forEach(function (r) { (r.bloecke || []).forEach(function (b) { fn(b); }); }); }); }, zeileLeer: function () { return true; } } };
  var pk = { console: console, LW: Object.assign({ ui: { el: function () { return {}; } }, editor: {}, zustand: {}, befehl: function () {}, funktionEcht: function () {}, rahmenBloecke: function (r) { return r.bloecke || []; }, FARBEN_VORGABE: {}, dateiname: function (n) { return n; } }, kn),
    Promise: Promise, Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder, setTimeout: setTimeout, Buffer: Buffer, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String };
  pk.window = pk; pk.self = pk; pk.globalThis = pk; vm.createContext(pk);
  ['45-export-word.js', '42-export-pptx.js', '40-export-pdf.js'].forEach(function (f) { var dp = path.join(P, 'src/js', f); vm.runInContext(fs.readFileSync(dp, 'utf8'), pk, { filename: dp }); });
  function dok(rl) { return { art: 'dokument', vorlagen: { standard: { ebene: 0 } }, seiten: [{ id: 's1', rahmen: [{ id: 'r1', typ: 'text', bloecke: [{ id: 'b1', typ: 'absatz', vorlage: 'standard', html: 'x', rahmenlinie: rl }, { id: 'b2', typ: 'absatz', vorlage: 'standard', html: 'y', rahmenlinie: rl }] }] }] }; }
  var v = pk.LW.exportVerlust(dok('u'), 'pptx');
  pruefe('4 pptx meldet «2 Rahmenlinien an Absätzen fehlen»: ' + JSON.stringify(v), v.some(function (t) { return t.indexOf('2 Rahmenlinien an Absätzen fehlen') >= 0; }));
  gleich('4 pptx ohne Rahmenlinie: keine Meldung dazu', pk.LW.exportVerlust(dok(undefined), 'pptx').filter(function (t) { return t.indexOf('Rahmenlinie') >= 0; }), []);
  return null;
});

AUFGABEN.reduce(function (pr, f) { return pr.then(f); }, Promise.resolve()).then(function () {
  console.log(ok + ' Prüfungen bestanden, ' + fehler + ' Fehler');
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER (Ausnahme):', e && e.stack || e); console.log(ok + ' Prüfungen bestanden, ' + (fehler + 1) + ' Fehler'); process.exit(1); });
