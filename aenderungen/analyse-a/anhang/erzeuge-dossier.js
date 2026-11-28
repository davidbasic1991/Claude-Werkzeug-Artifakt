// Erzeugt ein HTML-Dossier mit N Seiten (section.page) zum Belasten. Aufruf: node erzeuge-dossier.js N ausgabe.html
const fs = require('fs');
const N = +process.argv[2] || 160, out = process.argv[3] || 'dossier-160.html';
const woerter = 'Lernende beschreiben untersuchen vergleichen begründen Wasser Energie Klima Zelle Gleichung Bruch Karte Quelle Zeitstrahl Gesellschaft Experiment Beobachtung Hypothese Ergebnis Diskussion'.split(' ');
let z = 1; function w() { z = (z * 1103515245 + 12345) % 2147483648; return woerter[z % woerter.length]; }
function satz(n) { let s = []; for (let i = 0; i < n; i++) s.push(w()); s[0] = s[0][0].toUpperCase() + s[0].slice(1); return s.join(' ') + '.'; }
function absatz() { let t = []; for (let i = 0; i < 7; i++) t.push(satz(10 + (i % 6))); return '<p>' + t.join(' ') + '</p>'; }
const svg = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="400" height="200" fill="#DCD0C2"/><circle cx="200" cy="100" r="80" fill="#976B3F"/></svg>').toString('base64');
let h = '<!doctype html><html lang="de-CH"><head><meta charset="utf-8"><title>Belastungsprobe ' + N + ' Seiten</title><style>section.page{width:210mm;min-height:297mm;padding:20mm;box-sizing:border-box;page-break-after:always}h1{font-size:24pt}h2{font-size:16pt}</style></head><body>';
for (let s = 1; s <= N; s++) {
  h += '<section class="page" id="s' + s + '">';
  if (s % 10 === 1) h += '<h1>Kapitel ' + (Math.floor(s / 10) + 1) + ': ' + satz(3) + '</h1>';
  h += '<h2>Seite ' + s + ': ' + satz(4) + '</h2>' + absatz() + absatz();
  h += '<ul><li>' + satz(6) + '</li><li>' + satz(5) + '</li><li>' + satz(7) + '</li></ul>';
  if (s % 5 === 0) h += '<table><tr><th>Begriff</th><th>Erklärung</th></tr><tr><td>' + w() + '</td><td>' + satz(8) + '</td></tr><tr><td>' + w() + '</td><td>' + satz(8) + '</td></tr></table>';
  if (s % 10 === 0) h += '<p><img src="' + svg + '" alt="Abbildung ' + s + '"></p>';
  h += absatz() + '<p>Aufgabe ' + s + ': ' + satz(9) + '</p></section>';
}
h += '</body></html>';
fs.writeFileSync(out, h); console.log(out, (h.length / 1024).toFixed(0) + ' KB');
