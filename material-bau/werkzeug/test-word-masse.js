/* test-word-masse.js: Word-Export der Masse von Tabelle, Kasten und Lernpfad-Baustein (block.masse = { b, h } in mm, Opus A 29.11.2026), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-word-masse.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft (ganze Datei mit docx): Tabelle mit masse -> w:tblW = b in Twips, Spalten im Verhältnis, jede Zeile w:trHeight atLeast = h / Zeilen;
   Kasten mit masse -> Breite b, letzte Zeile atLeast; masse.b über der Spaltenbreite wird auf die Spaltenbreite begrenzt, unter 30 mm nicht beachtet;
   Lernpfad-Baustein: Weitergabe von masse an die entstandene Tabelle/den Kasten (LW.docxExport._masseWeiter); ohne masse dieselbe XML wie bisher
   (mit LW_ALT_45=<alte 45-export-word.js> verglichen). NICHT geprüft: Word selbst. */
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
  try { lade('59-kasten.js'); } catch (e) { /* ohne Kasten-Modul: Prüfung unten meldet es */ }
  /* 59-kasten.js liest Text über template.content (querySelectorAll, textContent): kleiner Ersatz nur für diesen Test */
  var ce = k.document.createElement;
  k.document.createElement = function (n) {
    var e = ce(n);
    e.content.querySelectorAll = function () { return []; }; e.content.querySelector = function () { return null; };
    return e;
  };
  return { LW: LW, D: D, W: LW.docxExport.intern };
}



/* ---------- Dokumente ---------- */
function tab(id, extra) {
  return Object.assign({ id: id, typ: 'tabelle', kopfzeilen: 1, spalten: [1, 3], zeilen: [[{ html: 'Kopf A', cs: 1, rs: 1 }, { html: 'Kopf B', cs: 1, rs: 1 }], [{ html: 'a', cs: 1, rs: 1 }, { html: 'b', cs: 1, rs: 1 }], [{ html: 'c', cs: 1, rs: 1 }, { html: 'd', cs: 1, rs: 1 }]] }, extra || {});
}
function kast(id, extra) { return Object.assign({ id: id, typ: 'kasten', art: 'merken', titel: 'Merke', html: 'Text im Kasten' }, extra || {}); }
function dok(L, bloecke) { var d = L.neuesDokument('M', 'dokument'); d.seiten[0].rahmen[0].bloecke = bloecke; return d; }
function teile(U, d) {
  var kopie = U.LW.story && U.LW.story.kopie ? U.LW.story.kopie(d) : d;
  return U.LW.docxExport.erzeuge(kopie).then(function (b) { return b.arrayBuffer(); }).then(function (ab) { return JSZip.loadAsync(Buffer.from(ab)); }).then(function (z) { return z.file('word/document.xml').async('string'); });
}
function tabellen(xml) { return xml.split('<w:tbl>').slice(1).map(function (t) { return t.slice(0, t.indexOf('</w:tbl>')); }); }
function tw(mm) { return Math.round(mm * 1440 / 25.4); }
function normal(x) { return x.replace(/<wp:docPr id="\d+"/g, '<wp:docPr id="0"'); }

var neu = umgebung(path.join(P, 'src/js/45-export-word.js'));
var alt = process.env.LW_ALT_45 ? umgebung(path.resolve(process.env.LW_ALT_45)) : null;
var L = neu.LW;
pruefe('Kasten-Modul geladen (sonst kein Kasten-Export)', !!L.kasten);
var dm = dok(L, [tab('t1', { masse: { b: 100, h: 60 } }), tab('t2', { masse: { b: 500, h: 0 } }), tab('t3', { masse: { b: 20 } }), kast('k1', { masse: { b: 90, h: 50 } }), tab('t4')]);
var spaltenTw = null;
teile(neu, dm).then(function (xml) {
  var T = tabellen(xml);
  gleich('fünf Tabellen (4 Tabellen + 1 Kasten)', T.length, 5);
  var w1 = /<w:tblW w:type="dxa" w:w="(\d+)"\/>|<w:tblW w:w="(\d+)" w:type="dxa"\/>/.exec(T[0]);
  var b1 = w1 ? +(w1[1] || w1[2]) : 0;
  pruefe('Tabelle mit masse.b 100 mm: Breite ' + tw(100) + ' Twips (±3), ist ' + b1, Math.abs(b1 - tw(100)) <= 3);
  var g1 = (T[0].match(/<w:gridCol w:w="(\d+)"\/>/g) || []).map(function (s) { return +/(\d+)/.exec(s)[1]; });
  pruefe('Spalten im Verhältnis 1:3', g1.length === 2 && Math.abs(g1[1] / g1[0] - 3) < 0.02);
  var h1 = (T[0].match(/<w:trHeight [^>]*>/g) || []);
  pruefe('jede der 3 Zeilen hat Mindesthöhe h/3 = 20 mm, atLeast', h1.length === 3 && h1.every(function (s) { return s.indexOf('w:val="' + tw(20) + '"') >= 0 && /w:hRule="atLeast"/.test(s); }));
  var w4 = /<w:tblW [^>]*w:w="(\d+)"/.exec(T[4]), b4 = w4 ? +w4[1] : 0;
  spaltenTw = b4;
  var w2 = /<w:tblW [^>]*w:w="(\d+)"/.exec(T[1]);
  pruefe('masse.b über der Spaltenbreite: begrenzt auf die Spaltenbreite (' + b4 + ')', w2 && Math.abs(+w2[1] - b4) <= 3);
  pruefe('masse.h 0: keine Zeilenhöhe', !/<w:trHeight/.test(T[1]));
  var w3 = /<w:tblW [^>]*w:w="(\d+)"/.exec(T[2]);
  pruefe('masse.b unter 30 mm: nicht beachtet (volle Breite)', w3 && Math.abs(+w3[1] - b4) <= 3);
  pruefe('Tabelle ohne masse: volle Spaltenbreite, keine Zeilenhöhe', b4 > tw(150) && !/<w:trHeight/.test(T[4]));
  var wk = /<w:tblW [^>]*w:w="(\d+)"/.exec(T[3]);
  pruefe('Kasten mit masse.b 90 mm: Breite ' + tw(90), wk && Math.abs(+wk[1] - tw(90)) <= 3);
  var hk = T[3].match(/<w:trHeight [^>]*>/g) || [];
  pruefe('Kasten: eine Zeile mit Mindesthöhe (atLeast), der Rest frei', hk.length === 1 && /w:hRule="atLeast"/.test(hk[0]));
  /* Lernpfad: Weitergabe */
  var MW = L.docxExport._masseWeiter;
  var aus = MW({ typ: 'lp', masse: { b: 80, h: 40 } }, [{ typ: 'absatz' }, { typ: 'tabelle' }]);
  gleich('Lernpfad: eine Tabelle bekommt die Masse ganz', aus[1].masse, { b: 80, h: 40 });
  var aus2 = MW({ typ: 'lp', masse: { b: 80, h: 40 } }, [{ typ: 'kasten' }, { typ: 'tabelle' }]);
  gleich('Lernpfad: mehrere -> alle die Breite, die Höhe nur der letzte', [aus2[0].masse, aus2[1].masse], [{ b: 80 }, { b: 80, h: 40 }]);
  var aus3 = MW({ typ: 'lp' }, [{ typ: 'tabelle' }]);
  pruefe('Lernpfad ohne masse: nichts gesetzt', !aus3[0].masse);
  /* ohne masse wie bisher */
  if (!alt) { console.log('(Vergleich mit alter 45-export-word.js übersprungen: LW_ALT_45 nicht gesetzt)'); return null; }
  var d0 = function (U) { return dok(U.LW, [tab('t1'), kast('k1'), tab('t2')]); };
  return Promise.all([teile(neu, d0(neu)), teile(alt, d0(alt))]).then(function (x) { pruefe('Ohne masse: document.xml gleich wie mit der alten Datei', normal(x[0]) === normal(x[1])); });
}).then(function () {
  console.log((fehler ? fehler + ' Fehler, ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER (Ausnahme): ' + (e && e.stack || e)); process.exit(1); });
