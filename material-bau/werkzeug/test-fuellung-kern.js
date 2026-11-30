/* test-fuellung-kern.js: Prueft Abstufungsrechnung (PowerPoint), Hex/RGB/HSB (PhotoCraft),
   LW.farbe (@rolle/abstufung), WCAG-Kontrast, Strukturen, Zauberstab-Vergleich und Speicher. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '../..');
let ok = 0, fehl = 0;
function pruefe(name, bed, detail) {
  if (bed) { ok++; }
  else { fehl++; console.error('FEHLER:', name, detail !== undefined ? detail : ''); }
}

const sb = { console: console, Math: Math, Object: Object, Array: Array, String: String, Number: Number, RegExp: RegExp, JSON: JSON, Date: Date, parseInt: parseInt, parseFloat: parseFloat, isFinite: isFinite, encodeURIComponent: encodeURIComponent };
sb.window = sb;
sb.LW = {
  FARBEN_VORGABE: { hintergrund: '#FFFFFF', text: '#2C100E', ueberschrift: '#2C100E', akzent: '#9A4A22', flaeche: '#F3E9E1', linie: '#8A6F63' },
  FARBROLLEN: [['akzent', 'Akzent'], ['flaeche', 'Fläche'], ['linie', 'Linie'], ['text', 'Text'], ['ueberschrift', 'Überschrift'], ['hintergrund', 'Hintergrund']]
};
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/63f-fuellung-kern.js'), 'utf8'), sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/59b-zauberstab-objekte.js'), 'utf8'), sb);

const F = sb.LW.fuellung;

/* 1. PowerPoint Office Theme Abstufungsrechnung (gemessen an Office Theme.thmx + vorbilder/office-fuellfarbe-menue.png) */
pruefe('Schritte Weiss (#FFFFFF)', JSON.stringify(F.abstufungsSchritte('#FFFFFF')) === JSON.stringify([-5, -15, -25, -35, -50]));
pruefe('Schritte Schwarz (#000000)', JSON.stringify(F.abstufungsSchritte('#000000')) === JSON.stringify([50, 35, 25, 15, 5]));
pruefe('Schritte Hellgrau (#E8E8E8)', JSON.stringify(F.abstufungsSchritte('#E8E8E8')) === JSON.stringify([-10, -25, -50, -75, -90]));
pruefe('Schritte Dunkelblau (#0E2841)', JSON.stringify(F.abstufungsSchritte('#0E2841')) === JSON.stringify([90, 75, 50, 25, 10]));
pruefe('Schritte Akzent (#156082)', JSON.stringify(F.abstufungsSchritte('#156082')) === JSON.stringify([80, 60, 40, -25, -50]));

pruefe('Weiss -5 % -> #F2F2F2', F.abstufen('#FFFFFF', -5) === '#F2F2F2', F.abstufen('#FFFFFF', -5));
pruefe('Weiss -50 % -> #808080', F.abstufen('#FFFFFF', -50) === '#808080', F.abstufen('#FFFFFF', -50));
pruefe('Schwarz +50 % -> #808080', F.abstufen('#000000', 50) === '#808080', F.abstufen('#000000', 50));
pruefe('Schwarz +5 % -> #0D0D0D', F.abstufen('#000000', 5) === '#0D0D0D', F.abstufen('#000000', 5));
pruefe('Hellgrau -25 % -> #AEAEAE', F.abstufen('#E8E8E8', -25) === '#AEAEAE', F.abstufen('#E8E8E8', -25));
pruefe('Akzent1 +80 % -> #C1E5F5', F.abstufen('#156082', 80) === '#C1E5F5', F.abstufen('#156082', 80));
pruefe('Akzent1 +40 % -> #46B1E1', F.abstufen('#156082', 40) === '#46B1E1', F.abstufen('#156082', 40));
pruefe('Akzent1 -25 % -> #104862', F.abstufen('#156082', -25) === '#104862', F.abstufen('#156082', -25));
pruefe('Akzent1 -50 % -> #0B3041', F.abstufen('#156082', -50) === '#0B3041', F.abstufen('#156082', -50));

/* 2. PhotoCraft Hex / RGB / HSB (crates/color/src/convert.rs:381-390) */
function nahArr(a, b, tol) { return a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= (tol || 1e-4)); }
pruefe('PhotoCraft hsb_to_rgb([120,1,1]) = [0,1,0]', nahArr(F.hsbZuRgb([120, 1, 1]), [0, 1, 0]));
pruefe('PhotoCraft hsb_to_rgb([0,0,0.5]) = [0.5,0.5,0.5]', nahArr(F.hsbZuRgb([0, 0, 0.5]), [0.5, 0.5, 0.5]));
pruefe('PhotoCraft rgb_to_hsb([0,0,1]) = [240,1,1]', nahArr(F.rgbZuHsb([0, 0, 1]), [240, 1, 1]));
pruefe('PhotoCraft rgb_to_hsb([0.25,0.25,0.25]) = [0,0,0.25]', nahArr(F.rgbZuHsb([0.25, 0.25, 0.25]), [0, 0, 0.25]));
pruefe('PhotoCraft parseHex + formatHex', F.formatHex(F.parseHex('#2070c0')) === '#2070C0');
pruefe('PhotoCraft parseHex ungueltig', F.parseHex('+12345') === null && F.parseHex('#12345') === null);
let rundOk = true;
for (let r = 0; r <= 5; r++) for (let g = 0; g <= 5; g++) for (let b = 0; b <= 5; b++) {
  const c = [r / 5, g / 5, b / 5];
  const zurueck = F.hsbZuRgb(F.rgbZuHsb(c));
  if (!nahArr(c, zurueck, 1e-4)) rundOk = false;
}
pruefe('PhotoCraft HSB-RGB Rundreise (216 Punkte)', rundOk);

/* 3. LW.farbe mit @rolle/abstufung & Designwechsel */
const docA = { farben: { akzent: '#156082', hintergrund: '#FFFFFF', text: '#000000' }, stil: { toene: { hell: '@akzent/60' } } };
const docB = { farben: { akzent: '#E97132', hintergrund: '#FFFFFF', text: '#000000' }, stil: { toene: { hell: '@akzent/60' } } };
pruefe('LW.farbe @akzent', sb.LW.farbe(docA, '@akzent') === '#156082');
pruefe('LW.farbe @akzent/40', sb.LW.farbe(docA, '@akzent/40') === '#46B1E1');
pruefe('LW.farbe @akzent/-25', sb.LW.farbe(docA, '@akzent/-25') === '#104862');
pruefe('LW.farbe ~hell -> @akzent/60', sb.LW.farbe(docA, '~hell') === '#83CBEB');
pruefe('Designwechsel aendert @akzent/40', sb.LW.farbe(docB, '@akzent/40') === '#F2AA84');
pruefe('Designwechsel laesst feste Farbe stehen', sb.LW.farbe(docB, '#156082') === '#156082');

/* 4. Designreihen & Standardfarben & WCAG-Kontrast */
const reihen = F.designReihen(docA);
pruefe('Designreihen: 6 Spalten x 5 Stufen', reihen.spalten.length === 6 && reihen.zeilen.length === 5 && reihen.zeilen[0].length === 6);
pruefe('Bildschirmleser-Name Abstufung', reihen.zeilen[2][4].name === 'Akzent, 40 % heller', reihen.zeilen[2][4].name);
pruefe('10 Standardfarben', F.STANDARDFARBEN.length === 10 && F.STANDARDFARBEN[0][0] === '#C00000' && F.STANDARDFARBEN[9][0] === '#7030A0');
pruefe('WCAG Kontrast Schwarz/Weiss = 21', Math.abs(F.kontrast('#000000', '#FFFFFF') - 21) < 0.05);
pruefe('Hoher Kontrast filtert Gelb auf Weiss', !F.hoherKontrast('#FFFF00', '#FFFFFF', 4.5));
pruefe('Hoher Kontrast erlaubt Dunkelblau auf Weiss', F.hoherKontrast('#002060', '#FFFFFF', 4.5));

/* 5. Strukturen (16 Word w:shd Muster) */
pruefe('16 selbst gezeichnete Strukturen', F.STRUKTUREN.length === 16);
pruefe('Struktur-SVG enthaelt Vorder- und Hintergrund', F.strukturSvg('diagCross', '#112233', '#DDEEFF').indexOf('#112233') > 0 && F.strukturSvg('diagCross', '#112233', '#DDEEFF').indexOf('#DDEEFF') > 0);
pruefe('Struktur Data-URL', F.strukturDataUrl('pct25', '#000000', '#FFFFFF').indexOf('data:image/svg+xml') > 0);

/* 6. Zauberstab-Kompatibilitaet (59b-zauberstab-objekte.js) */
sb.LW.zustand = { doc: docA };
const Z = sb.LW.zauberstabObjekte;
const v1 = { id: 'r1', typ: 'form', fuellung: '#156082', fuellungArt: { art: 'verlauf', form: 'linear', winkel: 90, stopps: [{ pos: 0, farbe: '#156082', deckkraft: 1 }, { pos: 100, farbe: '#FFFFFF', deckkraft: 1 }] } };
const v2 = { id: 'r2', typ: 'form', fuellung: '#176284', fuellungArt: { art: 'verlauf', form: 'radial', winkel: 0, stopps: [{ pos: 0, farbe: '#176284', deckkraft: 1 }, { pos: 100, farbe: '#000000', deckkraft: 1 }] } };
const s1 = { id: 'r3', typ: 'form', fuellung: '#156082', fuellungArt: { art: 'struktur', muster: 'pct20', farbe: '#156082', hintergrund: '#FFFFFF' } };
pruefe('Zauberstab: zwei Verlaeufe mit aehnlicher erster Farbe passen', Z.passt(v1, v2, { fuellfarbe: true, fuellToleranz: 16 }));
pruefe('Zauberstab: Verlauf und Struktur passen nicht', !Z.passt(v1, s1, { fuellfarbe: true, fuellToleranz: 32 }));

/* 7. Zuletzt verwendet (max. 10, dedupliziert) */
for (let i = 0; i < 12; i++) F.zuletztMerken('#' + String(10 + i) + '2030');
pruefe('Zuletzt verwendet hoechstens 10', F.zuletztLesen().length === 10);
F.zuletztMerken('#FF0000');
pruefe('Zuletzt verwendet neueste Farbe vorn', F.zuletztLesen()[0] === '#FF0000');

console.log(ok + ' Prüfungen' + (fehl ? ', ' + fehl + ' Fehler' : ''));
process.exit(fehl ? 1 : 0);
