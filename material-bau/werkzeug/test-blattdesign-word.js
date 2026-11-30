/* test-blattdesign-word.js: Word-Export und -Import der Blatt-Designs (Arbeitsblatt-Designs Etappe 2, Opus B), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-blattdesign-word.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft (ganze Datei mit docx): Kennung «LW-BlattDesign» in docProps/custom.xml (E13 b) und ihr Lesen im Import (LW.wordImport._blattKennung);
   Schmuck als Bilder mit dem Namen «Schmuck (Blatt-Design) …» hinter dem Text; Titelmarke als Absatzlinie unten (E14 a); Nummer des Auftrags mit Fläche
   (numbering.xml); Infokasten ohne Kopfzeile (leer: trotzdem eine Zeile), Linien oben/unten (Bauhaus) und zwei Spalten; Seite 1 und Folgeseiten (E7 b).
   Ohne Blatt-Design: dieselbe XML wie die alte 45-export-word.js (mit LW_ALT_45=<Datei> verglichen; sonst übersprungen). NICHT geprüft: Word selbst. */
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
  try { lade('59-kasten-daten.js'); } catch (e) { }
  try { lade('59-kasten.js'); } catch (e) { /* ohne Kasten-Modul: Prüfung unten meldet es */ }
  /* 59-kasten.js liest Text über template.content (querySelectorAll, textContent): kleiner Ersatz nur für diesen Test */
  var ce = k.document.createElement;
  k.document.createElement = function (n) {
    var e = ce(n);
    e.content.querySelectorAll = function () { return []; }; e.content.querySelector = function () { return null; };
    return e;
  };
  ['67b-muster.js', '68d-blattdesigns-daten.js', '44-import-word.js'].forEach(function (f) { try { lade(f); } catch (e) { console.log('(nicht geladen: ' + f + ': ' + e.message + ')'); } });
  return { LW: LW, D: D, W: LW.docxExport.intern };
}




/* ---------- Dokumente ---------- */
function paket(L, id) { return L.blattDesignDaten.filter(function (p) { return p.id === id; })[0]; }
/* Das Anwenden (68e, Opus A) wird hier nur nachgestellt: Felder wie im Vertrag 3, Fassung 3 */
function mitDesign(L, id, bloecke, seiten) {
  var p = paket(L, id), d = L.neuesDokument('B', 'dokument');
  d.blattDesign = { id: id, name: p.name, fassung: p.fassung };
  Object.keys(p.vorlagen).forEach(function (k) { d.vorlagen[k] = JSON.parse(JSON.stringify(p.vorlagen[k])); d.vorlagen[k].ausDesign = id; });
  d.stil = JSON.parse(JSON.stringify(p.stil)); d.farben = JSON.parse(JSON.stringify(p.farben));
  d.objektformate = JSON.parse(JSON.stringify(p.objektformate));
  d.master = { hintergrund: null, elemente: p.schmuck.filter(function (r) { return r.typ !== 'bild'; }).map(function (r) { var k = JSON.parse(JSON.stringify(r)); k.schmuck = id; return k; }) };
  d.seiten[0].rahmen[0].bloecke = bloecke;
  for (var i = 1; i < (seiten || 1); i++) { var s = JSON.parse(JSON.stringify(d.seiten[0])); s.id = 's' + i; s.rahmen.forEach(function (r) { r.id = r.id + '-' + i; r.bloecke = [{ id: 'f' + i, typ: 'absatz', vorlage: 'standard', html: 'Folgeseite' }]; }); d.seiten.push(s); }
  return d;
}
function teile(U, d) {
  return U.LW.docxExport.erzeuge(d).then(function (b) { return b.arrayBuffer(); }).then(function (ab) { return JSZip.loadAsync(Buffer.from(ab)); }).then(function (z) {
    var f = function (n) { return z.file(n) ? z.file(n).async('string') : Promise.resolve(''); };
    return Promise.all([f('word/document.xml'), f('word/styles.xml'), f('word/numbering.xml'), f('docProps/custom.xml')]).then(function (a) { return { doc: a[0], st: a[1], nu: a[2], cu: a[3] }; });
  });
}
function normal(x) { return x.replace(/<wp:docPr id="\\d+"/g, '<wp:docPr id="0"'); }
var neu = umgebung(path.join(P, 'src/js/45-export-word.js'));
var alt = process.env.LW_ALT_45 ? umgebung(path.resolve(process.env.LW_ALT_45)) : null;
var L = neu.LW;
pruefe('Design-Daten geladen (7 Designs in 68d)', L.blattDesignDaten && L.blattDesignDaten.length === 7);
pruefe('Muster-Modul geladen', !!(L.muster && L.muster.musterElemente));
var bl = function () { return [
  { id: 't', typ: 'absatz', vorlage: 'titel', html: 'Titel' },
  { id: 'k', typ: 'kasten', art: 'info', text: '', eintraege: [{ titel: '', text: 'a' }, { titel: '', text: 'b' }, { titel: '', text: 'c' }, { titel: '', text: 'd' }] },
  { id: 'a', typ: 'absatz', vorlage: 'auftrag', html: 'Auftrag' }]; };
var dv = mitDesign(L, 'blatt-vektor', bl(), 2), db = mitDesign(L, 'blatt-bauhaus', bl().concat([{ id: 'k2', typ: 'kasten', art: 'info', text: '', eintraege: [{ titel: '', text: '' }, { titel: '', text: '' }] }]), 1);
teile(neu, dv).then(function (x) {
  pruefe('Kennung in docProps/custom.xml: LW-BlattDesign = blatt-vektor;1', /name="LW-BlattDesign"[^>]*>\s*<vt:lpwstr>blatt-vektor;1<\/vt:lpwstr>/.test(x.cu));
  gleich('Import liest die Kennung', L.wordImport && L.wordImport._blattKennung ? L.wordImport._blattKennung(x.cu) : null, { id: 'blatt-vektor', fassung: 1 });
  var namen = x.doc.match(/<wp:docPr [^>]*name="Schmuck \(Blatt-Design\)[^"]*"/g) || [];
  var v = paket(L, 'blatt-vektor'), erste = v.schmuck.filter(function (r) { return r.typ !== 'bild'; }).length, folge = v.schmuck.filter(function (r) { return r.typ !== 'bild' && r.schmuckSeite !== 'erste'; }).length;
  gleich('Schmuck: Seite 1 alle, Seite 2 ohne «nur erste Seite» (E7 b)', namen.length, erste + folge);
  pruefe('Schmuck hinter dem Text (behindDoc)', (x.doc.match(/behindDoc="1"/g) || []).length >= namen.length);
  pruefe('Titelmarke Vektor als Absatzlinie unten in Amber (E14 a)', /<w:style [^>]*w:styleId="[^"]*"[^>]*>(?:(?!<\/w:style>)[\s\S])*<w:name w:val="(?:Title|Titel)"\/>(?:(?!<\/w:style>)[\s\S])*<w:bottom [^>]*w:color="E8A317"/.test(x.st));
  pruefe('Nummer des Auftrags mit Fläche 0F3D5E (numbering.xml)', /w:fill="0F3D5E"/.test(x.nu));
  pruefe('Infokasten ohne Kopfzeile «Info»', x.doc.indexOf('>Info<') < 0);
  pruefe('Infokasten in zwei Spalten (gridSpan/zwei Zellen)', /<w:gridCol w:w="\d+"\/><w:gridCol w:w="\d+"\/>/.test(x.doc));
  return teile(neu, db);
}).then(function (x) {
  pruefe('Bauhaus: Kennung blatt-bauhaus;1', /<vt:lpwstr>blatt-bauhaus;1<\/vt:lpwstr>/.test(x.cu));
  pruefe('Bauhaus: Infokasten mit Linie oben und unten (161616)', /<w:top w:val="single" w:color="161616" w:sz="15"\/>|<w:top [^>]*w:color="161616"[^>]*w:sz="15"/.test(x.doc) && /<w:bottom [^>]*w:color="161616"[^>]*w:sz="15"|<w:bottom w:val="single" w:color="161616" w:sz="15"/.test(x.doc));
  pruefe('Bauhaus: Titel mit Linie unten (Marke rechts: Linie 161616)', /<w:name w:val="(?:Title|Titel)"\/>(?:(?!<\/w:style>)[\s\S])*<w:bottom [^>]*w:color="161616"/.test(x.st));
  pruefe('Leerer Infokasten: jede Tabelle hat mindestens eine Zeile (Word)', x.doc.split('<w:tbl>').slice(1).every(function (t) { return t.slice(0, t.indexOf('</w:tbl>')).indexOf('<w:tr') >= 0; }));
  pruefe('Bauhaus: Titelschrift Jost benannt', /w:ascii="Jost"/.test(x.st));
  /* ohne Blatt-Design wie bisher */
  /* Goldene Prüfsummen (SHA-256) der alten 45-export-word.js (Stand f7640fc, vor den Blatt-Designs) für dasselbe Dokument ohne Design */
  var GOLD = { doc: 'bd345ea85ee6b76a2c35dee4ad90257bd4ba4f97bffdadbc01c4842e457a8079', st: '101f3f2fa1e731aa9282034b9b5374bf79f4103c2933208e900989a5614cd206', nu: 'd43f91d198b44f2e28dcfd70912cc106e6f60a198ab674baa6905048d3494717', cu: '8ec73cc7ce297e42cc652a1d1884d4ffb18ffa0ba7a6502a36f8da90d1be61a1' }, sha = function (x) { return require('crypto').createHash('sha256').update(x).digest('hex'); };
  var dg = function (U) { var d = U.LW.neuesDokument('M', 'dokument'); d.id = 'gold'; d.titel = 'M'; d.seiten[0].rahmen[0].bloecke = [{ id: 't', typ: 'absatz', vorlage: 'titel', html: 'T' }, { id: 'k', typ: 'kasten', art: 'merken', text: 'x' }, { id: 'a', typ: 'absatz', vorlage: 'standard', html: 'a' }]; return d; };
  var goldWeg = teile(neu, dg(neu)).then(function (g) {
    if (process.env.LW_GOLD_AUSGEBEN) console.log(JSON.stringify({ doc: sha(normal(g.doc)), st: sha(g.st), nu: sha(g.nu), cu: sha(g.cu) }));
    pruefe('Ohne Blatt-Design: document.xml byte-gleich wie vor den Blatt-Designs (Prüfsumme)', sha(normal(g.doc)) === GOLD.doc);
    pruefe('Ohne Blatt-Design: styles.xml byte-gleich (Prüfsumme)', sha(g.st) === GOLD.st);
    pruefe('Ohne Blatt-Design: numbering.xml byte-gleich (Prüfsumme)', sha(g.nu) === GOLD.nu);
    pruefe('Ohne Blatt-Design: custom.xml byte-gleich (Prüfsumme)', sha(g.cu) === GOLD.cu);
  });
  if (!alt) { console.log('(Vergleich mit alter 45-export-word.js übersprungen: LW_ALT_45 nicht gesetzt)'); return goldWeg; }
  var d0 = function (U) { var d = U.LW.neuesDokument('M', 'dokument'); d.seiten[0].rahmen[0].bloecke = [{ id: 't', typ: 'absatz', vorlage: 'titel', html: 'T' }, { id: 'k', typ: 'kasten', art: 'merken', text: 'x' }, { id: 'a', typ: 'absatz', vorlage: 'standard', html: 'a' }]; return d; };
  return goldWeg.then(function () { return Promise.all([teile(neu, d0(neu)), teile(alt, d0(alt))]); }).then(function (x) {
    pruefe('Ohne Blatt-Design: document.xml gleich wie mit der alten Datei', normal(x[0].doc) === normal(x[1].doc));
    pruefe('Ohne Blatt-Design: styles.xml gleich', x[0].st === x[1].st);
    pruefe('Ohne Blatt-Design: numbering.xml gleich', x[0].nu === x[1].nu);
    pruefe('Ohne Blatt-Design: custom.xml gleich', x[0].cu === x[1].cu);
  });
}).then(function () {
  /* Etappe 3 (Opus B): Liquid, Mandala, Neo-Deco, Sunburst */
  function stilMit(st, name, muster) { var m = new RegExp('<w:name w:val="' + name + '"/>((?:(?!</w:style>)[\\s\\S])*)').exec(st); return !!m && muster.test(m[1]); }
  return teile(neu, mitDesign(L, 'blatt-liquid', bl().concat([{ id: 'u', typ: 'absatz', vorlage: 'u1', html: 'Ü' }]), 1)).then(function (x) {
    pruefe('Liquid: Kennung blatt-liquid;1', /<vt:lpwstr>blatt-liquid;1<\/vt:lpwstr>/.test(x.cu));
    pruefe('Liquid: Welle unter Überschrift 1 wird feine Linie 4440B8 (12 Achtelpunkte)', stilMit(x.st, '(?:heading 1|Überschrift 1)', /<w:bottom [^>]*w:color="4440B8"[^>]*|<w:bottom w:val="single"[^>]*w:sz="12"/));
    pruefe('Liquid: Nummer mit Fläche 2346A8 (Ersatz für den Tropfen)', /w:fill="2346A8"/.test(x.nu));
    pruefe('Liquid: Titelschrift Nunito Sans benannt', /w:ascii="Nunito Sans"/.test(x.st));
    gleich('Liquid: Schmuck (4 Blasen) im Word', (x.doc.match(/<wp:docPr [^>]*name="Schmuck \(Blatt-Design\)[^"]*"/g) || []).length, 4);
    return teile(neu, mitDesign(L, 'blatt-neodeco', bl().concat([{ id: 'u', typ: 'absatz', vorlage: 'u1', html: 'Ü' }]), 1));
  }).then(function (x) {
    pruefe('Neo-Deco: Doppellinie rechts neben Überschrift 1 wird doppelte Absatzlinie A77C22', stilMit(x.st, '(?:heading 1|Überschrift 1)', /<w:bottom w:val="double"[^>]*w:color="A77C22"|<w:bottom [^>]*w:val="double"[^>]*/));
    pruefe('Neo-Deco: Titelschrift Cinzel benannt', /w:ascii="Cinzel"/.test(x.st));
    gleich('Neo-Deco: Schmuck (2 Rahmen, 4 Rauten) im Word', (x.doc.match(/<wp:docPr [^>]*name="Schmuck \(Blatt-Design\)[^"]*"/g) || []).length, 6);
    return teile(neu, mitDesign(L, 'blatt-mandala', bl(), 1));
  }).then(function (x) {
    pruefe('Mandala: Titelschrift Belleza benannt', /w:ascii="Belleza"/.test(x.st));
    pruefe('Mandala: Titel ohne Absatzlinie (Rosetten fehlen in Word)', !stilMit(x.st, '(?:Title|Titel)', /<w:bottom /));
    return teile(neu, mitDesign(L, 'blatt-sunburst', bl(), 1));
  }).then(function (x) {
    pruefe('Sunburst: Nummer mit Fläche 14284B', /w:fill="14284B"/.test(x.nu));
    pruefe('Sunburst: Titel mit Linie unten B8860B', stilMit(x.st, '(?:Title|Titel)', /<w:bottom [^>]*w:color="B8860B"/));
  });
}).then(function () {
  console.log((fehler ? fehler + ' Fehler, ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER (Ausnahme): ' + (e && e.stack || e)); process.exit(1); });
