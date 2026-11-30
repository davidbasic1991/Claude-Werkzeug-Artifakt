/* Test: Klickpunkt -> Bildpunkt und Ausschnitt -> Rahmen (59c-zauberstab-bild.js, reine Rechnung). Aufruf: node test-zauberstab-bild-abbildung.js */
'use strict';
var path = require('path');
global.window = { LW: {} };
var L = require(path.join(__dirname, '..', '..', 'src', 'js', '59c-zauberstab-bild.js'));
var ok = 0, schlecht = 0;
function pruefe(name, bed) { if (bed) ok++; else { schlecht++; console.log('FEHLER: ' + name); } }
function nah(a, b, t) { return Math.abs(a - b) <= (t || 1e-6); }
function gleichPx(p, x, y) { return !!p && p.x === x && p.y === y; }

var BPX = 400, HPX = 200;   // Bild 2:1

/* strecken (Fill): Rahmen 100 x 100 mm bei (10,20) */
var r = { x: 10, y: 20, b: 100, h: 100, drehung: 0 };
pruefe('fill links oben', gleichPx(L.punktZuPixel(r, BPX, HPX, 10.01, 20.01), 0, 0));
pruefe('fill Mitte', gleichPx(L.punktZuPixel(r, BPX, HPX, 60, 70), 200, 100));
pruefe('fill rechts unten', gleichPx(L.punktZuPixel(r, BPX, HPX, 109.99, 119.99), 399, 199));
pruefe('fill ausserhalb', L.punktZuPixel(r, BPX, HPX, 9, 70) === null && L.punktZuPixel(r, BPX, HPX, 60, 121) === null);

/* contain: Bild 2:1 im Quadrat 100: Bild 100 x 50, oben/unten je 25 Rand */
r = { x: 0, y: 0, b: 100, h: 100, einpassen: 'einpassen' };
pruefe('contain Rand oben = null', L.punktZuPixel(r, BPX, HPX, 50, 10) === null);
pruefe('contain Rand unten = null', L.punktZuPixel(r, BPX, HPX, 50, 90) === null);
pruefe('contain Mitte', gleichPx(L.punktZuPixel(r, BPX, HPX, 50, 50), 200, 100));
pruefe('contain oberer Bildrand', gleichPx(L.punktZuPixel(r, BPX, HPX, 0.01, 25.01), 0, 0));
var f = L.bildRechteck(r, BPX, HPX);
pruefe('contain Rechteck', nah(f.x, 0) && nah(f.y, 25) && nah(f.b, 100) && nah(f.h, 50));

/* cover: Bild 2:1 im Quadrat 100: Bild 200 x 100, bildlage x steuert */
r = { x: 0, y: 0, b: 100, h: 100, einpassen: 'fuellen', bildlage: { x: 0, y: 0.5 } };
f = L.bildRechteck(r, BPX, HPX);
pruefe('cover x=0 Rechteck', nah(f.x, 0) && nah(f.y, 0) && nah(f.b, 200) && nah(f.h, 100));
pruefe('cover x=0 links', gleichPx(L.punktZuPixel(r, BPX, HPX, 0.01, 50), 0, 100));
pruefe('cover x=0 rechts im Rahmen', gleichPx(L.punktZuPixel(r, BPX, HPX, 99.99, 50), 199, 100));
r.bildlage = { x: 1, y: 0.5 };
f = L.bildRechteck(r, BPX, HPX);
pruefe('cover x=1 Rechteck', nah(f.x, -100) && nah(f.b, 200));
pruefe('cover x=1 links', gleichPx(L.punktZuPixel(r, BPX, HPX, 0.01, 50), 200, 100));
pruefe('cover x=1 rechts', gleichPx(L.punktZuPixel(r, BPX, HPX, 99.99, 50), 399, 100));
r.bildlage = { x: 0.5, y: 0.5 };
pruefe('cover Mitte', gleichPx(L.punktZuPixel(r, BPX, HPX, 50, 50), 200, 100));
pruefe('cover ohne bildlage = Mitte', nah(L.bildRechteck({ b: 100, h: 100, einpassen: 'fuellen' }, BPX, HPX).x, -50));

/* Drehung: Vorwärts (Bildpunkt -> Seite) und zurück muss den Bildpunkt treffen */
function vorwaerts(rr, px, py) {   // Mitte des Bildpunkts auf der Seite (mm)
  var fr = L.bildRechteck(rr, BPX, HPX);
  return L.ausRahmen(rr, fr.x + (px + 0.5) / BPX * fr.b, fr.y + (py + 0.5) / HPX * fr.h);
}
[90, 30, -45, 180, 270].forEach(function (d) {
  [undefined, 'einpassen', 'fuellen'].forEach(function (m) {
    var rr = { x: 40, y: 15, b: 120, h: 60, drehung: d, einpassen: m, bildlage: { x: 0.3, y: 0.7 } };
    var fr = L.bildRechteck(rr, BPX, HPX), n = 0;
    [[10, 10], [200, 100], [390, 190]].forEach(function (pp) {
      /* nur Bildpunkte, deren Mitte im Rahmen liegt (cover schneidet ab) */
      var cx = fr.x + (pp[0] + 0.5) / BPX * fr.b, cy = fr.y + (pp[1] + 0.5) / HPX * fr.h;
      if (cx < 0 || cy < 0 || cx >= rr.b || cy >= rr.h) return;
      var w = vorwaerts(rr, pp[0], pp[1]);
      pruefe('Drehung ' + d + ' ' + m + ' Bildpunkt ' + pp, gleichPx(L.punktZuPixel(rr, BPX, HPX, w.x, w.y), pp[0], pp[1]));
      n++;
    });
    pruefe('Drehung ' + d + ' ' + m + ' hat Proben', n > 0);
  });
});
/* konkret: 90 Grad im Uhrzeigersinn, Rahmen 100 x 100 bei (0,0), strecken: Bildmitte oben-links-Viertel */
r = { x: 0, y: 0, b: 100, h: 100, drehung: 90 };
/* Bild-oben-links (lokal 0,0) liegt nach 90 Grad rechts oben der Seite: Seitenpunkt (99.99, 0.01) */
pruefe('90 Grad: Seite rechts oben = Bild links oben', gleichPx(L.punktZuPixel(r, BPX, HPX, 99.99, 0.01), 0, 0));
pruefe('90 Grad: Seite rechts unten = Bild rechts oben', gleichPx(L.punktZuPixel(r, BPX, HPX, 99.99, 99.99), 399, 0));
/* 30 Grad: ein Punkt in der Rahmenmitte bleibt in der Mitte; Eckpunkt ausserhalb des gedrehten Rahmens ist null */
r = { x: 0, y: 0, b: 100, h: 40, drehung: 30 };
pruefe('30 Grad Mitte', gleichPx(L.punktZuPixel(r, BPX, HPX, 50, 20), 200, 100));
pruefe('30 Grad Seitenecke ausserhalb', L.punktZuPixel(r, BPX, HPX, 0, 0) === null);

/* Ausschnitt -> Rahmen: Box der Mitte, Rotation 0 und 90 */
var box = { x: 100, y: 50, breite: 200, hoehe: 100 };
r = { x: 10, y: 20, b: 100, h: 100, drehung: 0 };
var a = L.ausschnittRahmen(r, BPX, HPX, box);
pruefe('Ausschnitt 0 Grad', nah(a.x, 10 + 25) && nah(a.y, 20 + 25) && nah(a.b, 50) && nah(a.h, 50) && a.drehung === 0);
r = { x: 10, y: 20, b: 100, h: 60, drehung: 90, einpassen: 'einpassen' };
a = L.ausschnittRahmen(r, BPX, HPX, box);
var mitte = { x: a.x + a.b / 2, y: a.y + a.h / 2 };
var erwartet = vorwaerts(r, 199.5, 99.5);   // Mitte der Box = Bildmitte
pruefe('Ausschnitt 90 Grad Mitte', nah(mitte.x, erwartet.x, 1e-6) && nah(mitte.y, erwartet.y, 1e-6) && a.drehung === 90);
/* neues Bild (gleiche Drehung) trifft an seiner Mitte wieder die Box-Mitte */
var pm = L.punktZuPixel(r, BPX, HPX, mitte.x, mitte.y);
pruefe('Ausschnitt 90 Grad trifft Box-Mitte', gleichPx(pm, 200, 100));
r = { x: 5, y: 5, b: 80, h: 80, drehung: 30, einpassen: 'fuellen', bildlage: { x: 0.2, y: 0.5 } };
a = L.ausschnittRahmen(r, BPX, HPX, { x: 100, y: 0, breite: 100, hoehe: 200 });
pruefe('Ausschnitt 30 Grad Grösse', nah(a.b, 100 / BPX * L.bildRechteck(r, BPX, HPX).b) && nah(a.h, L.bildRechteck(r, BPX, HPX).h));

/* Hilfen */
pruefe('Modus neu', L.modusVon(false, false) === 'neu');
pruefe('Modus hinzufuegen', L.modusVon(true, false) === 'hinzufuegen');
pruefe('Modus abziehen', L.modusVon(false, true) === 'abziehen');
pruefe('Modus schnittmenge', L.modusVon(true, true) === 'schnittmenge');
pruefe('Zahltext', L.zahlText(1234567) === '1’234’567' && L.zahlText(12) === '12');

console.log('Zauberstab Bild Abbildung: ' + ok + ' bestanden, ' + schlecht + ' fehlgeschlagen');
process.exit(schlecht ? 1 : 0);
