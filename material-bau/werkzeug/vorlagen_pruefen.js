#!/usr/bin/env node
/* vorlagen_pruefen.js: prüft src/js/68c-vorlagenpakete-daten.js (Runde 3, Paket «daten») gegen Vertrag 3 und die Qualitätsregeln E.
   Aufruf: node material-bau/werkzeug/vorlagen_pruefen.js   (Ausgabe: Befunde, Zusammenfassung; Exit 1 bei Fehlern)
   Lädt das Datenmodul mit einer LW-Attrappe (vm), liest die erlaubten Schriften aus src/js/12-text.js (LW.SCHRIFTEN, LW.SCHRIFT_DATEIEN)
   und aus VORLAGEN-VERTRAG-ERGAENZUNG.md (Abschnitt 5). Originale dürfen Kontrastregeln verletzen (werden als Befund gelistet). */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var P = path.resolve(__dirname, '..', '..');
var DATEI = path.join(P, 'src', 'js', '68c-vorlagenpakete-daten.js');

var fehler = [], befunde = [], hinweise = [];
function F(t) { fehler.push(t); }

/* ---------- Laden ---------- */
var quelle = fs.readFileSync(DATEI, 'utf8');
var bytes = Buffer.byteLength(quelle, 'utf8');
if (bytes >= 250 * 1024) F('Datei ist ' + bytes + ' Bytes gross (Ziel unter 250 KB)');
if (/<\/script/i.test(quelle)) F('Datei enthält «</script»');
if (/\b(let|const)\s|=>|`/.test(quelle)) F('Datei enthält ES6-Syntax (let/const/=>/Template)');
var fenster = { LW: {} }; fenster.window = fenster;
vm.runInNewContext(quelle, { window: fenster, JSON: JSON, Object: Object, Array: Array }, { filename: DATEI });
var NS = fenster.LW.vorlagenpakete;
if (!NS) { console.log('FEHLER: LW.vorlagenpakete fehlt'); process.exit(1); }
var daten = NS.daten;
if (!Array.isArray(daten)) { console.log('FEHLER: LW.vorlagenpakete.daten ist keine Liste'); process.exit(1); }
if (NS.daten !== daten) F('Zweiter Zugriff auf daten liefert eine andere Liste');

/* ---------- Schriften im Werkzeug ---------- */
var schriften = {};
try {
  var t12 = fs.readFileSync(path.join(P, 'src', 'js', '12-text.js'), 'utf8');
  var m = t12.match(/LW\.SCHRIFTEN\s*=\s*\[([^\]]*)\]/);
  if (m) m[1].replace(/'([^']+)'/g, function (_, n) { schriften[n] = '12-text.js LW.SCHRIFTEN'; });
  var md = t12.match(/LW\.SCHRIFT_DATEIEN\s*=\s*\{([\s\S]*?)\n\s*\};/);
  if (md) md[1].replace(/^\s*'([^']+)'\s*:/mg, function (_, n) { schriften[n] = schriften[n] || '12-text.js LW.SCHRIFT_DATEIEN'; });
} catch (e) { hinweise.push('12-text.js nicht lesbar'); }
try {
  var erg = fs.readFileSync(path.join(P, 'VORLAGEN-VERTRAG-ERGAENZUNG.md'), 'utf8');
  var ab = erg.split(/\n## /).filter(function (s) { return /^5\. Schriften/.test(s); })[0] || '';
  ab.replace(/^\|\s*`([^`]+)`\s*\|/mg, function (_, n) { schriften[n] = schriften[n] || 'VORLAGEN-VERTRAG-ERGAENZUNG.md §5'; });
} catch (e) { hinweise.push('VORLAGEN-VERTRAG-ERGAENZUNG.md fehlt: nur Inter und Century Gothic erlaubt'); schriften.Inter = 1; schriften['Century Gothic'] = 1; }

/* ---------- Farben ---------- */
var ROLLEN = ['hintergrund', 'text', 'ueberschrift', 'akzent', 'flaeche', 'linie'];
var HEX = /^#[0-9A-Fa-f]{6}$/;
function lum(h) {
  var n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function kontrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function loese(p, w, tiefe) {
  if (w == null) return null;
  if (typeof w !== 'string') return null;
  if (HEX.test(w)) return w.toUpperCase();
  if (w.charAt(0) === '@') return loese(p, (p.farben || {})[w.slice(1)], 1);
  if (w.charAt(0) === '~' && (tiefe || 0) < 3) return loese(p, ((p.stil || {}).toene || {})[w.slice(1)], (tiefe || 0) + 1);
  return null;
}
var FARBFELDER = { farbe: 1, flaeche: 1, kopf: 1, kopfText: 1, rand: 1, hintergrund: 1, fuellung: 1, textfarbe: 1, titelFarbe: 1, textFarbe: 1,
  kasten: 1, begriff: 1, begriffText: 1, definition: 1 };
/* jede Farbangabe gültig? (Schlüssel «linie», «titel», «text» je nach Ort) */
function farbenPruefen(p, o, pfad, inVorlage) {
  if (Array.isArray(o)) { o.forEach(function (x, i) { farbenPruefen(p, x, pfad + '[' + i + ']', inVorlage); }); return; }
  if (!o || typeof o !== 'object') return;
  Object.keys(o).forEach(function (k) {
    var v = o[k], pf = pfad + '.' + k, istFarbe = FARBFELDER[k] ||
      (k === 'linie' && typeof v === 'string') || (k === 'band' && /\.tabelle$/.test(pfad)) || ((k === 'titel' || k === 'text') && /\.kaesten\./.test(pf));
    if (pfad.slice(-6) === '.toene') istFarbe = true;
    if (istFarbe) {
      if (v === null) return;
      if (typeof v !== 'string') { F(p.id + ': ' + pf + ' ist keine Farbe'); return; }
      if (inVorlage && v.charAt(0) === '~') F(p.id + ': ' + pf + ' «' + v + '»: in Formatvorlagen nur #RRGGBB oder @rolle (Vertrag 1)');
      if (v.charAt(0) === '#' && !HEX.test(v)) F(p.id + ': ' + pf + ' «' + v + '» ist nicht #RRGGBB');
      else if (v.charAt(0) === '@' && ROLLEN.indexOf(v.slice(1)) < 0) F(p.id + ': ' + pf + ' «' + v + '»: Rolle gibt es nicht');
      else if (v.charAt(0) === '~' && !((p.stil || {}).toene || {})[v.slice(1)]) F(p.id + ': ' + pf + ' «' + v + '»: Ton fehlt in stil.toene');
      else if ('#@~'.indexOf(v.charAt(0)) < 0) F(p.id + ': ' + pf + ' «' + v + '» ist keine Farbangabe');
      else if (!loese(p, v)) F(p.id + ': ' + pf + ' «' + v + '» lässt sich nicht auflösen');
      return;
    }
    farbenPruefen(p, v, pf, inVorlage || k === 'vorlagen');
  });
}

/* ---------- Regeln je Paket ---------- */
var STD = ['titel', 'u1', 'u2', 'u3', 'standard', 'hinweis', 'zitat', 'folientitel', 'folientext'];
var VFELDER = ['name', 'schrift', 'groesse', 'fett', 'kursiv', 'farbe', 'zeilenhoehe', 'davor', 'danach', 'ebene'];
var KASTENARTEN = ['*', 'merken', 'kq', 'goto', 'keyline', 'src', 'kopf', 'notes', 'agenda', 'scale', 'steps', 'tiles', 'kette', 'list', 'refl', 'end',
  'meta', 'band', 'lzbar', 'thfoot', 'schneller', 'hilfe', 'teil', 'ankerfall', 'ticktable'];
var LAYOUTS = { titel: 1, 'titel-inhalt': 1, 'nur-titel': 1, 'zwei-inhalte': 1, abschnitt: 1, leer: 1 };
var FORMEN = {};
try {
  fs.readFileSync(path.join(P, 'src', 'js', '62-formen.js'), 'utf8').replace(/\['([a-z0-9-]+)', '[^']+', '[^']+', \d+, \d+\]/g, function (_, n) { FORMEN[n] = 1; });
} catch (e) { hinweise.push('62-formen.js nicht lesbar: Formnamen ungeprüft'); }
var ids = {}, namen = {}, zahl = {};

function kontrastRegel(p, was, vg, hg) {
  var a = loese(p, vg), b = loese(p, hg);
  if (!a || !b) { F(p.id + ': ' + was + ': Farbe nicht auflösbar'); return; }
  var r = kontrast(a, b), t = p.id + ': ' + was + ' ' + a + ' auf ' + b + ' = ' + r.toFixed(2) + ':1';
  if (r >= 4.5) return;
  if (p.herkunft === 'original') befunde.push(t + ' (Original, unverändert übernommen)');
  else F(t + ' (unter 4,5:1)');
}

daten.forEach(function (p, i) {
  var wo = 'Paket ' + i + ' (' + (p && p.id) + ')';
  if (!p || typeof p !== 'object') { F(wo + ' ist kein Objekt'); return; }
  ['id', 'name', 'stamm', 'herkunft', 'fuer', 'beschreibung', 'farben', 'schrift', 'vorlagen', 'stil'].forEach(function (k) { if (p[k] == null || p[k] === '') F(wo + ': Feld «' + k + '» fehlt'); });
  if (!/^[a-z0-9-]+$/.test(p.id || '')) F(wo + ': id nur [a-z0-9-]');
  if (ids[p.id]) F('doppelte id «' + p.id + '»'); ids[p.id] = 1;
  if (namen[p.name]) F('doppelter Name «' + p.name + '»'); namen[p.name] = 1;
  if (['original', 'aehnlich', 'kontrast'].indexOf(p.herkunft) < 0) F(wo + ': herkunft «' + p.herkunft + '»');
  if (['basix-pro', 'fabe-arbeitsdossier', 'ls101', 'frei'].indexOf(p.stamm) < 0) F(wo + ': stamm «' + p.stamm + '»');
  if ([null, 'anderes Design', 'eigenes Design'].indexOf(p.zusatz) < 0) F(wo + ': zusatz «' + p.zusatz + '»');
  if (['dokument', 'praesentation'].indexOf(p.fuer) < 0) F(wo + ': fuer «' + p.fuer + '»');
  if (p.herkunft !== 'kontrast' && p.zusatz) F(wo + ': zusatz nur bei «kontrast»');
  if (p.stamm === 'frei' && (p.herkunft !== 'kontrast' || p.zusatz !== 'eigenes Design')) F(wo + ': freie Designs sind kontrast / eigenes Design');
  if (p.stamm !== 'frei' && p.zusatz === 'eigenes Design') F(wo + ': «eigenes Design» nur bei stamm frei');
  if (p.herkunft === 'original') { if (!p.quelle) F(wo + ': Original ohne quelle'); }
  else if (p.stamm !== 'frei') {
    if (!Array.isArray(p.abweichung) || p.abweichung.length < 2 || p.abweichung.length > 5) F(wo + ': abweichung braucht 2 bis 5 Stichworte');
  }
  if (typeof p.beschreibung === 'string' && (p.beschreibung.split(/[.!?](\s|$)/).filter(function (s) { return s && s.trim(); }).length > 1)) hinweise.push(wo + ': beschreibung hat mehr als einen Satz');
  var sprache = JSON.stringify([p.name, p.beschreibung, p.abweichung]);
  if (/ß/.test(sprache)) F(wo + ': «ß» in sichtbarem Text');
  if (/ – | — /.test(sprache)) F(wo + ': Gedankenstrich in sichtbarem Text');
  /* Farben */
  ROLLEN.forEach(function (r) { if (!HEX.test((p.farben || {})[r] || '')) F(wo + ': farben.' + r + ' fehlt oder ist nicht #RRGGBB'); });
  farbenPruefen(p, p, p.id, false);
  /* Schriften */
  var sch = [p.schrift, p.schriftTitel].concat(Object.keys(p.vorlagen || {}).map(function (k) { return p.vorlagen[k].schrift; }));
  sch.forEach(function (s) { if (s != null && !schriften[s]) F(wo + ': Schrift «' + s + '» gibt es im Werkzeug nicht'); });
  /* Vorlagen */
  STD.forEach(function (k) {
    var v = (p.vorlagen || {})[k];
    if (!v) { F(wo + ': Standard-Vorlage «' + k + '» fehlt'); return; }
    VFELDER.forEach(function (f) { if (v[f] === undefined) F(wo + ': vorlagen.' + k + '.' + f + ' fehlt'); });
  });
  Object.keys(p.vorlagen || {}).forEach(function (k) {
    var v = p.vorlagen[k];
    if (!/^[a-z0-9-]+$/.test(k)) F(wo + ': Vorlagen-Id «' + k + '»');
    if (!v.name || (!(v.groesse > 0) && !v.basis && v.art !== 'zeichen')) F(wo + ': vorlagen.' + k + ' ohne name oder groesse');
    if (v.ausrichtung && ['links', 'mitte', 'rechts', 'block'].indexOf(v.ausrichtung) < 0) F(wo + ': vorlagen.' + k + '.ausrichtung');
    if (v.versal && ['gross', 'kapitaelchen'].indexOf(v.versal) < 0) F(wo + ': vorlagen.' + k + '.versal');
    if (v.nummer && ['1', '1.1', '1.1.1'].indexOf(v.nummer) < 0) F(wo + ': vorlagen.' + k + '.nummer');
    if (v.ebene != null && !(v.ebene >= 0 && v.ebene <= 3)) F(wo + ': vorlagen.' + k + '.ebene ausserhalb 0 bis 3');
    if (v.zeilenhoehe != null && !(v.zeilenhoehe >= 0.8 && v.zeilenhoehe <= 2.5)) F(wo + ': vorlagen.' + k + '.zeilenhoehe ' + v.zeilenhoehe);
    ['linieUnten', 'linieOben', 'linieLinks'].forEach(function (l) {
      var x = v[l]; if (!x) return;
      if (typeof x.breite !== 'number' || typeof x.abstand !== 'number') F(wo + ': vorlagen.' + k + '.' + l + ' braucht breite und abstand');
      if (x.stil && ['voll', 'gestrichelt'].indexOf(x.stil) < 0) F(wo + ': vorlagen.' + k + '.' + l + '.stil');
    });
  });
  /* Stil */
  var st = p.stil || {};
  if (!st.tabelle) F(wo + ': stil.tabelle fehlt');
  if (!st.liste || !Array.isArray(st.liste.zeichen) || st.liste.zeichen.length !== 4) F(wo + ': stil.liste.zeichen braucht 4 Zeichen');
  if (!st.kaesten || !Object.keys(st.kaesten).length) F(wo + ': stil.kaesten fehlt');
  Object.keys(st.kaesten || {}).forEach(function (k) {
    if (KASTENARTEN.indexOf(k) < 0) F(wo + ': Kastenart «' + k + '» gibt es nicht');
    var x = st.kaesten[k];
    if (x.randStil && ['voll', 'gestrichelt', 'links', 'keiner'].indexOf(x.randStil) < 0) F(wo + ': kaesten.' + k + '.randStil');
  });
  if (p.fuer === 'dokument') {
    if (!st.kopfFuss) F(wo + ': stil.kopfFuss fehlt');
    var r = p.raender || {};
    if (!['o', 'r', 'u', 'l'].every(function (k) { return r[k] >= 5 && r[k] <= 60; })) F(wo + ': raender o/r/u/l fehlen oder ausserhalb 5 bis 60 mm');
  } else {
    if (!p.master || !Array.isArray(p.master.elemente)) F(wo + ': master fehlt');
    if (!st.folie || !st.folie.layouts) F(wo + ': stil.folie fehlt');
    Object.keys((st.folie || {}).layouts || {}).forEach(function (k) { if (!LAYOUTS[k]) F(wo + ': Layout «' + k + '» gibt es nicht'); });
    Object.keys(p.layouts || {}).forEach(function (k) { if (!LAYOUTS[k]) F(wo + ': layouts «' + k + '» gibt es nicht'); });
    /* Nachtrag «Vorlage je Layout»: vorlagen nennt vorhandene Formatvorlagen, platzhalter haben Ids [a-z0-9-] und x/y/b/h */
    Object.keys((st.folie || {}).layouts || {}).forEach(function (k) {
      var l = st.folie.layouts[k] || {};
      Object.keys(l.vorlagen || {}).forEach(function (ph) { if (!/^[a-z0-9-]+$/.test(ph) || !p.vorlagen[l.vorlagen[ph]]) F(wo + ': Layout ' + k + ' vorlagen.' + ph + ' «' + l.vorlagen[ph] + '» gibt es nicht'); });
      Object.keys(l.platzhalter || {}).forEach(function (ph) {
        var r = l.platzhalter[ph];
        if (!/^[a-z0-9-]+$/.test(ph) || ['titel', 'inhalt', 'inhalt2'].indexOf(ph) >= 0) F(wo + ': Layout ' + k + ' platzhalter «' + ph + '»: Id ungültig oder schon eingebaut');
        if (!r || !['x', 'y', 'b', 'h'].every(function (z) { return typeof r[z] === 'number'; }) || !(r.b > 0 && r.h > 0)) F(wo + ': Layout ' + k + ' platzhalter.' + ph + ' ohne x/y/b/h');
      });
    });
    var el = (p.master.elemente || []).slice();
    Object.keys((st.folie || {}).layouts || {}).forEach(function (k) { el = el.concat(st.folie.layouts[k].elemente || []); });
    el.forEach(function (r, j) {
      if (r.typ !== 'form' && r.typ !== 'text') F(wo + ': Element ' + j + ' typ «' + r.typ + '»');
      if (!['x', 'y', 'b', 'h'].every(function (k) { return typeof r[k] === 'number'; })) F(wo + ': Element ' + j + ' ohne x/y/b/h');
      if (r.typ === 'form' && Object.keys(FORMEN).length && !FORMEN[r.form]) F(wo + ': Form «' + r.form + '» gibt es nicht');
    });
  }
  /* Kontrast (Regel E) */
  var bg = p.fuer === 'praesentation' ? ((p.master && p.master.hintergrund) || p.farben.hintergrund) : p.farben.hintergrund;
  ['standard', 'hinweis', 'zitat', 'titel', 'u1', 'u2', 'u3', p.fuer === 'praesentation' ? 'folientitel' : null, p.fuer === 'praesentation' ? 'folientext' : null]
    .forEach(function (k) {
      if (!k || !p.vorlagen[k]) return;
      var v = p.vorlagen[k];
      kontrastRegel(p, 'Vorlage ' + k, v.farbe, v.flaeche || bg);
    });
  if (st.tabelle) kontrastRegel(p, 'Tabellenkopf', st.tabelle.kopfText, st.tabelle.kopf);
  Object.keys(st.kaesten || {}).forEach(function (k) {
    var x = st.kaesten[k]; if (!x.flaeche) return;
    if (x.text) kontrastRegel(p, 'Kasten ' + k + ' Text', x.text, x.flaeche);
    if (x.titel) kontrastRegel(p, 'Kasten ' + k + ' Titel', x.titel, x.flaeche);
  });
  if (st.kopfFuss && st.kopfFuss.seitenzahl && st.kopfFuss.seitenzahl.kasten) kontrastRegel(p, 'Seitenzahl im Kasten', st.kopfFuss.seitenzahl.text, st.kopfFuss.seitenzahl.kasten);
  if (p.fuer === 'praesentation') {
    Object.keys(st.folie.layouts).forEach(function (k) {
      var l = st.folie.layouts[k]; if (!l.hintergrund) return;
      kontrastRegel(p, 'Layout ' + k + ' Titel', l.titelFarbe || p.vorlagen.folientitel.farbe, l.hintergrund);
      if (l.textFarbe) kontrastRegel(p, 'Layout ' + k + ' Text', l.textFarbe, l.hintergrund);
      if (!l.titelFarbe) return;
      var ohne = kontrast(loese(p, p.vorlagen.folientitel.farbe), loese(p, l.hintergrund));
      if (ohne < 4.5) hinweise.push(p.id + ': Layout ' + k + ' braucht titelFarbe (ohne: ' + ohne.toFixed(2) + ':1)');
    });
  }
  /* Zählen */
  var z = zahl[p.stamm] = zahl[p.stamm] || { original: 0, aehnlich: 0, kontrast: 0, anders: 0, eigen: 0, folie: 0, dokument: 0 };
  if (p.herkunft === 'original') z.original++;
  else if (p.herkunft === 'aehnlich') z.aehnlich++;
  else if (p.zusatz === 'anderes Design') z.anders++;
  else if (p.zusatz === 'eigenes Design') z.eigen++;
  else z.kontrast++;
  z[p.fuer === 'praesentation' ? 'folie' : 'dokument']++;
});

['basix-pro', 'fabe-arbeitsdossier', 'ls101'].forEach(function (s) {
  var z = zahl[s] || {};
  if (z.original !== 1) F(s + ': ' + (z.original || 0) + ' Originale statt 1');
  if (!(z.aehnlich >= 4)) F(s + ': nur ' + (z.aehnlich || 0) + ' ähnliche (mindestens 4)');
  if (!(z.kontrast >= 4)) F(s + ': nur ' + (z.kontrast || 0) + ' kontrastierende ohne Zusatz (mindestens 4)');
  if (!(z.anders >= 4)) F(s + ': nur ' + (z.anders || 0) + ' in anderen Designs (mindestens 4)');
});
var fr = zahl.frei || {};
if (!(fr.dokument >= 12)) F('frei: nur ' + (fr.dokument || 0) + ' freie Dokument-Designs (mindestens 12)');
if (!(fr.folie >= 4)) F('frei: nur ' + (fr.folie || 0) + ' freie Folien-Designs (mindestens 4)');
/* D3-Varianten: je Kennzeichnung mindestens zwei mit dunklem Grund */
['aehnlich', 'kontrast', 'anderes Design'].forEach(function (art) {
  var n = daten.filter(function (p) {
    return p.stamm === 'ls101' && p.herkunft !== 'original' && (art === 'aehnlich' ? p.herkunft === 'aehnlich' : art === 'kontrast' ? p.herkunft === 'kontrast' && !p.zusatz : p.zusatz === art);
  }).filter(function (p) { return lum(loese(p, p.master.hintergrund)) < 0.1; }).length;
  if (n < 2) F('ls101 ' + art + ': nur ' + n + ' mit dunklem Grund (mindestens 2)');
});
/* Schriften breit verteilt? */
var nutzung = {};
daten.forEach(function (p) { [p.schrift, p.schriftTitel].forEach(function (s) { if (s) nutzung[s] = (nutzung[s] || 0) + 1; }); });
Object.keys(schriften).forEach(function (s) { if (!nutzung[s]) hinweise.push('Schrift «' + s + '» wird von keinem Paket benutzt'); });

/* ---------- Ausgabe ---------- */
console.log('Vorlagenpakete prüfen: ' + path.relative(P, DATEI) + ' (' + bytes + ' Bytes, ' + daten.length + ' Pakete)');
console.log('Schriften im Werkzeug: ' + Object.keys(schriften).join(', '));
console.log('Schriftnutzung (schrift/schriftTitel): ' + Object.keys(nutzung).sort().map(function (s) { return s + ' ' + nutzung[s]; }).join(', '));
Object.keys(zahl).forEach(function (s) {
  var z = zahl[s];
  console.log('  ' + s + ': Original ' + z.original + ', ähnlich ' + z.aehnlich + ', kontrastierend ' + z.kontrast + ', anderes Design ' + z.anders + ', eigenes Design ' + z.eigen +
    ' (Dokument ' + z.dokument + ', Präsentation ' + z.folie + ')');
});
if (befunde.length) { console.log('\nBefunde in Originalen (erlaubt, nicht korrigiert):'); befunde.forEach(function (b) { console.log('  - ' + b); }); }
if (hinweise.length) { console.log('\nHinweise:'); hinweise.forEach(function (b) { console.log('  - ' + b); }); }
if (fehler.length) { console.log('\nFEHLER (' + fehler.length + '):'); fehler.forEach(function (b) { console.log('  - ' + b); }); process.exit(1); }
console.log('\nAlle Regeln erfüllt.');
