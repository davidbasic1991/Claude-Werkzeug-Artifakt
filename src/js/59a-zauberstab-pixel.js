/* == zauberstab-pixel.js: Pixel-Zauberstab (Vorlage: PhotoCraft, Apache-2.0 / MIT) ==
   Eigenständiger ES5-Baustein ohne Oberfläche und ohne externe Bibliotheken.
   Eingabe: 8-Bit-RGBA-Pixel, Breite, Höhe, Klickpunkt, Einstellungen.
   Ausgabe: Deckungsmaske 0..1 je Pixel (quantisiert auf 8-Bit-Raster wie PhotoCraft GRAY8),
   Masken-Operationen, Umriss-Pfad für wandernde Striche und Bildaktionen (PNG). */
(function (root) {
  'use strict';

  var AUFNAHMEBEREICHE = [1, 3, 5, 11, 31, 51, 101];
  var FRINGE_LEVELS = 216.0;

  var VORGABEN = {
    toleranz: 32,
    benachbart: true,
    glaetten: true,
    aufnahmebereich: 1,
    modus: 'neu'
  };

  /* ---------- Hilfsfunktionen ---------- */

  function klemme(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  /* Toleranz für Eingabefelder: rundet auf ganze Zahl und klemmt auf 0..255 (wand_tolerance_field_tests.rs) */
  function rundeToleranz(v) {
    var n = Number(v);
    if (!isFinite(n)) return VORGABEN.toleranz;
    return klemme(Math.round(n), 0, 255);
  }

  function deckung8(v) {
    if (!(v > 0)) return 0;
    if (v >= 1) return 255;
    return Math.floor(v * 255.0 + 0.5);
  }

  function normalisiereModus(modus) {
    if (!modus) return 'neu';
    var m = String(modus).toLowerCase();
    if (m === 'neu' || m === 'replace') return 'neu';
    if (m === 'hinzufuegen' || m === 'add') return 'hinzufuegen';
    if (m === 'abziehen' || m === 'subtract') return 'abziehen';
    if (m === 'schnittmenge' || m === 'intersect') return 'schnittmenge';
    return 'neu';
  }

  function pruefeAufnahmebereich(groesse) {
    if (groesse === undefined || groesse === null) return 1;
    var g = Number(groesse);
    for (var i = 0; i < AUFNAHMEBEREICHE.length; i++) {
      if (AUFNAHMEBEREICHE[i] === g) return g;
    }
    throw new Error('Ungueltiger Aufnahmebereich: ' + groesse + ' (erlaubt: 1, 3, 5, 11, 31, 51, 101)');
  }

  /* Konvertiert eine Eingabemaske (Float32Array 0..1 oder Uint8Array 0..255) in Uint8Array(n) */
  function zuMaske8(maske, n) {
    if (!maske || maske.length < n) return null;
    if (maske instanceof Uint8Array || maske instanceof Uint8ClampedArray) {
      return maske;
    }
    var out = new Uint8Array(n);
    for (var i = 0; i < n; i++) {
      out[i] = deckung8(maske[i]);
    }
    return out;
  }

  function maske8ZuFloat(m8) {
    var n = m8.length;
    var out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var v = m8[i];
      if (v !== 0) out[i] = v / 255.0;
    }
    return out;
  }

  /* ---------- Aufnahmebereich (wand_average, selection_cmds.rs:159-182) ---------- */

  /* Alpha-gewichteter RGB-Mittelwert im geclippten groesse×groesse-Quadrat um (x, y)
     mit dem Alpha des Klickpixels. Gibt null zurück für Punktprobe (1), Klick ausserhalb
     oder wenn alle Pixel im Quadrat Alpha 0 haben. */
  function aufnahmebereichMittel(pixel, breite, hoehe, x, y, groesse) {
    var g = pruefeAufnahmebereich(groesse);
    var px = Math.floor(x);
    var py = Math.floor(y);
    if (g <= 1 || px < 0 || py < 0 || px >= breite || py >= hoehe) return null;
    if (!pixel || pixel.length < breite * hoehe * 4) return null;

    var r = (g - 1) >> 1;
    var x0 = px - r; if (x0 < 0) x0 = 0;
    var y0 = py - r; if (y0 < 0) y0 = 0;
    var x1 = px + r + 1; if (x1 > breite) x1 = breite;
    var y1 = py + r + 1; if (y1 > hoehe) y1 = hoehe;

    var sumR = 0, sumG = 0, sumB = 0, gewicht = 0;
    for (var yy = y0; yy < y1; yy++) {
      var zeile = yy * breite;
      for (var xx = x0; xx < x1; xx++) {
        var idx = (zeile + xx) * 4;
        var a = pixel[idx + 3];
        if (a !== 0) {
          sumR += pixel[idx] * a;
          sumG += pixel[idx + 1] * a;
          sumB += pixel[idx + 2] * a;
          gewicht += a;
        }
      }
    }
    if (gewicht === 0) return null;

    var halb = Math.floor(gewicht / 2);
    var avgR = Math.floor((sumR + halb) / gewicht); if (avgR > 255) avgR = 255;
    var avgG = Math.floor((sumG + halb) / gewicht); if (avgG > 255) avgG = 255;
    var avgB = Math.floor((sumB + halb) / gewicht); if (avgB > 255) avgB = 255;
    var seedIdx = (py * breite + px) * 4;
    return [avgR, avgG, avgB, pixel[seedIdx + 3]];
  }

  /* ---------- Glättungs-Saum (fringe_coverage, selection.rs:235-256) ---------- */

  function saumDeckung(ueber, alpha) {
    var k1 = 1.0 - (ueber > 0 ? ueber : 0) / FRINGE_LEVELS;
    if (k1 <= 0) return 0;
    if (k1 > 1) k1 = 1;
    var k2 = alpha / 255.0;
    if (k2 <= 0) return 0;
    if (k2 > 1) k2 = 1;
    return Math.round(k1 * k2 * 255.0);
  }

  /* ---------- Kern-Algorithmus: wand_region (selection.rs:412-510) ---------- */

  /* Berechnet die ausgewählte Region (Bounding-Box + 8-Bit-Maske innerhalb der Box).
     Gibt null zurück, wenn der Klick ausserhalb liegt oder nichts getroffen wurde. */
  function berechneRegion(pixel, breite, hoehe, x, y, opt) {
    opt = opt || {};
    var w = breite | 0;
    var h = hoehe | 0;
    if (w <= 0 || h <= 0) return null;
    var n = w * h;
    if (!pixel || pixel.length < n * 4) return null;

    var sx = Math.floor(x);
    var sy = Math.floor(y);
    if (!isFinite(sx) || !isFinite(sy) || sx < 0 || sy < 0 || sx >= w || sy >= h) {
      return null;
    }

    var toleranz = opt.toleranz !== undefined ? Number(opt.toleranz) : VORGABEN.toleranz;
    if (!isFinite(toleranz)) toleranz = VORGABEN.toleranz;
    var tol = Math.floor(Math.max(0.0, toleranz + 1e-3));

    var benachbart = opt.benachbart !== undefined ? !!opt.benachbart : VORGABEN.benachbart;
    var glaetten = opt.glaetten !== undefined ? !!opt.glaetten : VORGABEN.glaetten;
    var aufnahme = pruefeAufnahmebereich(opt.aufnahmebereich);
    var modus = normalisiereModus(opt.modus);

    /* Subtract / Intersect mit Benachbart wachsen nur durch bestehende Auswahl (>= 0.5) */
    var innerhalb = null;
    if (benachbart && (modus === 'abziehen' || modus === 'schnittmenge') && opt.maske) {
      if (opt.maske.length >= n) {
        innerhalb = opt.maske;
      }
    }
    var innerhalbIst8 = innerhalb instanceof Uint8Array || innerhalb instanceof Uint8ClampedArray;
    var seedPos = sy * w + sx;
    if (innerhalb) {
      var sv = innerhalb[seedPos];
      if (innerhalbIst8 ? sv < 128 : sv < 0.5) return null;
    }

    var seedIdx = seedPos * 4;
    var sR = pixel[seedIdx];
    var sG = pixel[seedIdx + 1];
    var sB = pixel[seedIdx + 2];
    var sA = pixel[seedIdx + 3];

    var ref = opt.referenz || aufnahmebereichMittel(pixel, w, h, sx, sy, aufnahme);
    var tR = ref ? ref[0] : sR;
    var tG = ref ? ref[1] : sG;
    var tB = ref ? ref[2] : sB;
    var tA = ref ? ref[3] : sA;

    /* Ähnlichkeitsprüfung nach MatchRule::Wand (selection.rs:433) */
    var seedOk;
    if (tA === 0 && sA === 0) {
      seedOk = true;
    } else {
      var dr0 = sR - tR; if (dr0 < 0) dr0 = -dr0;
      var dg0 = sG - tG; if (dg0 < 0) dg0 = -dg0;
      var db0 = sB - tB; if (db0 < 0) db0 = -db0;
      var da0 = sA - tA; if (da0 < 0) da0 = -da0;
      seedOk = dr0 <= tol && dg0 <= tol && db0 <= tol && da0 <= tol;
    }
    if (!seedOk) return null;

    var marks = new Uint8Array(n);
    var bx0 = w, by0 = h, bx1 = -1, by1 = -1;

    if (benachbart) {
      /* Scanline-Span-Fill mit flachem Int32Array-Stapel (kein Objekt-GC bei 6000x4000) */
      var stapelKap = 4096;
      var stapel = new Int32Array(stapelKap);
      var sp = 0;
      stapel[sp++] = sx;
      stapel[sp++] = sy;

      while (sp > 0) {
        var cy = stapel[--sp];
        var cx = stapel[--sp];
        var zeile = cy * w;
        if (marks[zeile + cx] !== 0) continue;

        /* Nach links ausdehnen */
        var l = cx;
        while (l > 0) {
          var posL = zeile + l - 1;
          if (marks[posL] !== 0) break;
          if (innerhalb && (innerhalbIst8 ? innerhalb[posL] < 128 : innerhalb[posL] < 0.5)) break;
          var idxL = posL * 4;
          var pA = pixel[idxL + 3];
          if (!(tA === 0 && pA === 0)) {
            var dR = pixel[idxL] - tR; if (dR < 0) dR = -dR; if (dR > tol) break;
            var dG = pixel[idxL + 1] - tG; if (dG < 0) dG = -dG; if (dG > tol) break;
            var dB = pixel[idxL + 2] - tB; if (dB < 0) dB = -dB; if (dB > tol) break;
            var dA = pA - tA; if (dA < 0) dA = -dA; if (dA > tol) break;
          }
          l--;
        }

        /* Nach rechts ausdehnen */
        var r = cx;
        while (r + 1 < w) {
          var posR = zeile + r + 1;
          if (marks[posR] !== 0) break;
          if (innerhalb && (innerhalbIst8 ? innerhalb[posR] < 128 : innerhalb[posR] < 0.5)) break;
          var idxR = posR * 4;
          var pAR = pixel[idxR + 3];
          if (!(tA === 0 && pAR === 0)) {
            var dRR = pixel[idxR] - tR; if (dRR < 0) dRR = -dRR; if (dRR > tol) break;
            var dGR = pixel[idxR + 1] - tG; if (dGR < 0) dGR = -dGR; if (dGR > tol) break;
            var dBR = pixel[idxR + 2] - tB; if (dBR < 0) dBR = -dBR; if (dBR > tol) break;
            var dAR = pAR - tA; if (dAR < 0) dAR = -dAR; if (dAR > tol) break;
          }
          r++;
        }

        marks.fill(255, zeile + l, zeile + r + 1);
        if (l < bx0) bx0 = l;
        if (r > bx1) bx1 = r;
        if (cy < by0) by0 = cy;
        if (cy > by1) by1 = cy;

        /* Nachbarzeilen oben und unten nach neuen Seeds absuchen */
        for (var dir = -1; dir <= 1; dir += 2) {
          var ny = cy + dir;
          if (ny < 0 || ny >= h) continue;
          var nzeile = ny * w;
          var imLauf = false;
          for (var nx = l; nx <= r; nx++) {
            var npos = nzeile + nx;
            var ok = false;
            if (marks[npos] === 0 && (!innerhalb || (innerhalbIst8 ? innerhalb[npos] >= 128 : innerhalb[npos] >= 0.5))) {
              var nidx = npos * 4;
              var npA = pixel[nidx + 3];
              if (tA === 0 && npA === 0) {
                ok = true;
              } else {
                var ndR = pixel[nidx] - tR; if (ndR < 0) ndR = -ndR;
                if (ndR <= tol) {
                  var ndG = pixel[nidx + 1] - tG; if (ndG < 0) ndG = -ndG;
                  if (ndG <= tol) {
                    var ndB = pixel[nidx + 2] - tB; if (ndB < 0) ndB = -ndB;
                    if (ndB <= tol) {
                      var ndA = npA - tA; if (ndA < 0) ndA = -ndA;
                      if (ndA <= tol) ok = true;
                    }
                  }
                }
              }
            }
            if (ok && !imLauf) {
              if (sp + 2 > stapelKap) {
                stapelKap = stapelKap * 2;
                var neuStapel = new Int32Array(stapelKap);
                neuStapel.set(stapel);
                stapel = neuStapel;
              }
              stapel[sp++] = nx;
              stapel[sp++] = ny;
            }
            imLauf = ok;
          }
        }
      }
    } else {
      /* Globaler Scan über alle Pixel */
      for (var gy = 0; gy < h; gy++) {
        var gzeile = gy * w;
        var gIdx = gzeile * 4;
        for (var gx = 0; gx < w; gx++, gIdx += 4) {
          var gpA = pixel[gIdx + 3];
          var treffer;
          if (tA === 0 && gpA === 0) {
            treffer = true;
          } else {
            var gdR = pixel[gIdx] - tR; if (gdR < 0) gdR = -gdR;
            var gdG = pixel[gIdx + 1] - tG; if (gdG < 0) gdG = -gdG;
            var gdB = pixel[gIdx + 2] - tB; if (gdB < 0) gdB = -gdB;
            var gdA = gpA - tA; if (gdA < 0) gdA = -gdA;
            treffer = gdR <= tol && gdG <= tol && gdB <= tol && gdA <= tol;
          }
          if (treffer) {
            marks[gzeile + gx] = 255;
            if (gx < bx0) bx0 = gx;
            if (gx > bx1) bx1 = gx;
            if (gy < by0) by0 = gy;
            if (gy > by1) by1 = gy;
          }
        }
      }
    }

    if (bx1 < 0) return null;

    var pad = glaetten ? 1 : 0;
    var x0 = bx0 - pad; if (x0 < 0) x0 = 0;
    var y0 = by0 - pad; if (y0 < 0) y0 = 0;
    var x1 = bx1 + 1 + pad; if (x1 > w) x1 = w;
    var y1 = by1 + 1 + pad; if (y1 > h) y1 = h;
    var bw = x1 - x0;
    var bh = y1 - y0;
    var maske8 = new Uint8Array(bw * bh);

    for (var yy = 0; yy < bh; yy++) {
      var ay = y0 + yy;
      var aZeile = ay * w;
      var oZeile = yy * bw;
      for (var xx = 0; xx < bw; xx++) {
        var ax = x0 + xx;
        var v = marks[aZeile + ax];
        if (v !== 0) {
          maske8[oZeile + xx] = 255;
        } else if (glaetten) {
          /* Prüfe 8-Nachbarschaft in marks */
          var beruehrt = false;
          var ny0 = ay > 0 ? ay - 1 : 0;
          var ny1 = ay + 1 < h ? ay + 1 : h - 1;
          var nx0 = ax > 0 ? ax - 1 : 0;
          var nx1 = ax + 1 < w ? ax + 1 : w - 1;
          for (var ky = ny0; ky <= ny1 && !beruehrt; ky++) {
            var kZeile = ky * w;
            for (var kx = nx0; kx <= nx1; kx++) {
              if ((kx !== ax || ky !== ay) && marks[kZeile + kx] !== 0) {
                beruehrt = true;
                break;
              }
            }
          }
          if (beruehrt) {
            var fIdx = (aZeile + ax) * 4;
            var fA = pixel[fIdx + 3];
            var minA = fA < tA ? fA : tA;
            if (minA > 0) {
              var fdR = pixel[fIdx] - tR; if (fdR < 0) fdR = -fdR;
              var fdG = pixel[fIdx + 1] - tG; if (fdG < 0) fdG = -fdG;
              var fdB = pixel[fIdx + 2] - tB; if (fdB < 0) fdB = -fdB;
              var maxD = fdR > fdG ? fdR : fdG;
              if (fdB > maxD) maxD = fdB;
              maske8[oZeile + xx] = saumDeckung(maxD - tol, minA);
            }
          }
        }
      }
    }

    return {
      x0: x0,
      y0: y0,
      x1: x1,
      y1: y1,
      breite: bw,
      hoehe: bh,
      maske8: maske8
    };
  }

  /* ---------- Masken-Kombination (combine_mask.rs:84-89) ---------- */

  function kombiniere8(alt8, neu8, modus) {
    var m = normalisiereModus(modus);
    var n = neu8 ? neu8.length : (alt8 ? alt8.length : 0);
    var out = new Uint8Array(n);
    var i;
    if (m === 'neu' || (!alt8 && m === 'hinzufuegen')) {
      if (neu8) out.set(neu8);
      return out;
    }
    if (!alt8) {
      /* abziehen / schnittmenge ohne bestehende Maske -> leer */
      return out;
    }
    if (!neu8) {
      if (m === 'hinzufuegen' || m === 'abziehen') out.set(alt8);
      return out;
    }
    if (m === 'hinzufuegen') {
      for (i = 0; i < n; i++) {
        var a1 = alt8[i], b1 = neu8[i];
        out[i] = a1 > b1 ? a1 : b1;
      }
    } else if (m === 'abziehen') {
      for (i = 0; i < n; i++) {
        var d = alt8[i] - neu8[i];
        out[i] = d > 0 ? d : 0;
      }
    } else if (m === 'schnittmenge') {
      for (i = 0; i < n; i++) {
        var a3 = alt8[i], b3 = neu8[i];
        out[i] = a3 < b3 ? a3 : b3;
      }
    }
    return out;
  }

  function kombiniere(altMaske, neuMaske, modus) {
    var n = neuMaske ? neuMaske.length : (altMaske ? altMaske.length : 0);
    var alt8 = altMaske ? zuMaske8(altMaske, n) : null;
    var neu8 = neuMaske ? zuMaske8(neuMaske, n) : null;
    return maske8ZuFloat(kombiniere8(alt8, neu8, modus));
  }

  /* Kombiniert eine bestehende Vollbild-Maske mit einer Region ohne volle Zwischenmaske */
  function kombiniereMitRegion8(alt8, region, breite, hoehe, modus) {
    var m = normalisiereModus(modus);
    var n = breite * hoehe;
    var out = new Uint8Array(n);
    if (!region) {
      if (alt8 && (m === 'hinzufuegen' || m === 'abziehen')) out.set(alt8);
      return out;
    }
    var x0 = region.x0, y0 = region.y0, bw = region.breite, bh = region.hoehe;
    var rMaske = region.maske8;
    var yy, xx, oPos, rPos, aVal, nVal;

    if (m === 'neu' || (!alt8 && m === 'hinzufuegen')) {
      for (yy = 0; yy < bh; yy++) {
        oPos = (y0 + yy) * breite + x0;
        rPos = yy * bw;
        out.set(rMaske.subarray(rPos, rPos + bw), oPos);
      }
      return out;
    }
    if (!alt8) {
      return out;
    }
    if (m === 'hinzufuegen') {
      out.set(alt8);
      for (yy = 0; yy < bh; yy++) {
        oPos = (y0 + yy) * breite + x0;
        rPos = yy * bw;
        for (xx = 0; xx < bw; xx++) {
          aVal = out[oPos + xx];
          nVal = rMaske[rPos + xx];
          if (nVal > aVal) out[oPos + xx] = nVal;
        }
      }
    } else if (m === 'abziehen') {
      out.set(alt8);
      for (yy = 0; yy < bh; yy++) {
        oPos = (y0 + yy) * breite + x0;
        rPos = yy * bw;
        for (xx = 0; xx < bw; xx++) {
          aVal = out[oPos + xx] - rMaske[rPos + xx];
          out[oPos + xx] = aVal > 0 ? aVal : 0;
        }
      }
    } else if (m === 'schnittmenge') {
      for (yy = 0; yy < bh; yy++) {
        oPos = (y0 + yy) * breite + x0;
        rPos = yy * bw;
        for (xx = 0; xx < bw; xx++) {
          aVal = alt8[oPos + xx];
          nVal = rMaske[rPos + xx];
          out[oPos + xx] = aVal < nVal ? aVal : nVal;
        }
      }
    }
    return out;
  }

  /* ---------- Hauptfunktion: auswaehlen ---------- */

  function auswaehlen(pixel, breite, hoehe, x, y, opt) {
    opt = opt || {};
    var w = breite | 0;
    var h = hoehe | 0;
    if (w <= 0 || h <= 0) {
      return { maske: new Float32Array(0), maske8: new Uint8Array(0), box: null, anzahl: 0 };
    }
    var n = w * h;
    var modus = normalisiereModus(opt.modus);
    var alt8 = opt.maske ? zuMaske8(opt.maske, n) : null;
    var region = berechneRegion(pixel, w, h, x, y, opt);
    var ergebnis8 = kombiniereMitRegion8(alt8, region, w, h, modus);
    var maske = maske8ZuFloat(ergebnis8);
    var info = maskeInfo8(ergebnis8, w, h);
    return {
      maske: maske,
      maske8: ergebnis8,
      box: info.box,
      anzahl: info.anzahl
    };
  }

  /* ---------- Umkehren, Abwählen, Bounding-Box (inverse.rs:58-60) ---------- */

  function umkehren(maske) {
    if (!maske) return new Float32Array(0);
    var n = maske.length;
    var m8 = zuMaske8(maske, n);
    var out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var inv = 255 - m8[i];
      if (inv !== 0) out[i] = inv / 255.0;
    }
    return out;
  }

  function allesAbwaehlen(breite, hoehe) {
    var w = breite | 0;
    var h = hoehe | 0;
    if (w <= 0 || h <= 0) return new Float32Array(0);
    return new Float32Array(w * h);
  }

  function maskeInfo8(m8, breite, hoehe) {
    var x0 = breite, y0 = hoehe, x1 = -1, y1 = -1, anzahl = 0;
    for (var y = 0; y < hoehe; y++) {
      var z = y * breite;
      for (var x = 0; x < breite; x++) {
        if (m8[z + x] > 0) {
          anzahl++;
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (anzahl === 0) return { box: null, anzahl: 0 };
    return {
      box: { x: x0, y: y0, breite: x1 - x0 + 1, hoehe: y1 - y0 + 1 },
      anzahl: anzahl
    };
  }

  function maskeBox(maske, breite, hoehe) {
    if (!maske || breite <= 0 || hoehe <= 0) return null;
    var m8 = zuMaske8(maske, breite * hoehe);
    if (!m8) return null;
    return maskeInfo8(m8, breite, hoehe).box;
  }

  /* ---------- Umriss-Pfad für wandernde Striche ---------- */

  /* Extrahiert geschlossene Umriss-Polygone entlang der Pixelkanten (Standard-Schwelle 0.5).
     Gibt { pfade: [ [{x, y}, ...], ... ], svgPfad: 'M...L...Z ...' } zurück. */
  function umrissPfad(maske, breite, hoehe, schwelle) {
    var w = breite | 0;
    var h = hoehe | 0;
    if (!maske || w <= 0 || h <= 0 || maske.length < w * h) {
      return { pfade: [], svgPfad: '' };
    }
    var ist8 = maske instanceof Uint8Array || maske instanceof Uint8ClampedArray;
    var grenze = schwelle !== undefined ? Number(schwelle) : 0.5;
    var grenze8 = deckung8(grenze);

    function drin(x, y) {
      if (x < 0 || y < 0 || x >= w || y >= h) return false;
      var v = maske[y * w + x];
      return ist8 ? v >= grenze8 : v >= grenze;
    }

    /* Gerichtete Kanten im Uhrzeigersinn um ausgewählte Bereiche sammeln:
       Richtungen: 0 = rechts (+1,0), 1 = unten (0,+1), 2 = links (-1,0), 3 = oben (0,-1).
       Startpunkt-Schlüssel: y * (w + 1) + x. Jeder Knoten hat höchstens 2 ausgehende Kanten. */
    var stride = w + 1;
    var kanten = Object.create(null);
    var anzahlKanten = 0;

    function fuegeHinzu(x1, y1, x2, y2, dir) {
      var k = y1 * stride + x1;
      var eintrag = { x1: x1, y1: y1, x2: x2, y2: y2, dir: dir, genutzt: false };
      if (!kanten[k]) kanten[k] = [eintrag];
      else kanten[k].push(eintrag);
      anzahlKanten++;
    }

    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        if (!drin(x, y)) continue;
        if (!drin(x, y - 1)) fuegeHinzu(x, y, x + 1, y, 0);
        if (!drin(x + 1, y)) fuegeHinzu(x + 1, y, x + 1, y + 1, 1);
        if (!drin(x, y + 1)) fuegeHinzu(x + 1, y + 1, x, y + 1, 2);
        if (!drin(x - 1, y)) fuegeHinzu(x, y + 1, x, y, 3);
      }
    }

    if (anzahlKanten === 0) return { pfade: [], svgPfad: '' };

    var pfade = [];
    var svgTeile = [];
    var schluessel = Object.keys(kanten);

    for (var si = 0; si < schluessel.length; si++) {
      var liste = kanten[schluessel[si]];
      for (var li = 0; li < liste.length; li++) {
        var start = liste[li];
        if (start.genutzt) continue;

        var roh = [];
        var aktuell = start;
        while (aktuell && !aktuell.genutzt) {
          aktuell.genutzt = true;
          roh.push({ x: aktuell.x1, y: aktuell.y1, dir: aktuell.dir });
          var zielKey = aktuell.y2 * stride + aktuell.x2;
          var folge = kanten[zielKey];
          var naechste = null;
          if (folge) {
            /* Bei Sattelpunkten (2 ausgehende Kanten): Rechtsabbiegen bevorzugen (dir + 1) % 4 */
            var rechtsDir = (aktuell.dir + 1) & 3;
            for (var fi = 0; fi < folge.length; fi++) {
              if (!folge[fi].genutzt) {
                if (folge[fi].dir === rechtsDir) {
                  naechste = folge[fi];
                  break;
                }
                if (!naechste) naechste = folge[fi];
              }
            }
          }
          aktuell = naechste;
        }

        /* Kollineare Zwischenpunkte entfernen */
        var vereinfacht = [];
        var mLen = roh.length;
        for (var ri = 0; ri < mLen; ri++) {
          var prevDir = roh[(ri + mLen - 1) % mLen].dir;
          var cur = roh[ri];
          if (cur.dir !== prevDir) {
            vereinfacht.push({ x: cur.x, y: cur.y });
          }
        }
        if (vereinfacht.length >= 3) {
          pfade.push(vereinfacht);
          var d = 'M' + vereinfacht[0].x + ' ' + vereinfacht[0].y;
          for (var pi = 1; pi < vereinfacht.length; pi++) {
            d += ' L' + vereinfacht[pi].x + ' ' + vereinfacht[pi].y;
          }
          d += ' Z';
          svgTeile.push(d);
        }
      }
    }

    return { pfade: pfade, svgPfad: svgTeile.join(' ') };
  }

  /* ---------- Bildaktionen (Ergebnis immer PNG für Transparenz) ---------- */

  /* a) Auswahl durchsichtig machen (Glättung wirkt als weicher Rand) */
  function durchsichtigMachen(pixel, breite, hoehe, maske) {
    var w = breite | 0;
    var h = hoehe | 0;
    var n = w * h;
    if (!pixel || pixel.length < n * 4 || !maske || maske.length < n) {
      return null;
    }
    var m8 = zuMaske8(maske, n);
    var out = new Uint8ClampedArray(n * 4);
    for (var i = 0; i < n; i++) {
      var idx = i * 4;
      var m = m8[i];
      if (m === 0) {
        out[idx] = pixel[idx];
        out[idx + 1] = pixel[idx + 1];
        out[idx + 2] = pixel[idx + 2];
        out[idx + 3] = pixel[idx + 3];
      } else if (m === 255) {
        out[idx] = 0;
        out[idx + 1] = 0;
        out[idx + 2] = 0;
        out[idx + 3] = 0;
      } else {
        var neuA = Math.round(pixel[idx + 3] * (255 - m) / 255.0);
        if (neuA <= 0) {
          out[idx] = 0;
          out[idx + 1] = 0;
          out[idx + 2] = 0;
          out[idx + 3] = 0;
        } else {
          out[idx] = pixel[idx];
          out[idx + 1] = pixel[idx + 1];
          out[idx + 2] = pixel[idx + 2];
          out[idx + 3] = neuA;
        }
      }
    }
    return { pixel: out, breite: w, hoehe: h, format: 'image/png' };
  }

  /* b) Auswahl als neues Bild ausschneiden (zugeschnitten auf ihre Fläche, PNG) */
  function ausschneiden(pixel, breite, hoehe, maske) {
    var w = breite | 0;
    var h = hoehe | 0;
    var n = w * h;
    if (!pixel || pixel.length < n * 4 || !maske || maske.length < n) {
      return null;
    }
    var m8 = zuMaske8(maske, n);
    var info = maskeInfo8(m8, w, h);
    if (!info.box) return null;

    var box = info.box;
    var out = new Uint8ClampedArray(box.breite * box.hoehe * 4);
    for (var yy = 0; yy < box.hoehe; yy++) {
      var sy = box.y + yy;
      for (var xx = 0; xx < box.breite; xx++) {
        var sx = box.x + xx;
        var sPos = sy * w + sx;
        var m = m8[sPos];
        var dIdx = (yy * box.breite + xx) * 4;
        if (m === 0) {
          out[dIdx] = 0;
          out[dIdx + 1] = 0;
          out[dIdx + 2] = 0;
          out[dIdx + 3] = 0;
        } else {
          var sIdx = sPos * 4;
          var neuA = m === 255 ? pixel[sIdx + 3] : Math.round(pixel[sIdx + 3] * m / 255.0);
          if (neuA <= 0) {
            out[dIdx] = 0;
            out[dIdx + 1] = 0;
            out[dIdx + 2] = 0;
            out[dIdx + 3] = 0;
          } else {
            out[dIdx] = pixel[sIdx];
            out[dIdx + 1] = pixel[sIdx + 1];
            out[dIdx + 2] = pixel[sIdx + 2];
            out[dIdx + 3] = neuA;
          }
        }
      }
    }
    return {
      pixel: out,
      breite: box.breite,
      hoehe: box.hoehe,
      x: box.x,
      y: box.y,
      format: 'image/png'
    };
  }

  /* ---------- Export ---------- */

  var api = {
    VORGABEN: VORGABEN,
    AUFNAHMEBEREICHE: AUFNAHMEBEREICHE,
    rundeToleranz: rundeToleranz,
    aufnahmebereichMittel: aufnahmebereichMittel,
    berechneRegion: berechneRegion,
    auswaehlen: auswaehlen,
    kombiniere: kombiniere,
    umkehren: umkehren,
    allesAbwaehlen: allesAbwaehlen,
    maskeBox: maskeBox,
    umrissPfad: umrissPfad,
    durchsichtigMachen: durchsichtigMachen,
    ausschneiden: ausschneiden
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else if (root) {
    if (root.LW) root.LW.zauberstabPixel = api;
    root.ZauberstabPixel = api;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
