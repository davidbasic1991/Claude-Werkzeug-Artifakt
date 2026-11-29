/* test-d8-gliederung.js (D8, D12): Seitenleiste mit drei Reitern (Seiten, Ziele, Vaults; Suchen im Suchfeld oben), Reiter und Knöpfe in einer Zeile; «Gliederung» ist die zweite Ansicht von «Seiten»
   (Schalter «Miniaturen | Gliederung»). Alle Wege zur Gliederung laufen weiter über LW.seitenReiter.zeige('gliederung').
   Aufruf: node material-bau/werkzeug/test-d8-gliederung.js
   Zieht den Umschalter-Abschnitt aus src/js/11-seiten.js und lässt ihn auf einem kleinen Schein-DOM laufen (kein Browser). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }

/* ---------- Schein-DOM ---------- */
var alleEl = {}, fokus = null;
function Elem(tag) {
  this.tag = tag; this.attr = {}; this.kinder = []; this.eltern = null; this.hidden = false; this.ereignisse = {}; this.klassen = {};
  var self = this;
  this.classList = { remove: function (k) { delete self.klassen[k]; }, add: function (k) { self.klassen[k] = 1; } };
  this.offsetWidth = 1; this.id = ''; this.textContent = '';
  Object.defineProperty(this, 'firstChild', { get: function () { return self.kinder[0] || null; } });
}
Elem.prototype.removeChild = function (c) { var i = this.kinder.indexOf(c); if (i >= 0) this.kinder.splice(i, 1); c.eltern = null; return c; };
Elem.prototype.setAttribute = function (k, v) { this.attr[k] = String(v); if (k === 'id') { this.id = v; alleEl[v] = this; } if (k === 'hidden') this.hidden = true; };
Elem.prototype.getAttribute = function (k) { return Object.prototype.hasOwnProperty.call(this.attr, k) ? this.attr[k] : null; };
Elem.prototype.appendChild = function (c) { c.eltern = this; this.kinder.push(c); return c; };
Elem.prototype.insertBefore = function (c, vor) { c.eltern = this; var i = this.kinder.indexOf(vor); if (i < 0) this.kinder.push(c); else this.kinder.splice(i, 0, c); return c; };
Elem.prototype.addEventListener = function (t, f) { (this.ereignisse[t] = this.ereignisse[t] || []).push(f); };
Elem.prototype.alle = function (out) { out = out || []; this.kinder.forEach(function (k) { out.push(k); k.alle(out); }); return out; };
Elem.prototype.querySelector = function (sel) {
  var m = /^\[([\w-]+)="([^"]*)"\]$/.exec(sel); if (!m) return null;
  return this.alle().filter(function (k) { return k.getAttribute(m[1]) === m[2]; })[0] || null;
};
Elem.prototype.closest = function (sel) {
  var m = /^\[([\w-]+)\]$/.exec(sel), n = this; if (!m) return null;
  while (n) { if (n.getAttribute(m[1]) !== null) return n; n = n.eltern; }
  return null;
};
Object.defineProperty(Elem.prototype, 'parentNode', { get: function () { return this.eltern; } });
Elem.prototype.focus = function () { fokus = this; };
Elem.prototype.klick = function () { (this.ereignisse.click || []).forEach(function (f) { f({}); }); };
Elem.prototype.taste = function (key) {
  var e = { key: key, target: this, prevented: false, preventDefault: function () { this.prevented = true; } }, n = this;
  while (n) { (n.ereignisse.keydown || []).forEach(function (f) { f(e); }); n = n.eltern; }
  return e;
};
function neu(tag, attr) { var e = new Elem(tag); Object.keys(attr || {}).forEach(function (k) { e.setAttribute(k, attr[k]); }); return e; }
function el(tag, attr, kinder) {
  var e = new Elem(tag);
  Object.keys(attr || {}).forEach(function (k) {
    var v = attr[k];
    if (k === 'on') Object.keys(v).forEach(function (t) { e.addEventListener(t, v[t]); });
    else if (k === 'data') Object.keys(v).forEach(function (d) { e.setAttribute('data-' + d, v[d]); });
    else if (k === 'text') e.textContent = v;
    else e.setAttribute(k, v);
  });
  (kinder || []).forEach(function (c) {
    if (typeof c === 'string') e.textContent = c; else e.appendChild(c);
  });
  return e;
}
/* Gerüst wie in src/rest/20-geruest.html */
var aside = neu('aside', {}), kopf = neu('div', {}), reiter = neu('div', { id: 'lw-sl-reiter' }), rolle = neu('div', { id: 'lw-sl-rolle' });
var nav = neu('div', { id: 'lw-nav', hidden: '' }), liste = neu('div', { id: 'lw-seitenliste' }), ziele = neu('div', { id: 'lw-ziele', hidden: '' });
aside.appendChild(kopf); kopf.appendChild(reiter); aside.appendChild(rolle); rolle.appendChild(nav); rolle.appendChild(liste); rolle.appendChild(ziele);
var gemerkt = {}, meldungen = [], vpAufrufe = 0, bereichOffen = false, oeffnungen = 0;
var LW = { ui: { el: el, sym: function (n) { return neu('svg', { 'data-sym': n }); } }, glas: { ruhig: function () { return true; }, bereiche: { seiten: { istOffen: function () { return bereichOffen; }, oeffne: function () { bereichOffen = true; oeffnungen++; } } } },
  vaultPanel: function (feld) { vpAufrufe++; feld.appendChild(el('input', { id: 'lw-vp-suche' })); },
  ablage: { merke: function (k, v) { gemerkt[k] = v; } }, melde: function (n, d) { meldungen.push(d && d.name); } };
var kontext = { LW: LW, document: { getElementById: function (id) { return alleEl[id] || null; } } };
kontext.window = kontext; vm.createContext(kontext);

/* ---------- Abschnitt aus 11-seiten.js ---------- */
var quelle = fs.readFileSync(path.join(P, 'src', 'js', '11-seiten.js'), 'utf8');
var a = quelle.indexOf('/* ---------- Umschalter Seiten / Ziele / Vaults'), b = quelle.indexOf('LW.seitenReiter = {');
pruefe('Abschnitt «Umschalter» im Quelltext gefunden', a > 0 && b > a);
var ende = quelle.indexOf('\n', b);
var code = '(function () { var el = LW.ui.el, ui = LW.ui; function zeichneZiele() {}\n' + quelle.slice(a, ende) +
  '\nLW.test = { baue: baueReiter, ansichtKnopf: ansichtKnopf }; })();';
vm.runInContext(code, kontext, { filename: '11-seiten.js (Umschalter)' });
LW.test.baue();

function tab(id) { return alleEl['lw-sl-reiter-' + id]; }
var seg = alleEl['lw-sl-ansicht'];
var tabs = reiter.kinder.filter(function (k) { return k.getAttribute('role') === 'tab'; });
pruefe('genau drei Reiter', tabs.length === 3);
pruefe('Reiter: Seiten, Ziele (keine Gliederung, kein Suchen)', tabs.map(function (t) { return t.getAttribute('data-reiter'); }).join(',') === 'seiten,ziele,vaults' && !tab('gliederung') && !tab('suchen'));
pruefe('Reiter Vaults: Symbol bibliothek, Wort «Vaults», aria-label und data-tipp', tab('vaults').kinder[0].getAttribute('data-sym') === 'bibliothek' && tab('vaults').getAttribute('aria-label') === 'Vaults' && tab('vaults').getAttribute('data-tipp') === 'Vaults');
pruefe('Reiter Vaults steuert #lw-sl-vaults', tab('vaults').getAttribute('aria-controls') === 'lw-sl-vaults');
pruefe('Feld #lw-sl-vaults per JS im Inhalt angelegt, anfangs verborgen', !!alleEl['lw-sl-vaults'] && alleEl['lw-sl-vaults'].eltern === rolle && alleEl['lw-sl-vaults'].hidden);
pruefe('Reiterleiste liegt in der Kopfzeile (neben den Knöpfen), nicht als eigene Zeile', reiter.eltern === kopf && aside.kinder.indexOf(kopf) === 0);
pruefe('Reiter aria-label ohne «Gliederung»', reiter.getAttribute('aria-label') === 'Seiten, Ziele und Vaults');
pruefe('Segment vorhanden, Klasse lw-segment, role=group', !!seg && seg.getAttribute('class') === 'lw-segment' && seg.getAttribute('role') === 'group');
pruefe('Segment steht vor dem Inhalt (#lw-sl-rolle)', aside.kinder.indexOf(seg) === aside.kinder.indexOf(rolle) - 1);
var kMin = LW.test.ansichtKnopf('seiten'), kGl = LW.test.ansichtKnopf('gliederung');
pruefe('Segment-Knöpfe «Miniaturen» und «Gliederung»', kMin && kGl && kMin.textContent === 'Miniaturen' && kGl.textContent === 'Gliederung');
pruefe('Knopf «Gliederung» behält data-knopf=nav-auf', kGl.getAttribute('data-knopf') === 'nav-auf');

function zustand() {
  return { akt: LW.seitenReiter.aktuell(),
    tab: tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; }).map(function (t) { return t.getAttribute('data-reiter'); }).join(','),
    min: kMin.getAttribute('aria-pressed'), gl: kGl.getAttribute('aria-pressed'), segSicht: !seg.hidden,
    liste: !liste.hidden, nav: !nav.hidden, ziele: !ziele.hidden, suchen: alleEl['lw-suchen'] ? !alleEl['lw-suchen'].hidden : false, vaults: !alleEl['lw-sl-vaults'].hidden };
}

LW.seitenReiter.zeige('seiten', { ohneMerken: true, still: true });
var z = zustand();
pruefe('Start: Reiter Seiten, Miniaturen gedrückt, Liste sichtbar, Gliederung verborgen', z.akt === 'seiten' && z.tab === 'seiten' && z.min === 'true' && z.gl === 'false' && z.liste && !z.nav && z.segSicht);

LW.seitenReiter.zeige('gliederung');
z = zustand();
pruefe("zeige('gliederung'): aktuell() = 'gliederung'", z.akt === 'gliederung');
pruefe("zeige('gliederung'): Reiter «Seiten» gewählt, Schalter auf Gliederung", z.tab === 'seiten' && z.gl === 'true' && z.min === 'false');
pruefe("zeige('gliederung'): #lw-nav sichtbar, Seitenliste verborgen, Segment sichtbar", z.nav && !z.liste && z.segSicht);
pruefe("zeige('gliederung'): gemerkt = 'gliederung', Ereignis sl-reiter gemeldet", gemerkt['sl-reiter'] === 'gliederung' && meldungen[meldungen.length - 1] === 'gliederung');
pruefe('Reiter Seiten steuert #lw-nav', tab('seiten').getAttribute('aria-controls') === 'lw-nav');
pruefe('#lw-nav ist tabpanel, benannt durch den Schalter «Gliederung»', nav.getAttribute('role') === 'tabpanel' && nav.getAttribute('aria-labelledby') === 'lw-sl-ansicht-gliederung');

LW.seitenReiter.zeige('seiten');
z = zustand();
pruefe("zeige('seiten') (Befehl «Navigation» aus): Miniaturen, Liste sichtbar", z.akt === 'seiten' && z.min === 'true' && z.liste && !z.nav);
pruefe('Reiter Seiten steuert wieder #lw-seitenliste', tab('seiten').getAttribute('aria-controls') === 'lw-seitenliste');

kGl.klick();
pruefe('Klick auf Segment «Gliederung» zeigt Gliederung', zustand().akt === 'gliederung' && zustand().nav);
kMin.klick();
pruefe('Klick auf Segment «Miniaturen» zeigt Liste', zustand().akt === 'seiten' && zustand().liste && !zustand().nav);

tab('ziele').klick();
z = zustand();
pruefe('Reiter Ziele: Segment verborgen, Ziele sichtbar', z.akt === 'ziele' && z.tab === 'ziele' && !z.segSicht && z.ziele && !z.nav);
kGl.klick(); tab('ziele').klick(); tab('seiten').klick();
z = zustand();
pruefe('Zurück auf Reiter Seiten: letzte Ansicht (Gliederung) bleibt', z.akt === 'gliederung' && z.tab === 'seiten' && z.gl === 'true' && z.nav);
kMin.klick(); tab('ziele').klick(); tab('seiten').klick();
pruefe('Zurück auf Reiter Seiten: Miniaturen, wenn zuletzt Miniaturen', zustand().akt === 'seiten' && zustand().liste);

LW.seitenReiter.zeige('gliederung', { ohneMerken: true, still: true });
z = zustand();
pruefe('gemerkte Wahl «gliederung» beim Start: Reiter Seiten + Ansicht Gliederung', z.akt === 'gliederung' && z.tab === 'seiten' && z.gl === 'true');
pruefe('unbekannter Name fällt auf Seiten zurück', LW.seitenReiter.zeige('gibtsnicht', { ohneMerken: true }) === 'seiten');

/* Tastatur: Reiter mit Pfeilen (drei, Umlauf), roving tabindex */
LW.seitenReiter.zeige('seiten', { ohneMerken: true });
tab('seiten').taste('ArrowRight');
pruefe('Pfeil rechts: Seiten → Ziele, Fokus auf Reiter Ziele', zustand().akt === 'ziele' && fokus === tab('ziele'));
tab('ziele').taste('ArrowRight');
pruefe('Pfeil rechts: Ziele → Vaults', zustand().akt === 'vaults' && fokus === tab('vaults'));
tab('vaults').taste('ArrowRight');
pruefe('Pfeil rechts: Vaults → Seiten (Umlauf)', zustand().akt === 'seiten' && fokus === tab('seiten'));
tab('seiten').taste('ArrowLeft');
pruefe('Pfeil links: Seiten → Vaults (Umlauf)', zustand().akt === 'vaults');
tab('vaults').taste('Home'); tab('seiten').taste('End'); pruefe('Ende: letzter Reiter = Vaults', zustand().akt === 'vaults');
tab('ziele').taste('Home'); pruefe('Pos1: erster Reiter = Seiten', zustand().akt === 'seiten');
pruefe('roving tabindex: nur der gewählte Reiter hat tabindex 0', tabs.filter(function (t) { return t.getAttribute('tabindex') === '0'; }).length === 1 && tab('seiten').getAttribute('tabindex') === '0');
pruefe('Vaults: Feld ist tabpanel, benannt durch den Reiter', alleEl['lw-sl-vaults'].getAttribute('role') === 'tabpanel' && alleEl['lw-sl-vaults'].getAttribute('aria-labelledby') === 'lw-sl-reiter-vaults');
kGl.klick(); tab('seiten').taste('ArrowRight');
pruefe('Pfeil rechts bei Ansicht Gliederung wechselt zu Ziele', zustand().akt === 'ziele');
tab('ziele').taste('ArrowLeft');
pruefe('Pfeil links zurück zu Seiten zeigt die Ansicht Gliederung', zustand().akt === 'gliederung');
var e = kGl.taste('ArrowLeft');
pruefe('Segment: Pfeil links = Miniaturen, Fokus folgt', e.prevented && zustand().akt === 'seiten' && fokus === kMin);
kMin.taste('ArrowRight');
pruefe('Segment: Pfeil rechts = Gliederung, Fokus folgt', zustand().akt === 'gliederung' && fokus === kGl);
pruefe('Segment: genau ein Knopf aria-pressed=true', [kMin, kGl].filter(function (k) { return k.getAttribute('aria-pressed') === 'true'; }).length === 1);

/* Reiter Vaults: zeigen, Panel einmal zeichnen, Mehrfachaufruf, eingeklappter Bereich */
LW.seitenReiter.zeige('seiten', { ohneMerken: true, still: true });
var v0 = vpAufrufe;
LW.seitenReiter.zeige('vaults');
z = zustand();
pruefe("zeige('vaults'): aktuell() = 'vaults', Reiter gewählt, nur #lw-sl-vaults sichtbar, Segment verborgen", z.akt === 'vaults' && z.tab === 'vaults' && z.vaults && !z.liste && !z.nav && !z.ziele && !z.segSicht);
pruefe("zeige('vaults'): gemerkt, Ereignis gemeldet", gemerkt['sl-reiter'] === 'vaults' && meldungen[meldungen.length - 1] === 'vaults');
pruefe("zeige('vaults'): LW.vaultPanel genau einmal mit dem Feld aufgerufen", vpAufrufe === v0 + 1 && alleEl['lw-sl-vaults'].kinder.length === 1);
pruefe("zeige('vaults'): eingeklappter Seitenbereich wird geöffnet", bereichOffen && oeffnungen === 1);
LW.seitenReiter.zeige('vaults');
pruefe('nochmals zeige(vaults) im selben Reiter zeichnet nicht neu', vpAufrufe === v0 + 1);
tab('ziele').klick(); tab('vaults').klick();
pruefe('Wechsel weg und zurück zeichnet neu, ohne Doppelungen im Feld', vpAufrufe === v0 + 2 && alleEl['lw-sl-vaults'].kinder.length === 1);
LW.seitenReiter.zeige('vaults', { ohneMerken: true, still: true });
pruefe("Start mit gemerktem 'vaults': aktuell() = 'vaults'", LW.seitenReiter.aktuell() === 'vaults');
bereichOffen = false; oeffnungen = 0; tab('seiten').klick(); LW.seitenReiter.zeige('vaults', { ohneMerken: true, still: true });
pruefe('still: öffnet den Bereich nicht', oeffnungen === 0);
LW.vaultPanel = null; alleEl['lw-sl-vaults'].kinder.length = 0; tab('seiten').klick(); tab('vaults').klick();
pruefe('ohne LW.vaultPanel: Hinweis «Die Vault-Suche ist hier nicht eingebaut.»', alleEl['lw-sl-vaults'].kinder.length === 1 && alleEl['lw-sl-vaults'].kinder[0].textContent === 'Die Vault-Suche ist hier nicht eingebaut.');

/* Quelltext-Prüfungen (Befehl, CSS) */
var nq = fs.readFileSync(path.join(P, 'src', 'js', '54-navigation.js'), 'utf8');
pruefe("54-navigation.js: setze() ruft weiter zeige('gliederung') / zeige('seiten')", /zeige\(an \? 'gliederung' : 'seiten'/.test(nq));
pruefe("54-navigation.js: folge() reagiert auf name === 'gliederung'", /sichtbar = name === 'gliederung'/.test(nq));
var css = fs.readFileSync(path.join(P, 'src', 'css', '32-seitenleiste.css'), 'utf8');
var gh = fs.readFileSync(path.join(P, 'src', 'rest', '20-geruest.html'), 'utf8');
var kz = /<aside id="lw-seitenleiste"[\s\S]*?<div class="lw-sb-rolle"/.exec(gh);
pruefe('Gerüst: Reiterleiste steht in .lw-sb-werkzeug vor den Knöpfen fix/zu, nur einmal im Kopf', !!kz && /lw-sb-werkzeug">\s*<div id="lw-sl-reiter"[^>]*aria-label="Seiten, Ziele und Vaults"[\s\S]*data-aktion="fix"[\s\S]*data-aktion="zu"/.test(kz[0]) && (kz[0].match(/id="lw-sl-reiter"/g) || []).length === 1);
pruefe('CSS: Wort der Reiter nie sichtbar (kein Container-Query mehr)', !/@container[^{]*\{\s*#lw-sl-reiter/.test(css));
pruefe('CSS: #lw-sl-ansicht[hidden] ist verborgen', /#lw-sl-ansicht\[hidden\]\{display:none\}/.test(css));

console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' FEHLER' : ''));
process.exit(fehler ? 1 : 0);
