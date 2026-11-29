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
/* K-12a: Mass in pt steht als calc(Xpt * var(--lw-fs,1)); ohne --lw-fs gleich Xpt. Der Test vergleicht den Stand ohne diese Hülle (Darstellung gleich, am Seitenbild gemessen). */
var ohneFs = function (c) { return c.replace(/calc\((-?[0-9.]+pt) \* var\(--lw-fs,1\)\)/g, '$1'); };
var css = ohneFs(LW.vorlagenCss(d));
var zeile = (css.split('\n').filter(function (z) { return z.indexOf('[data-vorlage="u1b"]') >= 0; })[0]) || '';
pruefe('u1b: Zeile im CSS vorhanden', zeile !== '');
pruefe('u1b: Grösse 18pt geerbt', zeile.indexOf('font-size:18pt') >= 0);
pruefe('K-12a: Grösse und Abstand mit Faktor --lw-fs', /font-size:calc\(18pt \* var\(--lw-fs,1\)\)/.test(LW.vorlagenCss(d)) && /margin-top:calc\(12pt \* var\(--lw-fs,1\)\)/.test(LW.vorlagenCss(d)));
pruefe('u1b: Schrift Inter geerbt', zeile.indexOf('font-family:"Century Gothic"') >= 0);   /* Bau A-fv: Century Gothic ist die Grundschrift neuer Dokumente */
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
  pruefe('ohne basis: Werte gleich', s.groesse === d.vorlagen.standard.groesse && s.schrift === 'Century Gothic' && s.basis === null);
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
var t = ohneFs(aus.join('\n----\n')).split('\n').filter(function (z) { return z.indexOf('[data-zv=') < 0 && z.indexOf('[data-rl=') < 0 && z.indexOf('[data-vorlage="u4"]') < 0; }).join('\n').split('"Century Gothic","TeX Gyre Adventor",system-ui').join('"Inter",system-ui');   /* Bau A-fv: Grundschrift Century Gothic und Überschrift 4 sind neu; der Rest muss gleich bleiben (Vergleich mit Inter, ohne u4) */   /* K-05c: Zeichenvorlagen-Zeilen kommen dazu, alles andere bleibt; D6: ebenso die Rahmenlinien-Zeile [data-rl=] */
pruefe('CSS Standardvorlagen unverändert (Länge ' + t.length + ')', t.length === 8262);
pruefe('CSS Standardvorlagen unverändert (sha256)', crypto.createHash('sha256').update(t).digest('hex') === 'f2bae0342cb591e1f067fa2fafba6b81a5598a9014f773d4962dcca856abee03');

/* Vorlagen ohne eigenes id-Feld erben trotzdem über die ganze Kette (Nachprüfung der Leitung) */
var dn = { vorlagen: { w: { schrift: 'Poppins', groesse: 11 }, m: { basis: 'w', groesse: 14 }, k: { basis: 'm', farbe: '#ff0000' } } };
var kw = LW.vorlageWerte(dn, 'k');
pruefe('ohne id: Schrift aus der Wurzel', kw.schrift === 'Poppins');
pruefe('ohne id: Grösse aus der Mitte', kw.groesse === 14);
dn.vorlagen.w.basis = 'k';   // Zyklus
pruefe('ohne id: Zyklus endet', LW.vorlageWerte(dn, 'k').farbe === '#ff0000');

/* --- 5. K-05b Folgevorlage --- */
var df = LW.neuesDokument('T', 'dokument');
pruefe('folgeVorlage vorhanden', typeof LW.folgeVorlage === 'function');
if (LW.folgeVorlage) {
  gleich('Vorgaben: u1/u2/u3/titel -> standard', ['u1', 'u2', 'u3', 'titel'].map(function (i) { return LW.folgeVorlage(df, i); }), ['standard', 'standard', 'standard', 'standard']);
  gleich('ohne folge: gleiche Vorlage', [LW.folgeVorlage(df, 'standard'), LW.folgeVorlage(df, 'hinweis'), LW.folgeVorlage(df, 'folientitel')], ['standard', 'hinweis', 'folientitel']);
  /* Dokumente ohne Feld «folge» (vor K-05b gespeichert): Vorgabe der gleichnamigen Standardvorlage, damit sich nichts ändert */
  var alt = LW.neuesDokument('T', 'dokument'); Object.keys(alt.vorlagen).forEach(function (k) { delete alt.vorlagen[k].folge; });
  pruefe('altes Dokument ohne folge: u1 -> standard', LW.folgeVorlage(alt, 'u1') === 'standard');
  df.vorlagen.u1.folge = 'hinweis';
  pruefe('eigene folge gewinnt', LW.folgeVorlage(df, 'u1') === 'hinweis');
  df.vorlagen.u1.folge = 'gibtsnicht';
  pruefe('folge auf unbekannte Vorlage: gleiche Vorlage', LW.folgeVorlage(df, 'u1') === 'u1');
  df.vorlagen.zz2 = { id: 'zz2', name: 'z', art: 'zeichen', fett: true }; df.vorlagen.u1.folge = 'zz2';
  pruefe('folge auf Zeichenvorlage: gleiche Vorlage', LW.folgeVorlage(df, 'u1') === 'u1');
  df.vorlagen.u1.folge = 'standard';
  /* Kind erbt folge der Basis */
  df.vorlagen.u1k = { id: 'u1k', name: 'k', art: 'absatz', basis: 'u1', farbe: '#00ff00' };
  pruefe('Kind erbt folge der Basis', LW.folgeVorlage(df, 'u1k') === 'standard');
  df.vorlagen.u1k.folge = 'u1k';
  pruefe('folge = sich selbst', LW.folgeVorlage(df, 'u1k') === 'u1k');
  pruefe('unbekannte Vorlage: null', LW.folgeVorlage(df, 'nix') === null);
  var dpr = LW.neuesDokument('T', 'praesentation');
  pruefe('Folie: Folientitel bleibt gleich (wie bisher)', LW.folgeVorlage(dpr, 'folientitel') === 'folientitel');
}

/* --- 6. K-05c Zeichenvorlagen mit Umschaltregel (XOR) --- */
var dz = LW.neuesDokument('T', 'dokument');
pruefe('Prüffall: das Dokument selbst hat keine Zeichenvorlage', Object.keys(dz.vorlagen).filter(function (k) { return dz.vorlagen[k].art === 'zeichen'; }).length === 0);
pruefe('zeichenvorlagen vorhanden', typeof LW.zeichenvorlagen === 'function');
if (LW.zeichenvorlagen) {
  var zl = LW.zeichenvorlagen(dz);
  gleich('eingebaut: Betont fett, Hervorgehoben kursiv', [zl['z-betont'] && zl['z-betont'].fett, zl['z-betont'] && zl['z-betont'].name, zl['z-hervorgehoben'] && zl['z-hervorgehoben'].kursiv, zl['z-hervorgehoben'] && zl['z-hervorgehoben'].name], [true, 'Betont', true, 'Hervorgehoben']);
  pruefe('Dokument bleibt unverändert (nichts angelegt)', !dz.vorlagen['z-betont'] && !dz.vorlagen['z-hervorgehoben']);
  var cz = LW.vorlagenCss(dz), zeilen = cz.split('\n');
  function hat(t) { return zeilen.indexOf(t) >= 0; }
  pruefe('CSS: Betont fett', hat('.lw-seite [data-zv="z-betont"]{font-weight:700}'));
  pruefe('CSS: Hervorgehoben kursiv', hat('.lw-seite [data-zv="z-hervorgehoben"]{font-style:italic}'));
  pruefe('XOR: Betont in Überschrift 1 -> normal', hat('.lw-seite [data-vorlage="u1"] [data-zv="z-betont"]{font-weight:400}'));
  pruefe('XOR: Betont im Titel -> normal', hat('.lw-seite [data-vorlage="titel"] [data-zv="z-betont"]{font-weight:400}'));
  pruefe('XOR: Hervorgehoben im Zitat (kursiv) -> normal', hat('.lw-seite [data-vorlage="zitat"] [data-zv="z-hervorgehoben"]{font-style:normal}'));
  pruefe('kein XOR im Standardabsatz', !zeilen.some(function (z) { return z.indexOf('[data-vorlage="standard"] [data-zv') >= 0; }));
  pruefe('kein XOR Betont im Zitat (nicht fett)', !hat('.lw-seite [data-vorlage="zitat"] [data-zv="z-betont"]{font-weight:400}'));
  pruefe('Zeichenvorlagen erscheinen nicht als Absatzvorlage im CSS', !zeilen.some(function (z) { return z.indexOf('[data-vorlage="z-') >= 0 && z.indexOf('[data-zv') < 0; }));
  /* eigene Zeichenvorlage im Dokument: nur gesetzte Felder */
  dz.vorlagen.zx = { id: 'zx', name: 'Rot', art: 'zeichen', farbe: '#FF0000' };
  zeilen = LW.vorlagenCss(dz).split('\n');
  pruefe('eigene Zeichenvorlage: nur Farbe', zeilen.indexOf('.lw-seite [data-zv="zx"]{color:#FF0000}') >= 0);
  pruefe('eigene Zeichenvorlage: nicht als Absatzvorlage', !zeilen.some(function (z) { return z.indexOf('[data-vorlage="zx"]') >= 0; }));
  gleich('Auflösung Zeichenvorlage mit Basis', (function () { dz.vorlagen.zy = { id: 'zy', name: 'y', art: 'zeichen', basis: 'zx', kursiv: true }; var w = LW.vorlageWerte(dz, 'zy'); return [w.farbe, w.kursiv]; })(), ['#FF0000', true]);
  pruefe('XOR bei Zeichenvorlage mit fett=false: keine Umschaltzeile', (function () { dz.vorlagen.zf = { id: 'zf', name: 'f', art: 'zeichen', fett: false }; return !LW.vorlagenCss(dz).split('\n').some(function (z) { return z.indexOf('[data-zv="zf"]') >= 0 && z.indexOf('[data-vorlage') >= 0; }); })());
  /* Dokument hat Vorrang vor der eingebauten Vorlage */
  var dz2 = LW.neuesDokument('T', 'dokument'); dz2.vorlagen['z-betont'] = { id: 'z-betont', name: 'Betont', art: 'zeichen', fett: true, farbe: '#00AA00' };
  var z2 = LW.vorlagenCss(dz2).split('\n');
  pruefe('Dokument vor eingebaut: Farbe + fett, nur eine Regel', z2.indexOf('.lw-seite [data-zv="z-betont"]{font-weight:700;color:#00AA00}') >= 0 && z2.filter(function (z) { return z.indexOf('{') > 0 && z.indexOf('.lw-seite [data-zv="z-betont"]{') === 0; }).length === 1);
  /* Sicherstellen legt die eingebaute Vorlage ins Dokument (für Änderungen), ohne zu überschreiben */
  var dz3 = LW.neuesDokument('T', 'dokument');
  pruefe('sicherstellen legt an', LW.zeichenvorlageSicherstellen(dz3, 'z-betont') === true && dz3.vorlagen['z-betont'].art === 'zeichen' && dz3.vorlagen['z-betont'].fett === true);
  dz3.vorlagen['z-betont'].farbe = '#112233';
  LW.zeichenvorlageSicherstellen(dz3, 'z-betont');
  pruefe('sicherstellen überschreibt nicht', dz3.vorlagen['z-betont'].farbe === '#112233');
  pruefe('sicherstellen: unbekannte Id false', LW.zeichenvorlageSicherstellen(dz3, 'nix') === false);
  /* Vorlage ändern: alle Stellen folgen = eine Regel für alle */
  pruefe('Vorlage ändern wirkt in der Regel', LW.vorlagenCss(dz3).indexOf('[data-zv="z-betont"]{font-weight:700;color:#112233}') >= 0);
  var pr = LW.neuesDokument('T', 'praesentation');
  pruefe('Präsentation: Folientitel (fett) bekommt XOR', LW.vorlagenCss(pr).indexOf('[data-vorlage="folientitel"] [data-zv="z-betont"]{font-weight:400}') >= 0);
}

/* --- 7. K-05d Abweichung «+», Abweichungen löschen, Neu definieren (reine Teile; Anzeige und Befehle: nur im Browser geprüft) --- */
pruefe('abweichung vorhanden', typeof LW.abweichung === 'function');
if (LW.abweichung) {
  var FMT = '<span data-fmt="1" style="color:#FF0000">x</span>';
  pruefe('Prüffall: Absatz mit direkter Schriftfarbe -> Abweichung', LW.abweichung({ typ: 'absatz', vorlage: 'standard', html: 'a ' + FMT }) === true);
  pruefe('ohne alles: keine', LW.abweichung({ typ: 'absatz', vorlage: 'standard', html: 'Hallo <br> Welt', liste: null, ausrichtung: null }) === false);
  ['<b>x</b>', '<i>x</i>', '<u>x</u>', '<strong>x</strong>', '<em>x</em>'].forEach(function (h) { pruefe('Abweichung: ' + h, LW.abweichung({ typ: 'absatz', html: 'a ' + h }) === true); });
  pruefe('<br> ist kein <b>', LW.abweichung({ typ: 'absatz', html: 'a<br>b' }) === false);
  pruefe('Zeichenvorlage ist keine Abweichung', LW.abweichung({ typ: 'absatz', html: '<span data-zv="z-betont">x</span>' }) === false);
  pruefe('ausrichtung', LW.abweichung({ typ: 'absatz', html: 'x', ausrichtung: 'mitte' }) === true);
  pruefe('zeilenhoehe', LW.abweichung({ typ: 'absatz', html: 'x', zeilenhoehe: 1.6 }) === true);
  pruefe('umbruch gesetzt', LW.abweichung({ typ: 'absatz', html: 'x', umbruch: { seiteVorher: true } }) === true);
  pruefe('umbruch leer: keine', LW.abweichung({ typ: 'absatz', html: 'x', umbruch: {} }) === false);
  pruefe('kein Absatz / null: keine', LW.abweichung({ typ: 'tabelle', html: FMT }) === false && LW.abweichung(null) === false);
}
pruefe('abweichungenEntfernen vorhanden', typeof LW.abweichungenEntfernen === 'function');
if (LW.abweichungenEntfernen) {
  var B1 = { typ: 'absatz', vorlage: 'standard', html: 'a <span data-fmt="1" style="color:#FF0000">rot</span> <b>fett <i>beides</i></b>', ausrichtung: 'mitte', zeilenhoehe: 1.8, umbruch: { seiteVorher: true } };
  LW.abweichungenEntfernen(B1);
  gleich('löschen: html, Absatzwerte weg', [B1.html, B1.ausrichtung || null, B1.zeilenhoehe, B1.umbruch], ['a rot fett beides', null, undefined, undefined]);
  pruefe('danach keine Abweichung (das «+» verschwindet)', LW.abweichung(B1) === false);
  var B2 = { typ: 'absatz', html: '<span data-zv="z-betont"><span data-fmt="1" style="font-size:20pt">x</span></span> <mark data-farbe="gelb">m</mark> <a href="#k">l</a><br>z' };
  LW.abweichungenEntfernen(B2);
  gleich('löschen: Zeichenvorlage, Marker, Link, Umbruch bleiben', B2.html, '<span data-zv="z-betont">x</span> <mark data-farbe="gelb">m</mark> <a href="#k">l</a><br>z');
}
pruefe('neuDefinieren vorhanden', typeof LW.neuDefinierenWerte === 'function');
if (LW.neuDefinierenWerte) {
  var q = '<span data-fmt="1" style="font-family:&quot;Georgia&quot;,serif;font-size:14pt;color:#FF0000">Hallo</span>';
  var n1 = LW.neuDefinierenWerte({ typ: 'absatz', html: q });
  gleich('ganzer Absatz gleich: Schrift, Grösse, Farbe in die Vorlage, aus dem Text', [n1.werte, n1.html], [{ schrift: 'Georgia', groesse: 14, farbe: '#FF0000' }, 'Hallo']);
  var n2 = LW.neuDefinierenWerte({ typ: 'absatz', html: 'A <span data-fmt="1" style="color:#FF0000">B</span>' });
  gleich('nur ein Teil formatiert: nichts übernommen', [n2.werte, n2.html], [{}, 'A <span data-fmt="1" style="color:#FF0000">B</span>']);
  var n3 = LW.neuDefinierenWerte({ typ: 'absatz', html: '<span data-fmt="1" style="font-size:12pt;color:#00FF00">a</span><span data-fmt="1" style="font-size:14pt;color:#00FF00">b</span>' });
  gleich('Farbe gleich, Grösse verschieden: nur Farbe', [n3.werte, n3.html], [{ farbe: '#00FF00' }, '<span data-fmt="1" style="font-size:12pt">a</span><span data-fmt="1" style="font-size:14pt">b</span>']);
  var n4 = LW.neuDefinierenWerte({ typ: 'absatz', html: '<span data-fmt="1" style="color:#0000FF">a <span data-fmt="1" style="font-size:9pt">b</span> c</span>' });
  gleich('verschachtelt: Farbe über alles, Grösse nur innen -> nur Farbe', [n4.werte, n4.html], [{ farbe: '#0000FF' }, 'a <span data-fmt="1" style="font-size:9pt">b</span> c']);
  var n5 = LW.neuDefinierenWerte({ typ: 'absatz', html: 'Text', ausrichtung: 'rechts', zeilenhoehe: 1.5, umbruch: { keepNext: true } });
  gleich('Absatzwerte werden übernommen', n5.werte, { ausrichtung: 'rechts', zeilenhoehe: 1.5, umbruch: { keepNext: true } });
  var n6 = LW.neuDefinierenWerte({ typ: 'absatz', html: '<b>fett</b> <span data-zv="z-betont">z</span>' });
  gleich('fett und Zeichenvorlage bleiben im Text', [n6.werte, n6.html], [{}, '<b>fett</b> <span data-zv="z-betont">z</span>']);
  gleich('leerer Absatz: nichts', LW.neuDefinierenWerte({ typ: 'absatz', html: '' }).werte, {});
}
/* Anwenden auf das Dokument: Vorlage bekommt die Werte, der Block verliert sie; andere Absätze mit der Vorlage folgen */
pruefe('neuDefinieren anwenden vorhanden', typeof LW.neuDefinieren === 'function');
if (LW.neuDefinieren) {
  var dd = LW.neuesDokument('T', 'dokument');
  var bl = { id: 'b1', typ: 'absatz', vorlage: 'standard', html: '<span data-fmt="1" style="font-size:13pt;color:#FF0000">Hallo</span>', ausrichtung: 'mitte', zeilenhoehe: 1.7, umbruch: { seiteVorher: true } };
  var ok2 = LW.neuDefinieren(dd, bl);
  gleich('Vorlage standard bekommt Werte', [ok2, dd.vorlagen.standard.groesse, dd.vorlagen.standard.farbe, dd.vorlagen.standard.ausrichtung, dd.vorlagen.standard.zeilenhoehe, dd.vorlagen.standard.umbruch && dd.vorlagen.standard.umbruch.seiteVorher], [true, 13, '#FF0000', 'mitte', 1.7, true]);
  gleich('Block danach ohne Abweichung', [bl.html, bl.ausrichtung || null, bl.zeilenhoehe, bl.umbruch, LW.abweichung(bl)], ['Hallo', null, undefined, undefined, false]);
  var cs = ohneFs(LW.vorlagenCss(dd)).split('\n').filter(function (z) { return z.indexOf('[data-vorlage="standard"]{') >= 0; })[0] || '';
  pruefe('CSS der Vorlage zeigt die neuen Werte', cs.indexOf('font-size:13pt') >= 0 && cs.indexOf('color:#FF0000') >= 0);
  var bu = { id: 'b2', typ: 'absatz', vorlage: 'u1', html: 'x', umbruch: { seiteVorher: true } };
  LW.neuDefinieren(dd, bu);
  gleich('umbruch wird mit der Vorgabe der Vorlage vereint', dd.vorlagen.u1.umbruch, { keepNext: true, keepLines: true, seiteVorher: true });
  var dalt = LW.neuesDokument('T', 'dokument'); delete dalt.vorlagen.u1.umbruch;
  LW.neuDefinieren(dalt, { id: 'b3', typ: 'absatz', vorlage: 'u1', html: 'x', umbruch: { seiteVorher: true } });
  gleich('altes Dokument ohne umbruch: Vorgabe der Standardvorlage bleibt erhalten', dalt.vorlagen.u1.umbruch, { keepNext: true, keepLines: true, seiteVorher: true });
  pruefe('unbekannte Vorlage: false', LW.neuDefinieren(dd, { typ: 'absatz', vorlage: 'nix', html: 'x' }) === false);
}

/* --- K-10d Grundlinienraster (näherungsweise) --- */
{
  var dg = LW.neuesDokument('T', 'dokument');
  var vorher = LW.vorlagenCss(dg);
  pruefe('K-10d: ohne Feld kein Grundlinien-CSS', LW.grundlinieCss(dg, dg.vorlagen.standard) === '' && vorher.indexOf('line-height:calc(12pt') < 0);
  pruefe('K-10d: Abstand ohne Feld 12 pt', LW.grundlinieAbstand(dg) === 12);
  dg.vorlagen.g1 = { id: 'g1', name: 'g1', art: 'absatz', schrift: 'Inter', groesse: 11, zeilenhoehe: 1.4, davor: 5, danach: 7, anGrundlinie: true };
  dg.vorlagen.g2 = { id: 'g2', name: 'g2', art: 'absatz', schrift: 'Inter', groesse: 20, zeilenhoehe: 1.2, davor: 20, danach: 0, anGrundlinie: true };
  var cs = LW.vorlagenCss(dg);
  function zeile(id) { return cs.split('\n').filter(function (z) { return z.indexOf('[data-vorlage="' + id + '"]') >= 0; })[0] || ''; }
  /* 11 pt * 1,4 = 15,4 -> 2 Raster = 24 pt; davor 5 -> 0 (nächstes Vielfaches von 12); danach 7 -> 12 */
  pruefe('K-10d: g1 Zeilenhöhe 24 pt, davor 0, danach 12', /line-height:calc\(24pt \* var\(--lw-fs,1\)\);margin-top:calc\(0pt[^;]*;margin-bottom:calc\(12pt/.test(zeile('g1')));
  /* 20 pt * 1,2 = 24 -> genau 24 pt (kein Aufrunden auf 36); davor 20 -> 24 */
  pruefe('K-10d: g2 Zeilenhöhe 24 pt, davor 24 pt', /line-height:calc\(24pt[^;]*;margin-top:calc\(24pt/.test(zeile('g2')));
  pruefe('K-10d: andere Vorlagen unverändert', zeile('standard') === (LW.vorlagenCss(LW.neuesDokument('T', 'dokument')).split('\n').filter(function (z) { return z.indexOf('[data-vorlage="standard"]') >= 0; })[0]));
  dg.grundlinie = { abstand: 14 };
  pruefe('K-10d: Abstand 14 pt aus dem Dokument', LW.grundlinieAbstand(dg) === 14 && /line-height:calc\(28pt/.test(LW.vorlagenCss(dg).split('\n').filter(function (z) { return z.indexOf('[data-vorlage="g1"]') >= 0; })[0]));
  dg.grundlinie = { abstand: 1 };
  pruefe('K-10d: ungültiger Abstand -> 12', LW.grundlinieAbstand(dg) === 12);
  /* Kaskade: die Basis gibt anGrundlinie weiter */
  dg.vorlagen.g3 = { id: 'g3', name: 'g3', art: 'absatz', basis: 'g1', groesse: 16 };
  pruefe('K-10d: anGrundlinie wird vererbt', LW.vorlageWerte(dg, 'g3').anGrundlinie === true && /line-height:calc\(24pt/.test(LW.vorlagenCss(dg).split('\n').filter(function (z) { return z.indexOf('[data-vorlage="g3"]') >= 0; })[0]));
  dg.vorlagen.g4 = { id: 'g4', name: 'g4', art: 'absatz', basis: 'g1', anGrundlinie: false };
  pruefe('K-10d: «aus» in der Kindvorlage gewinnt', LW.grundlinieCss(dg, LW.vorlageWerte(dg, 'g4')) === '');
  /* Dokument bleibt v2, Felder überleben migriere */
  pruefe('K-10d: braucheV3 unberührt', !LW.braucheV3(dg));
  var dm = LW.migriere(JSON.parse(JSON.stringify(dg)));
  pruefe('K-10d: migriere erhält doc.grundlinie und anGrundlinie', dm.grundlinie && dm.grundlinie.abstand === 1 && dm.vorlagen.g1.anGrundlinie === true);
}

console.log(fehler ? 'ROT: ' + fehler + ' Fehler, ' + ok + ' ok' : 'GRUEN: ' + ok + ' Prüfungen ok');
process.exit(fehler ? 1 : 0);
