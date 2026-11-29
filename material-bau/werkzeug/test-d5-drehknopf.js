/* test-d5-drehknopf.js (D5): runder Drehknopf der Schriftgrösse im Band «Start» (src/js/14d-band-zeichner.js, typen.feld 'groesse').
   Aufruf: node material-bau/werkzeug/test-d5-drehknopf.js
   Lädt 14d-band-zeichner.js ohne Browser mit einer kleinen DOM-Attrappe; Befehle und Zeiger werden nachgespielt. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function lies(f) { return fs.readFileSync(path.join(P, f), 'utf8'); }

/* ---------- DOM-Attrappe ---------- */
var doc = { activeElement: null };
function Knoten(tag) { this.tag = tag; this.attrs = {}; this.kinder = []; this.l = {}; this.parentNode = null; this.value = ''; this.textContent = ''; }
Knoten.prototype = {
  setAttribute: function (n, v) { this.attrs[n] = String(v); if (n === 'value') this.value = String(v); },
  getAttribute: function (n) { return n in this.attrs ? this.attrs[n] : null; },
  hasAttribute: function (n) { return n in this.attrs; },
  removeAttribute: function (n) { delete this.attrs[n]; },
  appendChild: function (k) { k.parentNode = this; this.kinder.push(k); return k; },
  addEventListener: function (n, f) { (this.l[n] = this.l[n] || []).push(f); },
  feuere: function (n, e) {
    e = e || {}; e.type = n; e.target = e.target || this; e.preventDefault = function () { e.verhindert = true; }; e.stopPropagation = function () {};
    (this.l[n] || []).forEach(function (f) { f(e); }); return e;
  },
  focus: function () { if (doc.activeElement !== this) { var alt = doc.activeElement; doc.activeElement = this; if (alt && alt.feuere) alt.feuere('blur'); this.feuere('focus'); } },
  blur: function () { if (doc.activeElement === this) { doc.activeElement = null; this.feuere('blur'); } },
  select: function () { this.ausgewaehlt = true; },
  setPointerCapture: function () {},
  getBoundingClientRect: function () { return { left: 80, top: 80, width: 40, height: 40, right: 120, bottom: 120 }; }
};
function el(tag, attrs, kinder) {
  var k = new Knoten(tag);
  Object.keys(attrs || {}).forEach(function (n) { if (n === 'text') k.textContent = attrs[n]; else if (n !== 'on') k.setAttribute(n, attrs[n]); });
  if (kinder) (Array.isArray(kinder) ? kinder : [kinder]).forEach(function (c) { if (c) k.appendChild(c); });
  return k;
}
doc.createElementNS = function (ns, tag) { return new Knoten(tag); };
doc.createElement = function (tag) { return new Knoten(tag); };
doc.getElementById = function () { return null; };
doc.querySelector = function () { return null; };
doc.querySelectorAll = function () { return []; };
doc.addEventListener = function () {};
doc.body = new Knoten('body');

/* ---------- Zeitgeber und Befehle ---------- */
var zeit = [];
function setT(f, ms) { zeit.push(f); return zeit.length; }
function clearT(id) { if (id) zeit[id - 1] = null; }
function ablauf() { var l = zeit; zeit = []; l.forEach(function (f) { if (f) f(); }); }
var zust = { wert: 11, ziel: 'markierter Text', aktiv: true }, aufrufe = [], menue = null;
var LW = {
  ui: { el: el, sym: function () { return el('svg'); } },
  an: function () {}, zustand: {}, befehle: {}, SCHRIFTGROESSEN: [8, 9, 10, 10.5, 11, 12, 14],
  befehlAktiv: function () { return zust.aktiv; },
  fuehreAus: function (b, arg) { aufrufe.push({ b: b, arg: arg }); if (arg && arg.wert != null) zust.wert = arg.wert; return true; }
};
LW.bandHilfen = {
  mitFokus: function (fn) { return fn(); }, befehlFuer: function () { return 'text.groesse'; },
  zielWert: function () { return zust.wert; }, zielText: function () { return zust.ziel; }, zielName: function () { return null; },
  wahlMenu: function (anker, eintraege, kopf) { menue = { eintraege: eintraege, kopf: kopf }; }
};
var kontext = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String, parseFloat: parseFloat, isNaN: isNaN,
  document: doc, setTimeout: setT, clearTimeout: clearT, requestAnimationFrame: function () {}, LW: LW };
kontext.window = kontext; kontext.window.addEventListener = function () {}; kontext.window.LW = LW;
vm.createContext(kontext);
var quelle14d = lies('src/js/14d-band-zeichner.js');
vm.runInContext(quelle14d, kontext, { filename: '14d-band-zeichner.js' });
var B = LW.bandO, DK = B.drehknopf;

/* ---------- Aufbau ---------- */
var wrap = B.typ('feld')({ feld: 'groesse', taste: 'SG' });
function finde(k, bed) { if (bed(k)) return k; for (var i = 0; i < k.kinder.length; i++) { var r = finde(k.kinder[i], bed); if (r) return r; } return null; }
var knopf = finde(wrap, function (k) { return (k.attrs['class'] || '') === 'lw-bo-drehknopf'; });
var inp = finde(wrap, function (k) { return k.tag === 'input'; });
var pfeil = finde(wrap, function (k) { return (k.attrs['class'] || '') === 'lw-bo-groesse-pfeil'; });
var einheit = finde(wrap, function (k) { return (k.attrs['class'] || '') === 'lw-bo-dk-einheit'; });
pruefe('D5 Drehknopf ist ein Schieberegler 1 bis 96', knopf && knopf.attrs.role === 'slider' && knopf.attrs['aria-valuemin'] === '1' && knopf.attrs['aria-valuemax'] === '96');
pruefe('D5 «pt» steht rechts neben dem Knopf', einheit && einheit.textContent === 'pt' && wrap.kinder.indexOf(einheit) === wrap.kinder.indexOf(knopf) + 1);
pruefe('D5 Zahl steht im Knopf (Eingabefeld)', inp && inp.parentNode === knopf && inp.value === '11');
pruefe('D5 Liste ▾ vorhanden', !!pfeil && pfeil.attrs['aria-haspopup'] === 'menu');
pruefe('D5 kein alter Drehregler-Knopf und kein Kombifeld', !finde(wrap, function (k) { return /lw-bo-dreh-knopf|lw-bo-groesse-kombi/.test(k.attrs['class'] || ''); }));
pruefe('D5 Knopf frei bei markiertem Text', !knopf.hasAttribute('aria-disabled'));
pruefe('D5 Marke zeigt 11 pt', /rotate\(-?[\d.]+ 20 20\)/.test(finde(wrap, function (k) { return k.tag === 'g'; }).attrs.transform));

/* ---------- Rechnen ---------- */
pruefe('D5 Winkel Minimum -135', DK.winkel(1) === -135);
pruefe('D5 Winkel Maximum 135', DK.winkel(96) === 135);
pruefe('D5 Winkel Mitte 0', DK.winkel(48.5) === 0);
pruefe('D5 hoch ziehen = grösser', DK.ausZug(11, 0, -30) === 21);
pruefe('D5 rechts ziehen = grösser', DK.ausZug(11, 30, 0) === 21);
pruefe('D5 runter ziehen = kleiner, unten bei 1', DK.ausZug(11, 0, 30) === 1 && DK.ausZug(11, 0, 9) === 8);
pruefe('D5 oben bei 96', DK.ausZug(90, 300, 0) === 96 && DK.klemme(200) === 96);
pruefe('D5 Umschalt = 10er-Schritt', DK.schritt(11, 1, true) === 21 && DK.schritt(11, -1, false) === 10);

/* ---------- Mausrad: viele Rasten, ein Befehl ---------- */
function wert() { return knopf.attrs['aria-valuenow']; }
knopf.feuere('wheel', { deltaY: -100 }); knopf.feuere('wheel', { deltaY: -100 }); knopf.feuere('wheel', { deltaY: -100 });
pruefe('D5 Rad zeigt sofort 14, Befehl noch nicht', wert() === '14' && aufrufe.length === 0);
ablauf();
pruefe('D5 Rad: nach der Pause genau ein Befehl mit 14, ohne «zusammen»', aufrufe.length === 1 && aufrufe[0].b === 'text.groesse' && aufrufe[0].arg.wert === 14 && aufrufe[0].arg.zusammen === false);
knopf.feuere('wheel', { deltaY: 100 }); ablauf();
pruefe('D5 Rad runter: 13', aufrufe.length === 2 && aufrufe[1].arg.wert === 13);

/* ---------- Pfeiltasten ---------- */
aufrufe.length = 0;
var e1 = knopf.feuere('keydown', { key: 'ArrowUp', shiftKey: true });
pruefe('D5 Umschalt+Pfeil hoch: +10 (Anzeige 23), Standardverhalten verhindert', wert() === '23' && e1.verhindert);
knopf.feuere('keydown', { key: 'ArrowRight' }); knopf.feuere('keydown', { key: 'ArrowDown' }); knopf.feuere('keydown', { key: 'ArrowLeft' });
ablauf();
pruefe('D5 Pfeiltasten: eine Gruppe = ein Befehl mit 22', aufrufe.length === 1 && aufrufe[0].arg.wert === 22);
aufrufe.length = 0;
knopf.feuere('keydown', { key: 'Home' }); ablauf();
pruefe('D5 Home = 1', aufrufe.length === 1 && aufrufe[0].arg.wert === 1);
aufrufe.length = 0;
knopf.feuere('keydown', { key: 'End' }); ablauf();
pruefe('D5 End = 96', aufrufe.length === 1 && aufrufe[0].arg.wert === 96);

/* ---------- Ziehen: viele Bewegungen, ein Befehl ---------- */
zust.wert = 20; B.aktualisiere(); aufrufe.length = 0;
knopf.feuere('pointerdown', { button: 0, clientX: 100, clientY: 100, pointerId: 1 });
knopf.feuere('pointermove', { clientX: 100, clientY: 90 });
knopf.feuere('pointermove', { clientX: 100, clientY: 80 });
knopf.feuere('pointermove', { clientX: 100, clientY: 70 });
pruefe('D5 Ziehen zeigt live 30, Befehl noch nicht', wert() === '30' && aufrufe.length === 0);
knopf.feuere('pointerup', {});
pruefe('D5 Loslassen: genau ein Befehl mit 30 (ein Rückgängig-Schritt)', aufrufe.length === 1 && aufrufe[0].arg.wert === 30);
ablauf();
pruefe('D5 danach kein zweiter Befehl', aufrufe.length === 1);

/* ---------- Klick auf die Zahl = Eintippen ---------- */
aufrufe.length = 0;
knopf.feuere('pointerdown', { button: 0, clientX: 101, clientY: 99, pointerId: 2 });
knopf.feuere('pointerup', {});
pruefe('D5 Klick auf die Zahl: Eingabefeld hat den Fokus, Zahl markiert', doc.activeElement === inp && inp.ausgewaehlt === true && aufrufe.length === 0);
inp.value = '18,5'; inp.feuere('keydown', { key: 'Enter' });
pruefe('D5 Eintippen 18,5 + Enter: Befehl mit 18.5', aufrufe.length === 1 && aufrufe[0].arg.wert === 18.5 && doc.activeElement === knopf);
aufrufe.length = 0;
knopf.feuere('pointerdown', { button: 0, clientX: 101, clientY: 99, pointerId: 3 }); knopf.feuere('pointerup', {});
inp.value = '500'; inp.feuere('keydown', { key: 'Enter' });
pruefe('D5 Eintippen 500 wird auf 96 begrenzt', aufrufe.length === 1 && aufrufe[0].arg.wert === 96);
aufrufe.length = 0;
knopf.feuere('pointerdown', { button: 0, clientX: 101, clientY: 99, pointerId: 4 }); knopf.feuere('pointerup', {});
inp.value = '40'; inp.feuere('keydown', { key: 'Escape' });
pruefe('D5 Escape verwirft das Eintippen', aufrufe.length === 0 && doc.activeElement === knopf);

/* ---------- Liste ▾ ---------- */
aufrufe.length = 0; zust.wert = 11;
pfeil.feuere('click', {});
pruefe('D5 ▾ öffnet die Word-Liste über wahlMenu, ohne Drehregler-Eintrag', menue && menue.eintraege.length === 7 && menue.eintraege[0].text === '8 Pt.' && !menue.eintraege.some(function (x) { return /Drehregler/.test(x.text || ''); }));
pruefe('D5 aktueller Wert ist in der Liste gewählt', menue.eintraege.filter(function (x) { return x.gewaehlt; }).map(function (x) { return x.text; }).join() === '11 Pt.');
menue.eintraege[5].aktion();
pruefe('D5 Listeneintrag 12 Pt. setzt 12 über denselben Befehl', aufrufe.length === 1 && aufrufe[0].b === 'text.groesse' && aufrufe[0].arg.wert === 12);

/* ---------- Gesperrt, und Zusatzbefund aria-disabled ---------- */
aufrufe.length = 0; zust.aktiv = 'Markiere zuerst Text.'; zust.ziel = null; B.aktualisiere();
pruefe('D5 gesperrt: Knopf, Zahl und ▾ aria-disabled', knopf.attrs['aria-disabled'] === 'true' && inp.attrs['aria-disabled'] === 'true' && pfeil.attrs['aria-disabled'] === 'true');
knopf.feuere('wheel', { deltaY: -100 }); knopf.feuere('keydown', { key: 'ArrowUp' }); knopf.feuere('pointerdown', { button: 0, clientX: 100, clientY: 100, pointerId: 5 }); ablauf();
pruefe('D5 gesperrt: kein Befehl über Rad, Tasten, Zug', aufrufe.length === 0);
/* Befund: Wird erst markiert und läuft der Aktualisierer (Auswahl-Ereignis + 60 ms) noch nicht, darf der Knopf nicht grau bleiben. */
zust.aktiv = true; zust.ziel = 'markierter Text';
knopf.feuere('pointerenter', {});
pruefe('D5 Zeigerkontakt frischt den Zustand auf (nicht länger grau trotz Markierung)', !knopf.hasAttribute('aria-disabled') && !pfeil.hasAttribute('aria-disabled'));
zust.aktiv = 'Markiere zuerst Text.'; zust.ziel = null; B.aktualisiere();
zust.aktiv = true; zust.ziel = 'markierter Text';
knopf.feuere('wheel', { deltaY: -100 }); ablauf();
pruefe('D5 Rad greift sofort nach der Markierung, auch ohne Aktualisierer', aufrufe.length === 1);

/* ---------- Band-Daten, Befehle, Farben ---------- */
var daten = lies('src/js/14c-band-daten.js');
pruefe('D5 A▲/A▼ nicht mehr im Band Start', !/b: 'text\.groesse-(plus|minus)'/.test(daten) && daten.indexOf("feld: 'groesse'") > 0);
var befehle = lies('src/js/14i-band-befehle.js');
pruefe('D5 Befehle text.groesse-plus/-minus bleiben bestehen', /LW\.befehl\('text\.groesse-plus'/.test(befehle) && /LW\.befehl\('text\.groesse-minus'/.test(befehle));
pruefe('D5 alter Drehregler-Knopf und Popover sind aus dem Zeichner entfernt', !/oeffneDrehPop|lw-bo-dreh-knopf|fuelleDreh/.test(quelle14d));
var css = lies('src/css/31b-band-office.css');
var a = css.indexOf('/* D5:'), b = css.indexOf('/* =====', a);
var block = css.slice(a, b);
pruefe('D5 CSS: keine festen Farbwerte, Marke in der Auswahlfarbe', a > 0 && !/#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(block) && /\.lw-bo-dk-strich\{stroke:var\(--auswahl-strich\)/.test(block));

console.log('test-d5-drehknopf: ' + ok + ' OK, ' + fehler + ' Fehler');
process.exit(fehler ? 1 : 0);
