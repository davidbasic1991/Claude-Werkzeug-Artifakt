/* Test 59d: Umwandlung und Auswahl (node, ohne Browser) */
var path = require('path');
var wurzel = path.join(__dirname, '..', '..', 'src', 'js');
var n = 0, fehler = 0;
function pruefe(ok, text) { n++; if (!ok) { fehler++; console.log('FEHLER: ' + text); } }
function gleich(a, b, text) { pruefe(JSON.stringify(a) === JSON.stringify(b), text + ' (ist ' + JSON.stringify(a) + ', soll ' + JSON.stringify(b) + ')'); }

var LW = { zustand: {}, an: function () {}, melde: function () {}, ui: { el: function () {}, toast: function () {} } };
LW.farbe = function (doc, w, v) {
  if (typeof w === 'string' && w.charAt(0) === '~') w = (doc.stil.toene || {})[w.slice(1)];
  if (typeof w === 'string' && w.charAt(0) === '@') w = doc.farben[w.slice(1)];
  return typeof w === 'string' && /^#[0-9a-fA-F]{6}$/.test(w) ? w.toUpperCase() : (v === undefined ? null : v);
};
LW.rahmenMitFormat = function (doc, r) {
  if (!r.objektformat) return r;
  var c = Object.assign({}, r); delete c.objektformat;
  c.stil = Object.assign({}, doc.formate[r.objektformat], r.stil || {});
  return c;
};
global.window = { LW: LW };
global.document = {};
LW.zauberstabObjekte = require(path.join(wurzel, '59b-zauberstab-objekte.js'));
require(path.join(wurzel, '59d-zauberstab-objekte-werkzeug.js'));
var W = LW.zauberstabObjekteWerkzeug;
pruefe(!!W && typeof W.berechne === 'function', 'API vorhanden');

var doc = {
  farben: { akzent: '#9A4A22', flaeche: '#F3E9E1' },
  stil: { toene: { rot: '#FF0000' } },
  formate: { F1: { fuellung: '#9A4A22', kontur: { farbe: '#000000', breite: 1 } } },
  ebenen: [{ id: 'e_1', sichtbar: true, gesperrt: false }, { id: 'e_2', sichtbar: true, gesperrt: true }]
};
var seite = { id: 's1', gruppen: { g1: {} }, rahmen: [
  { id: 'a', typ: 'text', stil: { fuellung: '@akzent' } },
  { id: 'b', typ: 'bild', stil: { fuellung: '#9A4A22' } },
  { id: 'c', typ: 'form', fuellung: '#9B4B23', linie: '~rot', linienbreite: 2 },
  { id: 'd', typ: 'text', objektformat: 'F1' },
  { id: 'e', typ: 'text', stil: { fuellung: '#00FF00' } },
  { id: 'f', typ: 'text', stil: { fuellung: '@akzent' }, gesperrt: true },
  { id: 'g', typ: 'text', stil: { fuellung: '@akzent' }, verborgen: true },
  { id: 'h', typ: 'text', stil: { fuellung: '@akzent' }, ebene: 'e_2' },
  { id: 'i', typ: 'text', rolle: 'haupt', stil: { fuellung: '@akzent' } },
  { id: 'j', typ: 'form', fuellung: '#0000FF', linie: '#FF0000', linienbreite: 2, gruppe: 'g1' },
  { id: 'k', typ: 'form', fuellung: '#0000FE', gruppe: 'g1' }
] };
var bewegl = function (r) { return r.rolle !== 'haupt'; };
var vor = JSON.stringify(seite);

/* Umwandlung */
var k = W.kopieAufgeloest(doc, seite.rahmen[0]);
gleich(k.stil.fuellung, '#9A4A22', 'Rolle aufgeloest');
gleich(W.kopieAufgeloest(doc, seite.rahmen[2]).linie, '#FF0000', 'Ton aufgeloest');
var kd = W.kopieAufgeloest(doc, seite.rahmen[3]);
gleich(kd.stil.fuellung, '#9A4A22', 'Objektformat Fuellung');
gleich(kd.stil.kontur.farbe, '#000000', 'Objektformat Kontur');
pruefe(seite.rahmen[0].stil.fuellung === '@akzent', 'Original unveraendert');
gleich(W.kopieAufgeloest(doc, { id: 'x', typ: 'text' }).stil.fuellung, null, 'ohne Stil = keine Farbe');

/* Standard: Fuellfarbe Toleranz 32 */
var e = W.einstellungen();
var r = W.berechne(doc, seite, 'a', e, 'neu', [], bewegl);
gleich(r.ids, ['a', 'b', 'c', 'd'], 'Fuellfarbe aehnlich (gesperrt, verborgen, gesperrte Ebene, Haupttext nicht)');

/* Ref gesperrt / verborgen */
pruefe(!!W.berechne(doc, seite, 'f', e, 'neu', [], bewegl).grund, 'gesperrtes Objekt: Grund');
pruefe(!!W.berechne(doc, seite, 'g', e, 'neu', [], bewegl).grund, 'verborgenes Objekt: Grund');
pruefe(!!W.berechne(doc, seite, 'h', e, 'neu', [], bewegl).grund, 'Objekt auf gesperrter Ebene: Grund');
pruefe(W.berechne(doc, seite, 'i', e, 'neu', [], bewegl).leer === true, 'Haupttext: leer');

/* Allein: nur angeklicktes */
gleich(W.berechne(doc, seite, 'e', e, 'neu', [], bewegl).ids, ['e'], 'nur das angeklickte');

/* Gruppen ganz */
gleich(W.berechne(doc, seite, 'k', e, 'neu', [], bewegl).ids, ['j', 'k'], 'Gruppe ganz');

/* Modi */
gleich(W.berechne(doc, seite, 'a', e, 'hinzufuegen', ['e'], bewegl).ids, ['e', 'a', 'b', 'c', 'd'], 'Umschalt: dazu');
gleich(W.berechne(doc, seite, 'a', e, 'abziehen', ['a', 'b', 'e'], bewegl).ids, ['e'], 'Alt: weg');

/* Weitere Merkmale */
W.setze('fuellfarbe', false); W.setze('konturfarbe', true); W.setze('konturToleranz', 0);
gleich(W.berechne(doc, seite, 'c', W.einstellungen(), 'neu', [], bewegl).ids, ['c', 'j', 'k'], 'Konturfarbe exakt (Gruppe j,k ganz)');
W.setze('konturfarbe', false); W.setze('konturstaerke', true); W.setze('staerkeToleranz', 0);
gleich(W.berechne(doc, seite, 'c', W.einstellungen(), 'neu', [], bewegl).ids, ['c', 'j', 'k'], 'Konturstaerke gleich (Gruppe ganz)');
pruefe(W.setze('fuellToleranz', 999) === false, 'ungueltige Toleranz abgelehnt');
pruefe(JSON.stringify(seite) === vor, 'Dokument nie veraendert');

console.log('zauberstab-objekte-werkzeug: ' + (n - fehler) + '/' + n + ' Pruefungen ok');
process.exit(fehler ? 1 : 0);
