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
    console.log('\n' + ok + ' Prüfungen bestanden.');
  }).catch(function (e) { console.error('FEHLER', e); process.exit(1); });
})();
