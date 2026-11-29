/* test-d8-gliederung.js (D8): Seitenleiste mit drei Reitern (Seiten, Suchen, Ziele); «Gliederung» ist die zweite Ansicht von «Seiten»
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
}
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
var aside = neu('aside', {}), reiter = neu('div', { id: 'lw-sl-reiter' }), rolle = neu('div', { id: 'lw-sl-rolle' });
var nav = neu('div', { id: 'lw-nav', hidden: '' }), liste = neu('div', { id: 'lw-seitenliste' }), ziele = neu('div', { id: 'lw-ziele', hidden: '' });
aside.appendChild(reiter); aside.appendChild(rolle); rolle.appendChild(nav); rolle.appendChild(liste); rolle.appendChild(ziele);
var gemerkt = {}, meldungen = [];
var LW = { ui: { el: el, sym: function (n) { return neu('svg', { 'data-sym': n }); } }, glas: { ruhig: function () { return true; } },
  ablage: { merke: function (k, v) { gemerkt[k] = v; } }, melde: function (n, d) { meldungen.push(d && d.name); } };
var kontext = { LW: LW, document: { getElementById: function (id) { return alleEl[id] || null; } } };
kontext.window = kontext; vm.createContext(kontext);

/* ---------- Abschnitt aus 11-seiten.js ---------- */
var quelle = fs.readFileSync(path.join(P, 'src', 'js', '11-seiten.js'), 'utf8');
var a = quelle.indexOf('/* ---------- Umschalter Seiten / Suchen / Ziele'), b = quelle.indexOf('LW.seitenReiter = {');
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
pruefe('Reiter: Seiten, Suchen, Ziele (keine Gliederung)', tabs.map(function (t) { return t.getAttribute('data-reiter'); }).join(',') === 'seiten,suchen,ziele' && !tab('gliederung'));
pruefe('Reiter aria-label ohne «Gliederung»', reiter.getAttribute('aria-label') === 'Seiten, Suchen, Ziele');
pruefe('Segment vorhanden, Klasse lw-segment, role=group', !!seg && seg.getAttribute('class') === 'lw-segment' && seg.getAttribute('role') === 'group');
pruefe('Segment steht vor dem Inhalt (#lw-sl-rolle)', aside.kinder.indexOf(seg) === aside.kinder.indexOf(rolle) - 1);
var kMin = LW.test.ansichtKnopf('seiten'), kGl = LW.test.ansichtKnopf('gliederung');
pruefe('Segment-Knöpfe «Miniaturen» und «Gliederung»', kMin && kGl && kMin.textContent === 'Miniaturen' && kGl.textContent === 'Gliederung');
pruefe('Knopf «Gliederung» behält data-knopf=nav-auf', kGl.getAttribute('data-knopf') === 'nav-auf');

function zustand() {
  return { akt: LW.seitenReiter.aktuell(),
    tab: tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; }).map(function (t) { return t.getAttribute('data-reiter'); }).join(','),
    min: kMin.getAttribute('aria-pressed'), gl: kGl.getAttribute('aria-pressed'), segSicht: !seg.hidden,
    liste: !liste.hidden, nav: !nav.hidden, ziele: !ziele.hidden, suchen: alleEl['lw-suchen'] ? !alleEl['lw-suchen'].hidden : false };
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

tab('suchen').klick();
z = zustand();
pruefe('Reiter Suchen: Segment verborgen, nur Suchen sichtbar, Reiter Suchen gewählt', z.akt === 'suchen' && z.tab === 'suchen' && !z.segSicht && z.suchen && !z.liste && !z.nav);
tab('ziele').klick();
z = zustand();
pruefe('Reiter Ziele: Segment verborgen, Ziele sichtbar', z.akt === 'ziele' && z.tab === 'ziele' && !z.segSicht && z.ziele && !z.nav);
kGl.klick(); tab('suchen').klick(); tab('seiten').klick();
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
pruefe('Pfeil rechts: Seiten → Suchen, Fokus auf Reiter Suchen', zustand().akt === 'suchen' && fokus === tab('suchen'));
tab('suchen').taste('ArrowRight');
pruefe('Pfeil rechts: Suchen → Ziele', zustand().akt === 'ziele');
tab('ziele').taste('ArrowRight');
pruefe('Pfeil rechts: Ziele → Seiten (Umlauf)', zustand().akt === 'seiten' && fokus === tab('seiten'));
tab('seiten').taste('ArrowLeft');
pruefe('Pfeil links: Seiten → Ziele (Umlauf)', zustand().akt === 'ziele');
tab('ziele').taste('End'); pruefe('Ende: letzter Reiter = Ziele', zustand().akt === 'ziele');
tab('ziele').taste('Home'); pruefe('Pos1: erster Reiter = Seiten', zustand().akt === 'seiten');
pruefe('roving tabindex: nur der gewählte Reiter hat tabindex 0', tabs.filter(function (t) { return t.getAttribute('tabindex') === '0'; }).length === 1 && tab('seiten').getAttribute('tabindex') === '0');
kGl.klick(); tab('seiten').taste('ArrowRight');
pruefe('Pfeil rechts bei Ansicht Gliederung wechselt zu Suchen', zustand().akt === 'suchen');
tab('suchen').taste('ArrowLeft');
pruefe('Pfeil links zurück zu Seiten zeigt die Ansicht Gliederung', zustand().akt === 'gliederung');
var e = kGl.taste('ArrowLeft');
pruefe('Segment: Pfeil links = Miniaturen, Fokus folgt', e.prevented && zustand().akt === 'seiten' && fokus === kMin);
kMin.taste('ArrowRight');
pruefe('Segment: Pfeil rechts = Gliederung, Fokus folgt', zustand().akt === 'gliederung' && fokus === kGl);
pruefe('Segment: genau ein Knopf aria-pressed=true', [kMin, kGl].filter(function (k) { return k.getAttribute('aria-pressed') === 'true'; }).length === 1);

/* Quelltext-Prüfungen (Befehl, CSS) */
var nq = fs.readFileSync(path.join(P, 'src', 'js', '54-navigation.js'), 'utf8');
pruefe("54-navigation.js: setze() ruft weiter zeige('gliederung') / zeige('seiten')", /zeige\(an \? 'gliederung' : 'seiten'/.test(nq));
pruefe("54-navigation.js: folge() reagiert auf name === 'gliederung'", /sichtbar = name === 'gliederung'/.test(nq));
var css = fs.readFileSync(path.join(P, 'src', 'css', '32-seitenleiste.css'), 'utf8');
pruefe('CSS: #lw-sl-ansicht[hidden] ist verborgen', /#lw-sl-ansicht\[hidden\]\{display:none\}/.test(css));

console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' FEHLER' : ''));
process.exit(fehler ? 1 : 0);
