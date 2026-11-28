/* Test der Formen-Geometrie (Runde 2, Paket formen).
   Aufruf: node formen_test.js [--svg Pfad] [--textsvg Pfad]
   Lädt P/src/js/62-formen.js mit einer kleinen LW-Attrappe, ruft pfad() für jede Form bei 3 Grössen und 2 Linienbreiten auf und prüft:
   Pfaddaten (nur Zahlen), Koordinaten (auch Bogen und Kurven abgetastet) innerhalb 0..b / 0..h, Textfeld innerhalb der Form.
   Vergleicht die 21 alten Formen mit src-runde1/js/62-formen.js (Pfaddaten, Textfeld) und schreibt die Übersicht als SVG. */
var fs = require('fs'), path = require('path'), vm = require('vm');
var P = path.resolve(__dirname, '..', '..');

var LWLETZT;
function lade(datei) {
  var LW = { ui: { el: function () { return {}; }, toast: function () {} }, objekte: { kontext: function () {} }, rahmentyp: function () {}, befehl: function () {}, an: function (n, f) { (LW._an = LW._an || {})[n] = f; }, funktionEcht: function () {}, FARBROLLEN: [] };
  var win = { LW: LW };
  var ctx = vm.createContext({ window: win, document: undefined, Math: Math, JSON: JSON, console: console, Path2D: function () {} });
  vm.runInContext(fs.readFileSync(datei, 'utf8'), ctx, { filename: datei });
  LWLETZT = LW;
  return LW.formen;
}
var F = lade(path.join(P, 'src/js/62-formen.js')), LWNEU = LWLETZT;
var ALT = lade(path.join(P, 'src-runde1/js/62-formen.js'));

/* ---- Pfad zerlegen ---- */
function zahlen(d) { return (d.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/gi) || []).map(Number); }
function sauber(d) { return typeof d === 'string' && /^[MLCAZ0-9eE.\s-]+$/.test(d) && !/NaN|Infinity|undefined/.test(d); }
function bogen(x0, y0, rx, ry, gross, dreh, x1, y1) {   // SVG-Bogen (ohne Drehung) in Punkte
  var pts = [], dx2 = (x0 - x1) / 2, dy2 = (y0 - y1) / 2;
  rx = Math.abs(rx); ry = Math.abs(ry);
  if (rx === 0 || ry === 0) return [[x1, y1]];
  var l = dx2 * dx2 / (rx * rx) + dy2 * dy2 / (ry * ry); if (l > 1) { var s = Math.sqrt(l); rx *= s; ry *= s; }
  var num = rx * rx * ry * ry - rx * rx * dy2 * dy2 - ry * ry * dx2 * dx2, den = rx * rx * dy2 * dy2 + ry * ry * dx2 * dx2;
  var f = Math.sqrt(Math.max(0, num / den)); if (gross === dreh) f = -f;
  var cxs = f * rx * dy2 / ry, cys = -f * ry * dx2 / rx, cx = cxs + (x0 + x1) / 2, cy = cys + (y0 + y1) / 2;
  var a0 = Math.atan2((y0 - cy) / ry, (x0 - cx) / rx), a1 = Math.atan2((y1 - cy) / ry, (x1 - cx) / rx), da = a1 - a0;
  if (dreh && da < 0) da += 2 * Math.PI; if (!dreh && da > 0) da -= 2 * Math.PI;
  for (var i = 1; i <= 48; i++) { var a = a0 + da * i / 48; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
  return pts;
}
function kurve(p0, p1, p2, p3) { var pts = []; for (var i = 1; i <= 32; i++) { var t = i / 32, u = 1 - t; pts.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return pts; }
/* -> Liste von Teilwegen: { pts: [[x,y]…], zu: bool } */
function flach(d) {
  var tok = d.match(/[MLCAZ]|-?\d+(?:\.\d+)?(?:e-?\d+)?/gi), i = 0, subs = [], cur = null, x = 0, y = 0, sx = 0, sy = 0;
  function num() { return parseFloat(tok[i++]); }
  while (i < tok.length) {
    var c = tok[i++];
    if (c === 'M') { x = num(); y = num(); sx = x; sy = y; cur = { pts: [[x, y]], zu: false }; subs.push(cur); }
    else if (c === 'L') { x = num(); y = num(); cur.pts.push([x, y]); }
    else if (c === 'C') { var a = [num(), num()], b = [num(), num()], e = [num(), num()]; kurve([x, y], a, b, e).forEach(function (q) { cur.pts.push(q); }); x = e[0]; y = e[1]; }
    else if (c === 'A') { var rx = num(), ry = num(); num(); var g = num(), s = num(), ex = num(), ey = num(); bogen(x, y, rx, ry, g, s, ex, ey).forEach(function (q) { cur.pts.push(q); }); x = ex; y = ey; }
    else if (c === 'Z') { cur.zu = true; x = sx; y = sy; }
    else throw new Error('Befehl ' + c);
  }
  return subs;
}
function imWeg(subs, px, py, evenodd) {
  var wn = 0, kreuz = 0;
  subs.forEach(function (sp) {
    var p = sp.pts, n = p.length;
    for (var i = 0; i < n; i++) {
      var a = p[i], b = p[(i + 1) % n];
      if ((a[1] <= py) !== (b[1] <= py)) { var xs = a[0] + (py - a[1]) / (b[1] - a[1]) * (b[0] - a[0]); if (xs > px) { kreuz++; wn += b[1] > a[1] ? 1 : -1; } }
    }
  });
  return evenodd ? (kreuz % 2 === 1) : wn !== 0;
}
function randAbstand(subs, px, py) {
  var m = 1e9;
  subs.forEach(function (sp) { var p = sp.pts, n = p.length; for (var i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l)) : 0, qx = a[0] + t * dx, qy = a[1] + t * dy; m = Math.min(m, Math.sqrt((px - qx) * (px - qx) + (py - qy) * (py - qy))); } });
  return m;
}

var GROESSEN = [[50, 32], [20, 60], [120, 20]], BREITEN = [1, 6];
var TOL = 0.03, TTOL = 0.35;
var fehler = [], hinweise = [], anzahl = 0, textPruefungen = 0;
function meld(liste, id, b, h, lw, was) { var k = id + ': ' + was.replace(/ bei Punkt .*/, '').replace(/ \(.*\)/, ''), e; for (var i = 0; i < liste.length; i++) if (liste[i].k === k) { liste[i].n++; liste[i].gr[b + 'x' + h] = 1; return; } e = { k: k, n: 1, gr: {} }; e.gr[b + 'x' + h] = 1; liste.push(e); }

F.FORMEN.forEach(function (f) {
  var alt = ALT.def(f.id) ? true : false;
  GROESSEN.forEach(function (gr) {
    BREITEN.forEach(function (lw) {
      var b = gr[0], h = gr[1], g;
      try { g = F.pfad(f.id, b, h, lw); } catch (e) { meld(fehler, f.id, b, h, lw, 'Ausnahme ' + e.message); return; }
      anzahl++;
      if (!g || !g.teile || !g.teile.length) { meld(fehler, f.id, b, h, lw, 'keine Teile'); return; }
      var subsForm = [], evenodd = false, hatForm = false;
      g.teile.forEach(function (t) {
        if (!sauber(t.d)) { meld(fehler, f.id, b, h, lw, 'Pfad nicht sauber: ' + String(t.d).slice(0, 60)); return; }
        if (['form', 'linie', 'spitze', 'detail'].indexOf(t.art) < 0) meld(fehler, f.id, b, h, lw, 'unbekannte Art ' + t.art);
        zahlen(t.d).forEach(function (z) { if (!isFinite(z)) meld(fehler, f.id, b, h, lw, 'keine Zahl'); });
        var subs = flach(t.d);
        subs.forEach(function (sp) { sp.pts.forEach(function (q) {
          if (q[0] < -TOL || q[0] > b + TOL || q[1] < -TOL || q[1] > h + TOL) { if (!alt) meld(fehler, f.id, b, h, lw, 'ausserhalb (' + q[0].toFixed(2) + ' | ' + q[1].toFixed(2) + ')'); else meld(hinweise, f.id, b, h, lw, 'alte Form ausserhalb (' + q[0].toFixed(2) + ' | ' + q[1].toFixed(2) + ')'); }
        }); });
        if (t.art === 'form') { hatForm = true; subsForm = subsForm.concat(subs); if (t.regel === 'evenodd') evenodd = true; }
      });
      if (g.text) {
        var T = g.text;
        if (!(T.b > 0 && T.h > 0) || !isFinite(T.x + T.y + T.b + T.h)) { meld(fehler, f.id, b, h, lw, 'Textfeld ungültig'); return; }
        if (T.x < -TOL || T.y < -TOL || T.x + T.b > b + TOL || T.y + T.h > h + TOL) meld(alt ? hinweise : fehler, f.id, b, h, lw, 'Textfeld ausserhalb der Fläche');
        if (hatForm) {
          var aussen = subsForm, ohneLoch = false;   // Formen mit Loch (Ring, Rahmen, Zahnrad): der Text darf im Loch stehen, geprüft wird gegen den Aussenumriss
          g.teile.forEach(function (t) { if (t.art === 'form' && t.regel === 'evenodd') ohneLoch = true; });
          if (ohneLoch) { aussen = [subsForm[0]]; evenodd = false; }
          var pk = [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0], [0.5, 1], [0, 0.5], [1, 0.5], [0.5, 0.5]];
          pk.forEach(function (q) {
            var px = T.x + q[0] * T.b, py = T.y + q[1] * T.h; textPruefungen++;
            if (!imWeg(aussen, px, py, evenodd) && randAbstand(aussen, px, py) > TTOL) meld(alt ? hinweise : fehler, f.id, b, h, lw, 'Textfeld ausserhalb der Form bei Punkt ' + q);
          });
        }
      } else if (!(F.istLinie(f.id)) && ['blitz', 'pfeil-oben-rechts', 'pfeil-oben-links', 'pfeil-unten-rechts', 'pfeil-unten-links', 'pfeil-knick-rechts-oben', 'pfeil-knick-rechts-unten', 'wendepfeil', 'kreispfeil', 'vierfachpfeil', 'mal', 'haken', 'fragezeichen', 'datenbank'].indexOf(f.id) < 0 && !alt) {
        meld(hinweise, f.id, b, h, lw, 'kein Textfeld (nicht vorgesehen?)');
      }
    });
  });
});

/* ---- Vergleich mit Runde 1 ---- */
var gleichFehler = 0, verglichen = 0, nAlt = ALT.FORMEN.length;
ALT.FORMEN.forEach(function (f) {
  var neu = F.def(f.id);
  if (!neu || neu.name !== f.name || neu.b !== f.b || neu.h !== f.h) { fehler.push({ k: 'alte Form ' + f.id + ': Name oder Grösse geändert', n: 1, gr: {} }); gleichFehler++; return; }
  [[50, 32], [20, 60], [120, 20], [10, 10], [33.3, 47.7], [200, 5]].forEach(function (gr) { [0, 0.25, 1, 2.5, 6, 30].forEach(function (lw) {
    verglichen++;
    if (JSON.stringify(F.pfad(f.id, gr[0], gr[1], lw)) !== JSON.stringify(ALT.pfad(f.id, gr[0], gr[1], lw))) { fehler.push({ k: 'alte Form ' + f.id + ' ' + gr + ' lw' + lw + ': Pfaddaten verschieden', n: 1, gr: {} }); gleichFehler++; }
  }); });
});
/* Namen eindeutig, ids eindeutig */
var ids = {}, namen = {};
F.FORMEN.concat(F.VERWEISE).forEach(function (f) { if (ids[f.id]) fehler.push({ k: 'doppelte id ' + f.id, n: 1, gr: {} }); ids[f.id] = 1; if (namen[f.name]) fehler.push({ k: 'doppelter Name ' + f.name, n: 1, gr: {} }); namen[f.name] = 1; });
F.FORMEN.forEach(function (f) { if (F.GRUPPEN.indexOf(f.gruppe) < 0) fehler.push({ k: 'Gruppe fehlt: ' + f.gruppe, n: 1, gr: {} }); });
F.VERWEISE.forEach(function (v) { if (!F.def(v.ziel)) fehler.push({ k: 'Verweis ohne Ziel: ' + v.id, n: 1, gr: {} }); });

/* ---- Suche und Anbieter ---- */
function pruefe(was, ok) { if (!ok) fehler.push({ k: was, n: 1, gr: {} }); }
pruefe('Suche «fünfeck» findet Fünfeck', F.suche('fünfeck').some(function (e) { return e.id === 'fuenfeck'; }));
pruefe('Suche «fuenfeck» findet Fünfeck-Pfeil', F.suche('fuenfeck').some(function (e) { return e.id === 'fuenfeck-pfeil'; }));
pruefe('Suche «klammer» findet alle 8 Klammern', F.suche('klammer').filter(function (e) { return e.id.indexOf('klammer-') === 0; }).length === 8);
pruefe('Suche «entscheidung» findet Raute-Verweis', F.suche('entscheidung').some(function (e) { return e.form === 'raute'; }));
pruefe('Suche «xyzxyz» leer', F.suche('xyzxyz').length === 0);
var angemeldet = null;
LWNEU.material = { anbieter: function (r, d) { angemeldet = { r: r, d: d }; } };
LWNEU._an.start();
pruefe('Anbieter angemeldet als formen', angemeldet && angemeldet.r === 'formen');
if (angemeldet) {
  var li = angemeldet.d.liste(), idl = {};
  li.forEach(function (e) { if (idl[e.id]) pruefe('Anbieter: doppelte id ' + e.id, false); idl[e.id] = 1; if (!e.name || !e.gruppe || typeof e.woerter !== 'string') pruefe('Anbieter: Feld fehlt bei ' + e.id, false); });
  pruefe('Anbieter liefert ' + (F.FORMEN.length + F.VERWEISE.length) + ' Einträge', li.length === F.FORMEN.length + F.VERWEISE.length);
  pruefe('haeufig hat 10 gültige ids', angemeldet.d.haeufig.length === 10 && angemeldet.d.haeufig.every(function (i) { return idl[i]; }));
  pruefe('Anbieter hat vorschau und einfuegen', typeof angemeldet.d.vorschau === 'function' && typeof angemeldet.d.einfuegen === 'function');
  console.log('Anbieter: ' + li.length + ' Einträge, haeufig: ' + angemeldet.d.haeufig.join(', '));
}

/* ---- Übersicht ---- */
function uebersicht(mitText) {
  var alle = F.FORMEN.map(function (f) { return { id: f.id, name: f.name, gruppe: f.gruppe, b: f.b, h: f.h }; });
  var sp = 7, zw = 190, zh = 150, kopf = 34, y = 20, svg = [], gruppen = F.GRUPPEN;
  svg.push('<g font-family="Helvetica, Arial, sans-serif">');
  gruppen.forEach(function (gr) {
    var liste = alle.filter(function (f) { return f.gruppe === gr; });
    svg.push('<text x="14" y="' + (y + 18) + '" font-size="18" font-weight="700" fill="#3D1F12">' + gr + ' (' + liste.length + ')</text>');
    y += kopf;
    liste.forEach(function (f, i) {
      var cx = (i % sp) * zw + 14, cy = y + Math.floor(i / sp) * zh;
      var sc = Math.min(120 / f.b, 84 / f.h), bw = f.b * sc, hw = f.h * sc, ox = cx + (zw - 20 - bw) / 2, oy = cy + 6 + (84 - hw) / 2;
      var lw = F.istLinie(f.id) ? 2.5 : 1.2, g = F.pfad(f.id, f.b, f.h, lw), k = bw / f.b;
      svg.push('<rect x="' + cx + '" y="' + cy + '" width="' + (zw - 20) + '" height="' + (zh - 16) + '" rx="8" fill="#FBF6EC" stroke="#E6D3B5"/>');
      svg.push('<g transform="translate(' + ox + ' ' + oy + ') scale(' + k + ')">');
      g.teile.forEach(function (t) {
        var fuell = t.art === 'form' ? '#C9A9A6' : t.art === 'spitze' ? '#5C2028' : 'none';
        svg.push('<path d="' + t.d + '" fill="' + fuell + '"' + (t.regel ? ' fill-rule="' + t.regel + '"' : '') + ' stroke="#5C2028" stroke-width="' + (lw * 25.4 / 72) + '" stroke-linejoin="round"/>');
      });
      if (mitText && g.text) svg.push('<rect x="' + g.text.x + '" y="' + g.text.y + '" width="' + g.text.b + '" height="' + g.text.h + '" fill="none" stroke="#d00" stroke-width="' + (0.3) + '"/>');
      svg.push('</g>');
      svg.push('<text x="' + (cx + (zw - 20) / 2) + '" y="' + (cy + 112) + '" font-size="11.5" text-anchor="middle" fill="#2C100E">' + f.name.replace(/&/g, '&amp;') + '</text>');
      svg.push('<text x="' + (cx + (zw - 20) / 2) + '" y="' + (cy + 126) + '" font-size="9.5" text-anchor="middle" fill="#8a7a6a">' + f.id + '</text>');
    });
    y += Math.ceil(liste.length / sp) * zh + 12;
  });
  svg.push('</g>');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (sp * zw + 28) + '" height="' + (y + 10) + '" viewBox="0 0 ' + (sp * zw + 28) + ' ' + (y + 10) + '"><rect width="100%" height="100%" fill="#fff"/>' + svg.join('') + '</svg>';
}
var a = process.argv, iS = a.indexOf('--svg'), iT = a.indexOf('--textsvg');
if (iS > 0) fs.writeFileSync(a[iS + 1], uebersicht(false));
if (iT > 0) fs.writeFileSync(a[iT + 1], uebersicht(true));

var neue = F.FORMEN.length - ALT.FORMEN.length;
console.log('Formen: ' + F.FORMEN.length + ' (davon neu ' + neue + '), Verweise in Ablauf: ' + F.VERWEISE.length + ', Gruppen: ' + F.GRUPPEN.length);
console.log('pfad()-Aufrufe: ' + anzahl + ', Textpunkte geprüft: ' + textPruefungen + ', Vergleich alte Formen: ' + verglichen + ' Aufrufe, Abweichungen ' + gleichFehler);
function zeige(l) { return l.k !== undefined ? l.k + ' (' + l.n + ' Aufrufe, Grössen: ' + Object.keys(l.gr).join(', ') + ')' : l; }
hinweise.forEach(function (h) { console.log('HINWEIS ' + zeige(h)); });
fehler.forEach(function (e) { console.log('FEHLER ' + zeige(e)); });
console.log(fehler.length ? 'ERGEBNIS: ' + fehler.length + ' Fehler' : 'ERGEBNIS: alle Prüfungen bestanden');
process.exit(fehler.length ? 1 : 0);
