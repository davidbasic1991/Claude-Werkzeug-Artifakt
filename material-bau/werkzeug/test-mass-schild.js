/* test-mass-schild.js: Auftrag 29.11.2026 (Opus A) – Mass-Schild, Menüband-Vorschau, rechter Bereich, Griffe.
   Aufruf: node material-bau/werkzeug/test-mass-schild.js
   Teil A (vm): LW.massSchild.werte() und original() aus src/js/13j-mass-schild.js (cm mit einer Nachkommastelle, %, Seitenverhältnis).
   Teil B (Quelltext): die Bausteine der drei Punkte sind da (Vorschau-Zeiten, Ausnahmen rechts, Esc/⌥ beim Ziehen, Griffe im Text, Panel-Felder).
   Das Verhalten mit Maus prüft der Browser-Test werkzeuge/q01/browser-band-bereich-griffe.js (braucht Testserver). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed, ist) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name + (ist !== undefined ? '  -> ' + JSON.stringify(ist) : '')); } }
function lies(f) { return fs.readFileSync(path.join(P, 'src', f), 'utf8'); }

/* ---------- Teil A ---------- */
var hoerer = {};
var kontext = { console: console, Math: Math, JSON: JSON, window: null, document: { getElementById: function () { return null; } } };
kontext.window = kontext;
kontext.LW = { ui: { el: function () { return {}; } }, an: function (n, f) { (hoerer[n] = hoerer[n] || []).push(f); }, rahmentypen: {} };
vm.createContext(kontext);
vm.runInContext(lies('js/13j-mass-schild.js'), kontext, { filename: '13j-mass-schild.js' });
var M = kontext.LW.massSchild;
pruefe('LW.massSchild da', !!M && typeof M.werte === 'function' && typeof M.panelTeil === 'function');
var w = M.werte({ b: 100, h: 50 }, { b: 100, h: 50 });
pruefe('gleich gross: 10,0 × 5,0 cm, 100 %, Original', w.masse === '10,0 × 5,0 cm' && w.prozent === 100 && w.verhaeltnis === 'Original', w);
w = M.werte({ b: 123.4, h: 61.7 }, { b: 100, h: 50 });
pruefe('eine Nachkommastelle, gleiches Verhältnis: Original, 123 %', w.masse === '12,3 × 6,2 cm' && w.prozent === 123 && w.verhaeltnis === 'Original', w);
w = M.werte({ b: 112, h: 50 }, { b: 100, h: 50 });
pruefe('12 % breiter', w.verhaeltnis === '12 % breiter', w);
w = M.werte({ b: 92, h: 50 }, { b: 100, h: 50 });
pruefe('8 % schmaler', w.verhaeltnis === '8 % schmaler', w);
w = M.werte({ b: 200, h: 200 }, { b: 100, h: 100 });
pruefe('doppelt so gross: 200 %', w.prozent === 200, w);
pruefe('original(): Feld orig', JSON.stringify(M.original({ b: 80, h: 40, orig: { b: 60, h: 30 } })) === '{"b":60,"h":30}');
pruefe('original(): ohne orig die aktuelle Grösse', JSON.stringify(M.original({ b: 80, h: 40 })) === '{"b":80,"h":40}');
pruefe('original(): Bild im Text (b, v)', JSON.stringify(M.original({ b: 60, v: 0.5 })) === '{"b":60,"h":30}');
pruefe('cm()', M.cm(5) === '0,5' && M.cm(123.45) === '12,3');
pruefe('Blockquelle: Foto immer fest, Diagramm/Schaubild nicht', M.blockQuelle({ id: 'a', b: 10, v: 1 }).immerFest === true && M.blockQuelle({ id: 'b', b: 10, v: 1, diagramm: {} }).immerFest === false && M.blockQuelle({ id: 'c', b: 10, v: 1, schaubild: {} }).immerFest === false);
pruefe('ein Hörer für «objekt-masse»', (hoerer['objekt-masse'] || []).length === 1);

/* ---------- Teil B ---------- */
var band = lies('js/14d-band-zeichner.js');
pruefe('Band: Vorschau mit Verzögerung (zeigen ≥ 150 ms, zurück ≥ 200 ms)', /V_ZEIGEN = (\d+)/.test(band) && +RegExp.$1 >= 150 && /V_ZURUECK = (\d+)/.test(band) && +RegExp.$1 >= 200);
pruefe('Band: nur echte Maus (pointerType mouse, hover: hover)', band.indexOf("e.pointerType !== 'mouse'") > 0 && band.indexOf('(hover: hover)') > 0);
pruefe('Band: Klick/Befehl beendet die Vorschau (vEnde(false) in LW.bandO.reiter)', /reiter: function \(id, fokus\) \{[\s\S]{0,120}vEnde\(false\)/.test(band));
pruefe('Band: offenes Menü oder Feld hält die Vorschau', band.indexOf('function vHaelt') > 0);
var glas = lies('js/03-glas.js'), ber = lies('js/17b-bereiche.js');
pruefe('Rechts: offenHalten an den Bereich übergeben', /bereich\('rechts'[^\n]*function \(\) \{/.test(glas) && glas.indexOf('LW.bereiche.offenHalten()') > 0);
pruefe('Rechts: Eingabefeld und Menü/Dialog halten offen', /function offenHalten\(\)[\s\S]{0,500}input, textarea, select[\s\S]{0,300}\.lw-menu, \.lw-dialog/.test(ber));
pruefe('Rechts: blockiertes Zuklappen wird später nochmals geprüft', /offenHalten\(\)\) \{[\s\S]{0,200}schliesse\(400\)/.test(glas));
var obj = lies('js/13-objekte.js');
pruefe('Objekte: Esc während des Ziehens', obj.indexOf('function beiZugTaste') > 0 && obj.indexOf("addEventListener('keydown', beiZugTaste, true)") > 0);
pruefe('Objekte: ⌥ = von der Mitte', /rechne\(s, dx, dy, zug\.griff, e\.shiftKey, !!zug\.griff && e\.altKey\)/.test(obj));
pruefe('Objekte: Sperre wirkt wie Umschalt', obj.indexOf('shift || sperreV ||') > 0);
pruefe('Objekte: Original beim ersten Skalieren gemerkt', obj.indexOf('r.orig = { b: r.b, h: r.h }') > 0);
var bil = lies('js/60-bilder.js');
pruefe('Bild im Text: acht Griffe und setzeBlockGroesse', bil.indexOf('B.setzeBlockGroesse = function') > 0 && bil.indexOf('lw-bildgriff') > 0);
pruefe('Bild: orig/sperreV gelten nicht als fremd', /RAHMEN_BEKANNT = \{[^}]*orig: 1, sperreV: 1/.test(bil) && /BLOCK_BEKANNT = \{[^}]*orig: 1, sperreV: 1/.test(bil));
var pan = lies('js/17-panel.js');
pruefe('Eigenschaften: Masse für Rahmen und Bild im Text', pan.indexOf('LW.massSchild.rahmenQuelle(o1)') > 0 && pan.indexOf('LW.massSchild.blockQuelle(f.block)') > 0);
var rf = JSON.parse(lies('REIHENFOLGE.json'));
pruefe('PDF: Bild im Text füllt sein Feld (fill nicht mehr zu contain)', lies('js/40-export-pdf.js').indexOf("fit: ics.objectFit === 'fill' ? 'contain'") < 0 && /figure\.lw-bild\[data-block\] img\{object-fit:fill\}/.test(lies('css/60b-bildstil.css')));
pruefe('13j-mass-schild.js nach 13-objekte.js in REIHENFOLGE.json', rf.indexOf('js/13j-mass-schild.js') > rf.indexOf('js/13-objekte.js'));

/* ---------- Teil C: Tabelle, Kasten, Lernpfad-Baustein (13k-block-masse.js) ---------- */
var k2 = { console: console, Math: Math, JSON: JSON, setTimeout: function () {}, clearTimeout: function () {},
  document: { addEventListener: function () {}, querySelector: function () { return null; } } };
k2.window = k2; k2.window.addEventListener = function () {};
k2.LW = { ui: { el: function () { return {}; } }, an: function () {}, editor: {}, zustand: {} };
vm.createContext(k2);
vm.runInContext(lies('js/13k-block-masse.js'), k2, { filename: '13k-block-masse.js' });
var BM = k2.LW.blockMasse;
function attrappe() { return { style: {}, attrs: {}, setAttribute: function (k, v) { this.attrs[k] = v; } }; }
pruefe('LW.blockMasse da', !!BM && typeof BM.wende === 'function');
pruefe('passt: tabelle, kasten, lp; nicht absatz/bild', BM.passt({ typ: 'tabelle' }) && BM.passt({ typ: 'kasten' }) && BM.passt({ typ: 'lp' }) && !BM.passt({ typ: 'absatz' }) && !BM.passt({ typ: 'bild' }));
var a1 = attrappe(); BM.wende(a1, { typ: 'tabelle', masse: { b: 100, h: 60 } });
pruefe('Tabelle: Breite und Höhe (Mindesthöhe über height), höchstens Spalte', a1.style.width === '100mm' && a1.style.height === '60mm' && a1.style.maxWidth === '100%' && 'data-masse' in a1.attrs, a1.style);
var a2 = attrappe(); BM.wende(a2, { typ: 'kasten', masse: { b: 80, h: 40 } });
pruefe('Kasten: Breite und min-height', a2.style.width === '80mm' && a2.style.minHeight === '40mm' && !a2.style.height, a2.style);
var a3 = attrappe(); BM.wende(a3, { typ: 'kasten' });
pruefe('ohne masse: nichts gesetzt', !a3.style.width && !a3.style.minHeight && !('data-masse' in a3.attrs));
var a4 = attrappe(); BM.wende(a4, { typ: 'absatz', masse: { b: 80, h: 40 } });
pruefe('andere Blöcke: nichts gesetzt', !a4.style.width);
var ed = lies('js/10-editor.js');
pruefe('10-editor.js: Haken in zeichneBlock für Tabelle und feste Blöcke', ed.indexOf('return masse(zeichneTabelle(block), block)') > 0 && ed.indexOf('return masse(zeichneFest(block, kontext), block)') > 0);
pruefe('17-panel.js: Grösse für Tabelle/Kasten/Baustein', lies('js/17-panel.js').indexOf('LW.blockMasse.quelle(f.block)') > 0);
pruefe('13k-block-masse.js in REIHENFOLGE.json', rf.indexOf('js/13k-block-masse.js') > rf.indexOf('js/13j-mass-schild.js') && rf.indexOf('css/13k-block-masse.css') > 0);

console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' FEHLER' : ''));
process.exit(fehler ? 1 : 0);
