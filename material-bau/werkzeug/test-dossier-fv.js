/* test-dossier-fv.js: Bau A-fv: Century Gothic als Grundschrift, Überschrift 4, Vorlagensätze «Dossier» (Muster a1.html, Abschnitt 1), Zeichenvorlagen mit Unterstreichung, ohne Browser.
   Aufruf: node material-bau/werkzeug/test-dossier-fv.js   (aus dem Projektordner). Die Anzeige im Editor ist hier NICHT geprüft, nur im Browser. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
var kontext = { console: { log: console.log, warn: function () {}, error: function () {} }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, Promise: Promise,
  document: { createElement: function () { return { content: { textContent: '' }, style: {} }; }, head: { appendChild: function () {} } }, navigator: {}, setTimeout: function () { return 0; }, clearTimeout: function () {} };
kontext.window = kontext;
vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06c-kaskade.js', '68c-vorlagenpakete-daten.js', '68b-vorlagenpakete.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kontext, { filename: f }); });
var LW = kontext.LW, VP = LW.vorlagenpakete;
LW.saeubern = function (h) { return String(h); };
LW.SCHRIFTEN = ['Inter', 'Century Gothic', 'TeX Gyre Adventor'];

/* 1. Grundschrift */
var d = LW.neuesDokument('T', 'dokument');
['titel', 'u1', 'u2', 'u3', 'u4', 'standard', 'hinweis', 'zitat'].forEach(function (k) { pruefe('neues Dokument: ' + k + ' in Century Gothic', d.vorlagen[k] && d.vorlagen[k].schrift === 'Century Gothic'); });
pruefe('Überschrift 4: Ebene 4', d.vorlagen.u4.ebene === 4 && d.vorlagen.u4.name === 'Überschrift 4');
var css = LW.vorlagenCss(d);
pruefe('CSS: Century Gothic mit Rückfall TeX Gyre Adventor', css.indexOf('font-family:"Century Gothic","TeX Gyre Adventor",system-ui,sans-serif') >= 0);
/* 2. Bestehende Dokumente */
var alt = LW.neuesDokument('Alt', 'dokument'); alt.vorlagen.standard.schrift = 'Inter'; delete alt.vorlagen.u4;
LW.migriere(alt);
pruefe('Altes Dokument: Inter bleibt', alt.vorlagen.standard.schrift === 'Inter');
pruefe('Altes Dokument: Migration fügt u4 nicht ein', !alt.vorlagen.u4);
/* 3. Vorlagensätze */
var ids = ['dossier-satz-a', 'dossier-satz-b', 'dossier-satz-c', 'dossier-satz-a4', 'dossier-satz-a5', 'dossier-satz-a6', 'dossier-satz-a-hell', 'dossier-satz-b-dunkel', 'dossier-satz-b-sand', 'dossier-satz-c-blau', 'dossier-satz-c-gruen'];
var absatz = ['titel', 'eyebrow', 'u1', 'u2', 'u3', 'u4', 'standard', 'auftrag', 'fertig-wenn', 'schneller-fertig', 'hinweis', 'zitat', 'merksatz', 'quellenzeile', 'aufzaehlung'];
var zeichen = ['z-begriff', 'z-hervorhebung', 'z-quelle', 'z-schluesselwort', 'z-label'];
pruefe('mindestens 7 neue Pakete (3 + 3 Abwandlungen + 4 weitere)', ids.every(function (i) { return !!VP.finde(i); }) && ids.length >= 10);
ids.forEach(function (i) {
  var p = VP.finde(i);
  pruefe(i + ': VP.pruefe ohne Meldung', VP.pruefe(p).filter(function (s) { return !/Schrift «/.test(s); }).length === 0);
  absatz.forEach(function (k) { pruefe(i + ': Absatzvorlage ' + k, p.vorlagen[k] && p.vorlagen[k].art !== 'zeichen' && p.vorlagen[k].schrift === 'Century Gothic'); });
  zeichen.forEach(function (k) { pruefe(i + ': Zeichenvorlage ' + k, p.vorlagen[k] && p.vorlagen[k].art === 'zeichen'); });
  pruefe(i + ': Begriffs-Link gepunktet unterstrichen', p.vorlagen['z-begriff'].unterstrichen === 'gepunktet');
  pruefe(i + ': Hervorhebung fett und farbig', p.vorlagen['z-hervorhebung'].fett === true && /^#/.test(p.vorlagen['z-hervorhebung'].farbe));
  pruefe(i + ': Quelle kursiv', p.vorlagen['z-quelle'].kursiv === true);
  var dd = LW.neuesDokument('T', 'dokument'); VP.aufDoc(dd, p, { raender: true });
  pruefe(i + ': angewendet: Paket gemerkt, u4 mit Ebene 4', dd.vorlagenpaket && dd.vorlagenpaket.id === i && dd.vorlagen.u4.ebene === 4);
  pruefe(i + ': angewendet: Zeichenvorlagen im Dokument', zeichen.every(function (k) { return dd.vorlagen[k] && dd.vorlagen[k].art === 'zeichen'; }));
  var c = LW.vorlagenCss(dd);
  pruefe(i + ': CSS gepunktet unterstrichen für z-begriff', /\[data-zv="z-begriff"\]\{[^}]*text-decoration:underline dotted/.test(c));
  pruefe(i + ': CSS Auftrag vorhanden', c.indexOf('[data-vorlage="auftrag"]') >= 0);
  /* G1: jede Vorlage frei änderbar */
  dd.vorlagen.auftrag.groesse = 14; dd.vorlagen['z-begriff'].farbe = '#112233';
  pruefe(i + ': nach Änderung im CSS', LW.vorlagenCss(dd).indexOf('font-size:calc(14pt') >= 0 && LW.vorlagenCss(dd).indexOf('color:#112233') >= 0);
});
pruefe('Muster-Kennungen A1: A, B, C vorhanden und original', ['dossier-satz-a', 'dossier-satz-b', 'dossier-satz-c'].every(function (i) { return VP.finde(i).herkunft === 'original'; }));
pruefe('A1-V4 dunkel: dunkler Grund', VP.finde('dossier-satz-a4').farben.hintergrund === '#2A1D16');
pruefe('A1-V5 nur Balken: Auftrag nur linke Linie, keine Fläche', (function () { var a = VP.finde('dossier-satz-a5').vorlagen.auftrag; return a.linieLinks && !a.flaeche && !a.linieOben; })());
pruefe('A1-V6 umrandet: Auftrag ohne Fläche, Linien oben, unten, links', (function () { var a = VP.finde('dossier-satz-a6').vorlagen.auftrag; return a.linieLinks && a.linieOben && a.linieUnten && !a.flaeche; })());
pruefe('Zeichenvorlage einfach unterstrichen im CSS', (function () { var x = LW.neuesDokument('T', 'dokument'); x.vorlagen.zz = { id: 'zz', name: 'zz', art: 'zeichen', unterstrichen: 'einfach' }; return /\[data-zv="zz"\]\{text-decoration:underline\}/.test(LW.vorlagenCss(x)); })());
pruefe('basiert auf bei Zeichenvorlage: Kaskade', (function () { var x = LW.neuesDokument('T', 'dokument'); x.vorlagen.z1 = { id: 'z1', art: 'zeichen', fett: true, farbe: '#111111' }; x.vorlagen.z2 = { id: 'z2', art: 'zeichen', basis: 'z1', kursiv: true }; var w = LW.vorlageWerte(x, 'z2'); return w.fett === true && w.kursiv === true && w.farbe === '#111111' && LW.vorlageBasisMoeglich(x, 'z1', 'z2') === false; })());
console.log(fehler ? 'ROT: ' + fehler + ' Fehler, ' + ok + ' ok' : 'test-dossier-fv: ' + ok + ' Prüfungen bestanden, 0 Fehler');
process.exit(fehler ? 1 : 0);
