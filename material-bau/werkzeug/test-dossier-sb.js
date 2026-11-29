/* test-dossier-sb.js: Schaubild-Formen (65b): alle Vorlagen x Farbwelten x Anzahlen x Formen x Füllungen, Text, Grenzen, objekte(). Aufruf: node material-bau/werkzeug/test-dossier-sb.js */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path'), P = path.resolve(__dirname, '..', '..');
var ok = 0, fehler = 0;
function pruefe(n, b) { if (b) ok++; else { fehler++; if (fehler < 40) console.log('FEHLER: ' + n); } }
var k = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, parseInt: parseInt, isFinite: isFinite, String: String, document: {} };
k.window = k; vm.createContext(k);
var idz = 0;
k.LW = { neueId: function (p) { return p + '_t' + (++idz); }, rahmenBloecke: function (r) { return r.bloecke || []; }, saeubern: function (h) { return h; }, befehl: function () {},
  objekte: { logik: { gruppieren: function (l, g, s) { s.gruppen = s.gruppen || {}; s.gruppen[g] = { id: g, eltern: null }; l.forEach(function (r) { r.gruppe = g; }); } } } };
vm.runInContext(fs.readFileSync(path.join(P, 'src/js/65b-schaubild-formen.js'), 'utf8'), k);
var S = k.LW.schaubildFormen;
pruefe('17 Vorlagen', S.VORLAGEN.length === 17);
pruefe('6 Farbwelten', S.PALETTEN_REIHE.length === 6 && S.PALETTEN_REIHE.every(function (p) { return /^#[0-9A-F]{6}$/.test(S.PALETTEN[p].dunkel); }));
var kennungen = {}; S.VORLAGEN.forEach(function (v) { pruefe('Kennung eindeutig ' + v.kennung, !kennungen[v.kennung]); kennungen[v.kennung] = 1; });
var zahl = 0;
function lin(c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function rl(h) { var n = parseInt(h.slice(1, 7), 16); return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255); }
function kontrast(a, b) { var x = rl(a), y = rl(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function plain(h) { return String(h).replace(/<[^>]+>/g, '').replace(/&amp;|&lt;|&gt;/g, 'x').trim(); }
S.VORLAGEN.forEach(function (v) {
  var a = v.anzahl, ns = !a ? [undefined] : a.werte ? a.werte : (function () { var l = []; for (var i = a.min; i <= a.max; i++) l.push(i); return l; })();
  S.PALETTEN_REIHE.forEach(function (pal) {
    ['eckig', 'rund', 'pille'].forEach(function (form) {
      ['voll', 'hell', 'rand'].forEach(function (fuell) {
        ns.forEach(function (n) {
          var E, nm = v.id + '/' + pal + '/' + form + '/' + fuell + '/' + n;
          try { E = S.erzeuge(v.id, { pal: pal, n: n, form: form, fuell: fuell }); } catch (e) { pruefe('wirft nicht ' + nm + ' ' + e.message, false); return; }
          zahl++;
          pruefe('Teile da ' + nm, E.teile.length >= 3);
          pruefe('Mass endlich ' + nm, isFinite(E.b) && isFinite(E.h) && E.b > 10 && E.h > 10);
          pruefe('Breite <= 170,5 ' + nm, E.b <= 170.5);
          var txt = E.teile.filter(function (r) { return r.typ === 'text'; });
          pruefe('mindestens ein Text ' + nm, txt.length >= 1);
          var ids = {};
          E.teile.forEach(function (r) {
            pruefe('Zahlen ' + nm + ' ' + r.name, [r.x, r.y, r.b, r.h].every(function (q) { return isFinite(q); }) && r.b > 0 && r.h > 0);
            pruefe('Id eindeutig ' + nm, !ids[r.id]); ids[r.id] = 1;
            /* Grenzen: das ungedrehte Rechteck liegt im Mass (Toleranz 0,5 mm); gedrehte nur im erweiterten Mass */
            if (!r.drehung) pruefe('innerhalb ' + nm + ' ' + r.name + ' ' + [r.x, r.y, r.b, r.h].join(','), r.x >= -0.5 && r.y >= -0.5 && r.x + r.b <= E.b + 0.5 && r.y + r.h <= E.h + 0.5);
            else { var mx = r.x + r.b / 2, my = r.y + r.h / 2; pruefe('Mitte innerhalb ' + nm + ' ' + r.name, mx >= -0.5 && mx <= E.b + 0.5 && my >= -0.5 && my <= E.h + 0.5); }
            if (r.typ === 'text') {
              pruefe('Textrahmen hat Absatz ' + nm, r.bloecke.length > 0);
              if (r.stil && r.stil.fuellung) r.bloecke.forEach(function (bl) { var m = /color:(#[0-9A-Fa-f]{6})/.exec(bl.html); if (m && plain(bl.html)) pruefe('Kontrast >= 3 ' + nm + ' ' + r.name + ' ' + m[1] + ' auf ' + r.stil.fuellung, kontrast(m[1], r.stil.fuellung) >= 3); });
              r.bloecke.forEach(function (bl) { pruefe('Absatz hat Text ' + nm + ' ' + r.name, (plain(bl.html).length > 0 || /^Stufe /.test(r.name)) && /Century Gothic/.test(bl.html)); });
            } else pruefe('Form bekannt ' + nm, typeof r.form === 'string' && r.form.length > 0);
          });
        });
      });
    });
  });
  /* Teile haben Text: Anteil der Textrahmen mit Inhalt */
});
/* objekte(): ohne Einhängen, mit Einhängen, Ort */
var doc = { format: { b: 210, h: 297 }, raender: { l: 20, r: 20, o: 20, u: 20 }, seiten: [{ id: 's1', rahmen: [] }] };
var t = S.objekte({ art: 'prozess', pal: 'kuehl', n: 4, form: 'pille', fuellung: 'hell' }, { seite: doc.seiten[0], x: 30, y: 50 }, doc);
pruefe('objekte gibt Array', Array.isArray(t) && t.length > 3 && t.gruppe);
pruefe('objekte hängt ein', doc.seiten[0].rahmen.length === t.length && t.every(function (r) { return r.gruppe === t.gruppe; }));
pruefe('objekte beachtet x/y', Math.min.apply(null, t.map(function (r) { return r.x; })) >= 29.5 && Math.min.apply(null, t.map(function (r) { return r.y; })) >= 49.5);
var t2 = S.objekte({ art: 'mindmap' }, { seite: 's1', einhaengen: false }, doc);
pruefe('objekte ohne Einhängen', doc.seiten[0].rahmen.length === t.length && t2.length > 3 && t2.every(function (r) { return r.gruppe === t2.gruppe; }));
var kl = { format: { b: 100, h: 100 }, seiten: [{ id: 'k', rahmen: [] }] };
var t3 = S.objekte({ art: 'schrittliste', n: 9 }, { seite: kl.seiten[0], einhaengen: false }, kl);
pruefe('kleine Seite: verkleinert', t3.b <= 100 && t3.h <= 100);
console.log(zahl + ' Kombinationen, ' + ok + ' OK, ' + fehler + ' Fehler'); process.exit(fehler ? 1 : 0);
