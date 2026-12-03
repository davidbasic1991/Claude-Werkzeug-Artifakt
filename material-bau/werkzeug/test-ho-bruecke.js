/* test-ho-bruecke.js: LW.hoBruecke (src/js/35c-ho-bruecke.js), BAUPLAN Task 2.1, reine Logik mit Attrappen, ohne Browser.
   Geprüft: Einsetzen als erstes im <head> (auch ohne <head>, mit Kommentar, BOM, Doctype, Attribut mit «>»), das Skript ist gültig und ohne
   «</script», keine CSP-Meta (D11), Nonce geprüft, fremde Botschaft ohne Port verworfen, nur der erste Port zählt, Prüfung jeder Botschaft (K3:
   q ganzzahlig im Bereich, tag, Längen, höchstens 50/s), Unterschied je Textknoten (diff) bei Tippen, Löschen über Knotengrenzen, Einfügen an
   Grenzen. Das Verhalten im Rahmen selbst (Kompatibilitätsblock, Klicks, contenteditable) prüft der Browser.
   Aufruf: node material-bau/werkzeug/test-ho-bruecke.js  (Exit 1 bei Fehler) */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(n, b) { if (b) ok++; else { fehler++; console.log('FEHLER: ' + n); } }
function gleich(n, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(n + (x === y ? '' : '\n ist:  ' + x + '\n soll: ' + y), x === y); }

var hoerer = [], jetzt = 1000;
var ctx = { console: console, Date: { now: function () { return jetzt; } }, Math: Math, JSON: JSON };
ctx.window = ctx;
ctx.addEventListener = function (t, f) { if (t === 'message') hoerer.push(f); };
ctx.removeEventListener = function (t, f) { hoerer = hoerer.filter(function (x) { return x !== f; }); };
ctx.LW = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '35c-ho-bruecke.js'), 'utf8'), ctx, { filename: '35c-ho-bruecke.js' });
var B = ctx.LW.hoBruecke;
pruefe('Schnittstelle', !!(B && B.einsetzen && B.skript && B.verbinde && B.pruefe && B.diff && B.stelle));

/* ---------- A: Einsetzen ---------- */
var cfg = { nonce: 'n0nce123abc', praefix: 'ab12' };
function vorKopf(h) { var x = B.einsetzen(h, cfg); return x; }
var h1 = '<!DOCTYPE html>\n<html lang="de"><head><meta charset="utf-8"><title>x</title></head><body><p>a</p></body></html>';
var e1 = vorKopf(h1);
var sAt = e1.indexOf('<script>');
gleich('A1 Skript steht direkt nach <head>', e1.slice(sAt - 6, sAt), '<head>');
pruefe('A1 sonst nichts verändert', e1.slice(0, sAt) + e1.slice(e1.indexOf('</script>') + 9) === h1);
pruefe('A1 keine CSP-Meta (D11)', !/Content-Security-Policy/i.test(e1));
pruefe('A1 Nonce im Skript', e1.indexOf('n0nce123abc') > 0);
var skriptText = e1.slice(sAt + 8, e1.indexOf('</script>'));
pruefe('A2 Skript ist gültiges JS', (function () { try { new vm.Script(skriptText); return true; } catch (e) { console.log(e.message); return false; } })());
pruefe('A2 kein «</script» und kein «<!--» im Skript', !/<\/script|<!--/i.test(skriptText));
pruefe('A2 nur ein Skript eingesetzt', e1.split('<script>').length === 2);

var h2 = '﻿<!-- <head> im Kommentar --><!doctype html><html data-x="a>b"><HEAD data-y=\'>\'><title>t</title></HEAD><body></body></html>';
var e2 = vorKopf(h2), s2 = e2.indexOf('<script>');
gleich('A3 nach <HEAD …> mit «>» im Attribut, nicht im Kommentar', e2.slice(s2 - 17, s2), "<HEAD data-y='>'>");
var h3 = '<!DOCTYPE html><title>ohne head</title><p>x</p>';
var e3 = vorKopf(h3);
gleich('A4 ohne <head>/<html>: nach dem Doctype', e3.indexOf('<script>'), '<!DOCTYPE html>'.length);
var h4 = '<html>\n  <body><p>x</p></body></html>';
var e4 = vorKopf(h4);
gleich('A5 ohne <head> mit <html>: direkt nach <html>', e4.indexOf('<script>'), '<html>'.length);
var h5 = '<html><head\n><title>t</title>';
gleich('A6 Zeilenumbruch im Tag', B.stelle(h5), '<html><head\n>'.length);
gleich('A7 leere Datei', B.stelle(''), 0);
pruefe('A8 falsche Nonce wird abgelehnt', (function () { try { B.einsetzen(h1, { nonce: 'a"b', praefix: 'ab' }); return false; } catch (e) { return true; } })());
pruefe('A8 falsches Präfix wird abgelehnt', (function () { try { B.einsetzen(h1, { nonce: 'abcdefgh', praefix: 'A-b' }); return false; } catch (e) { return true; } })());
var e9 = B.einsetzen(h1, { nonce: 'abcdefgh12', praefix: 'p1', farbe: '230,211,181', rolle: 120 });
pruefe('A9 Rollposition und Farbe gehen mit', /"rolle":120/.test(e9) && /230,211,181/.test(e9));
pruefe('A9 Farbe mit Fremdzeichen wird nicht übernommen', !/evil/.test(B.einsetzen(h1, { nonce: 'abcdefgh12', praefix: 'p1', farbe: '1,2,3);evil(' })));

/* ---------- B: Kanal (K3) ---------- */
function portAttrappe() { var p = { gesendet: [], onmessage: null, geschlossen: false }; p.postMessage = function (m) { p.gesendet.push(m); }; p.close = function () { p.geschlossen = true; }; p.start = function () {}; return p; }
var rahmenFenster = { name: 'rahmen' }, frame = { contentWindow: rahmenFenster };
var erhalten = [], verworfen = [];
var k = B.verbinde(frame, { nonce: 'n0nce123abc', anzahl: 10, auf: function (m) { erhalten.push(m); }, verworfen: function (g) { verworfen.push(g); } });
function schicke(data, source, ports) { hoerer.slice().forEach(function (f) { f({ data: data, source: source, ports: ports || [] }); }); }
schicke({ lw: 'ho', art: 'wahl', q: 1 }, rahmenFenster, []);
gleich('B1 Botschaft über window ohne Port wird verworfen', erhalten.length, 0);
var falsch = portAttrappe();
schicke({ lw: 'ho', art: 'port', nonce: 'falsch' }, rahmenFenster, [falsch]);
pruefe('B2 Port mit falscher Nonce wird nicht genommen', !k.verbunden());
var fremd = portAttrappe();
schicke({ lw: 'ho', art: 'port', nonce: 'n0nce123abc' }, { name: 'anderes' }, [fremd]);
pruefe('B3 Port aus fremdem Fenster wird nicht genommen', !k.verbunden());
var echt = portAttrappe();
schicke({ lw: 'ho', art: 'port', nonce: 'n0nce123abc' }, rahmenFenster, [echt]);
pruefe('B4 richtiger Port wird genommen', k.verbunden() && typeof echt.onmessage === 'function');
var zweiter = portAttrappe();
schicke({ lw: 'ho', art: 'port', nonce: 'n0nce123abc' }, rahmenFenster, [zweiter]);
pruefe('B5 zweiter Port wird nicht genommen', zweiter.onmessage === null);
gleich('B5 nach dem Port hört das Werkzeug nicht mehr auf window', hoerer.length, 0);
echt.onmessage({ data: { art: 'wahl', q: 3, tag: 'p', kette: [1, 2, 3], text: 'Hallo', anzahl: 1, rechteck: { x: 1, y: 2, b: 3, h: 4 } } });
gleich('B6 gültige Botschaft kommt an', erhalten.length === 1 && erhalten[0].q, 3);
echt.onmessage({ data: { art: 'wahl', q: 11, tag: 'p', kette: [], anzahl: 1 } });
echt.onmessage({ data: { art: 'wahl', q: 2.5, tag: 'p', kette: [], anzahl: 1 } });
echt.onmessage({ data: { art: 'wahl', q: 2, tag: 'P<x', kette: [], anzahl: 1 } });
echt.onmessage({ data: { art: 'unbekannt' } });
echt.onmessage({ data: 'text' });
gleich('B7 q ausserhalb, q nicht ganzzahlig, falscher tag, unbekannte Art, keine Daten: verworfen', erhalten.length, 1);
k.sende({ art: 'markiere', q: 2 });
gleich('B8 senden geht über den Port', echt.gesendet, [{ art: 'markiere', q: 2 }]);
for (var i = 0; i < 60; i++) echt.onmessage({ data: { art: 'rolle', y: i } });
gleich('B9 höchstens 50 Botschaften je Sekunde (alle gezählt, auch ungültige)', erhalten.length, 1 + (50 - 6));
jetzt += 1001;
echt.onmessage({ data: { art: 'rolle', y: 1 } });
gleich('B9 nach einer Sekunde wieder offen', erhalten.length, 1 + (50 - 6) + 1);
k.trenne();
pruefe('B10 trennen schliesst den Port', echt.geschlossen);

/* ---------- C: Prüfung jeder Botschaft ---------- */
function pr(m) { return B.pruefe(m, 20); }
pruefe('C1 text gültig', !!pr({ art: 'text', q: 4, i: 0, vorher: 'a', nachher: 'b' }));
pruefe('C1 text: i negativ', !pr({ art: 'text', q: 4, i: -1, vorher: 'a', nachher: 'b' }));
pruefe('C1 text: vorher fehlt', !pr({ art: 'text', q: 4, i: 0, nachher: 'b' }));
pruefe('C1 text: zu lang', !pr({ art: 'text', q: 4, i: 0, vorher: 'a', nachher: new Array(200002).join('x') }));
gleich('C2 wahl: Text auf 120 gekürzt, Kette nur Zahlen im Bereich', (function () { var m = pr({ art: 'wahl', q: 2, tag: 'h2', text: new Array(300).join('a'), kette: [1, 2, 99, 'x'], anzahl: 2, rechteck: { x: 1, y: 2, b: 3, h: 4 } }); return [m.text.length, m.kette, m.anzahl]; })(), [120, [1, 2], 2]);
pruefe('C2 wahl ohne Element (q 0) ist erlaubt (Klick ins Leere)', !!pr({ art: 'wahl', q: 0, kette: [] }));
gleich('C3 taste nur z, y, s, p', [!!pr({ art: 'taste', taste: 'z', shift: true }), !!pr({ art: 'taste', taste: 'q' })], [true, false]);
gleich('C4 treffer: nur Zahlen', pr({ art: 'treffer', q: 3, nrn: [1, 'a', 4.5, 7] }).nrn, [1, 7]);
pruefe('C5 messung: Seiten-Liste nötig', !pr({ art: 'messung' }) && !!pr({ art: 'messung', seiten: [] }));
pruefe('C6 Werte sind Kopien (kein Durchgriff auf Rahmen-Objekte)', (function () { var o = { art: 'link', href: 'http://x' }; var m = pr(o); return m !== o && m.href === 'http://x'; })());
pruefe('C7 link: href gekürzt', pr({ art: 'link', href: new Array(1000).join('h') }).href.length <= 300);
pruefe('C8 abgelehnt mit bekanntem Grund', !!pr({ art: 'abgelehnt', q: 3, grund: 'kopie' }) && !pr({ art: 'abgelehnt', q: 3, grund: '<b>' }));

/* ---------- D: Unterschied je Textknoten (K1) ---------- */
function d(base, cur) { return JSON.parse(JSON.stringify(B.diff(base, cur))); }
gleich('D1 gleich: nichts', d(['ab', 'cd'], 'abcd'), []);
gleich('D2 Tippen in Knoten 0', d(['Hallo ', 'Welt'], 'Hallo du Welt'), [{ i: 0, vorher: 'Hallo ', nachher: 'Hallo du ' }]);
gleich('D3 Tippen am Ende des letzten', d(['Hallo ', 'Welt'], 'Hallo Welt!'), [{ i: 1, vorher: 'Welt', nachher: 'Welt!' }]);
gleich('D4 Tippen am Anfang', d(['Hallo ', 'Welt'], 'XHallo Welt'), [{ i: 0, vorher: 'Hallo ', nachher: 'XHallo ' }]);
gleich('D5 Löschen über Knotengrenze', d(['abc', 'def', 'ghi'], 'abhi'), [{ i: 0, vorher: 'abc', nachher: 'ab' }, { i: 1, vorher: 'def', nachher: '' }, { i: 2, vorher: 'ghi', nachher: 'hi' }]);
gleich('D6 Ersetzen über Grenze', d(['abc', 'def'], 'abXef'), [{ i: 0, vorher: 'abc', nachher: 'abX' }, { i: 1, vorher: 'def', nachher: 'ef' }]);
gleich('D7 alles löschen', d(['abc', 'def'], ''), [{ i: 0, vorher: 'abc', nachher: '' }, { i: 1, vorher: 'def', nachher: '' }]);
gleich('D8 wiederholte Buchstaben (aa → aaa) gehen an den ersten passenden Knoten', d(['a', 'a'], 'aaa'), [{ i: 1, vorher: 'a', nachher: 'aa' }]);
gleich('D9 leere Basis: kein Ziel', d([], 'x'), null);
gleich('D10 Emoji als Ganzes', d(['a😀b'], 'a😀😀b'), [{ i: 0, vorher: 'a😀b', nachher: 'a😀😀b' }]);
gleich('D11 Einfügen an der Grenze geht an den Knoten davor', d(['ab', 'cd'], 'abXcd'), [{ i: 0, vorher: 'ab', nachher: 'abX' }]);
gleich('D12 Einfügen an der Grenze, erster Knoten leer', d(['', 'cd'], 'Xcd'), [{ i: 0, vorher: '', nachher: 'X' }]);

/* ================= E: Befunde aus PRUEFLISTE-CRAFT-1 (Auftrag 2) =================
   Das Skript im Rahmen läuft hier in einer Attrappe von Fenster und Dokument (Node), so wie Chrome es im Rahmen ausführt. */
function knotenBaum() {
  function el(tag, attrs, kinder) {
    var n = { nodeType: 1, localName: tag, attrs: attrs || {}, kinder: [], parentNode: null, isContentEditable: false, style: {} };
    n.getAttribute = function (k) { return k in n.attrs ? n.attrs[k] : null; };
    n.setAttribute = function (k, v) { n.attrs[k] = String(v); if (k === 'contenteditable') n.isContentEditable = v !== 'false'; };
    n.removeAttribute = function (k) { delete n.attrs[k]; if (k === 'contenteditable') n.isContentEditable = false; };
    n.hasAttribute = function (k) { return k in n.attrs; };
    n.appendChild = function (c) { c.parentNode = n; n.kinder.push(c); return c; };
    n.contains = function (x) { while (x) { if (x === n) return true; x = x.parentNode; } return false; };
    n.closest = function (sel) {
      var teile = sel.split(',').map(function (s) { return s.trim(); });
      for (var x = n; x && x.nodeType === 1; x = x.parentNode) if (teile.some(function (s) { return s === x.localName || (s === '[contenteditable]' && 'contenteditable' in x.attrs) || (s === 'a[href]' && x.localName === 'a' && 'href' in x.attrs); })) return x;
      return null;
    };
    n.focus = function () {}; n.getBoundingClientRect = function () { return { left: 0, top: 0, width: 10, height: 10, right: 10, bottom: 10 }; };
    Object.defineProperty(n, 'firstChild', { get: function () { return n.kinder[0] || null; } });
    Object.defineProperty(n, 'nextSibling', { get: function () { var p = n.parentNode; if (!p) return null; var i = p.kinder.indexOf(n); return p.kinder[i + 1] || null; } });
    Object.defineProperty(n, 'textContent', { get: function () { return n.kinder.map(function (k) { return k.nodeType === 3 ? k.data : k.textContent; }).join(''); }, set: function (v) { n.kinder = [txt(String(v))]; n.kinder[0].parentNode = n; } });
    (kinder || []).forEach(function (k) { n.appendChild(k); });
    return n;
  }
  function txt(d) {
    var t = { nodeType: 3, data: d, parentNode: null };
    Object.defineProperty(t, 'nextSibling', { get: function () { var p = t.parentNode; if (!p) return null; var i = p.kinder.indexOf(t); return p.kinder[i + 1] || null; } });
    return t;
  }
  return { el: el, txt: txt };
}
function rahmenLauf(K, aufbau) {
  var gesendet = [], dochoerer = {}, winhoerer = {}, timer = [];
  var ctx = { console: console, Date: Date, Math: Math, JSON: JSON, Object: Object, String: String, Array: Array, Promise: Promise, Error: Error,
    EventTarget: EventTarget, Event: Event, DOMException: DOMException, decodeURIComponent: decodeURIComponent, parseFloat: parseFloat, isFinite: isFinite };
  ctx.setTimeout = function (f, ms) { timer.push(f); return timer.length; };
  ctx.clearTimeout = function () {};
  function MessagePort() { this.onmessage = null; }
  MessagePort.prototype.postMessage = function (m) { gesendet.push(JSON.parse(JSON.stringify(m))); };
  function MessageChannel() { this.port1 = new MessagePort(); this.port2 = new MessagePort(); ctx.__port1 = this.port1; }
  ctx.MessagePort = MessagePort; ctx.MessageChannel = MessageChannel;
  ctx.MutationObserver = function () { this.observe = function () {}; this.disconnect = function () {}; };
  function Document() {}
  Object.defineProperty(Document.prototype, 'cookie', { configurable: true, get: function () { throw new Error('SecurityError: cookie'); }, set: function () { throw new Error('SecurityError: cookie'); } });
  Document.prototype.querySelectorAll = function (sel) { return this._qsa(sel); };
  ctx.Document = Document;
  var B2 = knotenBaum(), D = new Document(), html = B2.el('html');
  D.documentElement = html; D.currentScript = null;
  D.addEventListener = function (t, f) { (dochoerer[t] = dochoerer[t] || []).push(f); };
  D.createRange = function () { return { selectNodeContents: function () {}, collapse: function () {} }; };
  D.createElement = function (tag) { return B2.el(tag); };
  D._qsa = function () { return []; };
  ctx.document = D;
  ctx.window = ctx;
  ctx.parent = { postMessage: function (m, o, ports) { ctx.__port = ports[0]; } };
  ctx.history = {};
  ctx.indexedDB = { open: function () { throw new Error('SecurityError: indexedDB'); } };
  ctx.addEventListener = function (t, f) { (winhoerer[t] = winhoerer[t] || []).push(f); };
  ctx.getSelection = function () { return { removeAllRanges: function () {}, addRange: function () {} }; };
  ctx.getComputedStyle = function () { return { marginBottom: '0' }; };
  ctx.pageXOffset = 0; ctx.pageYOffset = 0;
  if (aufbau) aufbau(D, B2, html);
  vm.createContext(ctx);
  vm.runInContext(B.skript(K), ctx, { filename: 'rahmen-skript.js' });
  var port1 = null;
  return {
    ctx: ctx, D: D, gesendet: gesendet, B: B2, html: html,
    an: function (m) { ctx.__port1.onmessage({ data: m }); },   // Werkzeug -> Rahmen
    doc: function (t, e) { (dochoerer[t] || []).forEach(function (f) { f(e); }); },
    win: function (t, e) { (winhoerer[t] || []).forEach(function (f) { f(e || {}); }); },
    zeit: function () { var l = timer.slice(); timer.length = 0; l.forEach(function (f) { f(); }); },
    art: function (a) { return gesendet.filter(function (m) { return m.art === a; }); }
  };
}
/* Der Rahmen hört auf port1.onmessage; wir holen ihn über den Kanal: das Skript setzt port.onmessage auf port1 (nicht nach aussen gereicht).
   Darum stellen wir MessageChannel so, dass port1 gemerkt wird. */
function mitPort(lauf) { return lauf; }
function taste(r, key, ziel, mods) {
  var e = { isTrusted: true, key: key, metaKey: !!(mods && mods.meta), ctrlKey: false, altKey: false, shiftKey: !!(mods && mods.shift), target: ziel, verhindert: false,
    preventDefault: function () { e.verhindert = true; }, stopPropagation: function () {} };
  r.doc('keydown', e);
  return e;
}
var K0 = { nonce: 'n0nce123abc', attr: 'data-lw-q-ab12', rolle: 0, farbe: '' };

/* --- E6: ⌘Z/⌘Y in Feldern der Datei bleiben beim Browser; ⌘S/⌘P weiter abgefangen --- */
(function () {
  var feld, notiz, body;
  var r = rahmenLauf(K0, function (D, T, html) { body = T.el('body'); feld = T.el('textarea'); notiz = T.el('div', { contenteditable: 'true' }); notiz.isContentEditable = true; var inp = T.el('input'); body.appendChild(feld); body.appendChild(notiz); body.appendChild(inp); html.appendChild(body); });
  var e1 = taste(r, 'z', feld, { meta: true });
  pruefe('E6 ⌘Z in <textarea> der Datei: nicht abgefangen, keine Botschaft', !e1.verhindert && r.art('taste').length === 0);
  var e2 = taste(r, 'y', notiz, { meta: true });
  pruefe('E6 ⌘Y in [contenteditable] der Datei: nicht abgefangen', !e2.verhindert && r.art('taste').length === 0);
  var e3 = taste(r, 'z', feld, { meta: true, shift: true });
  pruefe('E6 ⌘⇧Z in <textarea>: nicht abgefangen', !e3.verhindert && r.art('taste').length === 0);
  var e4 = taste(r, 's', feld, { meta: true });
  pruefe('E6 ⌘S in <textarea>: weiter abgefangen (Rückfrage im Werkzeug)', e4.verhindert && r.art('taste').length === 1 && r.art('taste')[0].taste === 's');
  var e5 = taste(r, 'p', feld, { meta: true });
  pruefe('E6 ⌘P in <textarea>: weiter abgefangen', e5.verhindert && r.art('taste').length === 2);
  var e6 = taste(r, 'z', body, { meta: true });
  pruefe('E6 ⌘Z ausserhalb von Feldern: wie bisher ans Werkzeug', e6.verhindert && r.art('taste').length === 3 && r.art('taste')[2].taste === 'z');
})();

/* --- E20: document.cookie und indexedDB werfen nicht --- */
(function () {
  var r = rahmenLauf(K0);
  var c = (function () { try { return r.ctx.document.cookie; } catch (e) { return 'WIRFT'; } })();
  gleich('E20 document.cookie lesen = leerer Text', c, '');
  pruefe('E20 document.cookie schreiben wirft nicht und wirkt nicht', (function () { try { r.ctx.document.cookie = 'a=1'; return r.ctx.document.cookie === ''; } catch (e) { return false; } })());
  var req = null, wurf = null;
  try { req = r.ctx.indexedDB.open('db', 1); } catch (e) { wurf = e; }
  pruefe('E20 indexedDB.open wirft nicht', !wurf && !!req);
  var gemeldet = null;
  if (req) { req.onerror = function (ev) { gemeldet = ev && ev.type; }; r.zeit(); }
  gleich('E20 indexedDB.open meldet ein Fehler-Ereignis', gemeldet, 'error');
  pruefe('E20 Anfrage trägt einen Fehler', !!(req && req.error && req.error.name));
})();

/* --- E8: <style> ohne Stempel: n-tes <style> der Quelle = n-tes im DOM, nur bei gleicher Anzahl --- */
var ctxQ = { console: console, TextEncoder: TextEncoder }; ctxQ.window = ctxQ; vm.createContext(ctxQ);
vm.runInContext(fs.readFileSync(path.join(P, 'lib-neu', 'parse5.js'), 'utf8'), ctxQ);
ctxQ.LW = {}; vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '35b-ho-quelle.js'), 'utf8'), ctxQ);
var HQ = ctxQ.LW.hoQuelle;
pruefe('E8 Schnittstelle stilQs', typeof B.stilQs === 'function');
if (typeof B.stilQs === 'function') {
  var probenOrdner = path.join(__dirname, 'ho-proben');
  fs.readdirSync(probenOrdner).filter(function (n) { return /\.html$/.test(n); }).concat(['__extra']).forEach(function (n) {
    var src = n === '__extra' ? '<!DOCTYPE html><html><head><style>a{}</style><script>var s="<style>x</style>";</script><!-- <style>k</style> --><template><style>t{}</style><p>t</p></template><style media="print">b{}</style></head><body><svg><style>c{}</style></svg><textarea><style></textarea><p>x</p><style>d{}</style></body></html>' : fs.readFileSync(path.join(probenOrdner, n), 'utf8');
    var a = HQ.analysiere(src), soll = [];
    a.el.forEach(function (x, i) { if (x.tagName === 'style' && !x.lwImTemplate) soll.push(i + 1); });
    gleich('E8 Kennungen der <style> wie in der Quelle: ' + n, B.stilQs(HQ.stempel(a, 'ab12'), 'data-lw-q-ab12'), soll);
  });
  var ev = B.einsetzen('<html><head><style>a{}</style></head><body><p data-lw-q-ab12="5">x</p></body></html>'.replace('<html>', '<html data-lw-q-ab12="1">').replace('<head>', '<head data-lw-q-ab12="2">'), { nonce: 'n0nce123abc', praefix: 'ab12' });
  pruefe('E8 einsetzen gibt die <style>-Kennungen mit', /"stile":\[3\]/.test(ev));
}
(function () {
  var st1, st2, gew;
  var r = rahmenLauf({ nonce: 'n0nce123abc', attr: 'data-lw-q-ab12', rolle: 0, farbe: '', stile: [3, 9] }, function (D, T, html) {
    st1 = T.el('style', {}, [T.txt('a{}')]); st2 = T.el('style', {}, [T.txt('b{}')]);
    D._qsa = function (sel) { return sel === 'style' ? [st1, st2] : []; };
  });
  r.an({ art: 'wende', was: 'style', q: 9, nr: 7, text: 'b{color:red}' });
  var g = r.art('gewendet').pop();
  pruefe('E8 wende style ohne Stempel: 2. <style> der Quelle = 2. im DOM, kein Neuladen', g && g.ok === true && g.nr === 7 && st2.textContent === 'b{color:red}' && st1.textContent === 'a{}');
  r.an({ art: 'wende', was: 'style', q: 4, nr: 8, text: 'x' });
  pruefe('E8 unbekannte Kennung: nicht gewendet (Werkzeug lädt neu)', r.art('gewendet').pop().ok === false);
})();
(function () {
  var st1;
  var r = rahmenLauf({ nonce: 'n0nce123abc', attr: 'data-lw-q-ab12', rolle: 0, farbe: '', stile: [3, 9] }, function (D, T) {
    st1 = T.el('style', {}, [T.txt('a{}')]);
    D._qsa = function (sel) { return sel === 'style' ? [st1, T.el('style'), T.el('style')] : []; };   // Skript hat ein <style> dazugebaut
  });
  r.an({ art: 'wende', was: 'style', q: 3, nr: 1, text: 'z{}' });
  pruefe('E8 Anzahl im DOM anders als in der Quelle: nicht gewendet, nichts geändert', r.art('gewendet').pop().ok === false && st1.textContent === 'a{}');
})();
(function () {
  /* Bearbeiten: Löschen über mehrere Knoten -> EINE Botschaft «texte» */
  var p, t1, t2, t3;
  var r = rahmenLauf(K0, function (D, T, html) {
    t1 = T.txt('Erster '); t2 = T.txt('zweiter '); t3 = T.txt('dritter');
    p = T.el('p', { 'data-lw-q-ab12': '4' }, [t1, T.el('b', { 'data-lw-q-ab12': '5' }, [t2]), t3]);
    html.appendChild(T.el('body', {}, [p]));
    D._qsa = function (sel) { return sel === '[data-lw-q-ab12="4"]' ? [p] : []; };
  });
  r.an({ art: 'bearbeite', q: 4, texte: ['Erster ', 'zweiter ', 'dritter'] });
  pruefe('E7 Bearbeiten beginnt', r.art('bearbeitet').length === 1);
  t1.data = 'Er'; t2.data = ''; t3.data = 'tter';
  r.an({ art: 'beende' });
  var tx = r.art('texte'), einzel = r.art('text');
  pruefe('E7 Rahmen sendet eine Botschaft «texte» mit allen Knoten, keine einzelnen', tx.length === 1 && einzel.length === 0 && tx[0].liste.length === 3);
  gleich('E7 Einträge absteigend', tx.length ? tx[0].liste.map(function (x) { return [x.i, x.vorher, x.nachher]; }) : null, [[2, 'dritter', 'tter'], [1, 'zweiter ', ''], [0, 'Erster ', 'Er']]);
  pruefe('E7 danach «fertig»', r.art('fertig').length === 1);
})();

/* --- E7: Text gebündelt, keine echte Änderung geht verloren --- */
pruefe('E7 Prüfung kennt «texte» (eine Botschaft je Bearbeitung)', !!B.pruefe({ art: 'texte', q: 4, liste: [{ i: 1, vorher: 'a', nachher: '' }, { i: 0, vorher: 'b', nachher: 'c' }] }, 20));
pruefe('E7 «texte»: ungültiger Eintrag -> ganze Botschaft verworfen', !B.pruefe({ art: 'texte', q: 4, liste: [{ i: -1, vorher: 'a', nachher: '' }] }, 20));
(function () {
  hoerer = [];
  var rf = { name: 'r2' }, fr = { contentWindow: rf }, an = [];
  var k2 = B.verbinde(fr, { nonce: 'n0nce123abc', anzahl: 10, auf: function (m) { an.push(m); } });
  var p2 = portAttrappe();
  schicke({ lw: 'ho', art: 'port', nonce: 'n0nce123abc' }, rf, [p2]);
  for (var i = 0; i < 80; i++) p2.onmessage({ data: { art: 'rolle', y: i } });
  var liste = []; for (var j = 119; j >= 0; j--) liste.push({ i: j, vorher: 'x' + j, nachher: '' });
  p2.onmessage({ data: { art: 'texte', q: 3, liste: liste } });
  for (var t2 = 0; t2 < 5; t2++) p2.onmessage({ data: { art: 'text', q: 3, i: 0, vorher: 'a', nachher: 'b' } });
  var texte = an.filter(function (m) { return m.art === 'text'; });
  gleich('E7 nach einer Flut von «rolle»: alle 120 Knoten der Bündel-Botschaft kommen an, plus 5 einzelne', texte.length, 125);
  gleich('E7 Reihenfolge bleibt (absteigend wie gesendet)', texte.slice(0, 3).map(function (m) { return m.i; }), [119, 118, 117]);
  pruefe('E7 Flut ohne Inhalt bleibt begrenzt', an.filter(function (m) { return m.art === 'rolle'; }).length === 50);
  k2.trenne();
})();

/* --- E12: Rahmen navigiert weg -> erkannt und gemeldet --- */
pruefe('E12 Prüfung kennt «weg»', !!B.pruefe({ art: 'weg' }, 5));
(function () {
  hoerer = [];
  var ladeHoerer = [], rf = { name: 'r3' }, fr = { contentWindow: rf, addEventListener: function (t, f) { if (t === 'load') ladeHoerer.push(f); }, removeEventListener: function () {} }, an = [];
  var k3 = B.verbinde(fr, { nonce: 'n0nce123abc', anzahl: 10, auf: function (m) { an.push(m); } });
  var p3 = portAttrappe();
  schicke({ lw: 'ho', art: 'port', nonce: 'n0nce123abc' }, rf, [p3]);
  ladeHoerer.forEach(function (f) { f({}); });
  pruefe('E12 erstes Laden (eigene Ansicht): nichts gemeldet', !an.some(function (m) { return m.art === 'weg'; }) && k3.verbunden());
  ladeHoerer.forEach(function (f) { f({}); });
  pruefe('E12 zweites Laden = weg navigiert: «weg» gemeldet, Verbindung zu', an.filter(function (m) { return m.art === 'weg'; }).length === 1 && !k3.verbunden());
  ladeHoerer.forEach(function (f) { f({}); });
  gleich('E12 nur einmal gemeldet', an.filter(function (m) { return m.art === 'weg'; }).length, 1);
})();
(function () {
  var r = rahmenLauf(K0);
  r.win('pagehide');
  gleich('E12 Rahmen meldet sich beim Verlassen ab (pagehide -> weg)', r.art('weg').length, 1);
})();

console.log(fehler ? 'ROT: ' + fehler + ' Fehler, ' + ok + ' bestanden' : 'GRÜN: ' + ok + ' bestanden');
process.exit(fehler ? 1 : 0);
