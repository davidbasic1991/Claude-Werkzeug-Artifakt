/* test-blattdesign-daten-2.js: Daten der Blatt-Designs aus 68f-blattdesigns-daten-2.js (Opus A: 03-80er, 04-90er, 05-3d), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-blattdesign-daten-2.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft: Vertrag 3, Fassung 3 mit Nachtrag Etappe 3 (nummer.form 'abgerundet', nummer.schatten, kaesten[art].schatten/.rundung);
   Pflichtvorlagen, Zeichenvorlage zeitangabe, Kastenart info, Tabellen- und Zellenformat; Textkontrast mindestens 4.5:1 (WCAG) auf Weiss und auf
   der Fläche des Infokastens, Nummer auf ihrer Fläche, Tabellenkopf; Schmuck mindestens 5 mm vom Blattrand (E12 b) auf A4 hoch, A4 quer und A5
   (nach LW.muster.musterElemente: anker, vollBreite, E18 a), Seite 1 und Folgeseiten (E7 b); SVG-Bilder base64, ohne Skript und ohne fremde Quellen;
   Musterblatt nutzt nur Vorlagen und Formate des Designs; Ids eindeutig über alle Designs; ohne LW.blattDesignHilfe lädt 68f nichts und wirft nicht.
   NICHT geprüft: Anzeige, PDF, Word (dafür werkzeuge/q01/browser-blattdesign.js und die Tests von Opus B). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function kontext() {
  var k = { console: { warn: function () {}, log: console.log }, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String, RegExp: RegExp, Buffer: Buffer,
    btoa: function (s) { return Buffer.from(s, 'binary').toString('base64'); }, encodeURIComponent: encodeURIComponent };
  k.window = k; vm.createContext(k);
  k.LW = { rund: function (x) { return Math.round(x * 100) / 100; } };
  return k;
}
function lade(k, f) { vm.runInContext(fs.readFileSync(path.join(P, 'src/js', f), 'utf8'), k, { filename: f }); }

/* Ohne Hilfen (68d alt oder fehlt): 68f bricht still ab */
var k0 = kontext(); k0.LW.blattDesignDaten = [];
var wirft = false; try { lade(k0, '68f-blattdesigns-daten-2.js'); } catch (e) { wirft = true; }
pruefe('ohne LW.blattDesignHilfe: kein Fehler, keine Designs', !wirft && k0.LW.blattDesignDaten.length === 0);
var k1 = kontext(); wirft = false; try { lade(k1, '68f-blattdesigns-daten-2.js'); } catch (e) { wirft = true; }
pruefe('ohne LW.blattDesignDaten: kein Fehler', !wirft && k1.LW.blattDesignDaten === undefined);
var k2 = kontext(); k2.LW.blattDesignDaten = []; k2.LW.blattDesignHilfe = { v: function () {} }; wirft = false; try { lade(k2, '68f-blattdesigns-daten-2.js'); } catch (e) { wirft = true; }
pruefe('mit halber LW.blattDesignHilfe: kein Fehler, keine Designs', !wirft && k2.LW.blattDesignDaten.length === 0);

var k = kontext();
lade(k, '68d-blattdesigns-daten.js');
var LW = k.LW, vorher = LW.blattDesignDaten.length;
pruefe('68d stellt LW.blattDesignHilfe bereit', !!(LW.blattDesignHilfe && LW.blattDesignHilfe.muster && LW.blattDesignHilfe.vorlagen && LW.blattDesignHilfe.checkFormate));
lade(k, '68f-blattdesigns-daten-2.js');
LW.seitenFormat = function (doc, si) { return (doc.formate && doc.formate[si]) || doc.format; };
lade(k, '67b-muster.js');
var D = LW.blattDesignDaten, MEINE = ['blatt-80er', 'blatt-90er', 'blatt-3d'];
pruefe('68f hängt drei Designs an (80er, 90er, 3D)', D.length === vorher + 3 && D.slice(vorher).map(function (p) { return p.id; }).join() === MEINE.join());
if (D.length < vorher + 3) { console.log(fehler + ' Fehler: Designs aus 68f nicht geladen (fehlt LW.blattDesignHilfe in 68d?)'); process.exit(1); }
var alleIds = D.map(function (p) { return p.id; });
pruefe('Design-Ids eindeutig', alleIds.every(function (id, i) { return alleIds.indexOf(id) === i; }));

/* ---------- Kontrast (WCAG 2) ---------- */
function lum(h) { h = String(h).replace('#', ''); var c = [0, 2, 4].map(function (i) { var x = parseInt(h.substr(i, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
function kontrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function hex(p, w) { if (!w) return null; if (/^#[0-9a-f]{6}$/i.test(w)) return w; var m = /^@(\w+)$/.exec(w); return m ? p.farben[m[1]] : null; }
function istHex(w) { return /^#[0-9A-F]{6}$/i.test(w); }
function zahl(w, min, max) { return typeof w === 'number' && isFinite(w) && w >= min && w <= max; }
function schattenOk(s) { return s == null || (typeof s === 'object' && istHex(s.farbe) && zahl(s.x, -10, 10) && zahl(s.y, -10, 10)); }

D.filter(function (p) { return MEINE.indexOf(p.id) >= 0; }).forEach(function (p) {
  var n = p.id;
  pruefe(n + ': vertrag 3, blatt, fuer dokument, fassung', p.vertrag === 3 && p.blatt === true && p.fuer === 'dokument' && p.fassung >= 1 && /^blatt-[a-z0-9-]+$/.test(p.id));
  pruefe(n + ': Name und Beschreibung', typeof p.name === 'string' && p.name.length > 0 && typeof p.beschreibung === 'string' && p.beschreibung.length > 20);
  pruefe(n + ': sechs Farbrollen als Hex', ['hintergrund', 'text', 'ueberschrift', 'akzent', 'flaeche', 'linie'].every(function (r) { return istHex(p.farben[r]); }));
  pruefe(n + ': Ränder 10 bis 25 mm', ['o', 'r', 'u', 'l'].every(function (s) { return zahl(p.raender[s], 10, 25); }));
  ['titel', 'u1', 'u2', 'u3', 'standard', 'hinweis', 'kopf-blatt', 'auftrag', 'selbsteinschaetzung'].forEach(function (v) { pruefe(n + ': Vorlage ' + v, !!p.vorlagen[v] && p.vorlagen[v].art !== 'zeichen'); });
  pruefe(n + ': Zeichenvorlage zeitangabe', p.vorlagen.zeitangabe && p.vorlagen.zeitangabe.art === 'zeichen');
  pruefe(n + ': auftrag gezählt (nummer 1) mit Tabstopp rechts', p.vorlagen.auftrag.nummer === '1' && p.vorlagen.auftrag.tabs && p.vorlagen.auftrag.tabs[0].art === 'rechts');
  pruefe(n + ': Kopf mit drei Tabstopps (Name, Datum)', p.vorlagen['kopf-blatt'].tabs && p.vorlagen['kopf-blatt'].tabs.length === 3);
  /* Bausteine und Kästen (Nachtrag Etappe 3) */
  var nu = p.stil.bausteine.nummer, info = p.stil.kaesten.info;
  pruefe(n + ': Form der Nummer', ['kreis', 'quadrat', 'bogen', 'abgerundet'].indexOf(nu.form) >= 0);
  pruefe(n + ': Nummer: Rand und Schatten gültig', (nu.rand == null || (istHex(nu.rand.farbe) && zahl(nu.rand.breite, 0, 4))) && schattenOk(nu.schatten));
  pruefe(n + ': Infokasten: Art info, Fläche, Rand, Schatten, Rundung gültig', istHex(info.flaeche) && istHex(info.rand) && ['links', 'voll', 'keiner', 'gestrichelt'].indexOf(info.randStil) >= 0 &&
    schattenOk(info.schatten) && (info.rundung == null || zahl(info.rundung, 0, 10)) && info.spalten === 2);
  /* Kontrast */
  var weiss = '#FFFFFF', fl = hex(p, info.flaeche) || weiss;
  Object.keys(p.vorlagen).forEach(function (id) {
    var f = hex(p, p.vorlagen[id].farbe); if (!f) return;
    var kw = kontrast(f, weiss);
    pruefe(n + ': Kontrast ' + id + ' ' + f + ' auf Weiss ' + kw.toFixed(2) + ' ≥ 4.5', kw >= 4.5);
    if (id === 'standard' || id === 'hinweis') { var ki = kontrast(f, fl); pruefe(n + ': Kontrast ' + id + ' auf Infokasten ' + fl + ' ' + ki.toFixed(2) + ' ≥ 4.5', ki >= 4.5); }
  });
  var kn = kontrast(hex(p, nu.text), hex(p, nu.flaeche));
  pruefe(n + ': Kontrast Nummer ' + kn.toFixed(2) + ' ≥ 4.5', kn >= 4.5);
  Object.keys(p.objektformate).forEach(function (id) {
    var o = p.objektformate[id], w = o.werte;
    pruefe(n + ': Objektformat ' + id + ' Art tabelle oder zelle', o.id === id && (o.art === 'tabelle' || o.art === 'zelle'));
    if (w.kopfText) pruefe(n + ': Kontrast Tabellenkopf ' + id, kontrast(hex(p, w.kopfText), hex(p, w.kopf) || weiss) >= 4.5);
  });
  /* Schmuck */
  pruefe(n + ': Schmuck vorhanden, Ids eindeutig', p.schmuck.length >= 2 && p.schmuck.every(function (r, i, a) { return a.map(function (x) { return x.id; }).indexOf(r.id) === i; }));
  pruefe(n + ': jeder Schmuck hat einen Anker', p.schmuck.every(function (r) { return /^(ol|or|ul|ur|o|u|l|r)$/.test(r.anker); }));
  pruefe(n + ': Bänder (vollBreite) nur an Kante oben/unten', p.schmuck.every(function (r) { return !r.vollBreite || r.anker === 'o' || r.anker === 'u'; }));
  pruefe(n + ': kein App-Logo im Schmuck', p.schmuck.every(function (r) { return !/logo/i.test(JSON.stringify(r)); }));
  p.schmuck.filter(function (r) { return r.typ === 'bild'; }).forEach(function (r) {
    var m = /^data:image\/svg\+xml;base64,(.+)$/.exec(r.datenUrl || ''), svg = m ? Buffer.from(m[1], 'base64').toString('utf8') : '';
    pruefe(n + ': Bild ' + r.id + ' ist SVG in base64, dekorativ', !!m && /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg) && /<\/svg>$/.test(svg) && r.dekorativ === true);
    pruefe(n + ': Bild ' + r.id + ' ohne Skript und fremde Quellen', !/<script|on\w+=|href|url\((?!#)/i.test(svg) && (svg.match(/http/g) || []).length === 1);
  });
  function randOk(liste, f, wo) {
    liste.forEach(function (r) {
      var m = Math.min(r.x, r.y, f.b - r.x - r.b, f.h - r.y - r.h);
      pruefe(n + ' ' + wo + ': Schmuck ' + r.id + ' mindestens 5 mm vom Rand (ist ' + LW.rund(m) + ' mm)', m >= 5 - 1e-9);
    });
  }
  randOk(p.schmuck, { b: 210, h: 297 }, 'A4 hoch');
  /* Schmuck liegt ganz in den Seitenrändern, nicht im Textbereich (A4 hoch, Ränder des Designs) */
  var tx0 = p.raender.l, tx1 = 210 - p.raender.r, ty0 = p.raender.o, ty1 = 297 - p.raender.u;
  p.schmuck.forEach(function (r) {
    var aussen = r.x + r.b <= tx0 + 1e-9 || r.x >= tx1 - 1e-9 || r.y + r.h <= ty0 + 1e-9 || r.y >= ty1 - 1e-9;
    pruefe(n + ': Schmuck ' + r.id + ' ausserhalb des Textbereichs', aussen);
  });
  [{ b: 297, h: 210, wo: 'A4 quer' }, { b: 148, h: 210, wo: 'A5 hoch' }].forEach(function (f) {
    var doc = { format: { b: f.b, h: f.h }, seiten: [{ id: 's1', rahmen: [] }, { id: 's2', rahmen: [] }], master: { hintergrund: null, elemente: p.schmuck.map(function (r) { var x = JSON.parse(JSON.stringify(r)); x.schmuck = p.id; return x; }) } };
    var e1 = LW.muster.musterElemente(doc, doc.seiten[0]), e2 = LW.muster.musterElemente(doc, doc.seiten[1]);
    randOk(e1, f, f.wo + ' Seite 1'); randOk(e2, f, f.wo + ' Folgeseite');
    pruefe(n + ' ' + f.wo + ': Seite 1 hat allen Schmuck', e1.length === p.schmuck.length);
    pruefe(n + ' ' + f.wo + ': Folgeseite ohne «nur erste Seite» (E7 b)', e2.length === p.schmuck.filter(function (r) { return r.schmuckSeite !== 'erste'; }).length && e2.length >= 1);
  });
  /* Musterblatt */
  p.muster.bloecke.forEach(function (b) {
    if (b.typ === 'absatz') pruefe(n + ': Musterblatt-Absatz ' + b.id + ' mit Vorlage des Designs', !!p.vorlagen[b.vorlage]);
    if (b.typ === 'tabelle') {
      pruefe(n + ': Musterblatt-Tabelle mit Tabellenformat des Designs', !!p.objektformate[b.format] && p.objektformate[b.format].art === 'tabelle');
      b.zeilen.forEach(function (z) { z.forEach(function (c) { if (c.format) pruefe(n + ': Zellenformat ' + c.format + ' im Design', !!p.objektformate[c.format]); }); });
    }
    if (b.typ === 'kasten') pruefe(n + ': Musterblatt-Kasten Art info', b.art === 'info');
    ((b.html || '').match(/data-zv="([^"]+)"/g) || []).forEach(function (z) { pruefe(n + ': Zeichenvorlage im Musterblatt vorhanden', !!p.vorlagen[/"([^"]+)"/.exec(z)[1]]); });
  });
  /* CSS-Haken von Opus B: läuft mit den neuen Feldern, jede Regel mit W */
  var doc = { blattDesign: { id: p.id }, stil: JSON.parse(JSON.stringify(p.stil)), farben: p.farben };
  LW.farbe = function (d, w) { return hex(p, w); };
  var css = LW.blattDesignCss(doc, '.W'), zeilen = css.split('\n').filter(Boolean);
  pruefe(n + ': CSS vorhanden, jede Regel beginnt mit W', zeilen.length > 2 && zeilen.every(function (z) { return z.indexOf('.W ') === 0; }));
  var nrZ = zeilen.filter(function (z) { return /data-vorlage="auftrag"\]\[data-unr\]/.test(z); }).join(''), kaZ = zeilen.filter(function (z) { return /lw-kasten\[data-art="info"\]\{/.test(z); }).join('');
  pruefe(n + ': CSS Nummer aufrecht', /font-style:normal/.test(nrZ));
  if (nu.schatten) pruefe(n + ': CSS Nummer mit hartem Schatten in der Schattenfarbe', /box-shadow:[^;]*\b0(pt)? ?[^;]*/.test(nrZ) && nrZ.toLowerCase().indexOf(nu.schatten.farbe.toLowerCase()) >= 0);
  if (nu.form === 'abgerundet') pruefe(n + ': CSS Nummer abgerundet (Radius 1.6 mm)', /border-radius:1\.6mm/.test(nrZ));
  if (info.schatten) pruefe(n + ': CSS Infokasten mit Schatten in der Schattenfarbe', /box-shadow:/.test(kaZ) && kaZ.toLowerCase().indexOf(info.schatten.farbe.toLowerCase()) >= 0);
  if (info.rundung != null) pruefe(n + ': CSS Infokasten Rundung ' + info.rundung + ' mm', new RegExp('border-radius:' + String(info.rundung).replace('.', '\\.') + '(mm)?[;}]').test(kaZ));
});

var p80 = D[vorher], p90 = D[vorher + 1], p3 = D[vorher + 2];
pruefe('80er: Titel kursiv und gesperrt', p80.vorlagen.titel.kursiv === true && p80.vorlagen.titel.laufweite > 0);
pruefe('80er: Nummer abgerundet mit Rand', p80.stil.bausteine.nummer.form === 'abgerundet' && !!p80.stil.bausteine.nummer.rand);
pruefe('80er: Sonne nur auf Seite 1', p80.schmuck.filter(function (r) { return r.schmuckSeite === 'erste'; }).map(function (r) { return r.id; }).join() === 'bs-80-1');
pruefe('90er: harter Schatten an Nummer und Infokasten', !!p90.stil.bausteine.nummer.schatten && !!p90.stil.kaesten.info.schatten);
pruefe('90er: Zickzack oben und unten über die ganze Breite', p90.schmuck.filter(function (r) { return r.vollBreite; }).length === 2);
pruefe('3D: Kugelnummer (kreis) mit Unterkante, Kasten gerundet', p3.stil.bausteine.nummer.form === 'kreis' && p3.stil.kaesten.info.rundung > 0 && p3.stil.kaesten.info.schatten.x === 0);
pruefe('3D: Titelschrift Nunito fett (Ersatz Arial Rounded MT Bold, E15 c) in Titel, Überschriften und Auftrag', ['titel', 'u1', 'u2', 'auftrag', 'selbsteinschaetzung'].every(function (id) { return p3.vorlagen[id].schrift === 'Nunito' && p3.vorlagen[id].fett === true; }));
console.log((fehler ? fehler + ' Fehler, ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
process.exit(fehler ? 1 : 0);
