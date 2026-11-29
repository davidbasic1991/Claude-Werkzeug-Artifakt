/* test-word-kfabstand.js: Abstand der Kopf-/Fusszeile vom Seitenrand (doc.kopffuss.abstand) in Export und Import, ohne Browser.
   Aufruf: node material-bau/werkzeug/test-word-kfabstand.js   (aus dem Ordner des Lernwerkzeugs)
   Rundreise: Export (45-export-word.js, ganze Datei) -> document.xml -> dokumentPlan (44-import-word.js) -> kfAbstandUebernehmen.
   NICHT geprüft (Browser): untersuche/neuAbschluss als Ganzes (mammoth, JSZip im Browser), Word selbst. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
function anz(s, re) { return (s.match(re) || []).length; }
function bibPfad(n) { var a = path.join(P, 'neu/lib', n), b = path.join(P, 'original/lib', n); return fs.existsSync(a) ? a : b; }
var JSZip = require(bibPfad('jszip.min.js'));
var PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

/* Kleiner HTML-Baum für document.createElement('template').innerHTML (nur Tags ohne Verschachtelungsfehler, Attribute in "…") */
function htmlBaum(h) {
  var re = /<(\/?)([a-z][a-z0-9]*)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/gi, m, wurzel = { childNodes: [] }, kell = [wurzel];
  while ((m = re.exec(String(h || '')))) {
    var top = kell[kell.length - 1];
    if (m[2] !== undefined) {
      if (m[1]) { if (kell.length > 1) kell.pop(); continue; }
      var map = {}, a, ar = /([\w-]+)(?:="([^"]*)")?/g, el;
      while ((a = ar.exec(m[3] || ''))) map[a[1]] = a[2] === undefined ? '' : a[2];
      el = { nodeType: 1, nodeName: m[2].toUpperCase(), childNodes: [], style: {}, attributes: Object.keys(map).map(function (k) { return { name: k, value: map[k] }; }),
        getAttribute: function (n) { return n in map ? map[n] : null; }, hasAttribute: function (n) { return n in map; } };
      top.childNodes.push(el);
      if (!m[4] && !/^(br)$/i.test(m[2])) kell.push(el);
    } else top.childNodes.push({ nodeType: 3, nodeValue: m[5] });
  }
  return wurzel.childNodes;
}

function umgebung(datei45) {
  var k = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, RegExp: RegExp, String: String, Promise: Promise,
    Map: Map, Uint8Array: Uint8Array, ArrayBuffer: ArrayBuffer, DataView: DataView, TextEncoder: TextEncoder, TextDecoder: TextDecoder, Buffer: Buffer, setTimeout: setTimeout, clearTimeout: clearTimeout,
    atob: function (s) { return Buffer.from(s, 'base64').toString('binary'); },
    document: { addEventListener: function () {}, getElementById: function () { return null; }, querySelector: function () { return null; }, querySelectorAll: function () { return []; },
      body: { appendChild: function () {}, classList: { add: function () {} } }, documentElement: { style: {} }, head: { appendChild: function () {} }, createDocumentFragment: function () { return { appendChild: function () {} }; },
      createElement: function () {
        var e = { content: { textContent: '', childNodes: [] }, style: {}, setAttribute: function () {}, appendChild: function () {} };
        Object.defineProperty(e, 'innerHTML', { set: function (h) { e.content.childNodes = htmlBaum(h); }, get: function () { return ''; } });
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


function teile(U, d) {
  var kopie = U.LW.story && U.LW.story.kopie ? U.LW.story.kopie(d) : d;
  return U.LW.docxExport.erzeuge(kopie).then(function (b) { return b.arrayBuffer(); }).then(function (ab) { return JSZip.loadAsync(Buffer.from(ab)); }).then(function (z) {
    var namen = Object.keys(z.files);
    return Promise.all([z.file('word/document.xml').async('string'), z.file('word/styles.xml').async('string')]).then(function (t) {
      var x = t[0];
      return { doc: x, stile: t[1], kopf: namen.some(function (n) { return /^word\/header\d*\.xml$/.test(n); }), fuss: namen.some(function (n) { return /^word\/footer\d*\.xml$/.test(n); }) };
    });
  });
}
function normal(x){return x;}
/* ---------- Import-Umgebung ---------- */
var kontext = { console: { log: console.log, warn: function () {}, error: function () {} }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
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
vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '44-import-word.js'), 'utf8'), kontext, { filename: '44-import-word.js' });
var T = IL.wordImport._t;
if (!T || !T.dokumentPlan || !T.kfAbstandUebernehmen) { console.log('FEHLER: Import-Funktionen fehlen'); process.exit(1); }
function absaetzeVonX(xml) { var dom = miniDom(xml), body = dom.documentElement.children[0]; return body.children.filter(function (e) { return e.localName === 'p'; }); }
function nahe(a, b) { return a.length === b.length && a.every(function (t, i) { return Math.abs(t.pos - b[i].pos) <= 0.05 && t.art === b[i].art && t.fuell === b[i].fuell; }); }

/* ---------- Dokumente ---------- */
function absatzB(id, html) { return { id: id, typ: 'absatz', vorlage: 'standard', html: html, liste: null, ausrichtung: null }; }
function dok(L, mitKf, abstand) {
  var d = L.neuesDokument('T', 'dokument');
  d.seiten[0].rahmen[0].bloecke = [absatzB('b1', 'Eins zwei'), absatzB('b2', 'Drei')];
  if (mitKf) { d.kopfzeile = { links: 'Kopf', mitte: '', rechts: '', ersteAnders: false }; d.fusszeile = { links: 'Fuss', mitte: '', rechts: '', ersteAnders: false }; }
  if (abstand) d.kopffuss = { zahlformat: 'x', abstand: abstand };
  return d;
}
function rundreise(U, d) {
  return teile(U, d).then(function (x) {
    var plan = T.dokumentPlan(x.doc, T.stileZuordnen(T.stileLesen(x.stile)), { rahmenZeichen: {}, numbering: null });
    var neuD = IL.neuesDokument('R', 'dokument'), s0 = plan && plan.abschnitte[0];
    neuD.raender = JSON.parse(JSON.stringify(d.raender));
    if (x.kopf || x.fuss) neuD.kopffuss = { zahlformat: 'x' };
    T.kfAbstandUebernehmen(neuD, s0, { kopfzeile: x.kopf ? { links: 'Kopf' } : null, fusszeile: x.fuss ? { links: 'Fuss' } : null });
    return { d: neuD, s0: s0, x: x };
  });
}
function nahe1(a, b) { return typeof a === 'number' && Math.abs(a - b) <= 0.1; }

var neu = umgebung(path.join(P, 'src/js/45-export-word.js'));
rundreise(neu, dok(neu.LW, true, { kopf: 8, fuss: 7 })).then(function (r) {
  pruefe('(1) Export schreibt Kopf- und Fusszeile', r.x.kopf && r.x.fuss);
  var a = r.d.kopffuss && r.d.kopffuss.abstand;
  pruefe('(1) abstand gesetzt', !!a);
  pruefe('(1) kopf 8 mm (+-0,1)', !!a && nahe1(a.kopf, 8));
  pruefe('(1) fuss 7 mm (+-0,1)', !!a && nahe1(a.fuss, 7));
  gleich('(1) vorhandenes kopffuss bleibt (zahlformat)', r.d.kopffuss.zahlformat, 'x');
  return rundreise(neu, dok(neu.LW, true, null));
}).then(function (r) {
  pruefe('(2) ohne abstand: Kopf/Fuss da', r.x.kopf && r.x.fuss);
  pruefe('(2) ohne abstand: nach Rundreise kein abstand', !(r.d.kopffuss && r.d.kopffuss.abstand));
  return rundreise(neu, dok(neu.LW, false, null));
}).then(function (r) {
  pruefe('(3) ohne Kopf/Fuss: keine Zeilen im Export', !r.x.kopf && !r.x.fuss);
  pruefe('(3) ohne Kopf/Fuss: kein abstand', !(r.d.kopffuss && r.d.kopffuss.abstand));
  // Grenzen am Import-Baustein: ohne importierte Zeile, ausserhalb 3-60, innerhalb 0,5 mm der alten Lage
  var d = IL.neuesDokument('G', 'dokument'); d.raender = { o: 25, r: 20, u: 25, l: 20 };
  T.kfAbstandUebernehmen(d, { kopfAbst: 8, fussAbst: 8 }, { kopfzeile: null, fusszeile: null });
  pruefe('Grenze: ohne importierte Zeile nichts', !d.kopffuss);
  T.kfAbstandUebernehmen(d, { kopfAbst: 61, fussAbst: 2 }, { kopfzeile: {}, fusszeile: {} });
  pruefe('Grenze: ausserhalb 3-60 mm nichts', !d.kopffuss);
  T.kfAbstandUebernehmen(d, { kopfAbst: 16.3, fussAbst: 16 }, { kopfzeile: {}, fusszeile: {} });
  pruefe('Grenze: alte Lage (+-0,5 mm) nichts', !d.kopffuss);
  T.kfAbstandUebernehmen(d, { kopfAbst: 10, fussAbst: 12 }, { kopfzeile: {}, fusszeile: null });
  gleich('Grenze: nur Kopf gesetzt, wenn nur Kopfzeile da', d.kopffuss && d.kopffuss.abstand, { kopf: 10 });
}).then(function () {
  console.log((fehler ? fehler + ' Fehler, ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER (Ausnahme): ' + (e && e.stack || e)); process.exit(1); });
