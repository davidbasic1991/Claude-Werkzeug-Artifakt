/* test-ablage-rueckfall.js: prüft den «B+ Speichern im Ordner»-Ablauf (src/js/03-ablage-datei.js und 04-ablage.js) gegen einen Nachbau von desktop.fs
   auf einem Testordner. Testfälle 1–7 aus der Spezifikation (scratchpad/speicher/SPEZ.md, Abschnitt «Testfälle»).
   Aufruf: node material-bau/werkzeug/test-ablage-rueckfall.js [Testordner]
   Standard-Testordner: …/scratchpad/speicher/rf-test. Er wird beim Start und vor jedem Fall leergeräumt. Alle «~/»-Pfade zeigen dorthin.
   Jeder Fall lädt 03 und 04 in einen FRISCHEN vm-Kontext. Attrappen: localStorage, Konto-Datenbank (db), Benutzer (user), desktop (fs, permissions),
   LW.ui (frage, dialog, knopf, toast, el), ein kleines DOM. Der Dialog wird «gedrückt» (Knopf-Aktion, sonst beimSchliessen).
   Ein Dialog-Knopf ohne Aktion, der einen Wert zurückgibt, beendet den Dialog mit diesem Wert; ohne Wert ruft die Attrappe beimSchliessen. */
'use strict';
var fsr = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), os = require('os');
var BlobNode = require('buffer').Blob;
var QUELLE_DATEI = path.join(__dirname, '..', '..', 'src', 'js', '03-ablage-datei.js');
var QUELLE_ABLAGE = path.join(__dirname, '..', '..', 'src', 'js', '04-ablage.js');
var ROOT = path.resolve(process.argv[2] || '/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/speicher/rf-test');
var ORDNER_ECHT = path.join(ROOT, 'Bau', 'Lernwerkzeug-Artefakt', 'Daten');
var BAND_ID = 'lw-datei-band';
var ok = 0, schlecht = 0;

if (ROOT.split(path.sep).length < 5 || ROOT === os.homedir()) throw new Error('Testordner zu nah an einem echten Ordner: ' + ROOT);

function pruefe(was, bed, extra) {
  if (bed) { ok++; console.log('  ok   ' + was); }
  else { schlecht++; console.log('  FEHL ' + was + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); }
}
function warte(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
async function warteBis(fn, ms) {
  var t0 = Date.now();
  while (Date.now() - t0 < ms) { if (fn()) return true; await warte(20); }
  return !!fn();
}
/* Gleichheit unabhängig von der Reihenfolge der Schlüssel */
function kanonisch(x) {
  if (Array.isArray(x)) return '[' + x.map(kanonisch).join(',') + ']';
  if (x && typeof x === 'object') return '{' + Object.keys(x).sort().map(function (k) { return JSON.stringify(k) + ':' + kanonisch(x[k]); }).join(',') + '}';
  return JSON.stringify(x);
}
function md5(s) { return crypto.createHash('md5').update(s).digest('hex'); }

/* ---------- Testordner ---------- */
function frischerOrdner() { fsr.rmSync(ROOT, { recursive: true, force: true }); fsr.mkdirSync(ORDNER_ECHT, { recursive: true }); }
/* Schlüssel → Dateiname: in diesem Test nur a-z 0-9 _ - (wie 03 sie unverändert lässt) */
function dateiVon(key) { return key + '.json'; }
function schreibeInhalt(obj) {
  Object.keys(obj).forEach(function (k) { fsr.writeFileSync(path.join(ORDNER_ECHT, dateiVon(k)), JSON.stringify(obj[k])); });
}
function ordnerStand() {
  var aus = {};
  fsr.readdirSync(ORDNER_ECHT, { withFileTypes: true }).forEach(function (e) {
    if (e.isFile()) aus[e.name] = md5(fsr.readFileSync(path.join(ORDNER_ECHT, e.name)));
  });
  return aus;
}
function aenderungen(vorher, nachher) {
  var neu = [], weg = [], geaendert = [];
  Object.keys(nachher).forEach(function (n) { if (!(n in vorher)) neu.push(n); else if (vorher[n] !== nachher[n]) geaendert.push(n); });
  Object.keys(vorher).forEach(function (n) { if (!(n in nachher)) weg.push(n); });
  return { neu: neu.sort(), weg: weg.sort(), geaendert: geaendert.sort() };
}
function lesJson(p) { return JSON.parse(fsr.readFileSync(p, 'utf8')); }

/* ---------- Testinhalt: Konto und Ordner mit echten Schlüsselformen ----------
   d-<id> = Kopf {gen, teile, zeit}; d-<id>-g<gen>-t<i> = Teil {i, text}; fl-<id> = Fassungen; f-<id>-<fid>-t<i> = Fassungsteil.
   Verzeichnis: index = {dokumente: {id: {titel, geaendert, korb?}}}. */
function dokument(id, o) {
  var gen = o.gen || 1, texte = o.texte, teile = {}, idx = { titel: o.titel, geaendert: o.geaendert };
  if (o.korb) idx.korb = o.korb;
  teile['d-' + id] = { gen: gen, teile: texte.length, zeit: o.geaendert };
  texte.forEach(function (t, i) { teile['d-' + id + '-g' + gen + '-t' + i] = { i: i, text: t }; });
  if (o.fassung) {
    teile['fl-' + id] = { fassungen: [{ fid: 'a1', zeit: o.geaendert, name: 'Fassung ' + id, auto: false, teile: 1, seiten: 1, zeichen: 10 }] };
    teile['f-' + id + '-a1-t0'] = { i: 0, text: JSON.stringify({ titel: 'Fassung ' + id, seiten: [] }) };
  }
  return { id: id, idx: idx, teile: teile };
}
function zusammen(liste) {
  var out = {}, dok = {};
  liste.forEach(function (d) { dok[d.id] = d.idx; Object.assign(out, d.teile); });
  out['index'] = { dokumente: dok };
  return out;
}
function kontoInhalt(mitBeide) {
  var l = [
    dokument('ko', { texte: ['ko-Teil 0', 'ko-Teil 1'], titel: 'Nur im Konto', geaendert: '2026-11-20T10:00:00.000Z', fassung: true }),
    dokument('papier', { texte: ['Papierkorb im Konto'], titel: 'Papierkorb im Konto', geaendert: '2026-11-22T08:00:00.000Z', korb: '2026-11-22T08:30:00.000Z' })
  ];
  if (mitBeide) l.push(
    dokument('beide-neuer-konto', { gen: 2, texte: ['NEU im Konto'], titel: 'Beide, Konto neuer', geaendert: '2026-11-25T09:00:00.000Z' }),
    dokument('beide-neuer-ordner', { gen: 1, texte: ['alt im Konto'], titel: 'Beide, Ordner neuer', geaendert: '2026-11-26T09:00:00.000Z' }),
    dokument('beide-gleich', { gen: 1, texte: ['gleich'], titel: 'Beide, gleich', geaendert: '2026-11-26T12:00:00.000Z' }));
  return zusammen(l);
}
function ordnerInhalt(mitBeide) {
  var l = [
    dokument('nur-ordner', { texte: ['Dokument nur im Ordner'], titel: 'Nur im Ordner', geaendert: '2026-11-21T10:00:00.000Z' }),
    dokument('papier-ordner', { texte: ['Papierkorb nur im Ordner'], titel: 'Papierkorb nur im Ordner', geaendert: '2026-11-23T08:00:00.000Z', korb: '2026-11-23T08:30:00.000Z' })
  ];
  if (mitBeide) l.push(
    dokument('beide-neuer-konto', { gen: 1, texte: ['alt im Ordner'], titel: 'Beide, Konto neuer', geaendert: '2026-11-24T09:00:00.000Z', korb: '2026-11-24T10:00:00.000Z' }),
    dokument('beide-neuer-ordner', { gen: 2, texte: ['NEU im Ordner'], titel: 'Beide, Ordner neuer', geaendert: '2026-11-27T09:00:00.000Z' }),
    dokument('beide-gleich', { gen: 1, texte: ['gleich'], titel: 'Beide, gleich', geaendert: '2026-11-26T12:00:00.000Z' }));
  return zusammen(l);
}

/* ---------- Nachbau von desktop.fs (Pfade «~/…» auf ROOT; Schreiben nur unter ROOT) ---------- */
function nachbauFs(protokoll) {
  function echt(p) { return p.slice(0, 2) === '~/' ? path.join(ROOT, p.slice(2)) : p; }
  function darf(e) { return e.indexOf(ROOT + path.sep) === 0; }
  function sperre(wie, p) {
    var e = echt(p);
    protokoll.push({ wie: wie, pfad: e });
    if (!darf(e)) { var err = new Error('EPERM: Schreiben nicht erlaubt: ' + p); err.code = 'EPERM'; throw err; }
  }
  return {
    exists: async function (p) { return fsr.existsSync(echt(p)); },
    readFile: async function (p, enc) { return fsr.readFileSync(echt(p), enc || undefined); },
    readdir: async function (p) { return fsr.readdirSync(echt(p), { withFileTypes: true }).map(function (e) { return { name: e.name, isDirectory: e.isDirectory(), isFile: e.isFile(), isSymbolicLink: e.isSymbolicLink() }; }); },
    mkdir: async function (p, o) { sperre('mkdir', p); fsr.mkdirSync(echt(p), o); },
    writeFile: async function (p, t, enc) { sperre('writeFile', p); fsr.writeFileSync(echt(p), t, enc); },
    rename: async function (a, b) { sperre('rename', a); sperre('rename', b); fsr.renameSync(echt(a), echt(b)); },
    rm: async function (p, o) { sperre('rm', p); fsr.rmSync(echt(p), { force: !!(o && o.force) }); }
  };
}

/* ---------- Konto-Datenbank-Attrappe: collection(pfad).doc(k).get/set/delete ---------- */
function kontoAttrappe(inhalt, fehlt) {
  var store = {}, zaehl = { set: 0, del: 0 };
  fehlt = fehlt || [];
  var PFAD = 'data/users/u1/';
  Object.keys(inhalt).forEach(function (k) { store[PFAD + k] = JSON.parse(JSON.stringify(inhalt[k])); });
  return {
    store: store, zaehl: zaehl,
    snapshot: function () { var o = {}; Object.keys(store).sort().forEach(function (k) { o[k] = store[k]; }); return JSON.stringify(o); },
    collection: function (pfad) {
      return { doc: function (k) {
        var voll = pfad + '/' + k;
        return {
          get: async function () { if (fehlt.indexOf(k) >= 0) throw new Error('Konto-Index nicht lesbar (Test)'); var da = Object.prototype.hasOwnProperty.call(store, voll); return { exists: da, data: function () { return JSON.parse(JSON.stringify(store[voll])); } }; },
          set: async function (v) { zaehl.set++; store[voll] = JSON.parse(JSON.stringify(v)); },
          delete: async function () { zaehl.del++; delete store[voll]; }
        };
      } };
    }
  };
}

/* ---------- Attrappe eines kleinen DOM ---------- */
function baueDom() {
  function Textknoten(t) { this.nodeType = 3; this.textContent = t; this.parent = null; }
  Textknoten.prototype.remove = function () { entfernen(this); };
  function entfernen(n) { if (n.parent) { var k = n.parent.kinder, i = k.indexOf(n); if (i >= 0) k.splice(i, 1); n.parent = null; } }
  function Knoten(tag) {
    this.nodeType = 1; this.tagName = tag.toUpperCase(); this.kinder = []; this.attrs = {}; this.hoerer = {}; this.style = {};
    this.parent = null; this.className = ''; this.value = '';
    this.classList = { add: function () {}, remove: function () {}, contains: function () { return false; } };
  }
  Knoten.prototype = {
    get id() { return this.attrs.id || ''; }, set id(v) { this.attrs.id = String(v); },
    get children() { return this.kinder.filter(function (k) { return k.nodeType === 1; }); },
    get firstChild() { return this.kinder[0] || null; },
    get lastChild() { return this.kinder[this.kinder.length - 1] || null; },
    get parentNode() { return this.parent; },
    get isConnected() { var n = this; while (n) { if (n === dom.document.body) return true; n = n.parent; } return false; },
    get textContent() { return this.kinder.map(function (k) { return k.textContent; }).join(''); },
    set textContent(t) { this.kinder.forEach(function (k) { k.parent = null; }); this.kinder = t ? [new Textknoten(String(t))] : []; if (this.kinder[0]) this.kinder[0].parent = this; },
    appendChild: function (c) { entfernen(c); c.parent = this; this.kinder.push(c); return c; },
    insertBefore: function (neu, ref) {
      entfernen(neu);
      var i = ref ? this.kinder.indexOf(ref) : -1;
      if (i < 0) this.kinder.push(neu); else this.kinder.splice(i, 0, neu);
      neu.parent = this; return neu;
    },
    remove: function () { entfernen(this); },
    removeChild: function (c) { if (c.parent !== this) throw new Error('removeChild: kein Kind'); entfernen(c); return c; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    removeAttribute: function (k) { delete this.attrs[k]; },
    addEventListener: function (n, f) { (this.hoerer[n] = this.hoerer[n] || []).push(f); },
    focus: function () {}, scrollIntoView: function () {}
  };
  var dom = {
    document: null, body: null
  };
  dom.body = new Knoten('body');
  dom.document = {
    body: dom.body, head: new Knoten('head'),
    createElement: function (t) { return new Knoten(t); },
    createTextNode: function (t) { return new Textknoten(String(t)); },
    getElementById: function (id) { var f = alle(dom.body, function (n) { return n.attrs && n.attrs.id === id; }); return f[0] || null; }
  };
  dom.alle = alle;
  return dom;
}
function alle(n, f, aus) {
  aus = aus || [];
  if (n.nodeType === 1 && f(n)) aus.push(n);
  (n.kinder || []).forEach(function (k) { alle(k, f, aus); });
  return aus;
}

/* ---------- Welt eines Falls: frischer vm-Kontext mit 03 und 04 ---------- */
function kontoAus(w) {
  var o = {};
  Object.keys(w.konto.store).forEach(function (k) { o[k.slice('data/users/u1/'.length)] = w.konto.store[k]; });
  return o;
}
function baueWelt(opt) {
  if (!opt.behalteOrdner) frischerOrdner();
  var protokoll = [];
  var zustand = { stand: opt.stand || 'prompt', erlaubt: opt.erlaubt || 'granted', requests: 0, manage: 0 };
  var merk = Object.assign({}, opt.merker || {});
  var storeLS = new Map(Object.keys(merk).map(function (k) { return [k, String(merk[k])]; }));
  var localStorage = {
    getItem: function (k) { return storeLS.has(k) ? storeLS.get(k) : null; },
    setItem: function (k, v) { storeLS.set(k, String(v)); },
    removeItem: function (k) { storeLS.delete(k); }
  };
  var dom = baueDom();
  var konto = kontoAttrappe(opt.kontoInhalt || kontoInhalt(opt.mitBeide !== false), opt.kontoFehlt);
  var ordnerVorher = ordnerInhalt(opt.mitBeide !== false);
  if (!opt.behalteOrdner) schreibeInhalt(ordnerVorher);
  /* Ordner war schon aktiv: die einmalige Übernahme ist längst gelaufen (wie auf dem Mac nach einem Update) */
  if (opt.marke && !opt.behalteOrdner) fsr.writeFileSync(path.join(ORDNER_ECHT, '_uebernommen.json'), JSON.stringify({ zeit: '2026-11-27T10:00:00.000Z', anzahl: 0 }));
  var fs = nachbauFs(protokoll);
  var D = {
    fs: fs,
    permissions: {
      state: async function () { return zustand.stand; },
      request: async function () {
        zustand.requests++;
        if (zustand.erlaubt === 'granted') zustand.stand = 'granted';
        else if (zustand.erlaubt === 'denied') zustand.stand = 'denied';
        return { 'full-access': zustand.erlaubt };
      },
      manage: async function () { zustand.manage++; }
    }
  };
  if (opt.ohneManage) delete D.permissions.manage;
  var w = {
    dom: dom, konto: konto, zustand: zustand, protokoll: protokoll, localStorage: storeLS,
    frage: [], dialoge: [], toasts: [], meldungen: [], neuLaden: [], A: null
  };
  var win = { console: console, setTimeout: setTimeout, clearTimeout: clearTimeout, Promise: Promise, JSON: JSON };
  win.window = win; win.document = dom.document; win.localStorage = localStorage; win.Blob = BlobNode;
  win.addEventListener = function () {};
  function el(tag, a, kinder) {
    var e = dom.document.createElement(tag); a = a || {};
    Object.keys(a).forEach(function (k) {
      var v = a[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v;
      else if (k === 'on') Object.keys(v).forEach(function (n) { e.addEventListener(n, v[n]); });
      else if (k === 'data') Object.keys(v).forEach(function (n) { e.setAttribute('data-' + n, v[n]); });
      else if (k === 'style') { if (typeof v === 'object') Object.assign(e.style, v); }
      else if (v === true) e.setAttribute(k, ''); else e.setAttribute(k, v);
    });
    (Array.isArray(kinder) ? kinder : kinder == null ? [] : [kinder]).forEach(function (c) {
      if (c == null || c === false) return;
      e.appendChild(typeof c === 'string' ? dom.document.createTextNode(c) : c);
    });
    return e;
  }
  win.LW = {
    ablage: {},
    faehigkeit: function (name) {
      if (name === 'db') return Promise.resolve(opt.ohneKonto ? null : konto);
      if (name === 'user') return Promise.resolve(opt.ohneKonto ? null : { id: function () { return 'u1'; } });
      if (name === 'desktop') return Promise.resolve(opt.ohneDesktop ? null : D);
      return Promise.resolve(null);
    },
    melde: function (name, x) { w.meldungen.push([name, x]); },
    jetzt: function () { return '2026-11-29T12:00:00.000Z'; },
    migriere: function (x) { return x; },
    ui: {
      el: el,
      sym: function (n) { return el('svg', { 'data-sym': n }); },
      leer: function (o) { return el('div', { class: 'lw-leer', text: o && o.text }); },
      eingabe: function () { return Promise.resolve(null); },
      fehler: function (was, e) { w.toasts.push({ art: 'fehler', text: was + ': ' + (e && e.message), zeit: Date.now() }); },
      toast: function (text, art) { w.toasts.push({ art: art, text: text, zeit: Date.now() }); },
      knopf: function (text, art, aktion) { return el('button', { type: 'button', class: 'lw-knopf lw-knopf--' + art, on: { click: aktion } }, [text]); },
      frage: function (titel) { w.frage.push(titel); return Promise.resolve(!!opt.frage); },
      dialog: function (o) {
        var rec = { o: o, offen: true, titel: o.titel, text: o.text };
        w.dialoge.push(rec);
        return new Promise(function (ok) {
          rec.ende = function (v) { if (!rec.offen) return; rec.offen = false; ok(v); };
        });
      }
    }
  };
  win.LW.ablage = {};
  /* Dialog «drücken»: Knopf-Aktion ausführen; ohne Ergebnis schliesst beimSchliessen den Dialog */
  w.druecke = function (rec, text) {
    var k = (rec.o.knoepfe || []).filter(function (x) { return x.text === text; })[0];
    if (!k) return Promise.reject(new Error('Dialog hat keinen Knopf «' + text + '»'));
    return Promise.resolve().then(function () { return k.aktion ? k.aktion() : undefined; }).then(function (v) {
      if (v === undefined && rec.o.beimSchliessen) v = rec.o.beimSchliessen();
      return Promise.resolve(v).then(function (x) { rec.ende(x); return x; });
    });
  };
  /* Knopf im DOM «drücken»: Rückgabe ist das Ergebnis aller Klick-Handler (Promise) */
  w.klick = function (knopf) {
    var hs = knopf.hoerer.click || [];
    return Promise.all(hs.map(function (f) { return f({ preventDefault: function () {} }); })).then(function (r) { return r[r.length - 1]; });
  };
  w.knopfTexte = function (node) { return alle(node, function (n) { return n.tagName === 'BUTTON'; }).map(function (b) { return b.textContent; }); };
  w.knopfIn = function (node, text) { return alle(node, function (n) { return n.tagName === 'BUTTON' && n.textContent === text; })[0] || null; };

  vm.createContext(win);
  vm.runInContext(fsr.readFileSync(QUELLE_DATEI, 'utf8'), win, { filename: '03-ablage-datei.js' });
  vm.runInContext(fsr.readFileSync(QUELLE_ABLAGE, 'utf8'), win, { filename: '04-ablage.js' });
  w.A = win.LW.ablage;
  /* Neuladen nur zählen (Zeitpunkt merken, um die 1200 ms zu prüfen) */
  w.A._neuLaden = function () { w.neuLaden.push(Date.now()); };
  w.LW = win.LW;
  w.kontoAus = function () { return kontoAus(w); };
  w.ordnerVorher = ordnerVorher;
  w.zu = function (k) { return dateiVon(k); };
  w.bereit = function (ms) {
    return Promise.race([w.A.bereit, warte(ms || 4000).then(function () { return 'ZEIT'; })]).then(function (x) {
      if (x === 'ZEIT') throw new Error('Ablage nicht bereit nach ' + (ms || 4000) + ' ms (Dialog offen?)');
      return x;
    });
  };
  return w;
}

/* ---------- Fälle ---------- */
async function fall(nr, titel, opt, fn) {
  console.log(nr + '. ' + titel);
  try { await fn(opt); }
  catch (e) { pruefe('Fall läuft ohne Ausnahme: ' + String(e && e.message || e).split('\n')[0], false); }
}

async function haupt() {
  console.log('Testordner: ' + ROOT + '\n');

  await fall(1, 'Erster Start: kein Merker, Recht «prompt» -> Frage, Ja, erteilt -> Datei-Ablage', { stand: 'prompt', erlaubt: 'granted', frage: true, merker: {} }, async function (o) {
    var w = baueWelt(o);
    await w.bereit();
    pruefe('Erststart-Frage einmal gestellt', w.frage.length === 1, w.frage);
    pruefe('kein Hinweis nach Update (kein Dialog)', w.dialoge.length === 0, w.dialoge.length);
    pruefe('Antwort «ja» -> Recht angefragt', w.zustand.requests === 1, w.zustand.requests);
    pruefe('Ablage ist «datei»', w.A.art === 'datei', w.A.art);
    pruefe('Merker lw-datei-aktiv gesetzt', w.localStorage.get('lw-datei-aktiv') === '1', w.localStorage.get('lw-datei-aktiv'));
    var ids = (await w.A.liste()).map(function (e) { return e.id; });
    pruefe('A.liste zeigt Ordner-Dokument «nur-ordner» und Konto-Dokument «ko»', ids.indexOf('nur-ordner') >= 0 && ids.indexOf('ko') >= 0, ids);
  });

  await fall(2, 'Update mit «prompt» (alter Merker): Hinweis, Erlauben -> granted -> Ordner-Dokumente sichtbar', { stand: 'prompt', erlaubt: 'granted', frage: false, merker: { 'lw-datei-recht-gefragt': '1' } }, async function (o) {
    var w = baueWelt(o);
    pruefe('Hinweis-Dialog erscheint', await warteBis(function () { return w.dialoge.length >= 1; }, 3000), w.dialoge.length);
    var d = w.dialoge[0];
    pruefe('Dialog-Titel «Neue Version: Zugriff auf deinen Ordner erlauben»', d && d.titel === 'Neue Version: Zugriff auf deinen Ordner erlauben', d && d.titel);
    pruefe('keine Erststart-Frage (alter Merker zählt)', w.frage.length === 0, w.frage);
    await w.druecke(d, 'Erlauben');
    await w.bereit();
    pruefe('Recht angefragt, erteilt', w.zustand.requests === 1 && w.zustand.stand === 'granted', w.zustand);
    pruefe('Ablage ist «datei»', w.A.art === 'datei', w.A.art);
    var ids = (await w.A.liste()).map(function (e) { return e.id; });
    pruefe('A.liste zeigt Ordner-Dokument «nur-ordner»', ids.indexOf('nur-ordner') >= 0, ids);
    pruefe('Merker lw-datei-aktiv gesetzt', w.localStorage.get('lw-datei-aktiv') === '1', w.localStorage.get('lw-datei-aktiv'));
  });

  await fall(3, 'Update, «Später»: Ablage «konto», Band mit «Erlauben», Klick -> Abgleich, Neuladen nach 1200 ms, Band weg', { stand: 'prompt', erlaubt: 'granted', merker: { 'lw-datei-recht-gefragt': '1' } }, async function (o) {
    var w = baueWelt(o);
    pruefe('Hinweis-Dialog erscheint', await warteBis(function () { return w.dialoge.length >= 1; }, 3000), w.dialoge.length);
    await w.druecke(w.dialoge[0], 'Später');
    await w.bereit();
    pruefe('Ablage bleibt «konto»', w.A.art === 'konto', w.A.art);
    pruefe('A.rueckfall ist «prompt»', w.A.rueckfall === 'prompt', w.A.rueckfall);
    var band = w.dom.document.getElementById(BAND_ID);
    pruefe('Band (id lw-datei-band) ist da', !!band);
    var bandText = band ? band.textContent : '';
    pruefe('Band-Text nennt die Ordner-Lage', bandText.indexOf('Gerade siehst du nur die Dokumente im Claude-Konto') >= 0, bandText);
    var knopf = band ? w.knopfIn(band, 'Erlauben') : null;
    pruefe('Band hat Knopf «Erlauben»', !!knopf, band && w.knopfTexte(band));
    pruefe('Ordner noch unverändert (kein d-ko.json vor dem Erlauben)', !fsr.existsSync(path.join(ORDNER_ECHT, w.zu('d-ko'))));
    if (!knopf) return;
    var meldung = function () { return w.toasts.filter(function (x) { return x.text && x.text.indexOf('Deine Dokumente aus dem Ordner sind wieder da') >= 0; })[0]; };
    await w.klick(knopf);
    /* Der Ablauf nach dem Klick (Abgleich, Meldung, Neuladen nach 1200 ms) läuft weiter; bis Band weg und Meldung da sind warten */
    await warteBis(function () { return w.dom.document.getElementById(BAND_ID) === null && !!meldung(); }, 3000);
    pruefe('Recht angefragt, erteilt', w.zustand.requests === 1 && w.zustand.stand === 'granted', w.zustand);
    pruefe('Band ist nach dem Erlauben weg', w.dom.document.getElementById(BAND_ID) === null);
    pruefe('Abgleich gelaufen: d-ko.json im Ordner', fsr.existsSync(path.join(ORDNER_ECHT, w.zu('d-ko'))));
    var t = meldung();
    pruefe('Erfolgsmeldung (toast ok) erscheint', !!t && t.art === 'ok', w.toasts);
    await warteBis(function () { return w.neuLaden.length >= 1; }, 2500);
    await warte(1300);
    pruefe('Neuladen genau einmal', w.neuLaden.length === 1, w.neuLaden.length);
    pruefe('Neuladen frühestens 1200 ms nach der Meldung', w.neuLaden.length === 1 && t && w.neuLaden[0] - t.zeit >= 1150, t && w.neuLaden[0] - t.zeit);
  });

  await fall(4, 'Recht «denied» beim Start (Merker gesetzt): Band mit «abgelehnt», «Rechte verwalten», kein «Erlauben»', { stand: 'denied', merker: { 'lw-datei-recht-gefragt': '1', 'lw-datei-aktiv': '1' } }, async function (o) {
    var w = baueWelt(o);
    await w.bereit();
    pruefe('kein Dialog bei «denied»', w.dialoge.length === 0, w.dialoge.length);
    pruefe('Ablage bleibt «konto»', w.A.art === 'konto', w.A.art);
    var band = w.dom.document.getElementById(BAND_ID);
    pruefe('Band ist da', !!band);
    var bandText = band ? band.textContent : '';
    pruefe('Band-Text sagt «abgelehnt»', bandText.indexOf('abgelehnt') >= 0, bandText);
    pruefe('Band hat Knopf «Rechte verwalten»', !!(band && w.knopfIn(band, 'Rechte verwalten')), band && w.knopfTexte(band));
    pruefe('Band hat KEINEN Knopf «Erlauben»', !(band && w.knopfIn(band, 'Erlauben')), band && w.knopfTexte(band));
    if (band && w.knopfIn(band, 'Rechte verwalten')) {
      await w.klick(w.knopfIn(band, 'Rechte verwalten'));
      pruefe('«Rechte verwalten» ruft permissions.manage', w.zustand.manage === 1, w.zustand.manage);
    }
  });

  await fall(4, 'Recht «prompt», Erlauben -> «denied»: Band mit «abgelehnt»', { stand: 'prompt', erlaubt: 'denied', merker: { 'lw-datei-recht-gefragt': '1' } }, async function (o) {
    var w = baueWelt(o);
    pruefe('Hinweis-Dialog erscheint', await warteBis(function () { return w.dialoge.length >= 1; }, 3000), w.dialoge.length);
    await w.druecke(w.dialoge[0], 'Erlauben');
    await w.bereit();
    pruefe('Recht angefragt, abgelehnt', w.zustand.requests === 1 && w.zustand.stand === 'denied', w.zustand);
    pruefe('Ablage bleibt «konto»', w.A.art === 'konto', w.A.art);
    var band = w.dom.document.getElementById(BAND_ID);
    pruefe('Band ist da', !!band);
    var bandText = band ? band.textContent : '';
    pruefe('Band-Text sagt «abgelehnt»', bandText.indexOf('abgelehnt') >= 0, bandText);
    pruefe('Band hat Knopf «Rechte verwalten», keinen «Erlauben»', !!(band && w.knopfIn(band, 'Rechte verwalten')) && !(band && w.knopfIn(band, 'Erlauben')), band && w.knopfTexte(band));
  });

  await fall(5, 'Abgleich Konto -> Ordner (ohne Dokumente an beiden Orten): «ko» kommt, Konto unverändert, Ordner-only unverändert', { stand: 'granted', marke: true, merker: { 'lw-datei-aktiv': '1' }, mitBeide: false }, async function (o) {
    var w = baueWelt(o);
    var kontoVorher = w.konto.snapshot(), ordnerVorherStand = ordnerStand();
    var indexVorher = lesJson(path.join(ORDNER_ECHT, 'index.json'));
    await w.bereit();
    pruefe('Ablage ist «datei»', w.A.art === 'datei', w.A.art);
    pruefe('Konto unverändert (Schnappschuss vor/nach)', w.konto.snapshot() === kontoVorher);
    pruefe('Konto nicht geschrieben und nicht gelöscht', w.konto.zaehl.set === 0 && w.konto.zaehl.del === 0, w.konto.zaehl);
    var stand = ordnerStand(), aen = aenderungen(ordnerVorherStand, stand);
    var erwartetNeu = ['d-ko-g1-t0', 'd-ko-g1-t1', 'd-ko', 'fl-ko', 'f-ko-a1-t0', 'd-papier', 'd-papier-g1-t0'].map(dateiVon).sort();
    pruefe('neue Dateien genau: Teile, Kopf, fl-ko, f-ko, papier', kanonisch(aen.neu) === kanonisch(erwartetNeu), aen.neu);
    pruefe('keine Datei im Ordner entfernt', aen.weg.length === 0, aen.weg);
    pruefe('einzig geänderte Datei ist index.json', kanonisch(aen.geaendert) === kanonisch(['index.json']), aen.geaendert);
    var kontoIdx = w.konto.store['data/users/u1/index'].dokumente;
    var ordnerIdx = lesJson(path.join(ORDNER_ECHT, 'index.json')).dokumente;
    pruefe('Index-Eintrag «ko» wie im Konto', kanonisch(ordnerIdx.ko) === kanonisch(kontoIdx.ko), ordnerIdx.ko);
    pruefe('Papierkorb-Eintrag «papier» mit korb wie im Konto', kanonisch(ordnerIdx.papier) === kanonisch(kontoIdx.papier), ordnerIdx.papier);
    pruefe('Ordner-only «nur-ordner»: Eintrag unverändert', kanonisch(ordnerIdx['nur-ordner']) === kanonisch(indexVorher.dokumente['nur-ordner']));
    pruefe('Ordner-only Papierkorb «papier-ordner»: Eintrag unverändert', kanonisch(ordnerIdx['papier-ordner']) === kanonisch(indexVorher.dokumente['papier-ordner']), ordnerIdx['papier-ordner']);
    var inhaltOk = ['d-ko', 'd-ko-g1-t0', 'd-ko-g1-t1', 'fl-ko', 'f-ko-a1-t0', 'd-papier', 'd-papier-g1-t0'].every(function (k) {
      var p = path.join(ORDNER_ECHT, dateiVon(k));
      return fsr.existsSync(p) && kanonisch(lesJson(p)) === kanonisch(w.konto.store['data/users/u1/' + k]);
    });
    pruefe('kopierte Schlüssel haben den Konto-Inhalt', inhaltOk);
    pruefe('Ordner-only-Dateien unverändert', ['nur-ordner', 'papier-ordner'].every(function (id) {
      return ['d-' + id, 'd-' + id + '-g1-t0'].every(function (k) { return ordnerVorherStand[dateiVon(k)] === stand[dateiVon(k)]; });
    }));
  });

  await fall(6, 'Dokument an beiden Orten: Konto neuer -> ersetzt (korb wie im Ordner); Ordner neuer -> bleibt; gleich -> nichts geschrieben', { stand: 'granted', marke: true, merker: { 'lw-datei-aktiv': '1' }, mitBeide: true }, async function (o) {
    var w = baueWelt(o);
    var kontoVorher = w.konto.snapshot(), ordnerVorherStand = ordnerStand();
    var indexVorher = lesJson(path.join(ORDNER_ECHT, 'index.json')).dokumente;
    await w.bereit();
    pruefe('Konto unverändert (Schnappschuss vor/nach)', w.konto.snapshot() === kontoVorher);
    var kontoIdx = w.konto.store['data/users/u1/index'].dokumente;
    var ordnerIdx = lesJson(path.join(ORDNER_ECHT, 'index.json')).dokumente;
    var stand = ordnerStand();
    /* Konto neuer */
    var erwartEintrag = Object.assign({}, kontoIdx['beide-neuer-konto']);
    erwartEintrag.korb = indexVorher['beide-neuer-konto'].korb;
    pruefe('Konto neuer: Index-Eintrag = Konto, korb wie im Ordner', kanonisch(ordnerIdx['beide-neuer-konto']) === kanonisch(erwartEintrag), ordnerIdx['beide-neuer-konto']);
    var kopfOk = kanonisch(lesJson(path.join(ORDNER_ECHT, dateiVon('d-beide-neuer-konto')))) === kanonisch(w.konto.store['data/users/u1/d-beide-neuer-konto']);
    var teilOk = fsr.existsSync(path.join(ORDNER_ECHT, dateiVon('d-beide-neuer-konto-g2-t0'))) &&
      lesJson(path.join(ORDNER_ECHT, dateiVon('d-beide-neuer-konto-g2-t0'))).text === 'NEU im Konto';
    pruefe('Konto neuer: Kopf und Teil aus dem Konto (Text «NEU im Konto»)', kopfOk && teilOk);
    /* Ordner neuer */
    pruefe('Ordner neuer: Index-Eintrag unverändert', kanonisch(ordnerIdx['beide-neuer-ordner']) === kanonisch(indexVorher['beide-neuer-ordner']), ordnerIdx['beide-neuer-ordner']);
    pruefe('Ordner neuer: Dateien unverändert', ['d-beide-neuer-ordner', 'd-beide-neuer-ordner-g2-t0'].every(function (k) { return stand[dateiVon(k)] === ordnerVorherStand[dateiVon(k)]; }));
    pruefe('Ordner neuer: nichts dorthin geschrieben', !w.protokoll.some(function (x) { return x.pfad.indexOf('beide-neuer-ordner') >= 0; }), w.protokoll.filter(function (x) { return x.pfad.indexOf('beide-neuer-ordner') >= 0; }));
    /* gleich */
    pruefe('gleich: Index-Eintrag unverändert', kanonisch(ordnerIdx['beide-gleich']) === kanonisch(indexVorher['beide-gleich']), ordnerIdx['beide-gleich']);
    pruefe('gleich: nichts geschrieben', !w.protokoll.some(function (x) { return x.pfad.indexOf('beide-gleich') >= 0; }), w.protokoll.filter(function (x) { return x.pfad.indexOf('beide-gleich') >= 0; }));
  });

  await fall(7, 'Kein desktop (Browser): kein Band, kein Dialog, Ablage bleibt «konto»', { ohneDesktop: true, merker: { 'lw-datei-aktiv': '1', 'lw-datei-recht-gefragt': '1' } }, async function (o) {
    var w = baueWelt(o);
    var kontoVorher = w.konto.snapshot();
    await w.bereit();
    pruefe('Ablage bleibt «konto»', w.A.art === 'konto', w.A.art);
    pruefe('kein Band', w.dom.document.getElementById(BAND_ID) === null && w.dom.document.body.kinder.length === 0, w.dom.document.body.kinder.length);
    pruefe('kein Dialog, keine Frage', w.dialoge.length === 0 && w.frage.length === 0, { dialoge: w.dialoge.length, frage: w.frage.length });
    pruefe('nichts in den Ordner geschrieben', w.protokoll.length === 0, w.protokoll);
    pruefe('Konto unverändert', w.konto.snapshot() === kontoVorher);
  });

  await fall(8, 'Gelöschtes Dokument: Löschen im Datei-Modus vermerkt «abgleich-weg.json»; Abgleich holt es nicht zurück, ausser das Konto hat neuere Änderung', { stand: 'granted', merker: { 'lw-datei-aktiv': '1' } }, async function (o) {
    var w1 = baueWelt(o);
    await w1.bereit();
    pruefe('Ausgangslage: «ko» ist im Ordner', fsr.existsSync(path.join(ORDNER_ECHT, dateiVon('d-ko'))));
    await w1.A.loeschen('ko');
    var weg = path.join(ORDNER_ECHT, 'abgleich-weg.json');
    var vermerkt = fsr.existsSync(weg) && lesJson(weg).ids && lesJson(weg).ids.ko;
    pruefe('Löschen vermerkt «ko» in abgleich-weg.json', !!vermerkt, fsr.existsSync(weg) ? lesJson(weg) : 'Datei fehlt');
    var ordnerIdxNachLoeschen = lesJson(path.join(ORDNER_ECHT, 'index.json')).dokumente;
    pruefe('«ko» ist im Ordner-Verzeichnis nicht mehr aktiv', !ordnerIdxNachLoeschen.ko || !!ordnerIdxNachLoeschen.ko.korb, ordnerIdxNachLoeschen.ko);
    var kontoJetzt = w1.kontoAus();
    /* Richtung A: Konto-Eintrag ist älter als die Löschung -> nicht zurückholen */
    var w2 = baueWelt(Object.assign({}, o, { behalteOrdner: true, kontoInhalt: kontoJetzt }));
    await w2.bereit();
    var resA = w2.A.abgleich || {};
    pruefe('Richtung A: «ko» wird NICHT zurückgeholt (nicht in neu/ersetzt)', (resA.neu || []).indexOf('ko') < 0 && (resA.ersetzt || []).indexOf('ko') < 0, resA);
    pruefe('Richtung A: «ko» steht in geloescht', (resA.geloescht || []).indexOf('ko') >= 0, resA.geloescht);
    var idxA = lesJson(path.join(ORDNER_ECHT, 'index.json')).dokumente;
    pruefe('Richtung A: Ordner-Verzeichnis hat «ko» nicht wieder als aktiv', !idxA.ko || !!idxA.ko.korb, idxA.ko);
    /* Richtung B: Konto-Eintrag hat eine Änderung, die neuer ist als die Löschung -> zurückholen */
    var kb = JSON.parse(JSON.stringify(kontoJetzt));
    kb['index'].dokumente.ko.geaendert = new Date(Date.now() + 3600000).toISOString(); /* neuer als der Löschvermerk (echte Uhrzeit in 03), unabhängig vom Testdatum */
    var w3 = baueWelt(Object.assign({}, o, { behalteOrdner: true, kontoInhalt: kb }));
    await w3.bereit();
    var resB = w3.A.abgleich || {};
    pruefe('Richtung B: «ko» wird aus dem Konto zurückgeholt (neu oder ersetzt)', (resB.neu || []).indexOf('ko') >= 0 || (resB.ersetzt || []).indexOf('ko') >= 0, resB);
    var idxB = lesJson(path.join(ORDNER_ECHT, 'index.json')).dokumente;
    pruefe('Richtung B: «ko» ist im Ordner-Verzeichnis aktiv', !!idxB.ko && !idxB.ko.korb, idxB.ko);
    pruefe('Richtung B: Konto unverändert', w3.konto.zaehl.set === 0 && w3.konto.zaehl.del === 0, w3.konto.zaehl);
  });

  await fall(9, 'Abgleich schlägt als Ganzes fehl (Konto-Index nicht lesbar): Ablage wechselt trotzdem auf «datei», Hinweis-Toast', { stand: 'granted', marke: true, merker: { 'lw-datei-aktiv': '1' }, kontoFehlt: ['index'] }, async function (o) {
    var w = baueWelt(o);
    await w.bereit();
    pruefe('Ablage ist «datei» trotz Abgleich-Fehler', w.A.art === 'datei', w.A.art);
    pruefe('A.abgleichFehler ist gesetzt', !!w.A.abgleichFehler, w.A.abgleichFehler);
    var h = w.toasts.filter(function (t) { return t.art === 'hinweis'; });
    pruefe('Hinweis-Toast (Art «hinweis») erscheint', h.length >= 1, w.toasts);
  });

  console.log('\nErgebnis: ' + ok + ' bestanden, ' + schlecht + ' fehlgeschlagen (' + (ok + schlecht) + ' Prüfungen)');
  process.exit(schlecht ? 1 : 0);
}
haupt().catch(function (e) { console.error('Testlauf abgebrochen:', e && e.stack || e); process.exit(2); });
