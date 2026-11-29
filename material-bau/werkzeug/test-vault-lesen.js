/* test-vault-lesen.js: prüft V.mdLesen und V.abschnittArt aus src/js/31-vault-suche.js (Markdown -> sicheres HTML für die Leseansicht).
   Aufruf: node material-bau/werkzeug/test-vault-lesen.js. Das Modul läuft in einem frischen vm-Kontext mit Attrappen (kein Dateizugriff, kein Browser). */
'use strict';
var fsr = require('fs'), path = require('path'), vm = require('vm');
var QUELLE = path.join(__dirname, '..', '..', 'src', 'js', '31-vault-suche.js');
var DATEN = '/nirgends';
var HOME = '/nirgends';
var ok = 0, schlecht = 0;
function pruefe(was, bed, extra) { if (bed) { ok++; console.log('  ok   ' + was); } else { schlecht++; console.log('  FEHL ' + was + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); } }
function nachbauFs() { return null; }

/* ---------- Attrappe eines kleinen DOM ---------- */
function baueDom() {
  var wurzel = null, aktiv = null;
  function Textknoten(t) { this.nodeType = 3; this.textContent = t; this.parent = null; }
  function Knoten(tag) { this.nodeType = 1; this.tagName = tag.toUpperCase(); this.kinder = []; this.attrs = {}; this.hoerer = {}; this.style = {}; this.hidden = false; this.disabled = false; this.parent = null; this.className = ''; this.value = ''; var self = this; this.classList = { add: function () { Array.prototype.forEach.call(arguments, function (c) { if (self.className.split(' ').indexOf(c) < 0) self.className = (self.className + ' ' + c).trim(); }); } }; }
  Knoten.prototype = {
    get children() { return this.kinder.filter(function (k) { return k.nodeType === 1; }); },
    get lastChild() { return this.kinder[this.kinder.length - 1] || null; },
    get isConnected() { var n = this; while (n) { if (n === wurzel) return true; n = n.parent; } return false; },
    get textContent() { return this.kinder.map(function (k) { return k.textContent; }).join(''); },
    set textContent(t) { this.kinder.forEach(function (k) { k.parent = null; }); this.kinder = t ? [new Textknoten(String(t))] : []; if (this.kinder[0]) this.kinder[0].parent = this; },
    appendChild: function (c) { c.parent = this; this.kinder.push(c); return c; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    removeAttribute: function (k) { delete this.attrs[k]; },
    addEventListener: function (n, f) { (this.hoerer[n] = this.hoerer[n] || []).push(f); },
    focus: function () { aktiv = this; }, scrollIntoView: function () {}, remove: function () {}
  };
  var doc = { createElement: function (t) { return new Knoten(t); }, createTextNode: function (t) { return new Textknoten(String(t)); },
    createElementNS: function (n, t) { return new Knoten(t); }, getElementById: function (id) { var f = null; (function geh(n) { if (n.attrs && n.attrs.id === id) f = n; (n.kinder || []).forEach(geh); })(wurzel || { kinder: [] }); return f; },
    body: new Knoten('body'), head: new Knoten('head'), get activeElement() { return aktiv; } };
  function alle(n, f, aus) { aus = aus || []; if (n.nodeType === 1 && f(n)) aus.push(n); (n.kinder || []).forEach(function (k) { alle(k, f, aus); }); return aus; }
  function klick(n) { (n.hoerer.click || []).forEach(function (f) { f({ preventDefault: function () {} }); }); }
  function tippe(n, text) { n.value = text; (n.hoerer.input || []).forEach(function (f) { f({}); }); }
  return { document: doc, setzeWurzel: function (n) { wurzel = n; }, alle: alle, klick: klick, tippe: tippe, Knoten: Knoten };
}

/* ---------- Modul in frischem Kontext laden ---------- */
function lade(opt) {
  var dom = baueDom(), merk = opt.merk || {}, aufrufe = { toast: [], einfuegen: [], panel: [], ansicht: [], panelNeu: 0 }, befehle = {};
  var protokoll = opt.protokoll || [];
  var fs = opt.ohneZugang ? null : nachbauFs(opt.home || HOME, opt.schreiben || [DATEN], protokoll);
  var win = { document: dom.document, navigator: {}, console: console, setTimeout: setTimeout, clearTimeout: clearTimeout, Promise: Promise };
  win.window = win; win.document = dom.document; win.navigator = { clipboard: { writeText: function (t) { aufrufe.zwischen = t; return Promise.resolve(); } } };
  function el(tag, a, kinder) {
    var e = dom.document.createElement(tag); a = a || {};
    Object.keys(a).forEach(function (k) { var v = a[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'on') Object.keys(v).forEach(function (n) { e.addEventListener(n, v[n]); });
      else if (k === 'data') Object.keys(v).forEach(function (n) { e.setAttribute('data-' + n, v[n]); }); else if (k === 'style') { } else if (v === true) e.setAttribute(k, ''); else e.setAttribute(k, v); });
    (Array.isArray(kinder) ? kinder : kinder == null ? [] : [kinder]).forEach(function (c) { if (c == null || c === false) return; e.appendChild(typeof c === 'string' ? dom.document.createTextNode(c) : c); });
    return e;
  }
  var LW = win.LW = {
    ui: { el: el, sym: function (n) { return el('svg', { 'data-sym': n }); }, toast: function (t, art) { aufrufe.toast.push([art, t]); },
      knopf: function (text, art, aktion) { return el('button', { type: 'button', class: 'lw-knopf lw-knopf--' + art, on: { click: aktion } }, [text]); },
      leer: function (o) { return el('div', { class: 'lw-leer', text: o.text }); }, eingabe: function () { return Promise.resolve(opt.eingabe || null); }, fehler: function (was, e) { aufrufe.toast.push(['fehler', was + ': ' + e.message]); } },
    faehigkeit: function () { return Promise.resolve(opt.ohneZugang ? null : { fs: fs }); },
    ablage: { gemerkt: function (k, std) { return k in merk ? merk[k] : std; }, merke: function (k, v) { merk[k] = v; } },
    app: { ordner: { basis: DATEN }, recht: function () { return Promise.resolve(opt.recht !== false); } },
    esc: function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    zustand: { doc: opt.doc === false ? null : { titel: 'T' }, ansicht: 'editor' }, gesperrt: function () { return ''; },
    befehl: function (id, d) { befehle[id] = d; }, zeigePanel: function (n) { aufrufe.panel.push(n); }, zeigeAnsicht: function (a) { aufrufe.ansicht.push(a); }, panelNeu: function () { aufrufe.panelNeu++; }
  };
  if (!opt.ohneEinfuegen) LW.einfuegenHtml = function (html, o) { aufrufe.einfuegen.push({ html: html, opt: o }); return true; };
  vm.createContext(win);
  vm.runInContext(fsr.readFileSync(QUELLE, 'utf8'), win, { filename: '31-vault-suche.js' });
  return { LW: LW, V: LW.vault, dom: dom, aufrufe: aufrufe, befehle: befehle, merk: merk, protokoll: protokoll };
}


var V = lade({ ohneZugang: true }).V;
function L(md, o) { return V.mdLesen(md, o); }
function h(md, o) { return L(md, o).html; }
function hat(was, md, teil, o) { var r = h(md, o); pruefe(was, r.indexOf(teil) >= 0, r); }
function hatNicht(was, md, teil, o) { var r = h(md, o); pruefe(was, r.indexOf(teil) < 0, r); }

console.log('A. Grundlagen');
pruefe('mdLesen und abschnittArt sind Funktionen', typeof V.mdLesen === 'function' && typeof V.abschnittArt === 'function');
pruefe('null/undefined -> leer', h(null) === '' && h(undefined) === '' && L(null).abschnitte.length === 0 && L(undefined).arten.length === 0);
pruefe('leerer Text -> leeres html', h('') === '');
hat('Absatz', 'Hallo Welt', '<p>Hallo Welt</p>');
hat('Zeilenumbruch -> br, Absatzwechsel -> neues p', 'a\nb\n\nc', '<p>a<br>b</p><p>c</p>');
hat('Maskierung & < > "', 'a & b < c > d "e"', 'a &amp; b &lt; c &gt; d &quot;e&quot;');
hat('Windows-Zeilenenden', 'a\r\nb', '<p>a<br>b</p>');

console.log('B. Überschriften und Abschnitte');
var r1 = L('Vortext\n\n# Titel\n\nA\n\n## Lernziele\n\nB\n\n###### Tief\n\n####### sieben');
pruefe('# -> h2 mit Klasse und id vl-1', r1.html.indexOf('<h2 class="lw-vl-h" id="vl-1">Titel</h2>') >= 0, r1.html);
pruefe('## -> h3', r1.html.indexOf('<h3 class="lw-vl-h" id="vl-2">Lernziele</h3>') >= 0);
pruefe('###### -> h6', r1.html.indexOf('<h6 class="lw-vl-h" id="vl-3">Tief</h6>') >= 0);
pruefe('7 Rauten sind keine Überschrift', r1.abschnitte.length === 3 && r1.html.indexOf('####### sieben') >= 0, r1.abschnitte);
pruefe('Text vor erster Überschrift: section ohne data-art', r1.html.indexOf('<section class="lw-vl-ab"><p>Vortext</p></section>') === 0, r1.html);
pruefe('Überschriften-section mit data-art', r1.html.indexOf('<section class="lw-vl-ab" data-art="lernziele"><h3') >= 0);
pruefe('abschnitte: id, h, l, art', JSON.stringify(r1.abschnitte[1]) === '{"id":"vl-2","h":"Lernziele","l":2,"art":"lernziele"}', r1.abschnitte[1]);
pruefe('idPraefix', L('# A', { idPraefix: 'x1' }).abschnitte[0].id === 'x1-1');
pruefe('ungültiger idPraefix fällt auf vl zurück', L('# A', { idPraefix: '"><b' }).abschnitte[0].id === 'vl-1');
pruefe('Überschrift ohne Markdown in h', L('## **Fett** und [[Ziel|Alias]]').abschnitte[0].h === 'Fett und Alias', L('## **Fett** und [[Ziel|Alias]]').abschnitte[0]);
pruefe('Schlussrauten werden entfernt', L('## Titel ##').abschnitte[0].h === 'Titel');
hatNicht('#tag am Zeilenanfang ist keine Überschrift', '#tag', '<h2');
hat('#tag im Text -> Tag-Span', 'Das ist #wichtig/neu hier', '<span class="lw-vl-tag">#wichtig/neu</span>');
hatNicht('#123 ist kein Tag', 'Nr #123', 'lw-vl-tag');
hatNicht('Überschrift ohne Tag-Span für Marker', '# Titel', 'lw-vl-tag');

console.log('C. Abschnittsarten');
var arten = { 'Lernziele': 'lernziele', 'Ziele': 'lernziele', 'Kompetenzen': 'lernziele', 'LERNZIELE': 'lernziele', 'Zusammenfassung': 'zusammenfassung', 'Fazit': 'zusammenfassung', 'Überblick': 'zusammenfassung', 'Ueberblick': 'zusammenfassung', 'Das Wichtigste': 'zusammenfassung', 'Summary': 'zusammenfassung',
  'Aufgaben': 'aufgaben', 'Aufträge': 'aufgaben', 'Auftraege': 'aufgaben', 'Übung': 'aufgaben', 'Arbeitsauftrag': 'aufgaben', 'Lösung': 'loesung', 'Loesung': 'loesung', 'Musterlösung': 'loesung', 'Erwartungshorizont': 'loesung', 'Bewertung': 'loesung',
  'Merke': 'merke', 'Merksatz': 'merke', 'Wichtig': 'merke', 'Kernaussage': 'merke', 'Begriffe': 'begriffe', 'Glossar': 'begriffe', 'Definition': 'begriffe', 'Ablauf': 'ablauf', 'Vorgehen': 'ablauf', 'Schritte': 'ablauf',
  'Reflexion': 'reflexion', 'Quellen': 'quellen', 'Literatur': 'quellen', 'Irgendwas': '', '': '', 'Zielgruppe': '' };
var abFehl = Object.keys(arten).filter(function (k) { return V.abschnittArt(k) !== arten[k]; });
pruefe('abschnittArt: ' + Object.keys(arten).length + ' Beispiele', abFehl.length === 0, abFehl);
pruefe('abschnittArt: Nummer/Emoji vorweg, kein String', V.abschnittArt('2. Aufgaben') === 'aufgaben' && V.abschnittArt('📝 Lösung') === 'loesung' && V.abschnittArt(null) === '' && V.abschnittArt(5) === '');
var ls = L('# LS 1.05 Gedächtnis\n\nEinstieg\n\n## Lernziele\n\n- a\n\n## Zusammenfassung\n\nZ\n\n## Aufgaben\n\n1. x\n\n## Lösung\n\nL\n\n## Aufgaben 2\n\nnochmal');
pruefe('Lernsituation: arten ohne Doppelte in Reihenfolge', JSON.stringify(ls.arten) === '["lernziele","zusammenfassung","aufgaben","loesung"]', ls.arten);
pruefe('Lernsituation: 6 Abschnitte, Titel ohne art', ls.abschnitte.length === 6 && ls.abschnitte[0].art === '' && ls.abschnitte[0].l === 1, ls.abschnitte);
pruefe('Lernsituation: je Überschrift ein section', (ls.html.match(/<section /g) || []).length === 6 && (ls.html.match(/<\/section>/g) || []).length === 6);

console.log('D. Listen');
hat('Aufzählung', '- a\n- b', '<ul><li>a</li><li>b</li></ul>');
hat('* und + als Marker', '* a\n+ b', '<ul><li>a</li><li>b</li></ul>');
hat('Nummeriert 1. und 1)', '1. a\n2) b', '<ol><li>a</li><li>b</li></ol>');
hat('Startnummer', '3. a\n4. b', '<ol start="3"><li>a</li><li>b</li></ol>');
hat('Verschachtelung ul in ul', '- a\n  - b\n    - c\n- d', '<ul><li>a<ul><li>b<ul><li>c</li></ul></li></ul></li><li>d</li></ul>');
hat('Verschachtelung gemischt, Tab', '1. a\n\t- b\n2. c', '<ol><li>a<ul><li>b</li></ul></li><li>c</li></ol>');
hat('Fortsetzungszeile gehört zum Punkt', '- a\n  weiter\n- b', '<li>a<br>weiter</li><li>b</li>');
hat('Aufgabenliste offen/erledigt', '- [ ] eins\n- [x] zwei', '<li class="lw-vl-task" data-erledigt="0"><span class="lw-vl-box" aria-hidden="true">☐</span> eins</li><li class="lw-vl-task" data-erledigt="1"><span class="lw-vl-box" aria-hidden="true">☑</span> zwei</li>');
hatNicht('kein input in Aufgabenliste', '- [ ] a', '<input');
hat('Listenpunkt mit Inline', '- **fett** und `c`', '<li><strong>fett</strong> und <code>c</code></li>');
hat('Liste endet bei Absatz', '- a\n\nText', '</ul><p>Text</p>');
hat('Liste endet vor Überschrift', '- a\n# T', '</ul></section><section');

console.log('E. Zitate und Callouts');
hat('Zitat', '> a\n> b', '<blockquote><p>a<br>b</p></blockquote>');
var c = h('> [!warning]- Vorsicht\n> Text mit **fett**\n> - eins\n> - zwei\n\nDanach');
pruefe('Callout: aside, Typ, Titel', c.indexOf('<aside class="lw-vl-callout" data-callout="warning"><div class="lw-vl-callout-t">Vorsicht</div>') === 0 || c.indexOf('<aside class="lw-vl-callout" data-callout="warning"><div class="lw-vl-callout-t">Vorsicht</div>') > 0, c);
pruefe('Callout: Liste und fett im Inhalt', c.indexOf('<strong>fett</strong>') > 0 && c.indexOf('<ul><li>eins</li><li>zwei</li></ul></aside>') > 0, c);
pruefe('Callout endet vor dem nächsten Absatz', c.indexOf('</aside><p>Danach</p>') > 0, c);
hat('Callout ohne Titel -> Standardtitel', '> [!tip]\n> x', '<div class="lw-vl-callout-t">Tipp</div>');
hat('Standardtitel caution -> Achtung', '> [!CAUTION]\n> x', 'data-callout="caution"><div class="lw-vl-callout-t">Achtung</div>');
hat('Unbekannter Typ -> Typ als Titel', '> [!zeitung]\n> x', '<div class="lw-vl-callout-t">zeitung</div>');
hat('Ungültiger Typ -> note', '> [!a"b<c]\n> x', 'data-callout="note"><div class="lw-vl-callout-t">Notiz</div>');
hat('Callout mit Titel und Inline-Link', '> [!info] Siehe [[Seite|hier]]\n> x', '<div class="lw-vl-callout-t">Siehe <span class="lw-vl-link">hier</span></div>');
hat('Verschachteltes Zitat', '> a\n>> b', '<blockquote><p>a</p><blockquote><p>b</p></blockquote></blockquote>');

console.log('F. Tabellen, Code, Linie');
var t = h('| A | B |\n|---|:-:|\n| 1 | **2** |\n| x \\| y | z |');
pruefe('Tabelle mit Kopf', t.indexOf('<div class="lw-vl-tabelle"><table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td><strong>2</strong></td></tr>') >= 0, t);
pruefe('\\| bleibt Text in der Zelle', t.indexOf('<td>x | y</td><td>z</td>') > 0, t);
hat('Tabelle ohne Trennzeile: ohne Kopf', '| a | b |\n| c | d |', '<table><tbody><tr><td>a</td><td>b</td></tr><tr><td>c</td><td>d</td></tr></tbody></table>');
hatNicht('Tabelle ohne Trennzeile: kein thead', '| a | b |\n| c | d |', '<thead>');
pruefe('Leere Tabelle wirft nicht', typeof h('||\n|---|') === 'string' && typeof h('|') === 'string');
hat('Codeblock ohne Inline-Formatierung', '```js\nvar **a** = <b>1</b>;\n```', '<pre class="lw-vl-code"><code>var **a** = &lt;b&gt;1&lt;/b&gt;;</code></pre>');
hat('Codeblock mit ~~~', '~~~\nx\n~~~\nDanach', '<pre class="lw-vl-code"><code>x</code></pre><p>Danach</p>');
hat('Offener Zaun: Rest ist Code', '```\nx\ny', '<code>x\ny</code>');
hat('Kommentar-Zeichen im Code bleiben', '```\n%%x%%\n```', '%%x%%');
hat('Linie ---', 'a\n\n---\n\nb', '<hr>');
hat('Linie *** und ___', '***\n___', '<hr><hr>');

console.log('G. Inline');
hat('fett **', '**a**', '<strong>a</strong>');
hat('fett __', '__a__', '<strong>a</strong>');
hat('kursiv *', 'ein *a* da', 'ein <em>a</em> da');
hat('kursiv _', 'ein _a_ da', 'ein <em>a</em> da');
hat('snake_case bleibt', 'ein_wort_hier', 'ein_wort_hier');
hat('Code', 'x `a<b` y', '<code>a&lt;b</code>');
hat('Durchgestrichen', '~~a~~', '<s>a</s>');
hat('Markiert', '==a==', '<mark class="lw-vl-hl">a</mark>');
hat('Wikilink mit Alias', '[[Ziel|Alias]]', '<span class="lw-vl-link">Alias</span>');
hat('Wikilink mit Teil', '[[Ziel#Teil]]', '<span class="lw-vl-link">Ziel</span>');
hat('Markdown-Link nur Text', '[Text](https://x.ch)', '<span class="lw-vl-link">Text</span>');
hat('Bild-Einbettung', '![[ordner/bild.png]]', '<span class="lw-vl-einbettung">Bild: bild.png</span>');
hat('Bild-Einbettung mit Grösse', '![[bild.png|300]]', 'Bild: bild.png</span>');
hat('Markdown-Bild', '![Alt](x.png)', '<span class="lw-vl-einbettung">Bild: Alt</span>');
hat('Notiz-Einbettung', '![[Andere Notiz.md]]', '<span class="lw-vl-einbettung">Eingebettet: Andere Notiz</span>');
hat('Kommentar einzeilig weg', 'a %%geheim%% b', '<p>a  b</p>');
hat('Kommentar mehrzeilig weg', 'a\n%%\nx\ny\n%%\nb', '<p>a</p><p>b</p>');
hatNicht('Kommentartext verschwindet', 'a %%geheim%% b', 'geheim');
hat('Fussnote', 'Text[^1] da', 'Text<sup>1</sup> da');
hat('Kombination fett+kursiv', '***a***', '<strong><em>a</em></strong>');
hat('Tag in Tabelle und Liste', '- #a1', '<span class="lw-vl-tag">#a1</span>');

console.log('H. Frontmatter');
var fm = L('---\ntitel: "Mein Titel"\nfach: Psychologie\ntags:\n  - lernen\n  - gedaechtnis\nalias: [a, b]\n---\n# Text');
pruefe('Frontmatter nicht im html', fm.html.indexOf('Psychologie') < 0 && fm.html.indexOf('---') < 0 && fm.html.indexOf('<h2') >= 0, fm.html);
pruefe('fm: einfache Werte, Liste, Klammerliste', fm.fm.titel === 'Mein Titel' && fm.fm.fach === 'Psychologie' && fm.fm.tags === 'lernen, gedaechtnis' && fm.fm.alias === 'a, b', fm.fm);
var nurfm = L('---\na: 1\n---\n');
pruefe('nur Frontmatter: html leer', nurfm.html === '' && nurfm.fm.a === '1', nurfm);
pruefe('Frontmatter ohne Ende ist keine', h('---\na: 1\nText').indexOf('<hr>') >= 0);
pruefe('Linie am Anfang später im Text bleibt Linie', h('Text\n---\nB').indexOf('<hr>') > 0);
pruefe('__proto__ als Schlüssel ist harmlos', Object.keys(L('---\n__proto__: x\n---\n').fm).length === 0 && ({}).x === undefined);

console.log('I. Sicherheit');
function sicher(was, md) {
  var r = h(md);
  var ohneErlaubt = r.replace(/<(\/?)(p|br|strong|em|s|code|mark|span|sup|ul|ol|li|h[2-6]|section|aside|div|blockquote|table|thead|tbody|tr|th|td|pre|hr)(\s+(class|id|data-art|data-callout|data-erledigt|aria-hidden|start)="[A-Za-z0-9 _-]*")*\s*>/g, '');
  pruefe(was, ohneErlaubt.indexOf('<') < 0, ohneErlaubt);
}
var x1 = h('<script>alert(1)</script>');
pruefe('<script> erscheint als Text', x1 === '<section class="lw-vl-ab"><p>&lt;script&gt;alert(1)&lt;/script&gt;</p></section>', x1);
var x2 = h('"><img src=x onerror=alert(1)>');
pruefe('"><img onerror> ohne echtes Tag', x2.indexOf('<img') < 0 && x2.indexOf('&lt;img src=x onerror=alert(1)&gt;') > 0 && x2.indexOf('&quot;&gt;') > 0, x2);
var x3 = h('[a](javascript:alert(1))');
pruefe('javascript:-Link: nur Text, kein href', x3.indexOf('href') < 0 && x3.indexOf('javascript') < 0 && x3.indexOf('<span class="lw-vl-link">a</span>') >= 0, x3);
hatNicht('iframe als Text', '<iframe src="x"></iframe>', '<iframe');
sicher('Mischprobe: Tabelle/Liste/Callout/Überschrift', '# <b>x</b>\n- <i onclick=1>y</i>\n> [!note] <u>z</u>\n> <a href="x">q</a>\n| <s>a</s> |\n|---|\n| <img src=x> |');
var x4 = h('[a](http://x) ![b](http://y) <a href="x" onclick="y">z</a>');
pruefe('Kein href/src/on*-Attribut in echten Tags', !/<[^>]*\s(href|src|on[a-z]+)\s*=/.test(x4) && x4.indexOf('&lt;a href=') > 0, x4);
pruefe('Attributsausbruch im Callout-Typ/Titel/Tag', h('> [!x" onmouseover="1]\n> t\n#a" onmouseover="1').indexOf('onmouseover="') < 0);
pruefe('Steuerzeichen als Platzhalter-Fälschung', h('\u00010\u0002 `x`').indexOf('\u0001') < 0);

console.log('J. Grenzfälle');
var gross = L('a'.repeat(300000) + 'HINTEN');
pruefe('über 300000 Zeichen: abgeschnitten mit Hinweis', gross.html.indexOf('HINTEN') < 0 && gross.html.slice(-71).indexOf('<p class="lw-vl-hinweis">Der Rest ist zu lang für die Ansicht.</p>') >= 0, gross.html.slice(-90));
pruefe('genau 300000 Zeichen: kein Hinweis', h('b'.repeat(300000)).indexOf('lw-vl-hinweis') < 0);
var ok1 = true; try { ['```', '~~~\n', '|', '| a', '> [!', '> [!note', '- [', '[[', '![[', '[](', '**', '%%', '---\n', '---\n---', '#', '######', '>'.repeat(5000), '> '.repeat(50) + 'x', '- ' + 'a '.repeat(50000), '\t\t- x', '1. ', '-', '[^', '`', '```\n```\n```'].forEach(function (m) { L(m); }); } catch (e) { ok1 = false; console.log(e); }
pruefe('Kaputtes Markdown wirft nie', ok1);
pruefe('Tiefe Zitate: kein Stapelüberlauf', typeof h('>'.repeat(100000) + ' x') === 'string');
pruefe('Zahl/Objekt als Eingabe', typeof h(42) === 'string' && h(42).indexOf('42') > 0 && typeof h({}) === 'string');
var r0 = L('');
pruefe('Rückgabeform bei leerem Text', Array.isArray(r0.abschnitte) && Array.isArray(r0.arten) && typeof r0.fm === 'object' && r0.html === '');
pruefe('Leere Überschrift', L('#').abschnitte.length === 1 && L('#').abschnitte[0].h === '' && L('#').abschnitte[0].art === '');

console.log('\n' + (schlecht ? schlecht + ' FEHLER, ' : '') + ok + ' Prüfungen bestanden');
process.exit(schlecht ? 1 : 0);
