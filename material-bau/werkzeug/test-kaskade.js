/* test-kaskade.js: Test der Formatvorlagen-Kaskade (K-05a): LW.vorlageWerte, LW.vorlageBasisMoeglich, vorlagenCss mit «basiert auf».
   Aufruf: node material-bau/werkzeug/test-kaskade.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt src/js/00-kern.js, 06-modell.js, 06b-story.js, 06c-kaskade.js ohne Browser. Anzeige im Browser ist hier NICHT geprüft. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path'), crypto = require('crypto');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

var kontext = { console: { log: console.log, warn: function () {}, error: function () {} }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: setTimeout };
kontext.window = kontext;
vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '06c-kaskade.js'].forEach(function (f) {
  var p = path.join(P, 'src', 'js', f);
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), kontext, { filename: f });
});
var LW = kontext.LW;

/* --- 1. Vorlage «u1b» mit basis 'u1' und nur farbe: Schrift und Grösse müssen im CSS stehen (vor K-05a: rot) --- */
var d = LW.neuesDokument('T', 'dokument');
d.vorlagen.u1b = { id: 'u1b', name: 'U1 rot', art: 'absatz', basis: 'u1', farbe: '#FF0000' };
var css = LW.vorlagenCss(d);
var zeile = (css.split('\n').filter(function (z) { return z.indexOf('[data-vorlage="u1b"]') >= 0; })[0]) || '';
pruefe('u1b: Zeile im CSS vorhanden', zeile !== '');
pruefe('u1b: Grösse 18pt geerbt', zeile.indexOf('font-size:18pt') >= 0);
pruefe('u1b: Schrift Inter geerbt', zeile.indexOf('font-family:"Inter"') >= 0);
pruefe('u1b: fett geerbt', zeile.indexOf('font-weight:700') >= 0);
pruefe('u1b: eigene Farbe gewinnt', zeile.indexOf('color:#FF0000') >= 0);
pruefe('u1b: Abstand davor geerbt (12pt)', zeile.indexOf('margin-top:12pt') >= 0);

/* --- 2. Auflösung --- */
if (LW.vorlageWerte) {
  var w = LW.vorlageWerte(d, 'u1b');
  gleich('Werte: groesse/farbe/basis/id', [w.groesse, w.farbe, w.basis, w.id, w.ebene], [18, '#FF0000', 'u1', 'u1b', 1]);
  /* Basis ändern wirkt auf das Kind */
  d.vorlagen.u1.groesse = 22;
  pruefe('Basis ändern: Kind folgt', LW.vorlageWerte(d, 'u1b').groesse === 22);
  d.vorlagen.u1b.groesse = 9;
  pruefe('eigenes Feld gewinnt', LW.vorlageWerte(d, 'u1b').groesse === 9);
  /* Kette über zwei Stufen */
  d.vorlagen.u1c = { id: 'u1c', name: 'c', art: 'absatz', basis: 'u1b', kursiv: true };
  var c = LW.vorlageWerte(d, 'u1c');
  gleich('Kette: Gross-Basis + Mitte + eigen', [c.groesse, c.farbe, c.kursiv, c.fett], [9, '#FF0000', true, true]);
  /* Zyklus bricht ab, keine Endlosschleife */
  d.vorlagen.za = { id: 'za', name: 'a', art: 'absatz', basis: 'zb', farbe: '#111111' };
  d.vorlagen.zb = { id: 'zb', name: 'b', art: 'absatz', basis: 'za', groesse: 7 };
  var z = LW.vorlageWerte(d, 'za');
  gleich('Zyklus: endet, Werte beider', [z.farbe, z.groesse], ['#111111', 7]);
  /* Basis fehlt oder andere Art: ignoriert */
  d.vorlagen.fb = { id: 'fb', name: 'f', art: 'absatz', basis: 'gibtsnicht', groesse: 8 };
  gleich('Basis fehlt: eigene Werte, basis bleibt', [LW.vorlageWerte(d, 'fb').groesse, LW.vorlageWerte(d, 'fb').basis], [8, 'gibtsnicht']);
  d.vorlagen.zv = { id: 'zv', name: 'z', art: 'zeichen', fett: true };
  d.vorlagen.ab = { id: 'ab', name: 'a', art: 'absatz', basis: 'zv', groesse: 8 };
  pruefe('andere Art als Basis: nicht geerbt', LW.vorlageWerte(d, 'ab').fett === undefined);
  pruefe('unbekannte Vorlage: null', LW.vorlageWerte(d, 'nix') === null);
  /* Vorlage ohne basis: gleiche Werte (Kopie, Original unverändert) */
  var s = LW.vorlageWerte(d, 'standard');
  pruefe('ohne basis: Werte gleich', s.groesse === d.vorlagen.standard.groesse && s.schrift === 'Inter' && s.basis === null);
  pruefe('Original nicht verändert', d.vorlagen.u1b.basis === 'u1' && d.vorlagen.standard.basis === undefined);
}
pruefe('vorlageWerte vorhanden', typeof LW.vorlageWerte === 'function');

/* --- 3. basisMoeglich --- */
if (LW.vorlageBasisMoeglich) {
  var d2 = LW.neuesDokument('T', 'dokument');
  d2.vorlagen.a = { id: 'a', name: 'a', art: 'absatz', basis: 'u1' };
  d2.vorlagen.b = { id: 'b', name: 'b', art: 'absatz', basis: 'a' };
  d2.vorlagen.zz = { id: 'zz', name: 'zz', art: 'zeichen' };
  pruefe('Basis: u1 für a ok', LW.vorlageBasisMoeglich(d2, 'a', 'u1') === true);
  pruefe('Basis: sich selbst nein', LW.vorlageBasisMoeglich(d2, 'a', 'a') === false);
  pruefe('Basis: Zyklus a<-b nein', LW.vorlageBasisMoeglich(d2, 'a', 'b') === false);
  pruefe('Basis: andere Art nein', LW.vorlageBasisMoeglich(d2, 'a', 'zz') === false);
  pruefe('Basis: unbekannt nein', LW.vorlageBasisMoeglich(d2, 'a', 'nix') === false);
  pruefe('Basis: leer (keine Basis) ok', LW.vorlageBasisMoeglich(d2, 'a', null) === true);
}
pruefe('vorlageBasisMoeglich vorhanden', typeof LW.vorlageBasisMoeglich === 'function');

/* --- 4. Bestehende Dokumente: CSS unverändert (Vergleichswert vor K-05a gemessen: 8262 Zeichen) --- */
var aus = [];
['dokument', 'praesentation'].forEach(function (a) { var x = LW.neuesDokument('T', a); aus.push(LW.vorlagenCss(x)); aus.push(LW.vorlagenCss(x, '.x')); });
var t = aus.join('\n----\n');
pruefe('CSS Standardvorlagen unverändert (Länge ' + t.length + ')', t.length === 8262);
pruefe('CSS Standardvorlagen unverändert (sha256)', crypto.createHash('sha256').update(t).digest('hex') === 'f2bae0342cb591e1f067fa2fafba6b81a5598a9014f773d4962dcca856abee03');

/* Vorlagen ohne eigenes id-Feld erben trotzdem über die ganze Kette (Nachprüfung der Leitung) */
var dn = { vorlagen: { w: { schrift: 'Poppins', groesse: 11 }, m: { basis: 'w', groesse: 14 }, k: { basis: 'm', farbe: '#ff0000' } } };
var kw = LW.vorlageWerte(dn, 'k');
pruefe('ohne id: Schrift aus der Wurzel', kw.schrift === 'Poppins');
pruefe('ohne id: Grösse aus der Mitte', kw.groesse === 14);
dn.vorlagen.w.basis = 'k';   // Zyklus
pruefe('ohne id: Zyklus endet', LW.vorlageWerte(dn, 'k').farbe === '#ff0000');

console.log(fehler ? 'ROT: ' + fehler + ' Fehler, ' + ok + ' ok' : 'GRUEN: ' + ok + ' Prüfungen ok');
process.exit(fehler ? 1 : 0);
