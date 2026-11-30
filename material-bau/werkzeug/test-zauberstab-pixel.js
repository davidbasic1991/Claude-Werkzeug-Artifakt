/* test-zauberstab-pixel.js: Tests für zauberstab-pixel.js
   Übertragene Tests aus PhotoCraft (selection/tests.rs, wand_antialias_tests.rs,
   wand_tolerance_field_tests.rs) sowie eigene Tests für Aufnahmebereich,
   Durchsichtig machen, Ausschneiden, Umkehren, Umriss-Pfad und 6000×4000-Messung.
   Aufruf: node test-zauberstab-pixel.js */
'use strict';

var ZP = require('../../src/js/59a-zauberstab-pixel.js');

var fehler = 0;
var ok = 0;

function pruefe(name, bed) {
  if (bed) {
    ok++;
  } else {
    fehler++;
    console.log('FEHLER: ' + name);
  }
}

function gleich(name, ist, soll) {
  var a = JSON.stringify(ist);
  var b = JSON.stringify(soll);
  pruefe(name + (a === b ? '' : '\n   ist:  ' + a + '\n   soll: ' + b), a === b);
}

function bild(w, h, fn) {
  var px = new Uint8ClampedArray(w * h * 4);
  for (var y = 0; y < h; y++) {
    for (var x = 0; x < w; x++) {
      var c = fn(x, y);
      var i = (y * w + x) * 4;
      px[i] = c[0];
      px[i + 1] = c[1];
      px[i + 2] = c[2];
      px[i + 3] = c[3];
    }
  }
  return px;
}

function zaehleMaske(maske) {
  var n = 0;
  for (var i = 0; i < maske.length; i++) if (maske[i] > 0) n++;
  return n;
}

function deckung8Bei(res, w, x, y) {
  return res.maske8[y * w + x];
}

function statsRegion(res, w, h) {
  var x0 = w, y0 = h, x1 = -1, y1 = -1, voll = 0, teil = 0;
  for (var y = 0; y < h; y++) {
    for (var x = 0; x < w; x++) {
      var v = res.maske8[y * w + x];
      if (v === 0) continue;
      if (x < x0) x0 = x;
      if (y < y0) y0 = y;
      if (x + 1 > x1) x1 = x + 1;
      if (y + 1 > y1) y1 = y + 1;
      if (v === 255) voll++;
      else teil++;
    }
  }
  return { box: [x0, y0, x1, y1], voll: voll, teil: teil };
}

/* ============================================================================
   1. Übertragene Tests aus PhotoCraft: crates/algo/src/selection/tests.rs
   ============================================================================ */

(function testContiguousVsGlobal() {
  var px = bild(20, 10, function (x) {
    return (x >= 2 && x < 6) || (x >= 12 && x < 16) ? [255, 0, 0, 255] : [255, 255, 255, 255];
  });
  var c = ZP.auswaehlen(px, 20, 10, 3, 3, { toleranz: 10, benachbart: true, glaetten: false });
  gleich('PhotoCraft wand_contiguous_vs_global: benachbart = 40 Pixel', zaehleMaske(c.maske), 40);

  var g = ZP.auswaehlen(px, 20, 10, 3, 3, { toleranz: 10, benachbart: false, glaetten: false });
  gleich('PhotoCraft wand_contiguous_vs_global: global = 80 Pixel', zaehleMaske(g.maske), 80);

  var aa = ZP.auswaehlen(px, 20, 10, 3, 3, { toleranz: 10, benachbart: true, glaetten: true });
  gleich('PhotoCraft wand_contiguous_vs_global: kein Saum bei grossem Farbabstand', [aa.maske[3 * 20 + 5], aa.maske[3 * 20 + 6]], [1, 0]);

  var aussen = ZP.auswaehlen(px, 20, 10, 50, 3, { toleranz: 10, benachbart: true, glaetten: false });
  gleich('PhotoCraft wand_contiguous_vs_global: Klick ausserhalb leer', aussen.anzahl, 0);
})();

(function testWandTolerance() {
  var px = bild(10, 1, function (x) { return [x * 10, 0, 0, 255]; });
  var r = ZP.auswaehlen(px, 10, 1, 0, 0, { toleranz: 25, benachbart: true, glaetten: false });
  gleich('PhotoCraft wand_tolerance: 0, 10, 20 -> 3 Pixel', r.anzahl, 3);
})();

(function testHiddenRgbOnlyWhenBothTransparent() {
  var farben = [
    [255, 0, 0, 0],
    [0, 255, 0, 0],
    [255, 0, 0, 128],
    [253, 0, 0, 128],
    [0, 0, 255, 0],
    [255, 0, 0, 255]
  ];
  var px = bild(6, 1, function (x) { return farben[x]; });
  var faelle = [
    [0, 0, true,  [1, 1, 0, 0, 0, 0]],
    [0, 0, false, [1, 1, 0, 0, 1, 0]],
    [4, 32, false, [1, 1, 0, 0, 1, 0]],
    [2, 0, false, [0, 0, 1, 0, 0, 0]],
    [2, 2, true,  [0, 0, 1, 1, 0, 0]],
    [5, 32, false, [0, 0, 0, 0, 0, 1]]
  ];
  for (var i = 0; i < faelle.length; i++) {
    var f = faelle[i];
    var res = ZP.auswaehlen(px, 6, 1, f[0], 0, { toleranz: f[1], benachbart: f[2], glaetten: false });
    gleich('PhotoCraft hidden_rgb Fall ' + i, Array.prototype.slice.call(res.maske), f[3]);
  }
  /* Verborgenes RGB darf auch mit Glättung keinen Unterschied machen */
  var sauber = bild(6, 1, function (x) {
    return farben[x][3] === 0 ? [0, 0, 0, 0] : farben[x];
  });
  [false, true].forEach(function (ben) {
    var a = ZP.auswaehlen(px, 6, 1, 0, 0, { toleranz: 0, benachbart: ben, glaetten: true });
    var b = ZP.auswaehlen(sauber, 6, 1, 0, 0, { toleranz: 0, benachbart: ben, glaetten: true });
    gleich('PhotoCraft hidden_rgb Glättung benachbart=' + ben, Array.prototype.slice.call(a.maske8), Array.prototype.slice.call(b.maske8));
  });
})();

(function testCombineModes() {
  var alt = new Float32Array([1, 1, 0, 0]);
  var neu = new Float32Array([0, 1, 1, 0]);
  gleich('PhotoCraft combine neu', Array.prototype.slice.call(ZP.kombiniere(alt, neu, 'neu')), [0, 1, 1, 0]);
  gleich('PhotoCraft combine hinzufuegen', Array.prototype.slice.call(ZP.kombiniere(alt, neu, 'hinzufuegen')), [1, 1, 1, 0]);
  gleich('PhotoCraft combine abziehen', Array.prototype.slice.call(ZP.kombiniere(alt, neu, 'abziehen')), [1, 0, 0, 0]);
  gleich('PhotoCraft combine schnittmenge', Array.prototype.slice.call(ZP.kombiniere(alt, neu, 'schnittmenge')), [0, 1, 0, 0]);
  gleich('PhotoCraft combine alles abziehen', Array.prototype.slice.call(ZP.kombiniere(alt, new Float32Array([1, 1, 1, 1]), 'abziehen')), [0, 0, 0, 0]);
})();

(function testRejectsIncompleteInputs() {
  var kurz = new Uint8ClampedArray(4 * 4); // nur 4 Pixel
  gleich('PhotoCraft zu kurzes Pixel-Array gibt null', ZP.berechneRegion(kurz, 4, 4, 1, 1, { toleranz: 0 }), null);
  var ok2x2 = ZP.berechneRegion(kurz, 2, 2, 0, 0, { toleranz: 0, benachbart: false, glaetten: false });
  pruefe('PhotoCraft 2x2 gültig', ok2x2 !== null && ok2x2.breite === 2 && ok2x2.hoehe === 2);
})();

/* ============================================================================
   2. Übertragene Tests aus PhotoCraft: wand_antialias_tests.rs (#11776)
   ============================================================================ */

(function testAntialiasSuite() {
  var W = 800, H = 600;

  function rotesRechteck() {
    var img = new Uint8ClampedArray(W * H * 4);
    for (var y = 100; y < 250; y++) {
      for (var x = 100; x < 300; x++) {
        var i = (y * W + x) * 4;
        img[i] = 220; img[i + 1] = 30; img[i + 2] = 30; img[i + 3] = 255;
      }
    }
    return img;
  }

  function graurampe(aufWeiss) {
    var img = new Uint8ClampedArray(W * H * 4);
    if (aufWeiss) img.fill(255);
    for (var y = 350; y < 450; y++) {
      for (var b = 0; b < 10; b++) {
        var g = 100 + 5 * b;
        for (var x = 100 + 40 * b; x < 140 + 40 * b; x++) {
          var i = (y * W + x) * 4;
          img[i] = g; img[i + 1] = g; img[i + 2] = g; img[i + 3] = 255;
        }
      }
    }
    return img;
  }

  /* Test 1: Form neben transparent/klar anderer Farbe bekommt keinen Saum */
  var rot = rotesRechteck();
  [true, false].forEach(function (aa) {
    var r = ZP.auswaehlen(rot, W, H, 150, 150, { toleranz: 32, benachbart: true, glaetten: aa });
    gleich('PhotoCraft AA rotes Rechteck glaetten=' + aa, statsRegion(r, W, H), { box: [100, 100, 300, 250], voll: 30000, teil: 0 });
  });

  /* Test 2: Graurampe bekommt genau eine Saum-Spalte (251 bei Tol 32, 249 bei Tol 10) */
  var rampe = graurampe(false);
  var r32 = ZP.auswaehlen(rampe, W, H, 110, 400, { toleranz: 32, benachbart: true, glaetten: true });
  gleich('PhotoCraft AA Rampe Tol 32 Statistik', statsRegion(r32, W, H), { box: [100, 350, 381, 450], voll: 28000, teil: 100 });
  [350, 400, 449].forEach(function (y) {
    gleich('PhotoCraft AA Rampe x=379 y=' + y, deckung8Bei(r32, W, 379, y), 255);
    gleich('PhotoCraft AA Rampe x=380 y=' + y + ' (gemessener Wert 251)', deckung8Bei(r32, W, 380, y), 251);
    gleich('PhotoCraft AA Rampe x=381 y=' + y, deckung8Bei(r32, W, 381, y), 0);
  });
  gleich('PhotoCraft AA Rampe transparent oben kein Saum', deckung8Bei(r32, W, 200, 349), 0);
  gleich('PhotoCraft AA Rampe transparent unten kein Saum', deckung8Bei(r32, W, 200, 450), 0);

  var r10 = ZP.auswaehlen(rampe, W, H, 110, 400, { toleranz: 10, benachbart: true, glaetten: true });
  gleich('PhotoCraft AA Rampe Tol 10 Statistik', statsRegion(r10, W, H), { box: [100, 350, 221, 450], voll: 12000, teil: 100 });
  gleich('PhotoCraft AA Rampe Tol 10 x=220 (gemessener Wert 249)', deckung8Bei(r10, W, 220, 400), 249);

  /* Test 3: Anti-Alias aus -> keine Teil-Deckung */
  var rAus = ZP.auswaehlen(rampe, W, H, 110, 400, { toleranz: 32, benachbart: true, glaetten: false });
  gleich('PhotoCraft AA aus: keine Teilpixel', statsRegion(rAus, W, H), { box: [100, 350, 380, 450], voll: 28000, teil: 0 });

  /* Test 4: Rampe auf Weiss -> gemessener Saum 110 rundherum, 251 am Nachbarblock */
  var rampeWeiss = graurampe(true);
  var rw = ZP.auswaehlen(rampeWeiss, W, H, 110, 400, { toleranz: 32, benachbart: true, glaetten: true });
  [[200, 349], [200, 450], [99, 400], [99, 349]].forEach(function (pt) {
    gleich('PhotoCraft AA Rampe auf Weiss (' + pt[0] + ',' + pt[1] + ') = 110', deckung8Bei(rw, W, pt[0], pt[1]), 110);
  });
  gleich('PhotoCraft AA Rampe auf Weiss (380,400) = 251', deckung8Bei(rw, W, 380, 400), 251);
  gleich('PhotoCraft AA Rampe auf Weiss innen (200,400) = 255', deckung8Bei(rw, W, 200, 400), 255);
})();

/* ============================================================================
   3. Übertragene Tests aus PhotoCraft: wand_tolerance_field_tests.rs (#11786)
   ============================================================================ */

(function testToleranzRundung() {
  gleich('Toleranz 12.5 -> 13', ZP.rundeToleranz(12.5), 13);
  gleich('Toleranz 12.4 -> 12', ZP.rundeToleranz(12.4), 12);
  gleich('Toleranz 12.6 -> 13', ZP.rundeToleranz(12.6), 13);
  gleich('Toleranz 300 -> 255', ZP.rundeToleranz(300), 255);
  gleich('Toleranz -5 -> 0', ZP.rundeToleranz(-5), 0);
})();

/* ============================================================================
   4. Eigene Tests: Subtract/Intersect within, Aufnahmebereich, Aktionen, Umriss
   ============================================================================ */

(function testWithinBeiAbziehenUndSchnittmenge() {
  /* 10×1 gleichfarbige rote Zeile; bestehende Auswahl deckt [0..3] und [6..9] ab (Lücke bei 4,5).
     Contiguous-Abziehen bei x=1 darf NICHT über die Lücke zu [6..9] springen! */
  var px = bild(10, 1, function () { return [200, 0, 0, 255]; });
  var alt = new Float32Array([1, 1, 1, 1, 0, 0, 1, 1, 1, 1]);
  var sub = ZP.auswaehlen(px, 10, 1, 1, 0, { toleranz: 0, benachbart: true, glaetten: false, modus: 'abziehen', maske: alt });
  gleich('Abziehen (benachbart) wächst nur durch bestehende Auswahl', Array.prototype.slice.call(sub.maske), [0, 0, 0, 0, 0, 0, 1, 1, 1, 1]);

  var inter = ZP.auswaehlen(px, 10, 1, 1, 0, { toleranz: 0, benachbart: true, glaetten: false, modus: 'schnittmenge', maske: alt });
  gleich('Schnittmenge (benachbart) behält nur linken Teil', Array.prototype.slice.call(inter.maske), [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]);

  /* Klick auf nicht ausgewählte Lücke (x=4) bei Abziehen lässt Auswahl unverändert */
  var subLuecke = ZP.auswaehlen(px, 10, 1, 4, 0, { toleranz: 0, benachbart: true, glaetten: false, modus: 'abziehen', maske: alt });
  gleich('Abziehen auf Lücke ändert nichts', Array.prototype.slice.call(subLuecke.maske), Array.prototype.slice.call(alt));
})();

(function testAufnahmebereich() {
  /* 5×5 Bild: Mitte (2,2) ist [100, 100, 100, 255], restliche 8 Nachbarn im 3×3 sind [200, 100, 100, 255]
     Gewichteter Mittelwert R = round((100 + 8*200)/9) = round(1700/9) = 189 */
  var px = bild(5, 5, function (x, y) {
    if (x === 2 && y === 2) return [100, 100, 100, 255];
    return [200, 100, 100, 255];
  });
  var avg3 = ZP.aufnahmebereichMittel(px, 5, 5, 2, 2, 3);
  gleich('Aufnahmebereich 3×3 Mittelwert', avg3, [189, 100, 100, 255]);

  /* Transparente Pixel im Quadrat dürfen den Mittelwert nicht verzerren */
  var pxTrans = bild(3, 3, function (x, y) {
    if (x === 1 && y === 1) return [100, 0, 0, 255];
    return [0, 255, 0, 0];
  });
  gleich('Aufnahmebereich ignoriert transparente Nachbarn', ZP.aufnahmebereichMittel(pxTrans, 3, 3, 1, 1, 3), [100, 0, 0, 255]);

  /* Ganz transparentes Quadrat -> null (Klickpixel bleibt Referenz) */
  var pxLeer = bild(3, 3, function () { return [50, 60, 70, 0]; });
  gleich('Aufnahmebereich komplett transparent -> null', ZP.aufnahmebereichMittel(pxLeer, 3, 3, 1, 1, 3), null);

  /* Klickpixel zu weit vom 3×3-Mittelwert entfernt bei Tol 10 -> contiguous liefert leer */
  var zuWeit = ZP.auswaehlen(px, 5, 5, 2, 2, { toleranz: 10, benachbart: true, glaetten: false, aufnahmebereich: 3 });
  gleich('Aufnahmebereich: Klickpixel ausserhalb Toleranz zum Mittel -> leer', zuWeit.anzahl, 0);

  /* Ungültiger Aufnahmebereich wirft Fehler */
  var geworfen = false;
  try {
    ZP.auswaehlen(px, 5, 5, 2, 2, { aufnahmebereich: 7 });
  } catch (e) {
    geworfen = true;
  }
  pruefe('Ungültiger Aufnahmebereich (7) wirft Fehler', geworfen);
})();

(function testBildAktionenUndUmkehren() {
  /* 6×4 Bild: links (x=0..2) blau, rechts (x=3..5) rot */
  var px = bild(6, 4, function (x) {
    return x < 3 ? [0, 0, 255, 255] : [255, 0, 0, 255];
  });
  var sel = ZP.auswaehlen(px, 6, 4, 0, 0, { toleranz: 0, benachbart: true, glaetten: false });
  gleich('Auswahl links = 12 Pixel', sel.anzahl, 12);

  /* a) Durchsichtig machen */
  var trans = ZP.durchsichtigMachen(px, 6, 4, sel.maske);
  gleich('durchsichtigMachen Format immer image/png', trans.format, 'image/png');
  gleich('durchsichtigMachen gewählter Pixel (0,0) Alpha = 0', trans.pixel[3], 0);
  gleich('durchsichtigMachen ungewählter Pixel (3,0) bleibt rot', [trans.pixel[12], trans.pixel[13], trans.pixel[14], trans.pixel[15]], [255, 0, 0, 255]);

  /* b) Als neues Bild ausschneiden */
  var schnitt = ZP.ausschneiden(px, 6, 4, sel.maske);
  gleich('ausschneiden Format immer image/png', schnitt.format, 'image/png');
  gleich('ausschneiden Grösse und Ursprung', [schnitt.x, schnitt.y, schnitt.breite, schnitt.hoehe], [0, 0, 3, 4]);
  gleich('ausschneiden Pixel (0,0) ist blau', [schnitt.pixel[0], schnitt.pixel[1], schnitt.pixel[2], schnitt.pixel[3]], [0, 0, 255, 255]);

  /* c) Umkehren + Ausschneiden -> rechte rote Hälfte (x=3, breite=3, hoehe=4) */
  var inv = ZP.umkehren(sel.maske);
  var schnittInv = ZP.ausschneiden(px, 6, 4, inv);
  gleich('umkehren + ausschneiden Ursprung & Grösse', [schnittInv.x, schnittInv.y, schnittInv.breite, schnittInv.hoehe], [3, 0, 3, 4]);
  gleich('umkehren + ausschneiden Pixel (0,0) ist rot', [schnittInv.pixel[0], schnittInv.pixel[1], schnittInv.pixel[2], schnittInv.pixel[3]], [255, 0, 0, 255]);

  /* Weicher Rand (Glättung) beim Durchsichtigmachen */
  var weichMaske = new Float32Array(6 * 4);
  weichMaske[0] = 0.5;
  var weich = ZP.durchsichtigMachen(px, 6, 4, weichMaske);
  pruefe('durchsichtigMachen mit Deckung 0.5 halbiert Alpha (~127)', weich.pixel[3] >= 126 && weich.pixel[3] <= 128);

  /* Alles abwählen -> ausschneiden liefert null */
  var leer = ZP.allesAbwaehlen(6, 4);
  gleich('allesAbwaehlen + ausschneiden -> null', ZP.ausschneiden(px, 6, 4, leer), null);
})();

(function testUmrissPfad() {
  /* 6×6 Maske mit 4×4 Quadrat (x=1..4, y=1..4) -> 1 Pfad mit genau 4 Eckpunkten */
  var m = new Float32Array(36);
  for (var y = 1; y <= 4; y++) {
    for (var x = 1; x <= 4; x++) m[y * 6 + x] = 1;
  }
  var u1 = ZP.umrissPfad(m, 6, 6);
  gleich('Umriss Rechteck: 1 geschlossener Pfad', u1.pfade.length, 1);
  gleich('Umriss Rechteck: genau 4 Eckpunkte', u1.pfade[0].length, 4);
  pruefe('Umriss Rechteck: SVG-Pfad beginnt mit M und endet mit Z', u1.svgPfad.indexOf('M') === 0 && u1.svgPfad.slice(-1) === 'Z');

  /* Loch in der Mitte (2..3, 2..3) -> 2 Pfade (Aussen- und Innenrand) */
  m[2 * 6 + 2] = 0; m[2 * 6 + 3] = 0; m[3 * 6 + 2] = 0; m[3 * 6 + 3] = 0;
  var u2 = ZP.umrissPfad(m, 6, 6);
  gleich('Umriss mit Loch: 2 geschlossene Pfade', u2.pfade.length, 2);

  /* Leere Maske -> keine Pfade */
  gleich('Umriss leer -> 0 Pfade', ZP.umrissPfad(new Float32Array(36), 6, 6).pfade.length, 0);
})();

/* ============================================================================
   5. Leistungsmessung: 6000 × 4000 Foto (24 Megapixel)
   ============================================================================ */

(function testLeistung6000x4000() {
  var W = 6000, H = 4000;
  var px = new Uint8ClampedArray(W * H * 4);
  /* Himmel (oben) mit leichtem Verlauf, dunkle Landschaft unten -> realistische grosse Fläche */
  for (var y = 0; y < H; y++) {
    var himmel = y < 2200;
    var r = himmel ? 120 + ((y >> 6) & 15) : 40;
    var g = himmel ? 170 + ((y >> 6) & 15) : 90;
    var b = himmel ? 230 : 40;
    var zeile = y * W * 4;
    for (var x = 0; x < W; x++) {
      var i = zeile + x * 4;
      px[i] = r;
      px[i + 1] = g;
      px[i + 2] = b;
      px[i + 3] = 255;
    }
  }

  var t0 = Date.now();
  var resBen = ZP.auswaehlen(px, W, H, 1000, 1000, { toleranz: 32, benachbart: true, glaetten: true });
  var tBen = Date.now() - t0;

  var t1 = Date.now();
  var resGlob = ZP.auswaehlen(px, W, H, 1000, 1000, { toleranz: 32, benachbart: false, glaetten: true });
  var tGlob = Date.now() - t1;

  var t2 = Date.now();
  var trans = ZP.durchsichtigMachen(px, W, H, resBen.maske8);
  var tTrans = Date.now() - t2;

  var t3 = Date.now();
  var schnitt = ZP.ausschneiden(px, W, H, resBen.maske8);
  var tSchnitt = Date.now() - t3;

  var t4 = Date.now();
  var umriss = ZP.umrissPfad(resBen.maske8, W, H);
  var tUmriss = Date.now() - t4;

  /* 2200 volle Himmelszeilen + 1 geglättete Saumzeile (y=2200, Abstand 190-32=158 < 216) */
  pruefe('6000×4000 benachbart findet 2200 Himmelszeilen + 1 Saumzeile', resBen.anzahl === 6000 * 2201);
  pruefe('6000×4000 global findet gleiche Fläche', resGlob.anzahl === resBen.anzahl);
  pruefe('6000×4000 durchsichtigMachen liefert PNG', trans && trans.format === 'image/png');
  pruefe('6000×4000 ausschneiden liefert 6000×2201 PNG', schnitt && schnitt.breite === 6000 && schnitt.hoehe === 2201);
  pruefe('6000×4000 umrissPfad liefert 1 Rechteck-Pfad mit 4 Ecken', umriss.pfade.length === 1 && umriss.pfade[0].length === 4);

  console.log('MESSUNG 6000x4000 (24 MP):');
  console.log('  benachbart + glaetten: ' + tBen + ' ms');
  console.log('  global + glaetten:     ' + tGlob + ' ms');
  console.log('  durchsichtigMachen:    ' + tTrans + ' ms');
  console.log('  ausschneiden:          ' + tSchnitt + ' ms');
  console.log('  umrissPfad:            ' + tUmriss + ' ms');
})();

console.log('\nzauberstab-pixel: ' + ok + ' bestanden, ' + fehler + ' fehlgeschlagen.');
process.exit(fehler > 0 ? 1 : 0);
