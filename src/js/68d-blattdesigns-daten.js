/* == 68d-blattdesigns-daten.js: Blatt-Designs (Arbeitsblatt-Designs, Etappe 2: 07-vektor, 01-bauhaus, 02-retro). Besitzer: Opus B ==
   Vertrag 3, Fassung 3 (VORLAGEN-REGELN.md): LW.blattDesignDaten = [ paket, … ] (vertrag 3, blatt true, fuer 'dokument').
   Anwenden, Wechsel, Galerie und Miniatur macht Opus A (68b/68e, LW.blattDesign); hier stehen nur die Daten und das CSS der Bausteine.
   Grundlage: vorbilder/arbeitsblatt-designs/ (nur gelesen), aenderungen/arbeitsblatt-designs/PLAN.md und ENTSCHEIDUNGEN.md (E1–E22).
   Masse: Schriftgrössen und Linien in pt, Lagen und Grössen in mm. Vorbild: A4 bei 96 dpi (1 px = 0,2646 mm = 0,75 pt).
   Schmuck (E9 M, E12 b, E18 a, E7 b): Musterobjekte in mm auf A4 hoch, jedes mindestens 5 mm vom Blattrand; anker = Ecke/Kante, an der er
   hängt (rückt bei anderem Format mit, 67b-muster.js); schmuckSeite 'erste' = nur Seite 1, 'folge' = nur die übrigen, fehlt = alle.
   Gegenüber dem Vorbild nach innen verschoben (E12 b): Vektor Dreieck unten links (0 → 5 mm); Bauhaus Eckdreieck (0 → 5 mm) und Fussbalken
   (0 → 5 mm vom unteren und linken Rand); Retro Bänder oben/unten (0 → 5 mm, Breite 210 → 200 mm) und Sonne (3,2 → 8,2 mm von oben).
   LW.blattDesignCss(doc[, W]): CSS für stil.bausteine (Nummer, Marken) und die neuen Felder in stil.kaesten (linieOben, linieUnten, balkenOben,
   spalten); nur wenn doc.blattDesign gesetzt ist (Aufruf durch Opus A in 06-modell.js). == */
(function () {
  'use strict';
  var LW = window.LW;
  var TB = 178;   // Textbreite in mm (210 − 2 × 16)

  /* ---------- Hilfen für die Daten ---------- */
  function v(name, w) { var o = { name: name }; Object.keys(w).forEach(function (k) { o[k] = w[k]; }); return o; }
  function rechteck(id, x, y, b, h, farbe, z) { var r = { id: id, typ: 'form', form: 'rechteck', rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, fuellung: farbe, linie: null, linienbreite: 0, text: '' }; return zusatz(r, z); }
  function form(id, f, x, y, b, h, fuellung, linie, lb, z) { var r = { id: id, typ: 'form', form: f, rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, fuellung: fuellung, linie: linie || null, linienbreite: lb || 0, text: '' }; return zusatz(r, z); }
  function zusatz(r, z) { Object.keys(z || {}).forEach(function (k) { r[k] = z[k]; }); return r; }
  var TAB = '<span data-tab="1">\t</span>';

  /* Zeichnungen (SVG) aus den Vorbildern (vorbilder/arbeitsblatt-designs/blatt/, nur gelesen) bzw. nachgebaut; nur ASCII, Farben fest */
  var SVG = {
    "welleKopf": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"670\" height=\"26\" viewBox=\"0 0 670 26\" preserveAspectRatio=\"none\"><path d=\"M0 14C90 -4 170 26 290 13S500 0 670 12\" fill=\"none\" stroke=\"#1593a3\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M0 18C110 4 190 30 300 18S520 8 670 18\" fill=\"none\" stroke=\"#7a2fb0\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>",
    "welleU1": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"480\" height=\"14\" viewBox=\"0 0 480 14\" preserveAspectRatio=\"none\"><path d=\"M0 7 Q15 1 30 7 Q45 13 60 7 Q75 1 90 7 Q105 13 120 7 Q135 1 150 7 Q165 13 180 7 Q195 1 210 7 Q225 13 240 7 Q255 1 270 7 Q285 13 300 7 Q315 1 330 7 Q345 13 360 7 Q375 1 390 7 Q405 13 420 7 Q435 1 450 7 Q465 13 480 7\" fill=\"none\" stroke=\"#4440b8\" stroke-width=\"2.2\"/></svg>",
    "tropfen": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"44\" height=\"44\" viewBox=\"0 0 44 44\"><path d=\"M22 4.8L32.6 15.4A15 15 0 1 1 11.4 15.4Z\" fill=\"#2346a8\"/></svg>",
    "rosette": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"40\" height=\"40\" viewBox=\"0 0 40 40\"><path d=\"M31.2 16.4Q35.4 16.3 39.0 20.0Q35.4 23.7 31.2 23.6\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M27.6 20.0Q30.7 20.8 32.6 24.1Q29.2 25.6 26.1 24.5\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M31.2 23.6Q34.6 26.1 35.4 31.2Q30.3 32.1 26.9 29.5\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M26.1 24.5Q28.2 27.0 27.8 30.8Q24.1 29.9 22.3 27.2\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M26.9 29.5Q28.3 33.5 25.9 38.1Q21.2 35.8 20.0 31.8\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M22.3 27.2Q22.5 30.5 20.0 33.3Q17.5 30.5 17.7 27.2\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M20.0 31.8Q18.8 35.8 14.1 38.1Q11.7 33.5 13.1 29.5\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M17.7 27.2Q15.9 29.9 12.2 30.8Q11.8 27.0 13.9 24.5\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M13.1 29.5Q9.7 32.1 4.6 31.2Q5.4 26.1 8.8 23.6\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M13.9 24.5Q10.8 25.6 7.4 24.1Q9.3 20.8 12.4 20.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M8.8 23.6Q4.6 23.7 1.0 20.0Q4.6 16.3 8.8 16.4\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M12.4 20.0Q9.3 19.2 7.4 15.9Q10.8 14.4 13.9 15.5\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M8.8 16.4Q5.4 13.9 4.6 8.8Q9.7 7.9 13.1 10.5\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M13.9 15.5Q11.8 13.0 12.2 9.2Q15.9 10.1 17.7 12.8\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M13.1 10.5Q11.7 6.5 14.1 1.9Q18.8 4.2 20.0 8.2\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M17.7 12.8Q17.5 9.5 20.0 6.7Q22.5 9.5 22.3 12.8\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M20.0 8.2Q21.2 4.2 25.9 1.9Q28.3 6.5 26.9 10.5\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M22.3 12.8Q24.1 10.1 27.8 9.2Q28.2 13.0 26.1 15.5\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M26.9 10.5Q30.3 7.9 35.4 8.8Q34.6 13.9 31.2 16.4\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M26.1 15.5Q29.2 14.4 32.6 15.9Q30.7 19.2 27.6 20.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><circle cx=\"20.0\" cy=\"20.0\" r=\"11.8\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\"1\"/><circle cx=\"20.0\" cy=\"20.0\" r=\"7.6\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\"1\"/><circle cx=\"20.0\" cy=\"20.0\" r=\"5.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\"1\" stroke-dasharray=\"1.5 2.5\"/><circle cx=\"20.0\" cy=\"20.0\" r=\"2.7\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\"1\"/></svg>",
    "perlenring": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"44\" height=\"44\" viewBox=\"0 0 44 44\"><circle cx=\"42.0\" cy=\"22.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"41.0\" cy=\"28.2\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"38.2\" cy=\"33.8\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"33.8\" cy=\"38.2\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"28.2\" cy=\"41.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"22.0\" cy=\"42.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"15.8\" cy=\"41.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"10.2\" cy=\"38.2\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"5.8\" cy=\"33.8\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"3.0\" cy=\"28.2\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"2.0\" cy=\"22.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"3.0\" cy=\"15.8\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"5.8\" cy=\"10.2\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"10.2\" cy=\"5.8\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"15.8\" cy=\"3.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"22.0\" cy=\"2.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"28.2\" cy=\"3.0\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"33.8\" cy=\"5.8\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"38.2\" cy=\"10.2\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"41.0\" cy=\"15.8\" r=\"1.35\" fill=\"#9a6c12\"/><circle cx=\"22\" cy=\"22\" r=\"16\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\"1.8\"/><circle cx=\"22\" cy=\"22\" r=\"13\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\".9\"/></svg>",
    "rosetteOL": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"60 60 60 60\"><path d=\"M95.9 52.9Q108.7 52.8 119.0 60.0Q108.7 67.2 95.9 67.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M83.6 60.0Q93.4 61.6 100.5 68.1Q91.5 71.3 81.8 69.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M95.9 67.1Q107.7 72.0 114.5 82.6Q102.2 85.3 90.4 80.3\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M81.8 69.0Q90.2 74.3 94.3 82.9Q84.8 82.4 76.7 76.7\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M90.4 80.3Q99.5 89.3 101.7 101.7Q89.3 99.5 80.3 90.4\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M76.7 76.7Q82.4 84.8 82.9 94.3Q74.3 90.2 69.0 81.8\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M80.3 90.4Q85.3 102.2 82.6 114.5Q72.0 107.7 67.1 95.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M69.0 81.8Q71.3 91.5 68.1 100.5Q61.6 93.4 60.0 83.6\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M67.1 95.9Q67.2 108.7 60.0 119.0Q52.8 108.7 52.9 95.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M60.0 83.6Q58.4 93.4 51.9 100.5Q48.7 91.5 51.0 81.8\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M52.9 95.9Q48.0 107.7 37.4 114.5Q34.7 102.2 39.7 90.4\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M51.0 81.8Q45.7 90.2 37.1 94.3Q37.6 84.8 43.3 76.7\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M39.7 90.4Q30.7 99.5 18.3 101.7Q20.5 89.3 29.6 80.3\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M43.3 76.7Q35.2 82.4 25.7 82.9Q29.8 74.3 38.2 69.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M29.6 80.3Q17.8 85.3 5.5 82.6Q12.3 72.0 24.1 67.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M38.2 69.0Q28.5 71.3 19.5 68.1Q26.6 61.6 36.4 60.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M24.1 67.1Q11.3 67.2 1.0 60.0Q11.3 52.8 24.1 52.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M36.4 60.0Q26.6 58.4 19.5 51.9Q28.5 48.7 38.2 51.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M24.1 52.9Q12.3 48.0 5.5 37.4Q17.8 34.7 29.6 39.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M38.2 51.0Q29.8 45.7 25.7 37.1Q35.2 37.6 43.3 43.3\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M29.6 39.7Q20.5 30.7 18.3 18.3Q30.7 20.5 39.7 29.6\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M43.3 43.3Q37.6 35.2 37.1 25.7Q45.7 29.8 51.0 38.2\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M39.7 29.6Q34.7 17.8 37.4 5.5Q48.0 12.3 52.9 24.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M51.0 38.2Q48.7 28.5 51.9 19.5Q58.4 26.6 60.0 36.4\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M52.9 24.1Q52.8 11.3 60.0 1.0Q67.2 11.3 67.1 24.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M60.0 36.4Q61.6 26.6 68.1 19.5Q71.3 28.5 69.0 38.2\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M67.1 24.1Q72.0 12.3 82.6 5.5Q85.3 17.8 80.3 29.6\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M69.0 38.2Q74.3 29.8 82.9 25.7Q82.4 35.2 76.7 43.3\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M80.3 29.6Q89.3 20.5 101.7 18.3Q99.5 30.7 90.4 39.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M76.7 43.3Q84.8 37.6 94.3 37.1Q90.2 45.7 81.8 51.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M90.4 39.7Q102.2 34.7 114.5 37.4Q107.7 48.0 95.9 52.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M81.8 51.0Q91.5 48.7 100.5 51.9Q93.4 58.4 83.6 60.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"36.6\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\"1\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"23.6\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\"1\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"17.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\"1\" stroke-dasharray=\"1.5 2.5\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"8.3\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\"1\"/></svg>",
    "rosetteOR": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"60\" viewBox=\"0 60 60 60\"><path d=\"M95.9 52.9Q108.7 52.8 119.0 60.0Q108.7 67.2 95.9 67.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M83.6 60.0Q93.4 61.6 100.5 68.1Q91.5 71.3 81.8 69.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M95.9 67.1Q107.7 72.0 114.5 82.6Q102.2 85.3 90.4 80.3\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M81.8 69.0Q90.2 74.3 94.3 82.9Q84.8 82.4 76.7 76.7\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M90.4 80.3Q99.5 89.3 101.7 101.7Q89.3 99.5 80.3 90.4\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M76.7 76.7Q82.4 84.8 82.9 94.3Q74.3 90.2 69.0 81.8\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M80.3 90.4Q85.3 102.2 82.6 114.5Q72.0 107.7 67.1 95.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M69.0 81.8Q71.3 91.5 68.1 100.5Q61.6 93.4 60.0 83.6\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M67.1 95.9Q67.2 108.7 60.0 119.0Q52.8 108.7 52.9 95.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M60.0 83.6Q58.4 93.4 51.9 100.5Q48.7 91.5 51.0 81.8\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M52.9 95.9Q48.0 107.7 37.4 114.5Q34.7 102.2 39.7 90.4\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M51.0 81.8Q45.7 90.2 37.1 94.3Q37.6 84.8 43.3 76.7\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M39.7 90.4Q30.7 99.5 18.3 101.7Q20.5 89.3 29.6 80.3\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M43.3 76.7Q35.2 82.4 25.7 82.9Q29.8 74.3 38.2 69.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M29.6 80.3Q17.8 85.3 5.5 82.6Q12.3 72.0 24.1 67.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M38.2 69.0Q28.5 71.3 19.5 68.1Q26.6 61.6 36.4 60.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M24.1 67.1Q11.3 67.2 1.0 60.0Q11.3 52.8 24.1 52.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M36.4 60.0Q26.6 58.4 19.5 51.9Q28.5 48.7 38.2 51.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M24.1 52.9Q12.3 48.0 5.5 37.4Q17.8 34.7 29.6 39.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M38.2 51.0Q29.8 45.7 25.7 37.1Q35.2 37.6 43.3 43.3\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M29.6 39.7Q20.5 30.7 18.3 18.3Q30.7 20.5 39.7 29.6\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M43.3 43.3Q37.6 35.2 37.1 25.7Q45.7 29.8 51.0 38.2\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M39.7 29.6Q34.7 17.8 37.4 5.5Q48.0 12.3 52.9 24.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M51.0 38.2Q48.7 28.5 51.9 19.5Q58.4 26.6 60.0 36.4\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M52.9 24.1Q52.8 11.3 60.0 1.0Q67.2 11.3 67.1 24.1\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M60.0 36.4Q61.6 26.6 68.1 19.5Q71.3 28.5 69.0 38.2\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M67.1 24.1Q72.0 12.3 82.6 5.5Q85.3 17.8 80.3 29.6\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M69.0 38.2Q74.3 29.8 82.9 25.7Q82.4 35.2 76.7 43.3\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M80.3 29.6Q89.3 20.5 101.7 18.3Q99.5 30.7 90.4 39.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M76.7 43.3Q84.8 37.6 94.3 37.1Q90.2 45.7 81.8 51.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><path d=\"M90.4 39.7Q102.2 34.7 114.5 37.4Q107.7 48.0 95.9 52.9\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\".9\"/><path d=\"M81.8 51.0Q91.5 48.7 100.5 51.9Q93.4 58.4 83.6 60.0\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\".9\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"36.6\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\"1\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"23.6\" fill=\"none\" stroke=\"#9a6c12\" stroke-width=\"1\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"17.7\" fill=\"none\" stroke=\"#4a237f\" stroke-width=\"1\" stroke-dasharray=\"1.5 2.5\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"8.3\" fill=\"none\" stroke=\"#177f8c\" stroke-width=\"1\"/></svg>",
    "facher": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"31\" viewBox=\"0 0 120 31\"><path d=\"M60 30L2.0 30.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L4.0 22.8\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L9.8 16.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L19.0 10.2\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L31.0 5.8\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L45.0 3.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L60.0 2.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L75.0 3.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L89.0 5.8\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L101.0 10.2\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L110.2 16.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L116.0 22.8\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M60 30L118.0 30.0\" stroke=\"#a77c22\" stroke-width=\"1.1\"/><path d=\"M44 30A16 16 0 0 1 76 30Z\" fill=\"#fff\" stroke=\"#0c4437\" stroke-width=\"1.8\"/><path d=\"M52 30A8 8 0 0 1 68 30Z\" fill=\"#a77c22\"/></svg>",
    "raute": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"44\" height=\"44\" viewBox=\"0 0 44 44\"><path d=\"M22 2L42 22L22 42L2 22Z\" fill=\"#0c4437\"/><path d=\"M22 6.500L37.500 22L22 37.500L6.500 22Z\" fill=\"none\" stroke=\"#e8c877\" stroke-width=\"1.2\"/></svg>",
    "siegel": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"48\" height=\"48\" viewBox=\"0 0 48 48\"><path d=\"M24 24L24.00 0.00A24 24 0 0 1 30.21 0.82Z\" fill=\"#14284b\"/><path d=\"M24 24L30.21 0.82A24 24 0 0 1 36.00 3.22Z\" fill=\"#b8860b\"/><path d=\"M24 24L36.00 3.22A24 24 0 0 1 40.97 7.03Z\" fill=\"#14284b\"/><path d=\"M24 24L40.97 7.03A24 24 0 0 1 44.78 12.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L44.78 12.00A24 24 0 0 1 47.18 17.79Z\" fill=\"#14284b\"/><path d=\"M24 24L47.18 17.79A24 24 0 0 1 48.00 24.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L48.00 24.00A24 24 0 0 1 47.18 30.21Z\" fill=\"#14284b\"/><path d=\"M24 24L47.18 30.21A24 24 0 0 1 44.78 36.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L44.78 36.00A24 24 0 0 1 40.97 40.97Z\" fill=\"#14284b\"/><path d=\"M24 24L40.97 40.97A24 24 0 0 1 36.00 44.78Z\" fill=\"#b8860b\"/><path d=\"M24 24L36.00 44.78A24 24 0 0 1 30.21 47.18Z\" fill=\"#14284b\"/><path d=\"M24 24L30.21 47.18A24 24 0 0 1 24.00 48.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L24.00 48.00A24 24 0 0 1 17.79 47.18Z\" fill=\"#14284b\"/><path d=\"M24 24L17.79 47.18A24 24 0 0 1 12.00 44.78Z\" fill=\"#b8860b\"/><path d=\"M24 24L12.00 44.78A24 24 0 0 1 7.03 40.97Z\" fill=\"#14284b\"/><path d=\"M24 24L7.03 40.97A24 24 0 0 1 3.22 36.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L3.22 36.00A24 24 0 0 1 0.82 30.21Z\" fill=\"#14284b\"/><path d=\"M24 24L0.82 30.21A24 24 0 0 1 0.00 24.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L0.00 24.00A24 24 0 0 1 0.82 17.79Z\" fill=\"#14284b\"/><path d=\"M24 24L0.82 17.79A24 24 0 0 1 3.22 12.00Z\" fill=\"#b8860b\"/><path d=\"M24 24L3.22 12.00A24 24 0 0 1 7.03 7.03Z\" fill=\"#14284b\"/><path d=\"M24 24L7.03 7.03A24 24 0 0 1 12.00 3.22Z\" fill=\"#b8860b\"/><path d=\"M24 24L12.00 3.22A24 24 0 0 1 17.79 0.82Z\" fill=\"#14284b\"/><path d=\"M24 24L17.79 0.82A24 24 0 0 1 24.00 0.00Z\" fill=\"#b8860b\"/><circle cx=\"24\" cy=\"24\" r=\"7.25\" fill=\"#fbf7ec\" stroke=\"#14284b\" stroke-width=\"1.5\"/></svg>"
  };
  function svgDaten(t) { return 'data:image/svg+xml;base64,' + (typeof btoa === 'function' ? btoa(t) : Buffer.from(t).toString('base64')); }
  function bild(id, x, y, b, h, svg, z) { return zusatz({ id: id, typ: 'bild', rolle: 'frei', bloecke: [], x: x, y: y, b: b, h: h, datenUrl: svgDaten(svg), alt: '', dekorativ: true }, z); }
  function rahmenLinie(id, abstand, farbe, lb) { return form(id, 'rechteck', abstand, abstand, 210 - 2 * abstand, 297 - 2 * abstand, null, farbe, lb, { anker: 'ol', vollSeite: true }); }

  /* Retro-Sonne (E11 b: Streifen in einem Halbkreis kann eine Form nicht, darum ein Bild). Vorbild: 60 × 30 px, Streifen 4 px Orange/Senf. */
  function sonneSvg() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="30" viewBox="0 0 60 30"><defs><clipPath id="h"><path d="M0 30A30 30 0 0 1 60 30Z"/></clipPath></defs><g clip-path="url(#h)">';
    for (var y = 0, i = 0; y < 30; y += 4, i++) s += '<rect x="0" y="' + y + '" width="60" height="4" fill="' + (i % 2 ? '#E8A41C' : '#E2622B') + '"/>';
    s += '</g></svg>';
    return 'data:image/svg+xml;base64,' + (typeof btoa === 'function' ? btoa(s) : Buffer.from(s).toString('base64'));
  }

  /* Gemeinsames Musterblatt (E6 c, paket.muster): Kopf, Titel, Einleitung, Infokasten, zwei Aufträge mit Schreiblinien, Selbsteinschätzung.
     Ids und Feldnamen vergibt Opus A beim Einsetzen neu. Der Text ist ein neutraler Platzhalter. */
  function muster(checkFormat) {
    var kaestchen = '☐';
    function zelle(html) { return { html: html, cs: 1, rs: 1 }; }
    function mitte(html) { return { html: html, cs: 1, rs: 1, format: 'blatt-check-mitte' }; }
    /* Schreiblinien: je Linie ein Feld «Schreiblinie» (art 'linie', 09-feld.js) ohne Beschriftung; Farbe und Abstand aus dem Design (LW.blattDesignCss) */
    function linien(pre, n) { var o = []; for (var i = 1; i <= n; i++) o.push({ id: pre + i, typ: 'feld', art: 'linie', name: pre + i, beschriftung: '', zeilen: 1, pflicht: false }); return o; }
    return { bloecke: [
      { id: 'm1', typ: 'absatz', vorlage: 'kopf-blatt', html: '<b>Arbeitsblatt 1</b><br>Thema' + TAB + 'Name' + TAB + 'Datum' + TAB },
      { id: 'm2', typ: 'absatz', vorlage: 'titel', html: 'Titel des Arbeitsblatts' },
      { id: 'm3', typ: 'absatz', vorlage: 'standard', html: 'Eine kurze Einleitung: Worum geht es auf diesem Blatt, und warum ist es wichtig?' },
      { id: 'm4', typ: 'absatz', vorlage: 'u1', html: 'Das Wichtigste in Kürze' },
      { id: 'm5', typ: 'kasten', art: 'info', text: '', eintraege: [{ titel: '', text: 'erster Punkt' }, { titel: '', text: 'zweiter Punkt' }, { titel: '', text: 'dritter Punkt' }, { titel: '', text: 'vierter Punkt' }] },
      { id: 'm6', typ: 'absatz', vorlage: 'auftrag', html: 'Eine Situation beschreiben' + TAB + '<span data-zv="zeitangabe">Einzelarbeit · 10 Min.</span>' },
      { id: 'm7', typ: 'absatz', vorlage: 'standard', html: 'Beschreibe eine Situation aus deinem Alltag. Wie bist du vorgegangen?' },
    ].concat(linien('a1-', 5), [
      { id: 'm9', typ: 'absatz', vorlage: 'auftrag', html: 'Gemeinsam weiterdenken' + TAB + '<span data-zv="zeitangabe">Partnerarbeit · 8 Min.</span>' },
      { id: 'm10', typ: 'absatz', vorlage: 'standard', html: 'Sammelt zu zweit zwei Ideen und haltet sie fest.' },
    ], linien('a2-', 4), [
      { id: 'm12', typ: 'absatz', vorlage: 'selbsteinschaetzung', html: 'Wie sicher bist du?' },
      { id: 'm13', typ: 'tabelle', kopfzeilen: 1, spalten: [10, 2, 2, 2], format: checkFormat, zeilen: [
        [zelle(''), mitte('sicher'), mitte('teilweise'), mitte('noch nicht')],
        [zelle('Ich kann das Wichtigste in eigenen Worten erklären.'), mitte(kaestchen), mitte(kaestchen), mitte(kaestchen)],
        [zelle('Ich kann es in einer Situation anwenden.'), mitte(kaestchen), mitte(kaestchen), mitte(kaestchen)]] }
    ]) };
  }
  function checkFormate(id, werte) {
    var o = {};
    o[id] = { id: id, name: 'Selbsteinschätzung', art: 'tabelle', basis: null, werte: werte };
    o['blatt-check-mitte'] = { id: 'blatt-check-mitte', name: 'Selbsteinschätzung: Kästchen', art: 'zelle', basis: null, werte: { ausrichtung: 'mitte' } };
    return o;
  }
  /* Formatvorlagen, die alle drei Designs haben; je Design überschrieben (Farbe, Schrift, Grösse, Linien) */
  function vorlagen(s, f, w) {
    var t = w.schriftTitel || s;
    var o = {
      standard: v('Standard', { schrift: s, groesse: 10, fett: false, kursiv: false, farbe: f.text, zeilenhoehe: 1.5, davor: 0, danach: 6, ebene: 0, ausrichtung: 'links' }),
      titel: v('Titel', { schrift: t, groesse: 23, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.15, davor: 14, danach: 8, ebene: 0, ausrichtung: 'links' }),
      u1: v('Überschrift 1', { schrift: t, groesse: 12, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 12, danach: 5, ebene: 1, ausrichtung: 'links' }),
      u2: v('Überschrift 2', { schrift: t, groesse: 11, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 10, danach: 4, ebene: 2, ausrichtung: 'links' }),
      u3: v('Überschrift 3', { schrift: s, groesse: 10, fett: true, kursiv: false, farbe: f.text, zeilenhoehe: 1.3, davor: 8, danach: 3, ebene: 3, ausrichtung: 'links' }),
      hinweis: v('Hinweis', { schrift: s, groesse: 8.5, fett: false, kursiv: false, farbe: f.text, zeilenhoehe: 1.4, davor: 0, danach: 6, ebene: 0, ausrichtung: 'links' }),
      'kopf-blatt': v('Kopf des Arbeitsblatts', { schrift: s, groesse: 8.5, fett: false, kursiv: false, farbe: f.text, zeilenhoehe: 1.45, davor: 0, danach: 16, ebene: 0, ausrichtung: 'links',
        tabs: [{ pos: 100, art: 'links', fuell: 'keine' }, { pos: 146, art: 'links', fuell: 'linie' }, { pos: TB, art: 'rechts', fuell: 'linie' }] }),
      auftrag: v('Auftrag', { schrift: t, groesse: 12, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 14, danach: 4, ebene: 0, ausrichtung: 'links', nummer: '1',
        tabs: [{ pos: TB, art: 'rechts', fuell: 'keine' }] }),
      selbsteinschaetzung: v('Selbsteinschätzung', { schrift: t, groesse: 11, fett: true, kursiv: false, farbe: f.ueberschrift, zeilenhoehe: 1.3, davor: 18, danach: 4, ebene: 0, ausrichtung: 'links' }),
      zeitangabe: v('Zeitangabe', { art: 'zeichen', groesse: 8.5, fett: false, farbe: f.text })
    };
    Object.keys(w.vorlagen || {}).forEach(function (id) { Object.keys(w.vorlagen[id]).forEach(function (k) { o[id][k] = w.vorlagen[id][k]; }); });
    return o;
  }

  /* ---------- 07-vektor: Dunkelblau, Amber, Koralle; eckige Nummern, Eckwinkel, Dreieck ---------- */
  var FV = { hintergrund: '#FFFFFF', text: '#1B232B', ueberschrift: '#0F3D5E', akzent: '#E8A317', flaeche: '#F2F5F8', linie: '#5C6F80' };
  var vektor = {
    vertrag: 3, blatt: true, id: 'blatt-vektor', fassung: 1, name: 'Vektor', fuer: 'dokument',
    beschreibung: 'Geometrisch: Dunkelblau mit Amber und Koralle, eckige Auftragsnummern, Eckwinkel und ein Dreieck als Schmuck.',
    farben: FV, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 15, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FV, { vorlagen: {
      auftrag: { linieOben: { breite: 1.5, farbe: '#0F3D5E', abstand: 6 } },
      selbsteinschaetzung: { linieOben: { breite: 6, farbe: '#E8A317', abstand: 5 } }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#F2F5F8', rand: '#0F3D5E', randStil: 'links', randBreite: 7.5, spalten: 2 } },
      bausteine: {
        nummer: { form: 'quadrat', flaeche: '#0F3D5E', text: '#FFFFFF', rand: null, ring: null },
        marken: { titel: { form: 'balken', farbe: '#E8A317', breite: 17, hoehe: 1.6, lage: 'unten', rand: null, linie: null } }
      },
      kopfFuss: { groesse: 7.5, farbe: '#1B232B' }
    },
    objektformate: checkFormate('blatt-check-vektor', { linie: '#0F3D5E', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#0F3D5E' }),
    schmuck: [
      rechteck('bs-v-1', 5.3, 5.3, 5.8, 0.6, '#0F3D5E', { anker: 'ol' }), rechteck('bs-v-2', 5.3, 5.3, 0.6, 5.8, '#0F3D5E', { anker: 'ol' }),
      rechteck('bs-v-3', 198.9, 5.3, 5.8, 0.6, '#0F3D5E', { anker: 'or' }), rechteck('bs-v-4', 204.1, 5.3, 0.6, 5.8, '#0F3D5E', { anker: 'or' }),
      rechteck('bs-v-5', 198.9, 291.1, 5.8, 0.6, '#0F3D5E', { anker: 'ur' }), rechteck('bs-v-6', 204.1, 285.9, 0.6, 5.8, '#0F3D5E', { anker: 'ur' }),
      form('bs-v-7', 'dreieck-rechtwinklig', 5, 281.4, 10.6, 10.6, '#E0604E', null, 0, { anker: 'ul', schmuckSeite: 'erste' })
    ],
    muster: muster('blatt-check-vektor')
  };

  /* ---------- 01-bauhaus: Schwarz, Rot, Blau, Gelb; Jost statt Futura (E15 c); Quadrat-Nummer rot (E10 a) ---------- */
  var FB = { hintergrund: '#FFFFFF', text: '#161616', ueberschrift: '#161616', akzent: '#C52D19', flaeche: '#F4F4F4', linie: '#6F6F6F' };
  var bauhaus = {
    vertrag: 3, blatt: true, id: 'blatt-bauhaus', fassung: 1, name: 'Bauhaus', fuer: 'dokument',
    beschreibung: 'Raster und Grundfarben: schwarze Balken, rotes Quadrat, gelber Kreis, blaues Band; Titel in einer geometrischen Schrift.',
    farben: FB, schrift: 'Century Gothic', schriftTitel: 'Jost', raender: { o: 15, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FB, { schriftTitel: 'Jost', vorlagen: {
      titel: { groesse: 28, laufweite: -0.3 },
      'kopf-blatt': { linieUnten: { breite: 3.75, farbe: '#161616', abstand: 6 }, linieLinks: { breite: 2.25, farbe: '#161616', abstand: 6 } },
      auftrag: { linieUnten: { breite: 1.1, farbe: '#161616', abstand: 2 } },
      selbsteinschaetzung: { versal: 'gross', laufweite: 0.6, linieOben: { breite: 6, farbe: '#161616', abstand: 5 } },
      zeitangabe: { fett: true }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FFFFFF', rand: '#161616', randStil: 'keiner', randBreite: 0, linieOben: { farbe: '#161616', breite: 1.9 }, linieUnten: { farbe: '#161616', breite: 1.9 }, spalten: 2 } },
      bausteine: {
        nummer: { form: 'quadrat', flaeche: '#C52D19', text: '#FFFFFF', rand: null, ring: null },
        marken: {
          titel: { form: 'quadrat', farbe: '#C52D19', breite: 3.7, hoehe: 3.7, lage: 'rechts', rand: null, linie: { farbe: '#161616', breite: 1.5 } },
          u1: { form: 'kreis', farbe: '#F2B705', breite: 4, hoehe: 4, lage: 'links', rand: { farbe: '#161616', breite: 1.5 }, linie: null }
        }
      },
      kopfFuss: { groesse: 7.5, farbe: '#161616' }
    },
    objektformate: checkFormate('blatt-check-bauhaus', { linie: '#161616', linienbreite: 1, nurWaagrecht: false, kopfText: '#161616' }),
    schmuck: [
      form('bs-b-1', 'dreieck-rechtwinklig', 5, 5, 9, 9, '#C52D19', null, 0, { anker: 'ol', spiegelV: true, schmuckSeite: 'erste' }),
      form('bs-b-2', 'kreis', 198.9, 5.8, 5.3, 5.3, '#F2B705', '#161616', 1.5, { anker: 'or' }),
      rechteck('bs-b-3', 5, 289.6, 16.4, 2.4, '#1F4E9C', { anker: 'ul' }),
      rechteck('bs-b-4', 21.4, 289.6, 46.6, 2.4, '#161616', { anker: 'ul' })
    ],
    muster: muster('blatt-check-bauhaus')
  };

  /* ---------- 02-retro: Petrol, Senf, Orange, Braun; Streifenbänder, Sonne (Bild, E11 b), runde Nummer mit Ring ---------- */
  var FR = { hintergrund: '#FFFFFF', text: '#222222', ueberschrift: '#1F5C5C', akzent: '#B44521', flaeche: '#FBF3E4', linie: '#8A7560' };
  var BAND = ['#1F5C5C', '#E8A41C', '#E2622B', '#5A2E1A'];
  function band(pre, y, farben, anker) {
    return farben.map(function (c, i) { return rechteck(pre + i, 5, LW.rund ? LW.rund(y + i * 0.8) : Math.round((y + i * 0.8) * 100) / 100, 200, 0.8, c, { anker: anker, vollBreite: true }); });
  }
  var retro = {
    vertrag: 3, blatt: true, id: 'blatt-retro', fassung: 1, name: 'Retro', fuer: 'dokument',
    beschreibung: '70er-Jahre: Petrol, Senf, Orange und Braun, Streifenbänder oben und unten, eine Sonne, runde Nummern mit Ring.',
    farben: FR, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 18, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FR, { vorlagen: {
      u1: { farbe: '#5A2E1A' }, u2: { farbe: '#5A2E1A' }, auftrag: { farbe: '#5A2E1A' },
      selbsteinschaetzung: { farbe: '#1F5C5C' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FBF3E4', rand: '#B44521', randStil: 'links', randBreite: 3.75, spalten: 2 } },
      bausteine: { nummer: { form: 'kreis', flaeche: '#1F5C5C', text: '#FFFFFF', rand: null, ring: { farbe: '#E2622B', breite: 1.1, abstand: 1.5 } } },
      kopfFuss: { groesse: 7.5, farbe: '#222222' }
    },
    objektformate: checkFormate('blatt-check-retro', { linie: '#1F5C5C', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#1F5C5C' }),
    schmuck: band('bs-r-o', 5, BAND, 'o').concat(band('bs-r-u', 288.8, BAND.slice().reverse(), 'u'), [
      { id: 'bs-r-s', typ: 'bild', rolle: 'frei', bloecke: [], x: 185.2, y: 8.2, b: 15.9, h: 7.9, datenUrl: sonneSvg(), alt: '', dekorativ: true, anker: 'or', schmuckSeite: 'erste' }
    ]),
    muster: muster('blatt-check-retro')
  };


  /* ========== Etappe 3 (Opus B): 06-liquid, 08-mandala, 09-neodeco, 10-sunburst ==========
     Gegenüber dem Vorbild nach innen verschoben bzw. verkleinert (E12 b, mindestens 5 mm vom Blattrand): Mandala Viertelrosetten in den oberen Ecken
     (Mitte auf der Blattecke, 31,7 mm → Viertel 11,5 mm ab 5 mm), Rosette unten (1,6 → 5 mm vom unteren Rand); Neo-Deco Rahmen (4,8 → 5,3 mm),
     Eckrauten (6,1 → 5,3 mm); Sunburst Siegel (0,5 → 5 mm von oben; die Mitte liegt nicht mehr auf der Rahmenlinie). */

  /* ---------- 06-liquid: Indigo, Türkis, Violett; keine geraden Kanten: Tropfen-Nummern, Wellen, runde Kästen, Blasen; Nunito Sans statt Avenir Next (E15 c) ---------- */
  var FL = { hintergrund: '#FFFFFF', text: '#1C1A3A', ueberschrift: '#2C2A8C', akzent: '#117F8E', flaeche: '#F5F6FD', linie: '#6C6B82' };
  var liquid = {
    vertrag: 3, blatt: true, id: 'blatt-liquid', fassung: 1, name: 'Liquid', fuer: 'dokument',
    beschreibung: 'Weich und fliessend: Indigo, Türkis und Violett, Tropfen als Auftragsnummern, Wellenlinien, runde Kästen und Blasen.',
    farben: FL, schrift: 'Century Gothic', schriftTitel: 'Nunito Sans', raender: { o: 15, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FL, { schriftTitel: 'Nunito Sans', vorlagen: {
      titel: { groesse: 25.5 },
      u1: { groesse: 12.5 },
      'kopf-blatt': { danach: 12 }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#F5F6FD', rand: '#4B55E8', randStil: 'voll', randBreite: 1.5, rundung: 8, spalten: 2 } },
      bausteine: {
        nummer: { form: 'kreis', flaeche: '#2346A8', text: '#FFFFFF', rand: null, ring: null, svg: SVG.tropfen, groesse: 2, textOben: 0.3 },
        marken: {
          'kopf-blatt': { form: 'bild', svg: SVG.welleKopf, farbe: '#117F8E', breite: 'voll', hoehe: 4.8, lage: 'unten', rand: null, linie: null },
          u1: { form: 'bild', svg: SVG.welleU1, farbe: '#4440B8', breite: 50, hoehe: 2.1, lage: 'unten', rand: null, linie: null }
        }
      },
      kopfFuss: { groesse: 7.5, farbe: '#1C1A3A' }
    },
    objektformate: checkFormate('blatt-check-liquid', { linie: '#8F8CCC', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#2C2A8C' }),
    schmuck: [
      form('bs-l-1', 'kreis', 197.1, 32.3, 7.4, 7.4, '#E3F4FA', '#4B55E8', 1.2, { anker: 'or', schmuckSeite: 'erste' }),
      form('bs-l-2', 'kreis', 194.5, 41, 3.4, 3.4, '#FFFFFF', '#B6317F', 1.2, { anker: 'or', schmuckSeite: 'erste' }),
      form('bs-l-3', 'kreis', 5.6, 279.1, 5.8, 5.8, '#E3F4FA', '#117F8E', 1.2, { anker: 'ul' }),
      form('bs-l-4', 'kreis', 10.3, 286, 2.6, 2.6, '#C9CCFF', null, 0, { anker: 'ul' })
    ],
    muster: muster('blatt-check-liquid')
  };

  /* ---------- 08-mandala: Violett und Gold, Mittelachse; Rosetten, Perlenring-Nummern, Doppellinien; Belleza statt Optima (E15 c, nur ein Schnitt: Titel nicht fett) ---------- */
  var FM = { hintergrund: '#FFFFFF', text: '#1F1838', ueberschrift: '#2F1A68', akzent: '#9A6C12', flaeche: '#FFFFFF', linie: '#706A80' };
  var mandala = {
    vertrag: 3, blatt: true, id: 'blatt-mandala', fassung: 1, name: 'Mandala', fuer: 'dokument',
    beschreibung: 'Symmetrisch: Violett und Gold, Rosetten in den Ecken und neben dem Titel, Perlenringe als Nummern, Doppellinien, Titel in der Mitte.',
    farben: FM, schrift: 'Century Gothic', schriftTitel: 'Belleza', raender: { o: 18, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FM, { schriftTitel: 'Belleza', vorlagen: {
      titel: { groesse: 25.5, fett: false, ausrichtung: 'mitte' },
      u1: { groesse: 12.75, fett: false, ausrichtung: 'mitte' },
      u2: { fett: false },
      auftrag: { groesse: 12.75, fett: false, tabs: [{ pos: TB, art: 'rechts', fuell: 'linie' }] },
      selbsteinschaetzung: { fett: false, ausrichtung: 'mitte' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FFFFFF', rand: '#4A237F', randStil: 'voll', randBreite: 1.1, rundung: 11, spalten: 2 } },
      bausteine: {
        nummer: { form: 'kreis', flaeche: '#FFFFFF', text: '#2F1A68', rand: null, ring: null, svg: SVG.perlenring, groesse: 2.3 },
        marken: {
          titel: { form: 'bild', svg: SVG.rosette, farbe: '#4A237F', breite: 10.6, hoehe: 10.6, lage: 'beide', rand: null, linie: null },
          u1: { form: 'linie', farbe: null, breite: 6, hoehe: 1.85, lage: 'beide', rand: null, linie: { farbe: '#9A6C12', breite: 0.75, doppelt: true } }
        }
      },
      kopfFuss: { groesse: 7.5, farbe: '#1F1838' }
    },
    objektformate: checkFormate('blatt-check-mandala', { linie: '#C9B68A', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#2F1A68' }),
    schmuck: [
      bild('bs-m-1', 5, 5, 11.5, 11.5, SVG.rosetteOL, { anker: 'ol' }),
      bild('bs-m-2', 193.5, 5, 11.5, 11.5, SVG.rosetteOR, { anker: 'or' }),
      bild('bs-m-3', 101.8, 285.6, 6.4, 6.4, SVG.rosette, { anker: 'u' })
    ],
    muster: muster('blatt-check-mandala')
  };

  /* ---------- 09-neodeco: Tannengrün und Gold; Doppelrahmen ums Blatt, Rauten-Nummern, Sonnenfächer; Cinzel statt Copperplate (E15 c) ---------- */
  var FN = { hintergrund: '#FFFFFF', text: '#14241F', ueberschrift: '#0C4437', akzent: '#A77C22', flaeche: '#FFFFFF', linie: '#68736F' };
  var neodeco = {
    vertrag: 3, blatt: true, id: 'blatt-neodeco', fassung: 1, name: 'Neo-Deco', fuer: 'dokument',
    beschreibung: 'Art déco: Tannengrün und Gold, Doppelrahmen ums Blatt, Rauten als Nummern, Sonnenfächer über dem Titel, Titel in Kapitälchen.',
    farben: FN, schrift: 'Century Gothic', schriftTitel: 'Cinzel', raender: { o: 16, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FN, { schriftTitel: 'Cinzel', vorlagen: {
      titel: { groesse: 22.5, laufweite: 1, ausrichtung: 'mitte' },
      u1: { groesse: 12, laufweite: 0.4 },
      u2: { laufweite: 0.3 },
      'kopf-blatt': { linieUnten: { breite: 1.1, farbe: '#0C4437', abstand: 6 } },
      auftrag: { groesse: 12, laufweite: 0.4, tabs: [{ pos: TB, art: 'rechts', fuell: 'linie' }] },
      selbsteinschaetzung: { laufweite: 0.4, ausrichtung: 'mitte' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FFFFFF', rand: '#0C4437', randStil: 'voll', randBreite: 1.5, spalten: 2 } },
      bausteine: {
        nummer: { form: 'quadrat', flaeche: '#0C4437', text: '#FFFFFF', rand: null, ring: null, svg: SVG.raute, groesse: 2.2 },
        marken: {
          titel: { form: 'bild', svg: SVG.facher, farbe: '#A77C22', breite: 31.75, hoehe: 8.2, lage: 'oben', rand: null, linie: null },
          u1: { form: 'linie', farbe: null, breite: 0.5, hoehe: 1.3, lage: 'rechts', rand: null, linie: { farbe: '#A77C22', breite: 0.75, doppelt: true } }
        }
      },
      kopfFuss: { groesse: 7.5, farbe: '#14241F' }
    },
    objektformate: checkFormate('blatt-check-neodeco', { linie: '#A77C22', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#0C4437' }),
    schmuck: [
      rahmenLinie('bs-n-1', 5.3, '#0C4437', 1.35),
      rahmenLinie('bs-n-2', 6.7, '#A77C22', 0.75),
      form('bs-n-3', 'raute', 5.3, 5.3, 3.2, 3.2, '#A77C22', null, 0, { anker: 'ol' }),
      form('bs-n-4', 'raute', 201.5, 5.3, 3.2, 3.2, '#A77C22', null, 0, { anker: 'or' }),
      form('bs-n-5', 'raute', 5.3, 288.5, 3.2, 3.2, '#A77C22', null, 0, { anker: 'ul' }),
      form('bs-n-6', 'raute', 201.5, 288.5, 3.2, 3.2, '#A77C22', null, 0, { anker: 'ur' })
    ],
    muster: muster('blatt-check-neodeco')
  };

  /* ---------- 10-sunburst: Navy und Gold, Abzeichen; Doppelrahmen, Strahlensiegel (Bild, E11 b), Siegel-Nummern mit Ring ---------- */
  var FS = { hintergrund: '#FFFFFF', text: '#1A1A1A', ueberschrift: '#14284B', akzent: '#8A6212', flaeche: '#FBF7EC', linie: '#7A7F8C' };
  var sunburst = {
    vertrag: 3, blatt: true, id: 'blatt-sunburst', fassung: 1, name: 'Sunburst', fuer: 'dokument',
    beschreibung: 'Abzeichen: Navy und Gold, Doppelrahmen ums Blatt, ein Strahlensiegel oben, runde Siegel-Nummern, Titel mit Goldlinie.',
    farben: FS, schrift: 'Century Gothic', schriftTitel: null, raender: { o: 18, r: 16, u: 16, l: 16 },
    vorlagen: vorlagen('Century Gothic', FS, { vorlagen: {
      titel: { linieUnten: { breite: 1.5, farbe: '#B8860B', abstand: 3 } },
      zeitangabe: { farbe: '#5C4208' }
    } }),
    stil: {
      kaesten: { info: { flaeche: '#FBF7EC', rand: '#14284B', randStil: 'links', randBreite: 3.75, spalten: 2 } },
      bausteine: { nummer: { form: 'kreis', flaeche: '#14284B', text: '#FBF7EC', rand: null, ring: { farbe: '#B8860B', breite: 1.1, abstand: 1.5 } } },
      kopfFuss: { groesse: 7.5, farbe: '#1A1A1A' }
    },
    objektformate: checkFormate('blatt-check-sunburst', { linie: '#14284B', linienbreite: 0.75, nurWaagrecht: true, kopfText: '#14284B' }),
    schmuck: [
      rahmenLinie('bs-s-1', 5.3, '#14284B', 1.5),
      rahmenLinie('bs-s-2', 6.9, '#B8860B', 0.75),
      bild('bs-s-3', 98.65, 5.3, 12.7, 12.7, SVG.siegel, { anker: 'o', schmuckSeite: 'erste' })
    ],
    muster: muster('blatt-check-sunburst')
  };

  LW.blattDesignDaten = [vektor, bauhaus, retro, liquid, mandala, neodeco, sunburst];
  /* Hilfen für 68f (Opus A, Etappe 3: 80er, 90er, 3D): dasselbe Musterblatt und dieselben Grundvorlagen, ohne Kopie */
  LW.blattDesignHilfe = { v: v, rechteck: rechteck, form: form, bild: bild, svgDaten: svgDaten, rahmenLinie: rahmenLinie, vorlagen: vorlagen, muster: muster, checkFormate: checkFormate, TAB: TAB, TB: TB };

  /* ---------- Bausteine im Einfügepanel (Kategorie «Arbeitsblatt», E16 a: nur bestehende Blöcke) ----------
     Jeder Baustein ist ein Ausschnitt aus dem Musterblatt des aktuellen Designs; eingefügt über LW.bausteine.einfuegen (57-bausteine.js:
     neue Ids, eindeutige Feldnamen, ein Rückgängig-Schritt). Ohne Blatt-Design ist der Eintrag gesperrt (die Formatvorlagen fehlen dann). */
  var TEILE = [
    { id: 'kopf', name: 'Kopf mit Name und Datum', ids: ['m1'], such: 'kopf name datum arbeitsblatt' },
    { id: 'info', name: 'Infokasten', ids: ['m4', 'm5'], such: 'info kasten liste' },
    { id: 'auftrag', name: 'Auftrag mit Nummer', ids: ['m6', 'm7', 'a1-1', 'a1-2', 'a1-3', 'a1-4'], such: 'auftrag nummer zeit aufgabe' },
    { id: 'linien', name: 'Schreiblinien', ids: ['a1-1', 'a1-2', 'a1-3', 'a1-4'], such: 'schreiblinien linien antwort' },
    { id: 'check', name: 'Selbsteinschätzung', ids: ['m12', 'm13'], such: 'selbsteinschätzung sicher teilweise noch nicht' }
  ];
  var MB = 'bloecke';   // Feld von paket.muster (Vertrag 3, Fassung 3), kein Rahmen: nicht über LW.rahmenBloecke
  function aktuellesPaket() {
    var d = LW.zustand && LW.zustand.doc, id = d && d.blattDesign && d.blattDesign.id;
    for (var i = 0; i < LW.blattDesignDaten.length; i++) if (LW.blattDesignDaten[i].id === id) return LW.blattDesignDaten[i];
    return null;
  }
  if (LW.einfuegePanel && LW.einfuegePanel.registriere) TEILE.forEach(function (t) {
    LW.einfuegePanel.registriere('arbeitsblatt', {
      id: 'blatt-' + t.id, name: t.name, symbol: 'bibliothek', suchwoerter: t.such,
      aktiv: function () { return aktuellesPaket() ? true : 'Nur in einem Dokument mit Blatt-Design (Gestaltung > Blatt-Design).'; },
      einfuegen: function () {
        var p = aktuellesPaket(); if (!p || !LW.bausteine) return false;
        var bl = JSON.parse(JSON.stringify(p.muster[MB].filter(function (b) { return t.ids.indexOf(b.id) >= 0; })));
        return LW.bausteine.einfuegen({ name: t.name, bloecke: bl });
      }
    });
  });

  /* ---------- CSS der Bausteine (Vertrag 3, Fassung 3: LW.blattDesignCss) ---------- */
  function farbe(doc, w) { return w == null ? null : (LW.farbe ? LW.farbe(doc, w, null) : (/^#[0-9a-f]{6}$/i.test(w) ? w : null)); }
  function zahl(w, min, max) { w = +w; return isFinite(w) ? Math.max(min, Math.min(max, w)) : null; }
  /* Zeichnung (SVG-Text, nur ASCII) als CSS-Bild; leer, wenn keine gültige Zeichnung */
  function svgUrl(t) {
    /* nur eine Zeichnung: beginnt mit <svg, endet mit </svg>, ohne Skript, Ereignisse, eingebettete Inhalte oder Verweise (Daten können aus gespeicherten Dokumenten kommen) */
    if (typeof t !== 'string' || !/^<svg[\s>]/.test(t) || !/<\/svg>$/.test(t) || /[^\x20-\x7e]/.test(t) ||
      /<\s*\/?\s*(script|foreignobject|image|img|iframe|object|embed|use|a|style|animate|set)\b|\son\w+\s*=|href\s*=|javascript:|url\s*\(\s*['"]?(?!#)/i.test(t)) return '';
    return 'url("data:image/svg+xml;base64,' + (typeof btoa === 'function' ? btoa(t) : Buffer.from(t).toString('base64')) + '")';
  }
  LW.blattSvgGueltig = function (t) { return !!svgUrl(t); };
  /* Harter Schatten { farbe, x, y } in pt (ohne Unschärfe) als CSS; leer, wenn ungültig */
  function schatten(doc, s) {
    if (!s || typeof s !== 'object') return '';
    var f = farbe(doc, s.farbe), x = zahl(s.x, -12, 12), y = zahl(s.y, -12, 12);
    return f && x != null && y != null && (x || y) ? x + 'pt ' + y + 'pt 0 0 ' + f : '';
  }
  LW.blattSchatten = function (doc, s) { return schatten(doc, s); };
  function vorlageSel(id) { return 'p.lw-b[data-vorlage="' + String(id).replace(/[^a-zA-Z0-9_-]/g, '') + '"]'; }
  /* Nummer der Vorlage 'auftrag' (gezählte Überschrift, 06-modell.js:696 setzt content) als Form */
  function nummerCss(doc, W, n) {
    if (!n || typeof n !== 'object') return '';
    var fl = farbe(doc, n.flaeche), tx = farbe(doc, n.text), rund = n.form === 'kreis' ? '50%' : n.form === 'bogen' ? '50% 50% 0 0' : n.form === 'abgerundet' ? '1.6mm' : '0';
    var gr = zahl(n.groesse, 1.2, 3) || 1.75, bild = svgUrl(n.svg);
    var c = 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:' + gr + 'em;height:' + gr + 'em;padding:' + (bild ? '0' : '0 .35em') + ';margin-right:.6em;vertical-align:' + (bild ? '-.25em' : '.05em') + ';' +
      'content:attr(data-unr);border-radius:' + (bild ? '0' : rund) + ';font-size:.9em;line-height:1;font-style:normal;';
    /* Form als Zeichnung (n.svg, z. B. Raute, Tropfen, Perlenring): Hintergrundbild; das PDF legt dieselbe Zeichnung als SVG hinter die Zahl (40-export-pdf.js) */
    if (bild) c += 'background:' + bild + ' center/100% 100% no-repeat;' + (zahl(n.textOben, -1, 1) ? 'padding-top:' + zahl(n.textOben, -1, 1) + 'em;' : '');
    else if (fl) c += 'background:' + fl + ';';
    if (tx) c += 'color:' + tx + ';';
    var r = n.rand && typeof n.rand === 'object' ? n.rand : null, rb = r ? zahl(r.breite, 0, 4) : 0;
    if (r && rb && farbe(doc, r.farbe)) c += 'border:' + rb + 'pt solid ' + farbe(doc, r.farbe) + ';';
    var g = n.ring && typeof n.ring === 'object' ? n.ring : null, gb = g ? zahl(g.breite, 0, 4) : 0, ga = g ? zahl(g.abstand, 0, 4) : 0;
    var sch = [], sh = bild ? '' : schatten(doc, n.schatten);   // Etappe 3 (80er/90er/3D): harter Schatten; mit Ring zusammen in einem box-shadow
    if (g && gb && farbe(doc, g.farbe)) { sch.push('0 0 0 ' + (ga || 0) + 'pt #FFFFFF', '0 0 0 ' + ((ga || 0) + gb) + 'pt ' + farbe(doc, g.farbe)); c += 'margin-left:' + ((ga || 0) + gb) + 'pt;'; }
    if (sh) sch.push(sh);
    if (sch.length) c += 'box-shadow:' + sch.join(',') + ';';
    return W + ' ' + vorlageSel('auftrag') + '[data-unr]:not([data-liste])::before{' + c + '}\n';
  }
  /* Marken an Vorlagen (Titelbalken, Quadrat mit Linie, Kreis vor der Überschrift; Etappe 3: Zeichnung m.svg, Lage oben/beide, Doppellinie).
     form 'bild': m.svg wird als Bild gezeigt (Welle, Rosette, Sonnenfächer); breite 'voll' = ganze Zeilenbreite.
     lage: 'unten' (::after, eigene Zeile), 'oben' (::before, eigene Zeile, mittig), 'links' (::before vor dem Text), 'rechts' (::after auf der Linie bis zum Rand),
     'beide' (::before und ::after links und rechts vom Text; mit linie und ohne Bild: Linien, die den Rest der Zeile füllen). linie.doppelt: zwei Linien. */
  function markenCss(doc, W, marken) {
    var css = '';
    Object.keys(marken || {}).forEach(function (id) {
      var m = marken[id]; if (!m || typeof m !== 'object') return;
      var fl = farbe(doc, m.farbe), voll = m.breite === 'voll', b = voll ? 0 : (zahl(m.breite, 0.5, 200) || 4), h = zahl(m.hoehe, 0.3, 30) || 1.5;
      var bild = m.form === 'bild' ? svgUrl(m.svg) : '';
      if (m.form === 'bild' && !bild) return;
      var rund = m.form === 'kreis' ? 'border-radius:50%;' : '';
      var rand = m.rand && farbe(doc, m.rand.farbe) && zahl(m.rand.breite, 0, 4) ? 'border:' + zahl(m.rand.breite, 0, 4) + 'pt solid ' + farbe(doc, m.rand.farbe) + ';' : '';
      var grund = bild ? 'background:' + bild + ' center/100% 100% no-repeat;' : (fl ? 'background:' + fl + ';' : '');
      var box = 'content:"";box-sizing:border-box;width:' + (voll ? '100%' : b + 'mm') + ';height:' + h + 'mm;' + grund + rund + rand;
      var l = m.linie && typeof m.linie === 'object' ? m.linie : null, lb = l ? zahl(l.breite, 0, 4) : 0, lf = l ? farbe(doc, l.farbe) : null;
      var lin = lb && lf ? 'border-bottom:' + lb + 'pt solid ' + lf + ';' + (l.doppelt ? 'border-top:' + lb + 'pt solid ' + lf + ';' : '') : '';
      var S = W + ' ' + vorlageSel(id), SN = S + ':not([data-unr])';   // oben/beide nie auf einem gezählten Absatz (::before trägt dort die Nummer)
      if (m.lage === 'unten') css += S + '::after{' + box + 'display:block;margin-top:' + (bild ? '1mm' : '2mm') + '}\n';
      else if (m.lage === 'oben') css += SN + '::before{' + box + 'display:block;margin:0 auto 1.5mm}\n';
      else if (m.lage === 'links') css += S + ':not([data-unr])::before{' + box + 'display:inline-block;vertical-align:-.1em;margin-right:2.5mm}\n';
      else if (m.lage === 'beide') {
        /* Bild: inline links und rechts (kein Flex: dort gingen Leerzeichen zwischen unterschiedlich formatierten Wörtern verloren); Linien bis zum Rand brauchen Flex */
        if (bild) css += SN + '::before,' + SN + '::after{' + box + 'display:inline-block;vertical-align:middle;margin:0 4mm}\n';
        else if (lin) css += SN + '{display:flex;align-items:center;justify-content:center;gap:4mm}\n' +
          SN + '::before,' + SN + '::after{content:"";box-sizing:border-box;flex:1 1 0;min-width:6mm;height:' + h + 'mm;' + lin + '}\n';
      } else {
        /* rechts neben dem Text: Quadrat (als linker Rand) auf einer Linie (unterer Rand) bis zum rechten Rand; nur Flächen und Ränder, damit das PDF sie zeichnen kann */
        css += S + '{display:flex;align-items:' + (l && l.doppelt ? 'center' : 'flex-end') + ';gap:4mm}\n';
        if (lin) css += S + '::after{content:"";box-sizing:border-box;flex:1 1 auto;min-width:' + (b + 4) + 'mm;height:' + h + 'mm;' + (l.doppelt ? '' : 'margin-bottom:.3em;') +
          (fl ? 'border-left:' + b + 'mm solid ' + fl + ';' : '') + lin + '}\n';
        else css += S + '::after{' + box + 'flex:none;margin-bottom:.3em}\n';
      }
    });
    return css;
  }
  /* Neue Felder in stil.kaesten[art]: linieOben, linieUnten, balkenOben, spalten */
  function kaestenCss(doc, W, ka) {
    var css = '';
    Object.keys(ka || {}).forEach(function (art) {
      var k = ka[art]; if (!k || typeof k !== 'object') return;
      var S = art === '*' ? W + ' .lw-kasten' : W + ' .lw-kasten[data-art="' + String(art).replace(/[^a-zA-Z0-9_-]/g, '') + '"]', c = '';
      [['linieOben', 'top'], ['linieUnten', 'bottom']].forEach(function (p) {
        var l = k[p[0]]; if (!l || typeof l !== 'object') return;
        var b = zahl(l.breite, 0, 8), f = farbe(doc, l.farbe);
        if (b && f) c += 'border-' + p[1] + ':' + b + 'pt solid ' + f + ';';
      });
      var bo = k.balkenOben && typeof k.balkenOben === 'object' ? k.balkenOben : null, bh = bo ? zahl(bo.hoehe, 0, 12) : 0, bf = bo ? farbe(doc, bo.farbe) : null;
      if (bh && bf) c += 'border-top:' + bh + 'pt solid ' + bf + ';';
      if (k.randStil === 'keiner' && (k.linieOben || k.linieUnten)) c += 'border-left:0;border-right:0;border-radius:0;padding-left:0;padding-right:0;';
      /* Etappe 3: rundung = Eckenradius in mm (Liquid, Mandala, 3D; 0 = ausdrücklich eckig), schatten = harter Versatz in pt (90er, 3D); Word zeichnet beides nicht */
      var ek = zahl(k.rundung, 0, 20);
      if (ek === 0) c += 'border-radius:0;';
      else if (ek) c += 'border-radius:' + ek + 'mm;padding-left:' + Math.max(4, ek * 0.6) + 'mm;padding-right:' + Math.max(4, ek * 0.6) + 'mm;';
      var sh = schatten(doc, k.schatten);
      if (sh) c += 'box-shadow:' + sh + ';';
      if (c) css += S + '{' + c + '}\n';
      /* erster Eintrag ohne Abstand oben: sonst beginnt Spalte 1 tiefer als Spalte 2 (dort fällt der Abstand am Spaltenumbruch weg; gemessen 3 px) */
      if (+k.spalten === 2) css += S + ' .lw-kasten-liste{columns:2;column-gap:7mm}\n' + S + ' .lw-kasten-eintrag{break-inside:avoid}\n' + S + ' .lw-kasten-eintrag:first-child{margin-top:0}\n';
    });
    return css;
  }
  LW.blattDesignCss = function (doc, W) {
    if (!doc || !doc.blattDesign || !doc.stil || typeof doc.stil !== 'object') return '';
    W = W || '.lw-seite';
    var bs = doc.stil.bausteine && typeof doc.stil.bausteine === 'object' ? doc.stil.bausteine : {};
    /* Schreiblinien (Feld «Schreiblinie») in der Linienfarbe des Designs, Abstand wie im Vorbild (29 px ≈ 7,7 mm) */
    var lf = farbe(doc, '@linie') || farbe(doc, doc.farben && doc.farben.linie);
    var sl = lf ? W + ' .lw-feld[data-art="linie"] .lw-feld-flaeche{border-bottom-color:' + lf + ';border-bottom-width:.3mm}\n' + W + ' .lw-feld[data-art="linie"]{min-height:7.7mm;align-items:flex-end}\n' : '';
    return nummerCss(doc, W, bs.nummer) + markenCss(doc, W, bs.marken) + kaestenCss(doc, W, doc.stil.kaesten) + sl;
  };
})();
