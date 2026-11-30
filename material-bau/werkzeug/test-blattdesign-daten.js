/* test-blattdesign-daten.js: Daten der Blatt-Designs (68d-blattdesigns-daten.js, Opus B) und Lage des Schmucks (67b-muster.js), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-blattdesign-daten.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft: Vertrag 3, Fassung 3 (vertrag, blatt, id, fassung, fuer, Pflichtvorlagen, Zeichenvorlage zeitangabe, Kastenart info, Tabellenformat);
   Textkontrast mindestens 4.5:1 (WCAG) für jede Text- und Überschriftenfarbe auf Weiss und auf der Fläche des Infokastens, Nummer auf ihrer Fläche,
   Tabellenkopf; Schmuck mindestens 5 mm vom Blattrand (E12 b), auf A4 hoch und, nach dem Versetzen durch LW.muster.musterElemente (anker, vollBreite,
   E18 a), auf A4 quer und A5; Seite 1 und Folgeseiten (schmuckSeite, E7 b); Seiten mit eigenem Muster ohne Basis (E21 b); seite.ohneMaster = kein Schmuck;
   Musterblatt nutzt nur Vorlagen und Formate des Designs; LW.blattDesignCss: nur mit doc.blattDesign, jede Regel beginnt mit W. NICHT geprüft: Anzeige. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
var k = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, String: String, RegExp: RegExp, Buffer: Buffer,
  btoa: function (s) { return Buffer.from(s, 'binary').toString('base64'); }, encodeURIComponent: encodeURIComponent };
k.window = k; vm.createContext(k);
k.LW = { rund: function (x) { return Math.round(x * 100) / 100; } };
function lade(f) { vm.runInContext(fs.readFileSync(path.join(P, 'src/js', f), 'utf8'), k, { filename: f }); }
lade('68d-blattdesigns-daten.js');
var LW = k.LW, D = LW.blattDesignDaten;
LW.seitenFormat = function (doc, si) { return (doc.formate && doc.formate[si]) || doc.format; };
lade('67b-muster.js');

/* ---------- Kontrast (WCAG 2) ---------- */
function lum(h) { h = String(h).replace('#', ''); var c = [0, 2, 4].map(function (i) { var x = parseInt(h.substr(i, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
function kontrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function hex(p, w) { if (!w) return null; if (/^#[0-9a-f]{6}$/i.test(w)) return w; var m = /^@(\w+)$/.exec(w); return m ? p.farben[m[1]] : null; }

D.forEach(function (p) {
  var n = p.id;
  /* Vertrag */
  pruefe(n + ': vertrag 3, blatt, fuer dokument, fassung', p.vertrag === 3 && p.blatt === true && p.fuer === 'dokument' && p.fassung >= 1 && /^blatt-[a-z0-9-]+$/.test(p.id));
  ['titel', 'u1', 'u2', 'u3', 'standard', 'hinweis', 'kopf-blatt', 'auftrag'].forEach(function (v) { pruefe(n + ': Vorlage ' + v, !!p.vorlagen[v] && p.vorlagen[v].art !== 'zeichen'); });
  pruefe(n + ': Zeichenvorlage zeitangabe', p.vorlagen.zeitangabe && p.vorlagen.zeitangabe.art === 'zeichen');
  pruefe(n + ': auftrag gezählt (nummer 1)', p.vorlagen.auftrag.nummer === '1');
  pruefe(n + ': Kastenart info im Stil', !!(p.stil.kaesten && p.stil.kaesten.info));
  pruefe(n + ': Form der Nummer', ['kreis', 'quadrat', 'bogen', 'abgerundet'].indexOf(p.stil.bausteine.nummer.form) >= 0);
  pruefe(n + ': kein App-Logo im Schmuck (nur Formen und ein Bild ohne «logo»)', p.schmuck.every(function (r) { return r.typ === 'form' || (r.typ === 'bild' && !/logo/i.test(JSON.stringify(r))); }));
  /* Kontrast: jede Absatz- und Zeichenvorlage auf Weiss, Standard und Hinweis zusätzlich auf der Fläche des Infokastens */
  var weiss = '#FFFFFF', info = hex(p, p.stil.kaesten.info.flaeche) || weiss;
  Object.keys(p.vorlagen).forEach(function (id) {
    var f = hex(p, p.vorlagen[id].farbe); if (!f) return;
    var kw = kontrast(f, weiss), ki = kontrast(f, info);
    pruefe(n + ': Kontrast ' + id + ' ' + f + ' auf Weiss ' + kw.toFixed(2) + ' ≥ 4.5', kw >= 4.5);
    if (id === 'standard' || id === 'hinweis') pruefe(n + ': Kontrast ' + id + ' auf Infokasten ' + info + ' ' + ki.toFixed(2) + ' ≥ 4.5', ki >= 4.5);
  });
  var nu = p.stil.bausteine.nummer, kn = kontrast(hex(p, nu.text), hex(p, nu.flaeche));
  pruefe(n + ': Kontrast Nummer ' + kn.toFixed(2) + ' ≥ 4.5', kn >= 4.5);
  Object.keys(p.objektformate).forEach(function (id) { var w = p.objektformate[id].werte; if (w.kopfText) pruefe(n + ': Kontrast Tabellenkopf ' + id, kontrast(hex(p, w.kopfText), hex(p, w.kopf) || weiss) >= 4.5); });
  /* Schmuck: 5 mm vom Rand auf A4 hoch und versetzt auf A4 quer und A5 */
  function randOk(liste, f, wo) {
    liste.forEach(function (r) {
      var l = r.x, o = r.y, re = f.b - r.x - r.b, u = f.h - r.y - r.h, m = Math.min(l, o, re, u);
      pruefe(n + ' ' + wo + ': Schmuck ' + r.id + ' mindestens 5 mm vom Rand (ist ' + LW.rund(m) + ' mm)', m >= 5 - 1e-9);
    });
  }
  randOk(p.schmuck, { b: 210, h: 297 }, 'A4 hoch');
  pruefe(n + ': jeder Schmuck hat einen Anker', p.schmuck.every(function (r) { return /^(ol|or|ul|ur|o|u|l|r)$/.test(r.anker); }));
  [{ b: 297, h: 210, wo: 'A4 quer' }, { b: 148, h: 210, wo: 'A5 hoch' }].forEach(function (f) {
    var doc = { format: { b: f.b, h: f.h }, seiten: [{ id: 's1', rahmen: [] }, { id: 's2', rahmen: [] }], master: { hintergrund: null, elemente: p.schmuck.map(function (r) { var x = JSON.parse(JSON.stringify(r)); x.schmuck = p.id; return x; }) } };
    var e1 = LW.muster.musterElemente(doc, doc.seiten[0]), e2 = LW.muster.musterElemente(doc, doc.seiten[1]);
    randOk(e1, f, f.wo + ' Seite 1');
    if (f.wo === 'A4 quer') {
      pruefe(n + ': Seite 1 hat allen Schmuck', e1.length === p.schmuck.length);
      pruefe(n + ': Folgeseite ohne «nur erste Seite» (E7 b)', e2.length === p.schmuck.filter(function (r) { return r.schmuckSeite !== 'erste'; }).length);
      var voll = e1.filter(function (r) { return r.vollBreite; });
      pruefe(n + ': Bänder so breit wie die Seite minus 2 × 5 mm', voll.every(function (r) { return r.x === 5 && r.b === f.b - 10; }));
      var ganz = e1.filter(function (r) { return r.vollSeite; });   // Etappe 3: Rahmen ums Blatt folgen dem Format
      pruefe(n + ': Rahmen ums Blatt folgen dem Format (vollSeite)', ganz.every(function (r) { return LW.rund(r.x + r.b + r.x) === f.b && LW.rund(r.y + r.h + r.y) === f.h; }));
      pruefe(n + ': Muster selbst unverändert (Kopien)', doc.master.elemente.every(function (r, i) { return r.x === p.schmuck[i].x && r.b === p.schmuck[i].b; }));
      doc.seiten[1].ohneMaster = true;
      pruefe(n + ': Seite «ohne Muster» ohne Schmuck', LW.muster.musterElemente(doc, doc.seiten[1]).length === 0);
      doc.seiten[1].ohneMaster = false; doc.muster = { m2: { id: 'm2', name: 'Eigen', basis: null, hintergrund: null, elemente: [] } }; doc.seiten[1].muster = 'm2';
      pruefe(n + ': Seite mit eigenem Muster ohne Basis zeigt den Schmuck (E21 b)', LW.muster.musterElemente(doc, doc.seiten[1]).filter(function (r) { return r.schmuck; }).length === e2.length);
    }
  });
  /* Musterblatt: nur Vorlagen und Formate des Designs */
  p.muster.bloecke.forEach(function (b) {
    if (b.typ === 'absatz') pruefe(n + ': Musterblatt-Absatz ' + b.id + ' mit Vorlage des Designs', !!p.vorlagen[b.vorlage]);
    if (b.typ === 'tabelle') pruefe(n + ': Musterblatt-Tabelle mit Tabellenformat des Designs', !!p.objektformate[b.format]);
    if (b.typ === 'kasten') pruefe(n + ': Musterblatt-Kasten Art info', b.art === 'info');
    var zv = (b.html || '').match(/data-zv="([^"]+)"/g) || [];
    zv.forEach(function (z) { pruefe(n + ': Zeichenvorlage im Musterblatt vorhanden', !!p.vorlagen[/"([^"]+)"/.exec(z)[1]]); });
  });
  /* CSS-Haken */
  var doc = { blattDesign: { id: p.id }, stil: JSON.parse(JSON.stringify(p.stil)), farben: p.farben };
  LW.farbe = function (d, w) { return hex(p, w); };
  var css = LW.blattDesignCss(doc, '.W'), zeilen = css.split('\n').filter(Boolean);
  pruefe(n + ': CSS vorhanden, jede Regel beginnt mit W', zeilen.length > 2 && zeilen.every(function (z) { return z.indexOf('.W ') === 0; }));
  pruefe(n + ': CSS ohne Verlauf (PDF kann keine Verläufe)', !/gradient/.test(css));
  pruefe(n + ': ohne doc.blattDesign kein CSS', LW.blattDesignCss({ stil: doc.stil }, '.W') === '');
  /* Etappe 3: Zeichnungen (Nummer, Marken, Schmuckbilder) sind gültiges SVG, nur ASCII, ohne Verlauf (das PDF zeichnet keine Verläufe) */
  var zeichnungen = [];
  if (nu.svg) zeichnungen.push(['Nummer', nu.svg]);
  Object.keys(p.stil.bausteine.marken || {}).forEach(function (id) { var m = p.stil.bausteine.marken[id]; if (m.form === 'bild') zeichnungen.push(['Marke ' + id, m.svg]); });
  p.schmuck.forEach(function (r) { if (r.typ === 'bild') zeichnungen.push(['Schmuck ' + r.id, Buffer.from(r.datenUrl.split(',')[1], 'base64').toString('binary')]); });
  zeichnungen.forEach(function (z) {
    pruefe(n + ': ' + z[0] + ' ist gültige Zeichnung (SVG, ASCII)', LW.blattSvgGueltig(z[1]));
    pruefe(n + ': ' + z[0] + ' ohne Verlauf', !/gradient/i.test(z[1]));
  });
  if (nu.svg) pruefe(n + ': Nummer mit Zeichnung zeigt sie im CSS als Bild', /::before\{[^}]*background:url\("data:image\/svg\+xml;base64,/.test(css));
});
pruefe('sieben Designs in 68d (Etappe 2 und 3, Teil Opus B)', D.map(function (p) { return p.id; }).join() === 'blatt-vektor,blatt-bauhaus,blatt-retro,blatt-liquid,blatt-mandala,blatt-neodeco,blatt-sunburst');
/* Etappe 3: Ersatzschriften (E15 c): Titel in der freien Schrift, Datei vorhanden und in LW.SCHRIFT_DATEIEN (12-text.js) und @font-face (00-kopf.html) */
var T12 = fs.readFileSync(path.join(P, 'src/js/12-text.js'), 'utf8'), KOPF = fs.readFileSync(path.join(P, 'src/rest/00-kopf.html'), 'utf8');
[['blatt-liquid', 'Nunito Sans', 'nunitosans/NunitoSans-Bold.ttf'], ['blatt-mandala', 'Belleza', 'belleza/Belleza-Regular.ttf'], ['blatt-neodeco', 'Cinzel', 'cinzel/Cinzel-Bold.ttf']].forEach(function (z) {
  var p = D.filter(function (x) { return x.id === z[0]; })[0];
  pruefe(z[0] + ': Titelschrift ' + z[1], p.schriftTitel === z[1] && p.vorlagen.titel.schrift === z[1] && p.vorlagen.auftrag.schrift === z[1]);
  pruefe(z[1] + ': Datei schriften-neu/' + z[2], fs.existsSync(path.join(P, 'schriften-neu', z[2])));
  pruefe(z[1] + ': in LW.SCHRIFT_DATEIEN und LW.SCHRIFTEN', T12.indexOf("'" + z[1] + "': { normal: 'schriften/") >= 0 && new RegExp("LW\\.SCHRIFTEN = [^\\n]*'" + z[1] + "'").test(T12));
  pruefe(z[1] + ': @font-face', KOPF.indexOf('font-family:"' + z[1] + '";src:url("schriften/' + z[2] + '")') >= 0);
});
/* Prüfdurchgang Etappe 3: Daten aus gespeicherten Dokumenten sind ungeprüft */
['<svg onload="x()"></svg>', '<svg></svg><img src=x onerror=alert(1)>', '<svg><script>x()</script></svg>', '<svg><image href="http://x/y.png"/></svg>', '<svg><foreignObject></foreignObject></svg>', '<svg style="background:url(http://x)"></svg>'].forEach(function (t) {
  pruefe('Zeichnung abgelehnt: ' + t, !LW.blattSvgGueltig(t));
});
pruefe('Zeichnung mit Verweis auf eigenen Zuschnitt (url(#h)) erlaubt', LW.blattSvgGueltig('<svg><clipPath id="h"><path d="M0 0"/></clipPath><g clip-path="url(#h)"></g></svg>'));
(function () {
  var p = JSON.parse(JSON.stringify(D[3])); p.stil.bausteine.nummer.textOben = '0;background:red;}x{';
  var css = LW.blattDesignCss({ blattDesign: { id: p.id }, stil: p.stil, farben: p.farben }, '.W');
  pruefe('textOben aus fremden Daten: kein fremdes CSS', css.indexOf('background:red') < 0 && css.indexOf('x{') < 0);
})();
pruefe('Mandala: Belleza hat nur einen Schnitt, Titel und Überschriften nicht fett', ['titel', 'u1', 'auftrag', 'selbsteinschaetzung'].every(function (v) { return D[4].vorlagen[v].fett === false; }));
pruefe('05-3d (Opus A): Nunito liegt bei', fs.existsSync(path.join(P, 'schriften-neu/nunito/Nunito-Bold.ttf')) && T12.indexOf("'Nunito': { normal:") >= 0);
pruefe('Bauhaus: Titelschrift Jost (E15 c)', D[1].schriftTitel === 'Jost' && D[1].vorlagen.titel.schrift === 'Jost');
pruefe('Retro-Sonne als Bild (E11 b), base64', D[2].schmuck.some(function (r) { return r.typ === 'bild' && /^data:image\/svg\+xml;base64,/.test(r.datenUrl); }));
console.log((fehler ? fehler + ' Fehler, ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
process.exit(fehler ? 1 : 0);
