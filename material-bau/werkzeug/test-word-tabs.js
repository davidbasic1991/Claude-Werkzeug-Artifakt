/* test-word-tabs.js: Tabstopps in Word-Export (45-export-word.js) und Word-Import (44-import-word.js), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-word-tabs.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft: Export (ganze Datei mit docx): Tab-Span -> <w:tab/>, Absatz-Tabs (w:tabs, Art, Füllung, Position in Twips), Vorlagen-Tabs in styles.xml (mit «löschen» für
   Stellen der Elternvorlage), defaultTabStop nur mit doc.standardTab; ohne Tabs dieselbe XML wie vorher (keine w:tabs, kein defaultTabStop).
   Import (dokumentPlan, stileLesen, absatzHtml mit kleinem XML-Ersatz für den Browser-DOM): Rückgelesen werden die Tabs des Exports (pos +-0,05 mm), Tab-Spans im HTML,
   Standardtabstopp (Wert in settings.xml; das Lesen selbst ist im Browserweg), Stil-Tabs mit «basiert auf», w:val="clear".
   NICHT geprüft (Browser): mammoth, blockBauen/teile (Text-Tab in Span), neuAbschluss (block.tabs nur bei Abweichung von der Vorlage), Word selbst. */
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


/* ---------- Dokumente ---------- */
var TABS = [{ pos: 40, art: 'links', fuell: 'keine' }, { pos: 80, art: 'dezimal', fuell: 'punkte' }, { pos: 120, art: 'rechts', fuell: 'linie' }, { pos: 150, art: 'mitte', fuell: 'striche' }, { pos: 160, art: 'linie', fuell: 'keine' }];
var TAB = '<span data-tab="1">\t</span>';
function absatzB(id, html, extra) { return Object.assign({ id: id, typ: 'absatz', vorlage: 'standard', html: html, liste: null, ausrichtung: null }, extra || {}); }
function mitTabs(L) {
  var d = L.neuesDokument('T', 'dokument');
  d.standardTab = 10;
  d.vorlagen.tabvorl = { id: 'tabvorl', name: 'Tabellenzeile', art: 'absatz', basis: 'standard', fest: false, tabs: [{ pos: 30, art: 'links', fuell: 'keine' }, { pos: 60, art: 'rechts', fuell: 'punkte' }] };
  d.vorlagen.tabkind = { id: 'tabkind', name: 'Tabellenkind', art: 'absatz', basis: 'tabvorl', fest: false, tabs: [{ pos: 30, art: 'links', fuell: 'keine' }, { pos: 90, art: 'mitte', fuell: 'keine' }] };
  d.seiten[0].rahmen[0].bloecke = [
    absatzB('b1', 'A' + TAB + 'B' + TAB + 'C', { tabs: JSON.parse(JSON.stringify(TABS)) }),
    absatzB('b2', 'Erbt' + TAB + 'Wert', { vorlage: 'tabvorl' }),
    absatzB('b3', 'Keine' + TAB + 'Wert', { vorlage: 'tabvorl', tabs: [] }),
    absatzB('b4', 'Kind', { vorlage: 'tabkind' }),
    absatzB('b5', 'Mit <b>fett</b>' + TAB + 'Ende')
  ];
  return d;
}
function ohneTabs(L) { var d = L.neuesDokument('T', 'dokument'); d.seiten[0].rahmen[0].bloecke = [absatzB('b1', 'Eins zwei'), absatzB('b2', 'Drei')]; return d; }
function teile(U, d) {
  var kopie = U.LW.story && U.LW.story.kopie ? U.LW.story.kopie(d) : d;
  return U.LW.docxExport.erzeuge(kopie).then(function (b) { return b.arrayBuffer(); }).then(function (ab) { return JSZip.loadAsync(Buffer.from(ab)); }).then(function (z) {
    return Promise.all(['word/document.xml', 'word/styles.xml', 'word/settings.xml'].map(function (n) { return z.file(n).async('string'); }));
  }).then(function (t) { return { doc: t[0], stile: t[1], settings: t[2] }; });
}
function normal(x) { return x.replace(/<wp:docPr id="\d+"/g, '<wp:docPr id="0"'); }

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
if (!T || !T.tabsKette || !T.absatzHtml) { console.log('FEHLER: Import-Funktionen fehlen'); process.exit(1); }
function absaetzeVon(xml) { var dom = miniDom(xml), body = dom.documentElement.children[0]; return body.children.filter(function (e) { return e.localName === 'p'; }); }
function nahe(a, b) { return a.length === b.length && a.every(function (t, i) { return Math.abs(t.pos - b[i].pos) <= 0.05 && t.art === b[i].art && t.fuell === b[i].fuell; }); }

/* ---------- Ablauf ---------- */
var neu = umgebung(path.join(P, 'src/js/45-export-word.js'));
var alt = process.env.LW_ALT_45 ? umgebung(path.resolve(process.env.LW_ALT_45)) : null;
pruefe('Export: tabStopsAus-Pfad vorhanden (D.Tab, TabStopType.BAR)', typeof neu.D.Tab === 'function' && neu.D.TabStopType.BAR === 'bar');

teile(neu, mitTabs(neu.LW)).then(function (x) {
  // --- Export ---
  var ab = x.doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
  pruefe('Export: Absätze da', ab.length >= 5);
  gleich('Export: Absatz 1 hat zwei <w:tab/>-Läufe', anz(ab[0], /<w:tab\/>/g), 2);
  pruefe('Export: kein TAB-Zeichen im w:t', !/<w:t[^>]*>[^<]*\t/.test(x.doc));
  var t1 = (ab[0].match(/<w:tabs>[\s\S]*?<\/w:tabs>/) || [''])[0];
  gleich('Export: Absatz 1 fünf Tabstopps', anz(t1, /<w:tab /g), 5);
  pruefe('Export: Art und Füllung (links, dezimal+dot, rechts+underscore, center+hyphen, bar ohne leader)',
    /w:val="left"[^>]*w:pos="2268"/.test(t1) && /w:val="decimal"[^>]*w:leader="dot"[^>]*w:pos="4535"|w:val="decimal"[^>]*w:pos="4535"[^>]*w:leader="dot"|w:leader="dot"[^>]*w:val="decimal"/.test(t1)
    && /w:val="right"/.test(t1) && /w:leader="underscore"/.test(t1) && /w:val="center"/.test(t1) && /w:leader="hyphen"/.test(t1) && /w:val="bar"/.test(t1));
  pruefe('Export: bar ohne leader', !/w:val="bar"[^>]*w:leader|w:leader="[a-z]+"[^>]*w:val="bar"/.test(t1));
  pruefe('Export: Absatz 2 (erbt) schreibt keine eigenen Tabs', ab[1].indexOf('<w:tabs>') < 0);
  pruefe('Export: Absatz 3 (tabs []) löscht die zwei Tabs der Vorlage', anz(ab[2], /w:val="clear"/g) === 2);
  pruefe('Export: Absatz 5 (nur Span) keine Tabs, ein <w:tab/>', ab[4].indexOf('<w:tabs>') < 0 && anz(ab[4], /<w:tab\/>/g) === 1);
  pruefe('Export: styles: Vorlage mit zwei Tabs, Kind löscht die Stelle 60 mm der Eltern', anz(x.stile, /<w:tabs>/g) === 2 && anz(x.stile, /w:val="clear"/g) === 1);
  pruefe('Export: settings: defaultTabStop 567 (10 mm)', /<w:defaultTabStop w:val="567"\/>/.test(x.settings));
  // --- Import (Plan, Stile, Text) ---
  var st = T.stileLesen(x.stile), zu = T.stileZuordnen(st);
  var d = IL.neuesDokument('R', 'dokument'), benutzt = { tabvorl: 1, tabkind: 1 };
  zu.liste.forEach(function (s) { if (s.eigen) benutzt[s.ziel] = 1; });
  T.vorlagenBauen(d, zu, benutzt, {});
  var vNamen = Object.keys(d.vorlagen).filter(function (k) { return d.vorlagen[k].name === 'Tabellenzeile' || d.vorlagen[k].name === 'Tabellenkind'; });
  gleich('Import: zwei eigene Vorlagen angelegt', vNamen.length, 2);
  var vo = d.vorlagen[vNamen.filter(function (k) { return d.vorlagen[k].name === 'Tabellenzeile'; })[0]], vk = d.vorlagen[vNamen.filter(function (k) { return d.vorlagen[k].name === 'Tabellenkind'; })[0]];
  pruefe('Import: Vorlagen-Tabs der Elternvorlage', nahe(vo.tabs || [], [{ pos: 30, art: 'links', fuell: 'keine' }, { pos: 60, art: 'rechts', fuell: 'punkte' }]));
  pruefe('Import: Vorlagen-Tabs des Kindes (60 mm gelöscht, 90 mm mitte)', nahe(vk.tabs || [], [{ pos: 30, art: 'links', fuell: 'keine' }, { pos: 90, art: 'mitte', fuell: 'keine' }]));
  var info = { rahmenZeichen: {}, numbering: null };
  var plan = T.dokumentPlan(x.doc, zu, info);
  pruefe('Import: Plan hat Tabs (Absatz 1 und 3, sonst Vorlage/ohne)', plan && plan.tabs && plan.tabs.length === 2);
  pruefe('Import: Absatz 1 gleiche Tabs (pos +-0,05 mm)', nahe(plan.tabs[0], TABS));
  gleich('Import: Absatz 3 (alle Tabs der Vorlage gelöscht) = leer', plan.tabs[1], []);
  pruefe('Import: Marker «tb0» und «tb1» im XML', /tb0/.test(plan.xml) && /tb1/.test(plan.xml) && !/tb2/.test(plan.xml));
  var pe = absaetzeVon(x.doc), h1 = T.absatzHtml(pe[0], zu, {}), h5 = T.absatzHtml(pe[4], zu, {});
  gleich('Import: Absatz 1 zwei Tab-Spans im HTML', anz(h1, /<span data-tab="1">\t<\/span>/g), 2);
  pruefe('Import: Absatz 5 ein Tab-Span, fett erhalten', anz(h5, /data-tab/g) === 1 && h5.indexOf('<b>') >= 0);
  // --- block.tabs wie im Abschluss: nur bei Abweichung ---
  var blockS = { id: 'x', typ: 'absatz', vorlage: 'standard', html: '' };
  pruefe('Abschluss-Regel: Absatz ohne Vorlagen-Tabs mit direkten Tabs -> gesetzt', JSON.stringify(plan.tabs[0]) !== JSON.stringify(IL.absatzTabs(d, blockS)));
  var blockV = { id: 'y', typ: 'absatz', vorlage: vNamen.filter(function (k) { return d.vorlagen[k].name === 'Tabellenzeile'; })[0], html: '' };
  pruefe('Abschluss-Regel: gleiche Tabs wie die Vorlage -> nicht gesetzt', JSON.stringify(vo.tabs) === JSON.stringify(IL.absatzTabs(d, blockV)));
  // w:val="clear" und Unbekanntes
  var cl = T.tabsLesen(miniDom('<w:tabs xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:tab w:val="clear" w:pos="1134"/><w:tab w:val="num" w:pos="567"/><w:tab w:val="left" w:leader="middleDot" w:pos="1134"/><w:tab w:val="right" w:leader="heavy" w:pos="2268"/></w:tabs>').documentElement);
  gleich('Import: clear gemerkt, num übersprungen, Leader middleDot/heavy', cl, { set: [{ pos: 20, art: 'links', fuell: 'punkte' }, { pos: 40.01, art: 'rechts', fuell: 'linie' }], clear: [20] });   // 2268 Twips = 40,005 mm, gerundet auf 0,01
  // --- Dokument ohne Tabs ---
  return teile(neu, ohneTabs(neu.LW)).then(function (n) {
    pruefe('Ohne Tabs: keine w:tabs, kein w:tab, defaultTabStop wie die Bibliothek ihn immer schreibt (720)', !/<w:tabs>|<w:tab\/>/.test(n.doc + n.stile) && /<w:defaultTabStop w:val="720"\/>/.test(n.settings));
    if (!alt) { console.log('(Vergleich mit alter 45-export-word.js übersprungen: LW_ALT_45 nicht gesetzt)'); return null; }
    return teile(alt, ohneTabs(alt.LW)).then(function (a) {
      pruefe('Ohne Tabs: document.xml gleich wie mit der alten Datei', normal(a.doc) === normal(n.doc));
      pruefe('Ohne Tabs: styles.xml gleich', a.stile === n.stile);
      pruefe('Ohne Tabs: settings.xml gleich', a.settings === n.settings);
    });
  });
}).then(function () {
  console.log((fehler ? fehler + ' Fehler, ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
  process.exit(fehler ? 1 : 0);
}, function (e) { console.log('FEHLER (Ausnahme): ' + (e && e.stack || e)); process.exit(1); });
