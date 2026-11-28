/* test-pdf-frei.js: Prüfung der freien Gestaltung im PDF-Export (Runde 6) ohne Browser.
   Aufruf: node material-bau/werkzeug/test-pdf-frei.js   (aus dem Ordner Lernwerkzeug-Ueberarbeitung)
   Lädt 40-export-pdf.js mit Attrappen und pdf-lib aus neu/lib, rechnet die reinen Funktionen (Eckenradien, Bildlage, SVG-Modell) und baut mit
   der echten Zeichenfunktion eine Seite: Füllung mit Radius (Kurven), Kontur, Deckkraft (Grafikzustand), Bild mit Zuschnitt (Clip), SVG als Vektor.
   Dazu die Formularfelder: Textfeld mit Vorgabe, Ankreuzfeld, Radiogruppe (Optionen, Vorauswahl), Rand in der Farbe des Feldrahmens.
   Nicht geprüft (braucht den Browser): Messen im DOM, Verkleinern der Bilder über Leinwand, Rastern von SVG. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }
function nah(name, a, b) { pruefe(name + ' (' + a + ' statt ' + b + ')', Math.abs(a - b) < 0.01); }

var LW = { ui: { el: function () { return {}; } }, editor: {}, befehl: function () {}, funktionEcht: function () {}, dateiname: function (n) { return n; } };
/* Alles im selben Bereich wie pdf-lib (kein vm-Kontext): pdf-lib prüft Typen mit instanceof, Objekte aus einem anderen Bereich fielen durch */
global.window = global; global.LW = LW;
global.PDFLib = require(path.join(P, 'neu/lib/pdf-lib.min.js'));
vm.runInThisContext(fs.readFileSync(path.join(P, 'src/js/40-export-pdf.js'), 'utf8'), { filename: '40-export-pdf.js' });
var I = LW.pdf.intern, L = global.PDFLib;
pruefe('pdf-lib geladen', !!L && !!L.PDFDocument);

/* ---------- reine Rechnungen ---------- */
function cs(o) { return o; }
gleich('Radius 10px', I.eckenRadien(cs({ borderTopLeftRadius: '10px', borderTopRightRadius: '10px', borderBottomRightRadius: '10px', borderBottomLeftRadius: '10px' }), 100, 50), [10, 10, 10, 10]);
gleich('Radius zu gross wird gleichmässig verkleinert', I.eckenRadien(cs({ borderTopLeftRadius: '50px', borderTopRightRadius: '50px', borderBottomRightRadius: '50px', borderBottomLeftRadius: '50px' }), 100, 20), [10, 10, 10, 10]);
gleich('Radius 50 % = Kreis', I.eckenRadien(cs({ borderTopLeftRadius: '50%', borderTopRightRadius: '50%', borderBottomRightRadius: '50%', borderBottomLeftRadius: '50%' }), 40, 40), [20, 20, 20, 20]);
gleich('Radius einzeln', I.eckenRadien(cs({ borderTopLeftRadius: '4px', borderTopRightRadius: '0px', borderBottomRightRadius: '8px', borderBottomLeftRadius: '0px' }), 100, 100), [4, 0, 8, 0]);
gleich('Pfad ohne Radius: ein Rechteck', I.rundOps(L, 0, 0, 10, 10, [0, 0, 0, 0]).length, 1);
gleich('Pfad mit zwei runden Ecken [8,0,8,0]: nur 2 Kurven', I.rundOps(L, 0, 0, 10, 10, [8, 0, 8, 0]).filter(function (o) { return /c$/.test(String(o.name || '')) || o.name === 'c'; }).length, 2);
gleich('Pfad mit Radius: 4 Ecken, 4 Seiten, Schluss', I.rundOps(L, 0, 0, 10, 10, [2, 2, 2, 2]).length, 10);
// object-fit
var mitte = I.positionLesen('50% 50%');
var c1 = I.passeEin('contain', 200, 100, 100, 100, mitte); gleich('contain 2:1 in Quadrat', [c1.x, c1.y, c1.w, c1.h], [0, 25, 100, 50]);
var c2 = I.passeEin('cover', 200, 100, 100, 100, mitte); gleich('cover 2:1 in Quadrat: Seiten abgeschnitten', [c2.x, c2.y, c2.w, c2.h], [-50, 0, 200, 100]);
var c3 = I.passeEin('cover', 200, 100, 100, 100, I.positionLesen('0% 0%')); gleich('cover mit Ausschnitt links', [c3.x, c3.y], [0, 0]);
var c4 = I.passeEin('cover', 200, 100, 100, 100, I.positionLesen('100% 50%')); gleich('cover mit Ausschnitt rechts', [c4.x, c4.w], [-100, 200]);
var c5 = I.passeEin('fill', 200, 100, 100, 80, mitte); gleich('fill streckt', [c5.x, c5.y, c5.w, c5.h], [0, 0, 100, 80]);
var c6 = I.passeEin('none', 40, 20, 100, 100, mitte); gleich('none: Originalgrösse zentriert', [c6.x, c6.y, c6.w, c6.h], [30, 40, 40, 20]);
var c7 = I.passeEin('scale-down', 40, 20, 100, 100, mitte); gleich('scale-down vergrössert nicht', [c7.w, c7.h], [40, 20]);
gleich('object-position in px', I.positionLesen('10px 20px'), [{ px: 10 }, { px: 20 }]);
var r600 = I.svgRasterGroesse(72, 36); gleich('SVG-Raster: 600 dpi bei 1 Zoll Breite', [r600.b, r600.h], [600, 300]);
pruefe('SVG-Raster: Deckel bei grossen Flächen', I.svgRasterGroesse(1000, 500).b === 4096 && I.svgRasterGroesse(1000, 500).gedeckelt);
gleich('Matrix translate+scale', I.matLesen('translate(10 20) scale(2)'), [2, 0, 0, 2, 10, 20]);

/* ---------- SVG-Modell (Attrappen-Elemente wie im DOM) ---------- */
function e(tag, attrs, kinder) {
  attrs = attrs || {};
  return { localName: tag, tagName: tag, children: kinder || [], getAttribute: function (n) { return attrs[n] === undefined ? null : attrs[n]; } };
}
var icon = e('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', color: '#5B3A29' }, [
  e('path', { d: 'M4 12 L12 4 L20 12' }), e('circle', { cx: '12', cy: '16', r: '4' }), e('rect', { x: '2', y: '2', width: '8', height: '8', rx: '2', fill: '#ff0000', stroke: 'none' }),
  e('g', { transform: 'translate(2 2)', opacity: '0.5' }, [e('line', { x1: '0', y1: '0', x2: '5', y2: '5' })])]);
var mi = I.svgLies(icon, {});
pruefe('SVG Icon ist Vektor (' + mi.grund + ')', mi.ok);
gleich('SVG Icon: vier Teile', mi.teile.length, 4);
gleich('SVG Icon: Kontur aus currentColor, rund, Breite', [mi.teile[0].stroke && Math.round(mi.teile[0].stroke.r * 255), mi.teile[0].sw, mi.teile[0].cap, mi.teile[0].join, mi.teile[0].fill], [91, 1.9, 1, 1, null]);
gleich('SVG Rechteck: Füllung rot, keine Kontur', [mi.teile[2].fill && mi.teile[2].fill.r, mi.teile[2].stroke], [1, null]);
nah('SVG Gruppe: Deckkraft 0.5 auf der Kontur', mi.teile[3].sa, 0.5);
gleich('SVG Gruppe: Verschiebung', mi.teile[3].tf, [1, 0, 0, 1, 2, 2]);
pruefe('SVG mit Verlauf: nicht Vektor', !I.svgLies(e('svg', { viewBox: '0 0 10 10' }, [e('rect', { width: '5', height: '5', fill: 'url(#g)' })]), {}).ok);
pruefe('SVG mit Marker: nicht Vektor', !I.svgLies(e('svg', { viewBox: '0 0 10 10' }, [e('path', { d: 'M0 0L5 5', stroke: '#000', 'marker-end': 'url(#m)' })]), {}).ok);
pruefe('SVG-Datei mit Text: nicht Vektor', !I.svgLies(e('svg', { viewBox: '0 0 10 10' }, [e('text', {})]), {}).ok);

/* ---------- Zeichnen mit echtem pdf-lib ---------- */
function text(bytes) { return Buffer.from(bytes).toString('latin1'); }
/* Inhaltsströme einer Seite entpackt (pdf-lib packt sie beim Speichern) */
function inhalt(pdf, page) {
  var c = page.node.Contents(), refs = c && c.asArray ? c.asArray() : [c];
  return refs.map(function (r) { var st = pdf.context.lookup(r); return Buffer.from(st.getUnencodedContents ? st.getUnencodedContents() : st.getContents()).toString('latin1'); }).join('\n');
}
var PNG1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
(async function () {
  var pdf = await L.PDFDocument.create(), page = pdf.addPage([200, 200]), img = await pdf.embedPng(PNG1);
  var helv = await pdf.embedFont(L.StandardFonts.Helvetica);
  var rot = { r: 1, g: 0.5, b: 0, a: 1 };
  var d = { breite: 200, hoehe: 200, flaechen: [{ x: 10, y: 10, w: 100, h: 50, c: rot, rad: [8, 8, 8, 8], e: 0 }, { x: 10, y: 70, w: 40, h: 20, c: rot, rad: null, e: -1 }],
    linien: [{ x: 10, y: 10, w: 100, h: 50, bw: 2, c: { r: 0, g: 0, b: 0, a: 1 }, art: 'dashed', rad: [8, 8, 8, 8], kontur: true, e: 0 }],
    bilder: [{ blockId: 'b1', x: 120, y: 10, w: 60, h: 60, fit: 'cover', pos: I.positionLesen('50% 50%'), rad: [6, 6, 6, 6], e: -1 }],
    svgs: [{ modell: mi, x: 120, y: 100, w: 48, h: 48, e: -1 }], zeichen: [], woerter: [], felder: [], links: [], bloecke: {},
    ebenen: [{ i: 0, rahmen: null, objekt: false, drehung: 0, box: null, deck: 0.5 }] };
  I.zeichneSeite(pdf, page, d, {}, { asc: 1, desc: -0.2 }, { bilder: { b1: { kind: 'raster', img: img, nb: 100, nh: 50 } }, zeichenBilder: {}, objekte: new Map(), eingebettet: {} });
  var s = inhalt(pdf, page) + '\n' + text(await pdf.save({ useObjectStreams: false }));
  pruefe('Kurven für abgerundete Ecken (c-Operator)', / c\n/.test(s) && (s.match(/ c\n/g) || []).length >= 4 * 3);
  pruefe('Füllfarbe Orange gesetzt', /1 0\.5 0 rg/.test(s));
  pruefe('Kontur gestrichelt (Strichmuster d)', /\[6 4\] 0 d/.test(s));
  pruefe('Deckkraft: Grafikzustand LWa500 mit ca/CA', /\/LWa500[-\d]* gs/.test(s) && /\/ca 0\.5/.test(s) && /\/CA 0\.5/.test(s));
  pruefe('Bild mit Zuschnitt: Clip (W n) vor dem Bild', /\nW\nn\n/.test(s) && /\/Image[-\d]* Do/.test(s));
  pruefe('SVG als Vektor: Pfad-Operatoren statt Bild (Linie l, Strich S)', /\nS\n/.test(s));

  /* ---------- Formularfelder ---------- */
  var pdf2 = await L.PDFDocument.create(), p2 = pdf2.addPage([200, 200]), ff = await pdf2.embedFont(L.StandardFonts.Helvetica);
  var braun = { r: 0.42, g: 0.33, b: 0.28, a: 1 };
  function fl(id, y, extra) { return Object.assign({ blockId: id, x: 20, y: y, w: 80, h: 10, e: -1, rad: [2, 2, 2, 2], fuell: { r: 1, g: 1, b: 1, a: 1 }, rand: { w: 1.1, c: braun } }, extra || {}); }
  var m2 = { breite: 200, hoehe: 200, felder: [fl('t1', 10), fl('k1', 30, { w: 10 }), fl('r1', 50, { w: 10, h: 10 }), fl('r2', 70, { w: 10, h: 10 }), fl('r3', 90, { w: 10, h: 10, rand: null, fuell: null }), fl('r4', 110, { w: 10, h: 10 })] };
  var karte = { t1: { typ: 'feld', art: 'text', name: 'vorname', beschriftung: 'Vorname', vorgabe: 'Anna' }, k1: { typ: 'feld', art: 'ankreuz', name: 'ok', beschriftung: 'Einverstanden', vorgabe: true },
    r1: { typ: 'feld', art: 'auswahl', name: 'a1', gruppe: 'farbe', wert: 'rot', beschriftung: 'Rot' }, r2: { typ: 'feld', art: 'auswahl', name: 'a2', gruppe: 'farbe', wert: 'blau', gewaehlt: true, beschriftung: 'Blau' },
    r3: { typ: 'feld', art: 'auswahl', name: 'a3', gruppe: 'farbe', wert: 'blau', beschriftung: 'Blau doppelt' }, r4: { typ: 'feld', art: 'auswahl', name: 'a4', gruppe: 'gross', wert: 'a', pflicht: true, beschriftung: 'Gross' } };
  var hin = [], anzahl = I.setzeFelder(pdf2, [p2], [m2], karte, ff, { hinweise: hin });
  gleich('Felder gesetzt (Text, Ankreuz, 4 Radio-Optionen)', anzahl, 6);
  var b2 = await pdf2.save({ updateFieldAppearances: false, useObjectStreams: false }), p3 = await L.PDFDocument.load(b2), form = p3.getForm(), felder = form.getFields();
  var nm = {}; felder.forEach(function (f) { nm[f.getName()] = f; });
  pruefe('Textfeld «vorname» mit Vorgabe «Anna»', nm.vorname && nm.vorname instanceof L.PDFTextField && nm.vorname.getText() === 'Anna');
  pruefe('Ankreuzfeld «ok» vorangekreuzt', nm.ok && nm.ok instanceof L.PDFCheckBox && nm.ok.isChecked());
  pruefe('Radiogruppe «farbe» ist eine Gruppe', nm.farbe && nm.farbe instanceof L.PDFRadioGroup);
  gleich('Radiogruppe «farbe»: Optionen (gleicher Wert wird eindeutig)', nm.farbe && nm.farbe.getOptions(), ['rot', 'blau', 'blau_2']);
  gleich('Radiogruppe «farbe»: Vorauswahl', nm.farbe && nm.farbe.getSelected(), 'blau');
  pruefe('Zweite Gruppe «gross» eigenständig, Pflicht', nm.gross && nm.gross.getOptions().join() === 'a' && nm.gross.isRequired());
  var t2 = text(b2);
  pruefe('Rand in der Farbe des Feldrahmens (/BC 0.42 0.33 0.28)', /\/BC \[\s*0\.42 0\.33 0\.28\s*\]/.test(t2));
  pruefe('hellgrauer Rand, wo der Feldrahmen keinen hat (/BC 0.72)', /\/BC \[\s*0\.72 0\.72 0\.72\s*\]/.test(t2));
  pruefe('Tab-Reihenfolge nach Struktur (/Tabs /S)', /\/Tabs \/S/.test(t2));
  pruefe('Hinweise leer', hin.length === 0);

  console.log(fehler ? 'FEHLER: ' + fehler + ' Prüfung(en) fehlgeschlagen' : 'Alles in Ordnung (' + ok + ' Prüfungen bestanden)');
  process.exit(fehler ? 1 : 0);
})().catch(function (x) { console.log('FEHLER: Test bricht ab: ' + (x && x.stack || x)); process.exit(1); });
