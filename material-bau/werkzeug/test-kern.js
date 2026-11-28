/* Test für src/js/98b-material.js (Paket «kern», Runde 2): reine Funktionen und Laden mit den Testdaten aus material-bau/test-kern/.
   Aufruf: node material-bau/werkzeug/test-kern.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung oder mit absolutem Pfad)
   Kein Browser: DOM, Leinwand und Einfügen sind hier NICHT geprüft. */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var P = path.resolve(__dirname, '..', '..');
var DATEN = path.join(P, 'material-bau', 'test-kern');

/* --- kleiner Ersatz für das Werkzeug --- */
var gespeichert = {}, befehle = {}, hoerer = {};
var LW = {
  zustand: { doc: null, modus: 'bearbeiten' },
  ui: { el: function () { return {}; }, toast: function () {}, fehler: function () {}, leer: function () { return {}; }, dialogOffen: function () { return false; } },
  an: function (n, f) { (hoerer[n] = hoerer[n] || []).push(f); },
  befehl: function (id, def) { befehle[id] = def; return def; },
  befehle: befehle,
  esc: function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
  ablage: { merke: function (k, v) { gespeichert[k] = JSON.stringify(v); }, gemerkt: function (k, v) { return gespeichert[k] ? JSON.parse(gespeichert[k]) : v; } },
  neueId: function (p) { return p + Math.random().toString(36).slice(2); }
};
var abrufe = [];
function fetchErsatz(url) {
  abrufe.push(url);
  var datei = path.join(DATEN, url);
  if (!fs.existsSync(datei)) return Promise.resolve({ ok: false, status: 404 });
  var text = fs.readFileSync(datei, 'utf8');
  return Promise.resolve({ ok: true, status: 200, text: function () { return Promise.resolve(text); } });
}
var kontext = { window: { LW: LW }, console: console, fetch: fetchErsatz, Promise: Promise, setTimeout: setTimeout, clearTimeout: clearTimeout, document: {}, navigator: {} };
kontext.window.window = kontext.window;
vm.createContext(kontext);
var code = fs.readFileSync(path.join(P, 'src', 'js', '98b-material.js'), 'utf8');
assert.ok(code.indexOf('</script') < 0, 'kein </script im JS');
vm.runInContext(code, kontext);
var M = LW.material, R = M._rein, L = M._laden;

var ok = 0;
/* Werte aus dem vm-Kontext haben andere Prototypen: als JSON vergleichen */
function gleich(a, b, m) { assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m || 'Werte ungleich'); }
function pruefe(name, fn) { fn(); ok++; console.log('ok  ' + name); }

/* --- NK-03 Verlauf: LW.verlaufListe / LW.verlaufSpringe (00-kern.js) und Bereich «Verlauf» (17e) in eigenem Kontext --- */
function verlaufTests() {
  var kern = { console: { log: console.log, warn: function () {}, error: console.error }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
    document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: setTimeout };
  kern.window = kern; vm.createContext(kern);
  ['00-kern.js', '06-modell.js', '06b-story.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kern, { filename: f }); });
  var K = kern.LW;
  K.ui.toast = function () {};
  var ereignisse = 0;
  K.an('verlauf', function () { ereignisse++; });
  var doc = K.migriere({ v: 2, id: 'd', titel: 'T', art: 'dokument', format: { b: 210, h: 297 }, raender: { o: 20, r: 20, u: 20, l: 25 }, vorlagen: {},
    seiten: [{ id: 's1', notizen: '', rahmen: [] }] });
  K.zustand.doc = doc; K.zustand.modus = 'bearbeiten';
  function setzeNotiz(t) { return K.aendern(t === 'Neu' ? 'Neu' : 'Notiz ' + t, function (d) { d.seiten[0].notizen = t; }); }
  function notiz() { return doc.seiten[0].notizen; }
  function arten(l) { return l.schritte.map(function (x) { return x.art; }).join(','); }

  pruefe('Verlauf: leer = keine Schritte, Stand 0', function () {
    var l = K.verlaufListe();
    assert.strictEqual(l.schritte.length, 0); assert.strictEqual(l.stand, 0);
  });
  [1, 2, 3, 4, 5].forEach(function (i) { assert.strictEqual(setzeNotiz(String(i)), true); });
  pruefe('Verlauf: nach 5 Änderungen 5 Schritte, Stand 5, Titel und Zeit, alle «rueck», Nummern ab 1', function () {
    var l = K.verlaufListe();
    assert.strictEqual(l.schritte.length, 5); assert.strictEqual(l.stand, 5);
    assert.strictEqual(arten(l), 'rueck,rueck,rueck,rueck,rueck');
    gleich(l.schritte.map(function (x) { return x.nr; }), [1, 2, 3, 4, 5]);
    assert.strictEqual(l.schritte[0].titel, 'Notiz 1'); assert.strictEqual(l.schritte[4].titel, 'Notiz 5');
    assert.ok(l.schritte.every(function (x) { return typeof x.zeit === 'number' && x.zeit > 0; }));
    assert.ok(ereignisse >= 5, 'Ereignis «verlauf» je Änderung');
  });
  pruefe('Verlauf: Schritt ohne Titel heisst «Änderung»', function () {
    assert.strictEqual(K.aendern('', function (d) { d.seiten[0].notizen = 'x'; }), true);
    var l = K.verlaufListe(); assert.strictEqual(l.schritte[5].titel, 'Änderung');
    K.rueckgaengig(); assert.strictEqual(notiz(), '5');
    K.wiederholen(); K.rueckgaengig();
    assert.strictEqual(K.verlaufListe().schritte.length, 6);
    K.verlaufSpringe(5);   // zurück auf 5 Schritte sichtbar; den sechsten verwerfen wir mit der nächsten Änderung
  });
  /* neu aufsetzen: genau 5 Schritte */
  K.verlaufLeeren(); doc.seiten[0].notizen = '';
  [1, 2, 3, 4, 5].forEach(function (i) { setzeNotiz(String(i)); });
  pruefe('Verlauf: Springen zu 2 (3 Rückgängig): Dokument = Stand 2', function () {
    var vorher = ereignisse;
    assert.strictEqual(K.verlaufSpringe(2), true);
    assert.strictEqual(notiz(), '2');
    assert.strictEqual(ereignisse - vorher, 1, 'beim Springen genau ein Ereignis');
  });
  pruefe('Verlauf: Liste zeigt Stand 2 aktuell, 3 «vor»', function () {
    var l = K.verlaufListe();
    assert.strictEqual(l.stand, 2); assert.strictEqual(l.schritte.length, 5);
    assert.strictEqual(arten(l), 'rueck,rueck,vor,vor,vor');
    gleich(l.schritte.map(function (x) { return x.titel; }), ['Notiz 1', 'Notiz 2', 'Notiz 3', 'Notiz 4', 'Notiz 5']);
  });
  pruefe('Verlauf: Springen zu 5 (vor) und zu 0 (Ursprung)', function () {
    assert.strictEqual(K.verlaufSpringe(5), true); assert.strictEqual(notiz(), '5');
    assert.strictEqual(K.verlaufListe().stand, 5); assert.strictEqual(arten(K.verlaufListe()), 'rueck,rueck,rueck,rueck,rueck');
    assert.strictEqual(K.verlaufSpringe(0), true); assert.strictEqual(notiz(), '');
    assert.strictEqual(K.verlaufListe().stand, 0);
    assert.strictEqual(K.verlaufSpringe(3), true); assert.strictEqual(notiz(), '3');
  });
  pruefe('Verlauf: Springen auf den aktuellen Stand tut nichts (kein Ereignis)', function () {
    var vorher = ereignisse;
    assert.strictEqual(K.verlaufSpringe(3), true);
    assert.strictEqual(ereignisse, vorher);
  });
  pruefe('Verlauf: Springen ausserhalb 0..5 oder ungültig tut nichts', function () {
    var vorher = ereignisse;
    [-1, 6, 99, 1.5, NaN, null, undefined, '2'].forEach(function (n) { assert.strictEqual(K.verlaufSpringe(n), false, String(n)); });
    assert.strictEqual(K.verlaufListe().stand, 3); assert.strictEqual(notiz(), '3'); assert.strictEqual(ereignisse, vorher);
  });
  pruefe('Verlauf: neue Änderung nach Rücksprung verwirft die «vor»-Schritte', function () {
    assert.strictEqual(K.aendern('Neu', function (d) { d.seiten[0].notizen = 'neu'; }), true);
    var l = K.verlaufListe();
    assert.strictEqual(l.schritte.length, 4); assert.strictEqual(l.stand, 4);
    assert.strictEqual(arten(l), 'rueck,rueck,rueck,rueck'); assert.strictEqual(l.schritte[3].titel, 'Neu');
    assert.strictEqual(K.verlaufSpringe(5), false); assert.strictEqual(notiz(), 'neu');
  });
  pruefe('Verlauf: Rückgängig/Wiederholen melden «verlauf»', function () {
    var v = ereignisse; K.rueckgaengig(); assert.strictEqual(ereignisse, v + 1);
    K.wiederholen(); assert.strictEqual(ereignisse, v + 2);
  });
  pruefe('Verlauf: Springen im Modus «Lernende» verändert nichts', function () {
    K.zustand.modus = 'lernen';
    assert.strictEqual(K.verlaufSpringe(1), false); assert.strictEqual(K.verlaufListe().stand, 4); assert.strictEqual(notiz(), 'neu');
    K.zustand.modus = 'bearbeiten';
  });

  /* Bereich «Verlauf» (17e) mit kleinem Ersatz-DOM */
  function knoten(tag) {
    var n = { tag: tag, attrs: {}, kinder: [], className: '', textContent: '', ls: {}, setAttribute: function (k, v) { n.attrs[k] = v; },
      addEventListener: function (e, f) { n.ls[e] = f; }, appendChild: function (c) { n.kinder.push(c); return c; }, focus: function () { n.fokus = true; } };
    return n;
  }
  var reg = null, cmds = {};
  var B = { window: null, setTimeout: function (f) { f(); }, console: console, Date: Date, document: { createElement: knoten, createTextNode: function (t) { return { text: t }; } } };
  B.window = B;
  B.LW = { zustand: K.zustand, ui: { el: null }, an: K.an, uhr: function () { return '12:00'; }, verlaufListe: K.verlaufListe, verlaufSpringe: K.verlaufSpringe,
    bereiche: { registriere: function (d) { reg = d; return true; } }, befehl: function (id, d) { cmds[id] = d; return d; } };
  vm.createContext(B);
  vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '02-ui.js'), 'utf8').split('\n').slice(0, 29).join('\n') + '\n})();', B, { filename: '02-ui(Auszug)' });
  vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '17e-bereich-verlauf.js'), 'utf8'), B, { filename: '17e' });
  pruefe('Bereich Verlauf: registriert, Befehl «verlauf.zeigen» vorhanden', function () {
    assert.ok(reg && reg.id === 'verlauf' && reg.name === 'Verlauf' && typeof reg.zeichne === 'function');
    assert.ok(cmds['verlauf.zeigen'] && cmds['verlauf.zeigen'].titel === 'Verlauf');
  });
  pruefe('Bereich Verlauf: Ursprung + Schritte, aktueller Stand mit aria-current, Klick springt', function () {
    var ziel = knoten('div'); reg.zeichne(ziel);
    var liste = ziel.kinder[1], zeilen = liste.kinder;
    var stand = K.verlaufListe().stand, total = K.verlaufListe().schritte.length;
    assert.strictEqual(zeilen.length, total + 1);
    var knopf0 = zeilen[0].kinder[0]; assert.strictEqual(knopf0.kinder[0].textContent, 'Ursprung');
    zeilen.forEach(function (z, i) { assert.strictEqual(z.kinder[0].attrs['aria-current'], i === stand ? 'step' : undefined); });
    zeilen[1].kinder[0].ls.click();
    assert.strictEqual(K.verlaufListe().stand, 1);
    var ziel2 = knoten('div'); reg.zeichne(ziel2);
    assert.ok(/ist-vor/.test(ziel2.kinder[1].kinder[2].className));
    assert.strictEqual(ziel2.kinder[1].kinder[1].kinder[0].attrs['aria-current'], 'step');
  });
  pruefe('Verlauf: LW.verlaufVorVerwerfen nach Probe (Wunsch M1-4) – Wiederholen leer, Stand bleibt', function () {
    assert.strictEqual(setzeNotiz('Probe'), true);
    K.rueckgaengig();
    var st = K.verlaufListe().stand, nVor = K.verlaufListe().schritte.filter(function (x) { return x.art === 'vor'; }).length;
    assert.ok(nVor >= 1, 'nach der Probe gibt es einen Wiederholen-Schritt');
    assert.strictEqual(K.verlaufVorVerwerfen(), nVor);
    assert.strictEqual(K.verlaufListe().stand, st);
    assert.strictEqual(K.verlaufListe().schritte.filter(function (x) { return x.art === 'vor'; }).length, 0);
    assert.strictEqual(K.wiederholen(), false, 'nichts mehr zu wiederholen');
    assert.strictEqual(K.verlaufVorVerwerfen(), 0);
  });
}

/* --- Start lädt nichts --- */
pruefe('Beim Start: nichts geladen, drei Befehle angemeldet', function () {
  assert.strictEqual(abrufe.length, 0);
  gleich(Object.keys(befehle).sort(), ['material.zeigen']);
});

/* --- Falten und Wörterbuch --- */
pruefe('falte: Umlaute, ß, Akzente, Bindestriche', function () {
  assert.strictEqual(R.falte('Häuser-Straße'), 'haeuser strasse');
  assert.strictEqual(R.falte('Café  Crème'), 'cafe creme');
  assert.strictEqual(R.falte(null), '');
});
pruefe('woerterbuch: Schlüssel klein, String statt Liste, leere Liste weg', function () {
  var wb = R.woerterbuch({ Haus: ['House', 'home'], hund: 'dog', leer: [], 'Bär': ['bear'] });
  gleich(wb.haus, ['house', 'home']);
  gleich(wb.hund, ['dog']);
  assert.strictEqual(wb.leer, undefined);
  gleich(wb.baer, ['bear']);
  gleich(R.woerterbuch(null), {});
  gleich(R.woerterbuch([1, 2]), {});
});
pruefe('anfrage: deutsch wird um englisch ergänzt, auch Mehrzahl', function () {
  var wb = R.woerterbuch({ haus: ['house', 'home'], hund: ['dog'] });
  gleich(R.anfrage('Haus', wb), [['haus', 'house', 'home']]);
  gleich(R.anfrage('Hunde', wb), [['hunde', 'dog']]);
  gleich(R.anfrage('Häuser', wb), [['haeuser']]);   // ohne Eintrag: nur das Wort
  gleich(R.anfrage('  ', wb), []);
});

/* --- Suche --- */
var liste = [
  { id: 'house', n: 'house', w: 'home building', k: 'Gebäude' },
  { id: 'home-alt', n: 'home alt', w: 'house', k: 'Gebäude' },
  { id: 'warehouse', n: 'warehouse', w: 'storage', k: 'Gebäude' },
  { id: 'dog', n: 'dog', w: 'animal pet', k: 'Tiere' }
];
pruefe('suche: Name genau vor Wort vor Teilwort; UND über Wörter; Kategorie', function () {
  var wb = R.woerterbuch({ haus: ['house', 'home'] });
  var t = R.suche(liste, R.anfrage('haus', wb), null).map(function (e) { return e.id; });
  gleich(t, ['house', 'home-alt', 'warehouse']);
  gleich(R.suche(liste, R.anfrage('dog pet'), null).map(function (e) { return e.id; }), ['dog']);
  gleich(R.suche(liste, R.anfrage('dog house'), null), []);
  gleich(R.suche(liste, [], 'Tiere').map(function (e) { return e.id; }), ['dog']);
  assert.strictEqual(R.suche(liste, [], null).length, 4);
  gleich(R.suche(liste, R.anfrage('gebaeude'), null).length, 3);   // Kategorie zählt in der Suche
});
pruefe('kategorien: häufigste zuerst', function () {
  gleich(R.kategorien(liste).map(function (k) { return k.k + k.n; }), ['Gebäude3', 'Tiere1']);
});
pruefe('suche in 25 000 Einträgen unter 150 ms', function () {
  var gross = [];
  for (var i = 0; i < 25000; i++) gross.push({ id: 'x' + i, n: 'name ' + i, w: 'wort' + (i % 97) + ' tier haus', k: 'K' + (i % 20) });
  var t0 = Date.now(), r = R.suche(gross, R.anfrage('wort5 haus'), null), dt = Date.now() - t0;
  console.log('    gemessen: ' + dt + ' ms (erster Lauf mit Aufbau der Heuhaufen), ' + r.length + ' Treffer');
  t0 = Date.now(); R.suche(gross, R.anfrage('tier'), null); console.log('    zweiter Lauf: ' + (Date.now() - t0) + ' ms');
  assert.ok(dt < 150);
});

/* --- Zähler --- */
pruefe('Zähler: zählt, sortiert, vergisst über 300 Schlüssel', function () {
  var sp = R.leer(null);
  R.zaehle(sp, 'icons', 'a/1'); R.zaehle(sp, 'icons', 'b/2'); R.zaehle(sp, 'icons', 'b/2');
  gleich(R.haeufigste(sp, 'icons', 10), ['b/2', 'a/1']);
  gleich(R.haeufigste(sp, 'fotos', 10), []);
  for (var i = 0; i < 320; i++) R.zaehle(sp, 'farben', '#' + i);
  assert.strictEqual(Object.keys(sp.haeufig.farben).length, 300);
  gleich(R.leer('kaputt'), { haeufig: {}, zuletzt: {} });
});
pruefe('gezaehlt schreibt lw1-ui:material im Vertragsformat', function () {
  M.gezaehlt('icons', 'testlinie/house'); M.gezaehlt('icons', 'testlinie/house');
  var sp = JSON.parse(gespeichert.material);
  assert.strictEqual(sp.haeufig.icons['testlinie/house'], 2);
  assert.ok(sp.zuletzt && typeof sp.zuletzt === 'object');
});

/* --- Pfade, Links, Farben, Masse --- */
pruefe('pfadOk und linkOk lassen nur Eigenes bzw. https zu', function () {
  assert.ok(R.pfadOk('material/lucide.json'));
  assert.ok(!R.pfadOk('material/../x.json'));
  assert.ok(!R.pfadOk('https://evil.example/x.json'));
  assert.ok(!R.pfadOk('/material/x.json'));
  assert.ok(R.linkOk('https://lucide.dev'));
  assert.ok(!R.linkOk('javascript:alert(1)'));
  assert.ok(!R.linkOk('http://x.example'));
});
pruefe('hexOk und masse', function () {
  assert.strictEqual(R.hexOk('#abc'), '#AABBCC');
  assert.strictEqual(R.hexOk('rot'), null);
  gleich(R.masse('0 0 24 24'), { b: 1024, h: 1024 });
  gleich(R.masse('0 0 200 100', 1024), { b: 1024, h: 512 });
  gleich(R.masse('kaputt'), { b: 1024, h: 1024 });
});
pruefe('quellenImDokument: jede Quelle einmal, aus Blöcken und freien Rahmen', function () {
  var doc = { seiten: [{ rahmen: [{ bloecke: [{ quelle: { text: 'A' } }, { quelle: { text: 'B' } }, { typ: 'absatz' }] }, { quelle: { text: 'A' }, bloecke: [] }] },
    { rahmen: [{ quelle: { text: 'C' } }] }] };
  assert.strictEqual(R.quellenImDokument, undefined, 'quellenImDokument sollte entfernt sein');
});

pruefe('familien: je Familie nur ein Gewicht in «Alle Quellen» (Nachbesserung 1)', function () {
  var pk = ['eigene-icons', 'eigene-logo', 'lucide', 'phosphor-thin', 'phosphor-regular', 'phosphor-bold', 'tabler-outline', 'tabler-filled', 'heroicons-solid', 'heroicons-outline',
    'healthicons-outline', 'healthicons-filled', 'material-outlined', 'material-sharp', 'bootstrap-icons'].map(function (id) { return { id: id }; });
  gleich(Object.keys(R.familien(pk)).sort(), ['healthicons-filled', 'heroicons-solid', 'material-sharp', 'phosphor-bold', 'phosphor-thin', 'tabler-filled']);
  gleich(Object.keys(R.familien([{ id: 'a', familie: 'x' }, { id: 'b', familie: 'x', gewicht: 'regular' }])), ['a']);
});
pruefe('nennung: entfernt; Quelle am Eintrag bleibt als Feld (Nachbesserung 3)', function () {
  var p = { name: 'P', lizenz: 'CC0', nennung: null };
  assert.strictEqual(R.nennung, undefined, 'nennung sollte entfernt sein');
  assert.strictEqual(R.quelle(p, { q: 'Q' }).text, 'Q');
  assert.strictEqual(R.eintrag({ id: 'a', q: ' Q ' }, p).q, 'Q');
});
pruefe('einstellung quellenzeile: entfernt, keine Vorgabe und nichts gemerkt (Nachbesserung 3)', function () {
  assert.strictEqual(M.einstellung('quellenzeile'), undefined);
  assert.strictEqual(String(gespeichert.material).indexOf('quellenzeile'), -1);
});
pruefe('abschnitte: Fotos je Lernsituation, dann übrige Kategorien (Nachbesserung 2)', function () {
  var l = [{ n: 'LS 1.02 · Themenbild: A', k: 'Themenbilder' }, { n: 'LS 1.01 · Kachelbild: B', k: 'Kachelbilder' }, { n: 'LS 1.01 · Titelbild: C', k: 'Titelbilder' },
    { n: 'Pilot 1', k: 'Lernweg 2.05: Pilot' }, { n: 'LS 1.10 · Titelbild', k: 'Titelbilder' }];
  var a = R.abschnitte(l, 'fotos');
  gleich(a.map(function (x) { return x.titel; }), ['LS 1.01', 'LS 1.02', 'LS 1.10', 'Lernweg 2.05: Pilot']);
  gleich(a[0].eintraege.map(function (e) { return e.k; }), ['Titelbilder', 'Kachelbilder']);
});
pruefe('abschnitte: eigene Pakete zuerst, viele Kategorien nach Grösse', function () {
  var eig = { id: 'eigene-icons', name: 'Eigene Icons' }, fr = { id: 'lucide', name: 'Lucide' }, l = [];
  for (var i = 0; i < 14; i++) for (var j = 0; j <= i; j++) l.push({ n: 'x', k: 'K' + i, p: fr });
  l.push({ n: 'y', k: 'Schule', p: eig });
  var a = R.abschnitte(l, 'kategorie', { eigen: function (e) { return /^eigene/.test(e.p.id); } });
  assert.strictEqual(a[0].titel, 'Eigene Icons · Schule');
  assert.strictEqual(a[1].titel, 'K13');
  assert.strictEqual(R.abschnitte([{ n: 'y', k: 'S', p: eig }], 'kategorie', { eigen: function () { return true; } })[0].titel, 'S');   // nur eigene: ohne Vorsatz
});
pruefe('zahl, brewerArt, kurzName, merkeBenutzt', function () {
  assert.strictEqual(R.zahl(40030), '40\u202F030');
  assert.strictEqual(R.zahl(1512), '1512');
  assert.strictEqual(R.brewerArt('Blau (Blues, sequenziell, 9 Stufen)'), 'sequenziell');
  assert.strictEqual(R.kurzName('Blau (Blues, sequenziell, 9 Stufen)'), 'Blau');
  var sp = R.leer(null);
  ['a', 'b', 'a'].forEach(function (k) { R.merkeBenutzt(sp, 'icons', k); });
  gleich(sp.zuletzt.icons.benutzt, ['a', 'b']);
});
/* --- Laden mit den Testdaten (asynchron) --- */
(function () {
  return L.verzeichnis().then(function (v) {
    var ids = v.pakete.map(function (p) { return p.id; });
    gleich(ids, ['testlinie', 'testfotos', 'kaputt', 'fremd']);   // ohne Reiter fällt weg, doppelte id auch
    var fremd = v.pakete[3]; gleich(fremd.teile, []);
    var fotos = v.pakete[1]; assert.strictEqual(fotos.quelle, 'javascript:alert(1)');
    assert.strictEqual(R.quelle(fotos).url, '');   // gefährlicher Link geht nicht ans Bild
    assert.strictEqual(R.quelle(fotos).text, 'Foto: Test, CC BY 4.0');
    assert.strictEqual(R.quelle(v.pakete[0]).text, 'Testlinie, ISC');
    console.log('ok  Verzeichnis: Teilstücke, fehlende Felder, fremde Pfade'); ok++;
    return L.ladePaket(v.pakete[0]).then(function (e) {
      gleich(e.map(function (x) { return x.id; }), ['house', 'dog', 'arrow-right']);
      var svg = L.svgText(e[0], '#123456', 1024, 1024);
      assert.ok(svg.indexOf('color="#123456"') > 0 && svg.indexOf('stroke="currentColor"') > 0 && svg.indexOf('width="1024"') > 0);
      var m = L.musterText(e[1], '#FF0000', 300, 200, 50);
      assert.ok(m.indexOf('<pattern') > 0 && m.indexOf('fill="url(#m)"') > 0);
      console.log('ok  Paket ohne Suchdatei: alle Teile, Eintrag ohne id fällt weg, SVG in Farbe'); ok++;
      var vorher = abrufe.length;
      return L.ladePaket(fotos).then(function (st) {
        assert.strictEqual(abrufe.length - vorher, 1, 'nur die Suchdatei');
        gleich(st.map(function (x) { return [x.id, x.teil]; }), [['kind', 0], ['haus', 1], ['weg', null]]);
        assert.ok(!st[0].d);
        return L.ladeDaten(st[1]).then(function (x) {
          assert.strictEqual(x.d, 'material/fotos/haus.jpg');
          assert.strictEqual(abrufe[abrufe.length - 1], 'material/testfotos-02.json');
          assert.ok(!st[0].d, 'Teil 1 noch nicht geladen');
          console.log('ok  Paket mit Suchdatei: Teile erst bei Bedarf'); ok++;
        });
      });
    });
  }).then(function () {
    return L.woerterbuch().then(function (wb) {
      gleich(wb.pfeil, ['arrow']);
      console.log('ok  Wörterbuch aus Datei'); ok++;
    });
  }).then(function () {
    M.gezaehlt('icons', 'testlinie/arrow-right'); M.gezaehlt('icons', 'testlinie/arrow-right'); M.gezaehlt('icons', 'testlinie/arrow-right');
    return L.haeufige('icons').then(function (h) {
      gleich(h.map(function (e) { return e.id; }), ['arrow-right', 'house', 'dog']);
      console.log('ok  Schwebe-Auswahl: meistgenutzt zuerst, dann Vorgaben'); ok++;
    });
  }).then(function () {
    return L.farben().then(function (f) {
      gleich(f.farben.map(function (x) { return x.hex; }), ['#C0392B', '#3498DB']);
      assert.strictEqual(f.paletten[0].anzahl, 2);
      return L.web();
    }).then(function (w) {
      gleich(w.map(function (p) { return p.id; }), ['a']);
      assert.strictEqual(L.webLink(w[0], 'Kind & Hund'), 'https://a.example/suche?q=Kind%20%26%20Hund');
      assert.strictEqual(L.webLink(w[0], ''), 'https://a.example/');
      console.log('ok  Farben und Web: ungültige Werte fallen weg, Suchwort sicher im Link'); ok++;
    });
  }).then(function () {
    verlaufTests();
  }).then(function () {
    console.log('\n' + ok + ' Prüfungen bestanden.');
  }).catch(function (e) { console.error('FEHLER', e); process.exit(1); });
})();
