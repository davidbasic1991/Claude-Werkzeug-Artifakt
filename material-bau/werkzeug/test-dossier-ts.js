/* Test Titel- und Trennseiten (ts): Datenvollständigkeit, ohne Browser */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
global.window = { LW: { ui: { el() { return {}; } } } };
global.window.LW.neuerBlock = (v, h) => ({ typ: 'absatz', vorlage: v, html: h });
eval(fs.readFileSync(path.join(root, 'src/js/69b-dossier-seiten.js'), 'utf8'));
const DS = window.LW.dossierSeiten; let n = 0;
function ok(c, m) { if (!c) { console.error('FEHLER: ' + m); process.exit(1); } n++; }
const l = DS.vorlagen();
const T = l.filter(v => v.gruppe === 'Titelseiten'), K = l.filter(v => v.gruppe === 'Trennseiten');
ok(T.length >= 12, 'Titelseiten >= 12 (7 Muster + 5): ' + T.length);
ok(K.length >= 10, 'Trennseiten >= 10 (6 Muster + 4): ' + K.length);
['A3-01·A', 'A3-01·B', 'A3-01·C', 'A3-02·C', 'A2-V4', 'A2-V5', 'A2-V6', 'B2-05·A', 'B2-05·B', 'A1-02·C', 'A3-V4', 'A3-V5', 'A3-V6']
  .forEach(m => ok(l.some(v => v.muster === m), 'Muster ' + m));
l.forEach(v => {
  const sp = DS.spez(v.id); ok(sp && sp.teile.length > 3, v.id + ' hat Teile');
  sp.teile.forEach(t => { if (t.k !== 'h') ok(t.b > 0 && t.h > 0 && t.x >= -0.01 && t.x + t.b <= sp.W + 0.01 && t.y + t.h <= sp.H + 0.01, v.id + ' Mass im Blatt'); });
  DS.verwendeteStile(sp).forEach(s => ok(DS.stil(s) && DS.stil(s).schrift === 'Century Gothic', v.id + ' Stil ' + s));
  ok(sp.teile.every(t => t.k !== 'b' || !t.o.fuell), v.id + ' Bild ohne Stil');
});
console.log(n + ' Prüfungen bestanden');
