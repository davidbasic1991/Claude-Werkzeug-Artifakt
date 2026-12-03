/* zufall.js: Zufallstest für LW.hoQuelle (Etappe 1, AUFTRAG-OPUS-A Prüfpunkt 2). Je Musterdatei N Änderungen aller Arten hintereinander
   (ersetzeText mit &, <, U+00A0, Emoji, Entitätstext, Zeilenumbruch; setzeAttribut neu/ändern/entfernen; entferne; fuegeEin; verschiebe;
   ersetzeInnen; ersetzeBereich). Nach jeder Änderung: Bytes ausserhalb der Stelle = 0 (ohne Math.max, Prüfbericht 2.4); bei Text: neu
   geparst ergibt genau den neuen Text. Am Schluss alle Unterschiede rückwärts = Original byte-gleich.
   Aufruf: node material-bau/werkzeug/ho-proben/zufall.js [N=200] [Saat=1] [datei …]   (Exit 1 bei Abweichung)
   Auch für echte Dossiers (Leitung, Step 5): Pfade als Argumente; nichts wird geschrieben. */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..', '..');
var ctx = { console: console, TextEncoder: TextEncoder }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'lib-neu', 'parse5.js'), 'utf8'), ctx);
ctx.LW = {}; vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '35b-ho-quelle.js'), 'utf8'), ctx);
var Q = ctx.LW.hoQuelle;
var N = +process.argv[2] || 200, saat = +process.argv[3] || 1;
var dateien = process.argv.slice(4);
if (!dateien.length) dateien = fs.readdirSync(__dirname).filter(function (n) { return /\.html$/.test(n); }).map(function (n) { return path.join(__dirname, n); });
function zufall() { saat = (saat * 1103515245 + 12345) % 2147483648; return saat / 2147483648; }
function wahl(l) { return l[Math.floor(zufall() * l.length)]; }
var STUECKE = ['&', '<', '>', ' ', '😀', '&amp;', 'ä', 'x', ' ', '\n', '"', "'", '👩‍👩‍👧', '&auml;'];
function zufallsText() { var t = '', k = 1 + Math.floor(zufall() * 4); while (k--) t += wahl(STUECKE); return t; }
var ROH = { script: 1, style: 1, xmp: 1, noscript: 1, iframe: 1, noembed: 1, noframes: 1, plaintext: 1 };
var gesamtFehler = 0;
function spanne(a, q) { var s = a.el[q - 1].sourceCodeLocation.startOffset; return { s: s, e: s + Q.ausschnitt(a, q).length }; }   // Element-Bereich laut Modul (Ende auch bei offenem <title>)
/* Text, den der Parser umhängt, wenn er nicht mehr nur Leerraum ist (wie im Browser): dort gibt es im Rahmen keinen bearbeitbaren Text */
var UMHAENGEN = { html: 1, head: 1, table: 1, tbody: 1, thead: 1, tfoot: 1, tr: 1, colgroup: 1, select: 1, frameset: 1 };
function elternVon(a, q, s) { var x = null; (function such(n) { var l = (n.content && n.content.childNodes) || n.childNodes || []; l.forEach(function (k) { if (k.nodeName === '#text' && k.sourceCodeLocation && k.sourceCodeLocation.startOffset === s) x = k.parentNode.tagName; else if (k.tagName) such(k); }); })(a.el[q - 1]); return x; }
/* Bytes ausserhalb von alt[s, e) im neuen Text, die anders sind (exakt, ohne Math.max): vorne die ersten Bytes, hinten die letzten */
function ausserhalbGeaendert(alt, neu, s, e) {
  var A = Buffer.from(alt, 'utf8'), B = Buffer.from(neu, 'utf8'), vor = Buffer.byteLength(alt.slice(0, s)), hin = Buffer.byteLength(alt.slice(e)), d = 0, k;
  if (B.length < vor + hin) return vor + hin - B.length + 1;
  for (k = 0; k < vor; k++) if (A[k] !== B[k]) d++;
  for (k = 1; k <= hin; k++) if (A[A.length - k] !== B[B.length - k]) d++;
  return d;
}

dateien.forEach(function (datei) {
  var original = fs.readFileSync(datei, 'utf8'), cur = original, stapel = [], arten = {}, fehler = 0, abgelehnt = {};
  function fehl(t) { fehler++; if (fehler <= 5) console.log('  FEHLER ' + path.basename(datei) + ': ' + t); }
  for (var n = 0; n < N; n++) {
    var a = Q.analysiere(cur), art = wahl(['text', 'text', 'text', 'attribut', 'entferne', 'fuegeEin', 'verschiebe', 'innen', 'bereich']);
    var klein = []; a.el.forEach(function (el, i) { var L = el.sourceCodeLocation; if (!/^(html|head|body)$/.test(el.tagName) && Q.ausschnitt(a, i + 1).length < 400) klein.push(i + 1); });
    if (!klein.length) break;
    var neu, s, e, info = null;
    if (art === 'text') {
      var kand = [];
      a.el.forEach(function (el, i) { Q.textknoten(a, i + 1).forEach(function (t) { if (t.s !== null && t.wert.length) kand.push([i + 1, t]); }); });
      kand = kand.filter(function (k) { return !UMHAENGEN[elternVon(a, k[0], k[1].s)]; });
      if (!kand.length) continue;
      var k = wahl(kand), q = k[0], t = k[1], v = t.wert, p0 = Math.floor(zufall() * (v.length + 1)), p1 = Math.min(v.length, p0 + Math.floor(zufall() * 4));
      var nach = v.slice(0, p0) + zufallsText() + v.slice(p1);
      neu = Q.ersetzeText(a, q, t.i, v, nach); s = t.s; e = t.e; info = { q: q, i: t.i, nach: nach };
      var par = a.el[q - 1];   // Elternknoten des Textknotens (für Rohtext und erstes Zeichen in pre/textarea)
      var kn = (function such(x) { var l = (x.content && x.content.childNodes) || x.childNodes || []; for (var j = 0; j < l.length; j++) { if (l[j].nodeName === '#text' && l[j].sourceCodeLocation && l[j].sourceCodeLocation.startOffset === t.s) return l[j]; var r = l[j].tagName && !/^(script|style|template)$/.test(l[j].tagName) ? such(l[j]) : null; if (r) return r; } return null; })(par);
      info.roh = kn && ROH[kn.parentNode.tagName];
      if (info.roh) { if (!neu || neu.fehler !== 'rohtext') fehl('Rohtext nicht abgelehnt'); abgelehnt.rohtext = (abgelehnt.rohtext || 0) + 1; continue; }
    } else if (art === 'attribut') {
      var qa = wahl(klein), el = a.el[qa - 1], namen = el.attrs.map(function (x) { return x.name; });
      var name = namen.length && zufall() < 0.6 ? wahl(namen) : 'data-z' + n, wert = zufall() < 0.2 ? null : zufallsText() + (zufall() < 0.5 ? 'w' : '');
      var st = el.sourceCodeLocation.startTag; neu = Q.setzeAttribut(a, qa, name, wert); s = st.startOffset; e = st.endOffset;
      info = { q: qa, name: name, wert: wert };
    } else if (art === 'entferne') {
      var qe = wahl(klein), Le = spanne(a, qe); neu = Q.entferne(a, qe); s = Le.s; e = Le.e;
    } else if (art === 'fuegeEin') {
      var qf = wahl(klein), Lf = spanne(a, qf), wo = wahl(['vor', 'nach', 'anfang', 'ende']);
      neu = Q.fuegeEin(a, qf, '<span class="z">' + n + '</span>', wo); s = Lf.s; e = Lf.e;
    } else if (art === 'verschiebe') {
      var qv = wahl(klein), qz = wahl(klein), Lv = spanne(a, qv), Lz = spanne(a, qz);
      neu = Q.verschiebe(a, qv, qz, wahl(['vor', 'nach', 'anfang', 'ende'])); s = Math.min(Lv.s, Lz.s); e = Math.max(Lv.e, Lz.e);
    } else if (art === 'innen') {
      var qi = wahl(klein), Li = spanne(a, qi); neu = Q.ersetzeInnen(a, qi, '<i>' + n + '</i>'); s = Li.s; e = Li.e;
    } else {
      s = Math.floor(zufall() * cur.length); e = Math.min(cur.length, s + Math.floor(zufall() * 5));
      neu = Q.ersetzeBereich(a, s, e, 'B' + n); if (/[\uDC00-\uDFFF]/.test(cur.charAt(s)) || /[\uD800-\uDBFF]/.test(cur.charAt(e - 1))) { abgelehnt.ersatzpaar = (abgelehnt.ersatzpaar || 0) + 1; continue; }
    }
    if (neu && neu.fehler) { abgelehnt[neu.fehler] = (abgelehnt[neu.fehler] || 0) + 1; continue; }
    if (typeof neu !== 'string') { fehl(art + ': kein Text zurück'); continue; }
    var anders = ausserhalbGeaendert(cur, neu, s, e);
    if (anders !== 0) fehl(art + ' #' + n + ': ' + anders + ' Bytes ausserhalb der Stelle geändert ' + JSON.stringify(cur.slice(s, e)) + ' -> ' + JSON.stringify(Q.patch(cur, neu)));
    if (art === 'text') {
      var b = Q.analysiere(neu), tk = Q.textknoten(b, info.q)[info.i];
      if (!tk || tk.wert !== info.nach) fehl('text #' + n + ': neu geparst ' + JSON.stringify(tk && tk.wert) + ' statt ' + JSON.stringify(info.nach));
    }
    if (art === 'attribut' && info.wert !== null) {
      var b2 = Q.analysiere(neu), el2 = b2.el[info.q - 1], at2 = el2 && el2.attrs.filter(function (x) { return x.name.toLowerCase() === info.name.toLowerCase(); })[0];
      if (!at2 || at2.value !== info.wert) fehl('attribut #' + n + ': Wert ' + JSON.stringify(at2 && at2.value) + ' statt ' + JSON.stringify(info.wert));
    }
    stapel.push(Q.patch(cur, neu)); cur = neu; arten[art] = (arten[art] || 0) + 1;
  }
  var zurueck = cur; for (var k2 = stapel.length - 1; k2 >= 0; k2--) zurueck = Q.wendePatch(zurueck, stapel[k2], true);
  if (zurueck !== original) fehl('rückwärts ≠ Original');
  gesamtFehler += fehler;
  console.log((fehler ? 'ROT  ' : 'ok   ') + path.basename(datei) + ': ' + stapel.length + ' Änderungen ' + JSON.stringify(arten) + ', abgelehnt ' + JSON.stringify(abgelehnt) + ', Bytes ausserhalb = 0: ' + (fehler ? 'nein' : 'ja') + ', rückwärts = Original: ' + (zurueck === original));
});
console.log(gesamtFehler ? 'ROT: ' + gesamtFehler + ' Abweichungen' : 'GRÜN: ' + dateien.length + ' Dateien');
process.exit(gesamtFehler ? 1 : 0);
