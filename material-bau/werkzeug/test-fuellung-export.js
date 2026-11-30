/* test-fuellung-export.js: Prueft Word-Export (w:shd), Word-Import (pPr/shd, tcPr/shd, spPr solid/grad/patt/blip),
   PowerPoint-Export (Farbaufloesung) und PDF/CSS-Ausgabe sowie harte Code-Regeln (kein beta-ss, kein .bloecke). */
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
  FARBEN_VORGABE: { hintergrund: '#FFFFFF', text: '#2C100E', ueberschrift: '#2C100E', akzent: '#156082', flaeche: '#F3E9E1', linie: '#8A6F63' },
  FARBROLLEN: [['akzent', 'Akzent'], ['flaeche', 'Fläche'], ['linie', 'Linie'], ['text', 'Text'], ['ueberschrift', 'Überschrift'], ['hintergrund', 'Hintergrund']]
};
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/63f-fuellung-kern.js'), 'utf8'), sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'src/js/63i-fuellung-export.js'), 'utf8'), sb);

const F = sb.LW.fuellung;
const FE = sb.LW.fuellungExport;
const doc = { farben: { akzent: '#156082', hintergrund: '#FFFFFF', text: '#2C100E' } };
const D = { ShadingType: { CLEAR: 'clear' } };

/* 1. Word-Export: wordShading */
const wSolid = FE.wordShading(D, doc, '#FF0000', null);
pruefe('Word-Export feste Farbe', wSolid && wSolid.type === 'clear' && wSolid.fill === 'FF0000');

const wRolle = FE.wordShading(D, doc, '@akzent/40', null);
pruefe('Word-Export @akzent/40', wRolle && wRolle.type === 'clear' && wRolle.fill === '46B1E1', wRolle);

const wStruk = FE.wordShading(D, doc, null, { art: 'struktur', muster: 'diagCross', farbe: '@akzent', hintergrund: '#FFFFFF' });
pruefe('Word-Export Struktur verlustfrei (w:val=diagCross)', wStruk && wStruk.type === 'diagCross' && wStruk.color === '156082' && wStruk.fill === 'FFFFFF', wStruk);

const wVerl = FE.wordShading(D, doc, null, { art: 'verlauf', form: 'linear', winkel: 90, stopps: [{ pos: 0, farbe: '@akzent/80', deckkraft: 1 }, { pos: 100, farbe: '@akzent', deckkraft: 1 }] });
pruefe('Word-Export Verlauf Annaeherung erste Farbe', wVerl && wVerl.type === 'clear' && wVerl.fill === 'C1E5F5', wVerl);

const wBild = FE.wordShading(D, doc, null, { art: 'bild', medienId: 'm1', einpassen: 'strecken' });
pruefe('Word-Export Bild in w:shd nicht moeglich -> null', wBild === null);

/* 2. Minimaler XML-DOM-Helfer fuer Word-Import-Pruefungen */
function elNode(name, attrs, kids) {
  const ln = name.indexOf(':') >= 0 ? name.slice(name.indexOf(':') + 1) : name;
  return {
    nodeType: 1, nodeName: name, localName: ln, childNodes: kids || [],
    getAttribute: function (k) { return attrs && Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    getElementsByTagNameNS: function (ns, tag) {
      const out = [];
      (function geh(n) {
        (n.childNodes || []).forEach(function (c) {
          if (c.nodeType === 1) { if (c.localName === tag) out.push(c); geh(c); }
        });
      })(this);
      return out;
    }
  };
}

/* Word-Import: Absatz/Zelle w:shd (Farbe + Struktur) */
const shdFarbe = elNode('w:shd', { 'w:val': 'clear', 'w:color': 'auto', 'w:fill': '46B1E1' });
const rShdF = FE.wordShdLesen(shdFarbe);
pruefe('Word-Import w:shd Farbe', rShdF && rShdF.wert === '#46B1E1' && !rShdF.art);

const shdMuster = elNode('w:shd', { 'w:val': 'horzStripe', 'w:color': '156082', 'w:fill': 'FFFFFF' });
const rShdM = FE.wordShdLesen(shdMuster);
pruefe('Word-Import w:shd Struktur', rShdM && rShdM.art && rShdM.art.art === 'struktur' && rShdM.art.muster === 'horzStripe' && rShdM.art.farbe === '#156082' && rShdM.art.hintergrund === '#FFFFFF');

/* Word-Import: Tabellen-Zellschattierungen */
const domTbl = elNode('w:document', {}, [
  elNode('w:tbl', {}, [
    elNode('w:tr', {}, [
      elNode('w:tc', {}, [elNode('w:tcPr', {}, [shdFarbe])]),
      elNode('w:tc', {}, [elNode('w:tcPr', {}, [shdMuster])])
    ])
  ])
]);
const tabShd = FE.wordTabellenShd(domTbl);
pruefe('Word-Import Tabellenzellen w:tcPr/w:shd', tabShd.length === 1 && tabShd[0]['0:0'].wert === '#46B1E1' && tabShd[0]['0:1'].art.muster === 'horzStripe');

/* Word-Import: Form/Textfeld spPr (solidFill schemeClr+lumMod, gradFill, pattFill, blipFill) */
const spSolid = elNode('wps:spPr', {}, [
  elNode('a:solidFill', {}, [
    elNode('a:schemeClr', { val: 'accent1' }, [
      elNode('a:lumMod', { val: '60000' }),
      elNode('a:lumOff', { val: '40000' })
    ])
  ])
]);
const rSpS = FE.wordSpPrFuellung(spSolid, {});
pruefe('Word-Import spPr schemeClr + lumMod/lumOff -> @akzent/40', rSpS && rSpS.fuellung === '@akzent/40', rSpS);

const spGrad = elNode('wps:spPr', {}, [
  elNode('a:gradFill', {}, [
    elNode('a:gsLst', {}, [
      elNode('a:gs', { pos: '0' }, [elNode('a:srgbClr', { val: '156082' })]),
      elNode('a:gs', { pos: '100000' }, [elNode('a:srgbClr', { val: 'FFFFFF' })])
    ]),
    elNode('a:lin', { ang: '5400000' })
  ])
]);
const rSpG = FE.wordSpPrFuellung(spGrad, {});
pruefe('Word-Import spPr gradFill (linear 90 deg)', rSpG && rSpG.fuellungArt && rSpG.fuellungArt.art === 'verlauf' && rSpG.fuellungArt.winkel === 90 && rSpG.fuellungArt.stopps.length === 2, rSpG);

const spPatt = elNode('wps:spPr', {}, [
  elNode('a:pattFill', { prst: 'diagCross' }, [
    elNode('a:fgClr', {}, [elNode('a:srgbClr', { val: '9A4A22' })]),
    elNode('a:bgClr', {}, [elNode('a:srgbClr', { val: 'F3E9E1' })])
  ])
]);
const rSpP = FE.wordSpPrFuellung(spPatt, {});
pruefe('Word-Import spPr pattFill -> Struktur', rSpP && rSpP.fuellungArt && rSpP.fuellungArt.muster === 'diagCross' && rSpP.fuellungArt.farbe === '#9A4A22', rSpP);

const spBlip = elNode('wps:spPr', {}, [
  elNode('a:blipFill', {}, [
    elNode('a:blip', { 'r:embed': 'rId7' }),
    elNode('a:tile', {})
  ])
]);
const rSpB = FE.wordSpPrFuellung(spBlip, { rId7: 'media/image1.png' });
pruefe('Word-Import spPr blipFill (kacheln)', rSpB && rSpB.fuellungArt && rSpB.fuellungArt.art === 'bild' && rSpB.fuellungArt.relPfad === 'media/image1.png' && rSpB.fuellungArt.einpassen === 'kacheln', rSpB);

/* 3. PowerPoint-Export & CSS/PDF-Ausgabe */
pruefe('PPTX-Export @akzent/-25', FE.pptxFarbe(doc, '@akzent/-25', null) === '104862');
pruefe('CSS Verlauf mit Deckkraft', F.css(doc, null, { art: 'verlauf', form: 'linear', winkel: 90, stopps: [{ pos: 0, farbe: '#FF0000', deckkraft: 0.5 }, { pos: 100, farbe: '#0000FF', deckkraft: 1 }] }).backgroundImage.indexOf('rgba(255,0,0,0.5)') > 0);
pruefe('CSS Bild strecken vs kacheln', F.css(doc, null, { art: 'bild', medienId: 'm1', einpassen: 'strecken' }).backgroundSize === '100% 100%' && F.css(doc, null, { art: 'bild', medienId: 'm1', einpassen: 'kacheln' }).backgroundRepeat === 'repeat');

/* 4. Harte Regeln in allen neuen Dateien (kein ss-Ersatz-beta, kein </script, kein .bloecke) */
const neueDateien = [
  'src/js/63f-fuellung-kern.js', 'src/js/63g-farbfenster.js', 'src/js/63h-fuellung-menue.js', 'src/js/63i-fuellung-export.js',
  'src/css/63g-farbfenster.css', 'src/css/63h-fuellung-menue.css'
];
/* Leitung 30.11.2026: Zellschattierung aus App-Dateien nur mit Kennung (Kopf und Streifen kommen vom Tabellenformat) */
function el(name, attrs, kids) { return { nodeType: 1, localName: name, nodeName: 'w:' + name, childNodes: kids || [], getAttribute: function (a) { a = a.replace(/^w:/, ''); return attrs && attrs[a] !== undefined ? attrs[a] : null; } }; }
function zelle(shdAttrs) { return el('tc', null, [el('tcPr', null, shdAttrs ? [el('shd', shdAttrs)] : [])]); }
const tbl = el('tbl', null, [
  el('tr', null, [zelle({ val: 'clear', color: 'auto', fill: 'EFE6D8' }), zelle({ val: 'clear', color: 'auto', fill: 'EFE6D8' })]),
  el('tr', null, [zelle({ val: 'clear', color: FE.EIGEN, fill: 'C8E6C9' }), zelle({ val: 'diagCross', color: '156082', fill: 'FFFFFF' })])
]);
const domMock = { getElementsByTagNameNS: function () { return [tbl]; } };
const shdAlle = FE.wordTabellenShd(domMock, false), shdApp = FE.wordTabellenShd(domMock, true);
pruefe('Kennung FE.EIGEN ist ein Hex-Wert', /^[0-9A-F]{6}$/.test(FE.EIGEN));
pruefe('Fremde Word-Datei: alle Zellschattierungen kommen (4)', Object.keys(shdAlle[0]).length === 4, shdAlle);
pruefe('App-Datei: Kopfzeile ohne Kennung wird nicht als eigene Zellfarbe gelesen', !shdApp[0]['0:0'] && !shdApp[0]['0:1'], shdApp);
pruefe('App-Datei: eigene Zellfarbe mit Kennung kommt zurück', shdApp[0]['1:0'] && String(shdApp[0]['1:0'].wert).toUpperCase() === '#C8E6C9', shdApp);
pruefe('App-Datei: Struktur kommt immer zurück', shdApp[0]['1:1'] && shdApp[0]['1:1'].art && shdApp[0]['1:1'].art.muster === 'diagCross', shdApp);

neueDateien.forEach(function (rel) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  pruefe('Kein Eszett in ' + rel, txt.indexOf('\u00DF') < 0);
  pruefe('Kein schliessendes Script-Tag in ' + rel, txt.indexOf('</' + 'script') < 0);
  if (rel.endsWith('.js')) pruefe('Kein direkter bloecke-Zugriff in ' + rel, !new RegExp('\\.bloe' + 'cke\\b').test(txt));
});

console.log(ok + ' Prüfungen' + (fehl ? ', ' + fehl + ' Fehler' : ''));
process.exit(fehl ? 1 : 0);
