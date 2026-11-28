/* == 40-export-pdf.js: PDF und Broschüre (W38/P28). Besitzer: Paket «PDF und Broschüre» ==
   Das PDF entsteht aus den Positionen im DOM: jede Seite wird frisch dargestellt (LW.editor.rendereSeite), jedes Wort vermessen
   und an seiner Stelle als echter Text gesetzt. Zeilenumbrüche sind darum genau wie am Bildschirm.
   Bilder (Blocktyp «bild») werden an ihrer Stelle eingesetzt, Ausfüllfelder (Blocktyp «feld») als Kasten oder, beim ausfüllbaren PDF, als echte
   Formularfelder. Zeichen, die Inter nicht hat (Emoji), kommen als kleines Bild hinein und werden gemeldet. LW.pdf.bytes(doc, { art }) für andere Module.
   Etappe 4: gezeichnet wird Ebene für Ebene (Hintergrund, Masterelemente, Rahmen in Stapelfolge, Foliennummer, Kopf- und Fusszeile). Objekte
   (freie Bilder, Formen …) kommen über LW.objekte.alsPng als Bild hinein, gedrehte Rahmen (auch Textrahmen) werden um ihre Mitte gedreht, Links und
   Sprünge an Objekten werden zu anklickbaren Flächen.
   Bibliotheken (pdf-lib, fontkit) werden erst beim Export geladen. Die Schrift Inter liegt als WOFF2 vor; ein PDF braucht TrueType.
   Darum wird die WOFF2-Datei hier in eine TrueType-Schrift umgebaut (Regular, Fett als echte Instanz der variablen Schrift, Kursiv). */
(function () {
  'use strict';
  var LW = window.LW, el = LW.ui.el, ui = LW.ui, E = LW.editor;
  var URL_PDFLIB = 'lib/pdf-lib.min.js'   /* pdf-lib 1.17.1, liegt bei der Seite (kein Netz nötig) */;
  var URL_FONTKIT = 'lib/fontkit.umd.min.js'   /* @pdf-lib/fontkit 1.1.1 */;
  var MM = 72 / 25.4;                     // pt je mm
  var PDF = LW.pdf = { laeuft: false };

  /* ======================= Schrift: WOFF2 -> TrueType ======================= */
  /* fontkit entpackt WOFF2, baut die Glyphen aber nicht als Bytes zurück. Hier werden die Umrisse wieder als glyf/loca geschrieben.
     gewicht (z. B. 700): die Umrisse werden mit den Variationsdaten (gvar, HVAR) der variablen Schrift verschoben. */
  function woff2ZuTtf(bytes, gewicht) {
    var fk = window.fontkit.create(bytes), i;
    fk._decompress();
    var puffer = fk.stream.buffer, tabs = fk.directory.tables, n = fk.numGlyphs;
    fk._transformGlyfTable();
    var proc = null, fkv = null;
    if (gewicht) {
      fkv = window.fontkit.create(bytes);
      fkv.variationCoords = fkv.fvar.axis.map(function (a) { return a.axisTag.trim() === 'wght' ? Math.max(a.minValue, Math.min(a.maxValue, gewicht)) : a.defaultValue; });
      proc = fkv._variationProcessor;
    }
    var vorbild = null;
    fk._transformedGlyphs.forEach(function (g) { if (!vorbild && g.points && g.points.length) vorbild = g.points[0]; });
    function punkt(x, y, an) { var p = vorbild.copy(); p.x = x; p.y = y; p.onCurve = !!an; p.endContour = true; return p; }
    function phantome() { return [punkt(0, 0), punkt(0, 0), punkt(0, 0), punkt(0, 0)]; }
    var gl = fk._transformedGlyphs.map(function (g, id) {
      if (g.numberOfContours > 0 && g.points && g.points.length) {
        var pts = g.points.map(function (p) { return p.copy(); });
        if (proc) { var alle = pts.concat(phantome()); proc.transformPoints(id, alle); pts = alle.slice(0, pts.length); }
        return { pts: pts };
      }
      if (g.numberOfContours < 0 && g.components && g.components.length) {
        var komp = g.components.map(function (c) { return { id: c.glyphID, dx: c.dx, dy: c.dy, sx: c.scaleX, sy: c.scaleY, s01: c.scale01, s10: c.scale10 }; });
        if (proc) {
          var al = komp.map(function (c) { return punkt(c.dx, c.dy, true); }).concat(phantome()); proc.transformPoints(id, al);
          komp.forEach(function (c, k) { c.dx = al[k].x; c.dy = al[k].y; });
        }
        return { komp: komp };
      }
      return {};
    });
    var boxen = {};
    function box(id, tiefe) {
      if (boxen[id]) return boxen[id];
      var g = gl[id], b = [0, 0, 0, 0];
      if (g.pts) {
        b = [1e9, 1e9, -1e9, -1e9];
        g.pts.forEach(function (p) { b[0] = Math.min(b[0], p.x); b[2] = Math.max(b[2], p.x); b[1] = Math.min(b[1], p.y); b[3] = Math.max(b[3], p.y); });
      } else if (g.komp && (tiefe || 0) < 8) {
        b = [1e9, 1e9, -1e9, -1e9];
        g.komp.forEach(function (c) {
          var cb = box(c.id, (tiefe || 0) + 1), sx = c.sx == null ? 1 : c.sx, sy = c.sy == null ? 1 : c.sy;
          b[0] = Math.min(b[0], cb[0] * sx + c.dx); b[2] = Math.max(b[2], cb[2] * sx + c.dx); b[1] = Math.min(b[1], cb[1] * sy + c.dy); b[3] = Math.max(b[3], cb[3] * sy + c.dy);
        });
        if (b[0] > b[2]) b = [0, 0, 0, 0];
      }
      return (boxen[id] = b.map(Math.round));
    }
    var teile = [], offs = [0], laenge = 0;
    var f214 = function (v) { return Math.round(v * 16384); };
    for (i = 0; i < n; i++) {
      var g = gl[i], b = null, o, bb;
      if (g.pts) {
        var ends = [], fl = [], xs = [], ys = [], px = 0, py = 0;
        bb = box(i);
        g.pts.forEach(function (p, k) {
          if (p.endContour) ends.push(k);
          var f = p.onCurve ? 1 : 0, dx = p.x - px, dy = p.y - py;
          if (dx === 0) f |= 0x10; else if (Math.abs(dx) < 256) { f |= 0x02 | (dx > 0 ? 0x10 : 0); xs.push([1, Math.abs(dx)]); } else xs.push([2, dx]);
          if (dy === 0) f |= 0x20; else if (Math.abs(dy) < 256) { f |= 0x04 | (dy > 0 ? 0x20 : 0); ys.push([1, Math.abs(dy)]); } else ys.push([2, dy]);
          fl.push(f); px = p.x; py = p.y;
        });
        var len = 10 + ends.length * 2 + 2 + fl.length;
        xs.forEach(function (c) { len += c[0]; }); ys.forEach(function (c) { len += c[0]; });
        b = new DataView(new ArrayBuffer((len + 3) & ~3));
        b.setInt16(0, ends.length); b.setInt16(2, bb[0]); b.setInt16(4, bb[1]); b.setInt16(6, bb[2]); b.setInt16(8, bb[3]); o = 10;
        ends.forEach(function (e) { b.setUint16(o, e); o += 2; });
        b.setUint16(o, 0); o += 2;
        fl.forEach(function (f) { b.setUint8(o++, f); });
        xs.forEach(function (c) { if (c[0] === 1) b.setUint8(o++, c[1]); else { b.setInt16(o, c[1]); o += 2; } });
        ys.forEach(function (c) { if (c[0] === 1) b.setUint8(o++, c[1]); else { b.setInt16(o, c[1]); o += 2; } });
      } else if (g.komp) {
        bb = box(i);
        var cl = 10;
        g.komp.forEach(function (c) { cl += 8 + ((c.s01 != null || c.s10 != null) ? 8 : (c.sx != null && c.sx !== 1) || (c.sy != null && c.sy !== 1) ? (c.sx !== c.sy ? 4 : 2) : 0); });
        b = new DataView(new ArrayBuffer((cl + 3) & ~3));
        b.setInt16(0, -1); b.setInt16(2, bb[0]); b.setInt16(4, bb[1]); b.setInt16(6, bb[2]); b.setInt16(8, bb[3]); o = 10;
        g.komp.forEach(function (c, k) {
          var f = 0x0003 | (k < g.komp.length - 1 ? 0x0020 : 0), s = 0;
          if (c.s01 != null || c.s10 != null) { f |= 0x0080; s = 8; }
          else if ((c.sx != null && c.sx !== 1) || (c.sy != null && c.sy !== 1)) { if (c.sx !== c.sy) { f |= 0x0040; s = 4; } else { f |= 0x0008; s = 2; } }
          b.setUint16(o, f); b.setUint16(o + 2, c.id); b.setInt16(o + 4, c.dx); b.setInt16(o + 6, c.dy); o += 8;
          if (s === 2) b.setInt16(o, f214(c.sx));
          else if (s === 4) { b.setInt16(o, f214(c.sx)); b.setInt16(o + 2, f214(c.sy)); }
          else if (s === 8) { b.setInt16(o, f214(c.sx)); b.setInt16(o + 2, f214(c.s01 || 0)); b.setInt16(o + 4, f214(c.s10 || 0)); b.setInt16(o + 6, f214(c.sy)); }
          o += s;
        });
      }
      if (b) { teile.push(new Uint8Array(b.buffer)); laenge += b.byteLength; }
      offs.push(laenge);
    }
    var glyf = new Uint8Array(laenge), pos = 0;
    teile.forEach(function (t) { glyf.set(t, pos); pos += t.length; });
    var loca = new Uint8Array((n + 1) * 4), lv = new DataView(loca.buffer);
    offs.forEach(function (v, k) { lv.setUint32(k * 4, v); });
    function roh(tag) { var e = tabs[tag]; return e ? new Uint8Array(puffer.slice(e.offset, e.offset + (e.transformLength != null ? e.transformLength : e.length))) : null; }
    var out = { glyf: glyf, loca: loca };
    ['head', 'hhea', 'maxp', 'cmap', 'OS/2', 'name', 'GSUB', 'GDEF', 'hmtx'].forEach(function (t) { var r = roh(t); if (r) out[t] = r; });
    if (gewicht) {
      var hm = new Uint8Array(n * 4), hv = new DataView(hm.buffer);
      for (i = 0; i < n; i++) {
        hv.setUint16(i * 4, Math.max(0, Math.round(fk.getGlyph(i).advanceWidth + proc.getAdvanceAdjustment(i, fkv.HVAR))));
        hv.setInt16(i * 4 + 2, box(i)[0]);
      }
      out.hmtx = hm;
      new DataView(out.hhea.buffer, out.hhea.byteOffset).setUint16(34, n);
    }
    var hd = new DataView(out.head.buffer, out.head.byteOffset); hd.setInt16(50, 1); hd.setUint32(8, 0);
    var post = new Uint8Array(32); new DataView(post.buffer).setUint32(0, 0x00030000); out.post = post;
    var hh = new DataView(out.hhea.buffer, out.hhea.byteOffset);
    return { sfnt: baueSfnt(out), asc: hh.getInt16(4), desc: hh.getInt16(6) };
  }
  function baueSfnt(tabellen) {
    var tags = Object.keys(tabellen).sort(), nt = tags.length, off = 12 + 16 * nt, i, total = off;
    tags.forEach(function (t) { total += (tabellen[t].length + 3) & ~3; });
    var buf = new Uint8Array(total), dv = new DataView(buf.buffer);
    dv.setUint32(0, 0x00010000); dv.setUint16(4, nt);
    var sr = 1, es = 0; while (sr * 2 <= nt) { sr *= 2; es++; }
    dv.setUint16(6, sr * 16); dv.setUint16(8, es); dv.setUint16(10, nt * 16 - sr * 16);
    function summe(arr) {
      var s = 0, d = new DataView(arr.buffer, arr.byteOffset, arr.byteLength), l = arr.length & ~3, k;
      for (k = 0; k < l; k += 4) s = (s + d.getUint32(k)) >>> 0;
      if (arr.length & 3) { var r = 0; for (k = l; k < arr.length; k++) r |= arr[k] << (24 - 8 * (k - l)); s = (s + (r >>> 0)) >>> 0; }
      return s;
    }
    var p = off, headPos = -1;
    tags.forEach(function (t, k) {
      var d = tabellen[t], rec = 12 + 16 * k;
      for (i = 0; i < 4; i++) buf[rec + i] = t.charCodeAt(i);
      dv.setUint32(rec + 4, summe(d)); dv.setUint32(rec + 8, p); dv.setUint32(rec + 12, d.length);
      buf.set(d, p); if (t === 'head') headPos = p; p += (d.length + 3) & ~3;
    });
    dv.setUint32(headPos + 8, (0xB1B0AFBA - summe(buf)) >>> 0);
    return buf;
  }

  /* TrueType-Schriften je Schnitt, einmal je Sitzung gebaut (die Umwandlung dauert einen Moment) */
  var ttfCache = {};
  function ttfSchnitt(kursiv, fett) {
    var key = (kursiv ? 'k' : 'r') + (fett ? 'f' : 'n');
    if (ttfCache[key]) return ttfCache[key];
    var datei = 'schriften/' + (kursiv ? 'InterVariable-Italic.woff2' : 'InterVariable.woff2');
    ttfCache[key] = LW.holeDatei(datei).then(function (ab) { return woff2ZuTtf(new Uint8Array(ab), fett ? 700 : 0); }, function (e) { throw fehlerDe(e && e.de ? e.message : 'Die Schriftdatei «' + datei + '» konnte nicht geladen werden.'); }).catch(function (e) { delete ttfCache[key]; throw e; });
    return ttfCache[key];
  }

  /* ======================= Bibliotheken ======================= */
  function ladeBibliotheken() {
    if (window.PDFLib && window.fontkit) return Promise.resolve();
    return Promise.all([LW.ladeSkript(URL_PDFLIB), LW.ladeSkript(URL_FONTKIT)]).then(function () {
      if (!window.PDFLib || !window.fontkit) throw new Error('leer');
    }).catch(function () {
      throw fehlerDe('Die Bibliothek für PDF-Dateien (pdf-lib) konnte nicht geladen werden. Lade die Seite neu und versuche es noch einmal.');
    });
  }

  /* ======================= Fehler auf Deutsch ======================= */
  function fehlerDe(text) { var e = new Error(text); e.de = true; return e; }
  function deutsch(e) {
    if (e && e.de) return e;
    var m = e && e.message ? e.message : String(e);
    return fehlerDe('Beim Zusammenstellen der PDF-Datei ist ein unerwarteter Fehler aufgetreten. Technischer Hinweis: «' + m + '»');
  }

  /* ======================= Hilfen am Modell ======================= */
  /* Alle Blöcke eines Dokuments nach ID (auch fremde Typen; nie b.html lesen) */
  function blockKarte(doc) {
    var k = {};
    (doc.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(function (r) {
      (r.bloecke || []).forEach(function (b) { if (b && b.id) k[b.id] = b; });
    }); });
    return k;
  }
  function hatFelder(doc) {
    if (!doc) return false;
    var k = blockKarte(doc);
    return Object.keys(k).some(function (id) { return k[id].typ === 'feld'; });
  }
  PDF.hatFelder = hatFelder;

  /* Zeichen, die Inter nicht hat (Emoji u. a.). Verbinder (ZWJ, Variantenwähler, Hautfarben, Tags) gehören zum Zeichen davor. */
  function istVerbinder(cp) {
    return cp === 0x200D || cp === 0xFE0E || cp === 0xFE0F || cp === 0x20E3 || (cp >= 0x1F3FB && cp <= 0x1F3FF) || (cp >= 0xE0020 && cp <= 0xE007F);
  }
  /* Teilt Text in Läufe { a, b, ok } (Indizes in UTF-16), ok = die Schrift hat alle Zeichen */
  function laeufe(text, hat) {
    var out = [], i = 0, cur = null;
    while (i < text.length) {
      var cp = text.codePointAt(i), l = cp > 0xFFFF ? 2 : 1;
      var ok = istVerbinder(cp) && cur ? cur.ok : (cp < 0x80 || hat(cp));
      if (cur && cur.ok === ok) cur.b = i + l; else { cur = { a: i, b: i + l, ok: ok }; out.push(cur); }
      i += l;
    }
    return out;
  }
  /* Zeichnet Zeichen, die die Schrift nicht hat, so wie der Browser sie zeigt (Ersatzschrift) als Bild. null = nichts Sichtbares. */
  function zeichenBild(text, r, cs) {
    var k = 4, w = Math.max(1, Math.ceil(r.width * k)), h = Math.max(1, Math.ceil(r.height * k));
    try {
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d');
      g.scale(k, k);
      g.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      g.fillStyle = cs.color; g.textBaseline = 'alphabetic';
      var mt = g.measureText(text), asc = mt.fontBoundingBoxAscent, desc = mt.fontBoundingBoxDescent;
      g.fillText(text, 0, asc > 0 && desc >= 0 ? r.height * asc / (asc + desc) : r.height * 0.8);
      var px = g.getImageData(0, 0, w, h).data, j, sicht = false;
      for (j = 3; j < px.length; j += 4) if (px[j] > 8) { sicht = true; break; }
      return sicht ? c.toDataURL('image/png') : null;
    } catch (e) { return null; }
  }

  /* ======================= Messen im DOM ======================= */
  function farbe(text) {
    var m = /rgba?\(([^)]+)\)/.exec(text || '');
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0] / 255, g: p[1] / 255, b: p[2] / 255, a: p.length > 3 ? p[3] : 1 };
  }
  /* Direkt gewählte Schrift (Modul direktformat): Inter ist als TrueType eingebettet. Arial, Verdana, Century Gothic → Helvetica, Georgia und Times New Roman → Times,
     Courier New → Courier: die drei Standardschriften jedes PDF-Programms (nicht eingebettet, ohne Lizenzfrage). Zeichen ausserhalb von WinAnsi bleiben in Inter. */
  var PDF_FAMILIE = { 'arial': 'h', 'verdana': 'h', 'century gothic': 'h', 'georgia': 't', 'times new roman': 't', 'courier new': 'c' };
  var PDF_STANDARD = { h: ['Helvetica', 'HelveticaBold', 'HelveticaOblique', 'HelveticaBoldOblique'], t: ['TimesRoman', 'TimesRomanBold', 'TimesRomanItalic', 'TimesRomanBoldItalic'], c: ['Courier', 'CourierBold', 'CourierOblique', 'CourierBoldOblique'] };
  function familieVon(cs) { return PDF_FAMILIE[String(cs.fontFamily || '').split(',')[0].replace(/["']/g, '').trim().toLowerCase()] || ''; }
  /* Nur direkt gewählte Schrift (Span mit data-fmt) zählt; die Schrift der Formatvorlage bleibt Inter wie bisher (z. B. Century Gothic als freie Ersatzschrift). */
  function direktFamilie(elem) {
    for (var e = elem; e && e.nodeType === 1 && !(e.classList && e.classList.contains('lw-seite')); e = e.parentNode)
      if (e.hasAttribute && e.hasAttribute('data-fmt') && e.style && e.style.fontFamily) return familieVon(e.style);
    return '';
  }
  function fontKey(st) { return (st.kursiv ? 'k' : 'r') + (st.fett ? 'f' : 'n') + (st.fam || ''); }
  function winAnsi(t) { return !/[^\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018-\u201e\u2022\u2026\u20ac]/.test(t); }
  function stilVon(elem) {
    var cs = getComputedStyle(elem);
    var st = {
      fam: direktFamilie(elem),
      fs: parseFloat(cs.fontSize) || 14.67, col: farbe(cs.color) || { r: 0, g: 0, b: 0, a: 1 },
      fett: (parseInt(cs.fontWeight, 10) || 400) >= 600, kursiv: /italic|oblique/.test(cs.fontStyle), ul: null, st: null
    };
    if (LW.lpPdf) LW.lpPdf.stil(elem, cs, st);   // Haken Lernpfad (59-lp-pdf.js): Schrift Questrial
    for (var e = elem; e && !(e.classList && e.classList.contains('lw-seite')); e = e.parentNode) {
      var c2 = getComputedStyle(e), dl = c2.textDecorationLine || '';
      if (!st.ul && dl.indexOf('underline') >= 0) st.ul = farbe(c2.textDecorationColor) || farbe(c2.color);
      if (!st.st && dl.indexOf('line-through') >= 0) st.st = farbe(c2.textDecorationColor) || farbe(c2.color);
    }
    return st;
  }
  /* Ein Wort in Stücke je Zeile teilen (nur wenn es selbst umbricht, z. B. in schmalen Tabellenzellen) */
  /* genau (nur bei Silbentrennung): Das erste Zeichen nach einer Trennung meldet der Browser mit einem Rechteck über beide Zeilen;
     dann zählt das letzte seiner Teilrechtecke (die Lage in der neuen Zeile). */
  function stuecke(rg, n, a, b, genau) {
    rg.setStart(n, a); rg.setEnd(n, b);
    var rs = Array.prototype.filter.call(rg.getClientRects(), function (r) { return r.width > 0.01 && r.height > 0.01; });
    if (rs.length <= 1) return rs.length ? [{ a: a, b: b, r: rs[0] }] : [];
    var out = [], k, cur = null;
    for (k = a; k < b; k++) {
      if ((n.nodeValue.charCodeAt(k) & 0xFC00) === 0xDC00 && cur) { cur.b = k + 1; continue; }   // zweite Hälfte eines Ersatzpaars
      var hi = (n.nodeValue.charCodeAt(k) & 0xFC00) === 0xD800 ? 2 : 1;
      rg.setStart(n, k); rg.setEnd(n, Math.min(b, k + hi));
      var r = rg.getBoundingClientRect();
      if (genau) {
        var tr = Array.prototype.filter.call(rg.getClientRects(), function (q) { return q.width > 0.01 && q.height > 0.01; });
        if (!tr.length) continue;
        r = tr[tr.length - 1];
      }
      if (r.width < 0.01) continue;
      if (cur && Math.abs(r.top - cur.r.top) < 2) { cur.b = k + hi; cur.r = { left: cur.r.left, top: cur.r.top, right: r.right, bottom: cur.r.bottom, width: r.right - cur.r.left, height: cur.r.height }; }
      else { cur = { a: k, b: k + hi, r: { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height } }; out.push(cur); }
      k += hi - 1;
    }
    out.forEach(function (o) { o.b = Math.min(o.b, b); });
    return out;
  }

  /* Weiche Trennstellen (U+00AD) in alle Wörter ab 6 Buchstaben im Fliesstext, in Tabellen und in den Fussnotentexten.
     Nicht in Objekten, Ausfüllfeldern, Verzeichnissen, Kopf- und Fusszeile, errechneten Stellen (Fussnotenziffer, Querverweis). */
  var WEICH = '\u00AD';
  function weicheTrenner(s) {
    var tw = document.createTreeWalker(s, NodeFilter.SHOW_TEXT), n, liste = [];
    while ((n = tw.nextNode())) {
      var p = n.parentNode;
      if (!p || !p.closest || !/\S/.test(n.nodeValue)) continue;
      if (!p.closest('.lw-rahmen, .lw-fn-text') || p.closest('.lw-objekt, .lw-feld, .lw-verzeichnis, .lw-kopfzeile, .lw-fusszeile, [data-lw-fn], [data-lw-ref], .lw-fn-nr, .lw-pdf-nr')) continue;
      liste.push(n);
    }
    liste.forEach(function (k) {
      var neu = k.nodeValue.replace(/[\p{L}\u00AD]{6,}/gu, function (w) {
        var roh = w.split(WEICH).join('');
        if (roh.length < 6) return w;
        var teile = LW.sprache.trenne(roh);
        return Array.isArray(teile) && teile.length > 1 && teile.join('') === roh ? teile.join(WEICH) : roh;
      });
      if (neu !== k.nodeValue) k.nodeValue = neu;
    });
  }

  /* ======================= Baustein «Kasten» (Stufe 2) =======================
     Der Kasten kommt aus LW.kasten.teile() über sein DOM (59-kasten.js) und wird wie jeder Block gemessen und gezeichnet: umrandete Fläche (Rand und
     Grund aus den Variablen der Gruppe, nie Mahagoni), Kopf, Text mit <b><i><u><br>, Einträge, Lösung nur in der Lehrfassung (sie fehlt im DOM der
     Lernenden-Ausgabe ganz). Hier kommt dazu, was das DOM nur per CSS malt oder nicht messbar macht: Listenzeichen und Nummern als echter Text, Kästchen
     (ankreuz) und Schreiblinien (eingabe) als Linien, kein Symbol (nur Titel), keine Platzhalter. Seitenumbruch: paginiereKaesten (nur im Export). */
  var KASTEN_CSS = '.lw-pdf-mess .lw-kasten-nr::before{content:none !important}' +
    '.lw-pdf-mess .lw-kasten-kopf .lw-sym{display:none !important}' +
    '.lw-pdf-mess .lw-kasten-text[data-leer="true"],.lw-pdf-mess .lw-kasten-liste[data-leer="true"]{display:none !important}' +
    '.lw-pdf-mess .lw-pdf-kaestchen{display:inline-block;box-sizing:border-box;width:3.2mm;height:3.2mm;border:.3mm solid var(--text);vertical-align:-.6mm}' +
    '.lw-pdf-mess .lw-kasten-eintrag-inhalt{flex:1 1 auto;min-width:0}' +
    '.lw-pdf-mess .lw-pdf-schreiblinie{display:block;height:7mm;border-bottom:.25mm solid var(--text-3)}';
  var ZEICHEN_LISTE = { punkte: '•', eingabe: '–' };
  function kastenErgaenzen(s, karte) {
    Array.prototype.forEach.call(s.querySelectorAll('.lw-kasten-liste[data-liste]'), function (liste) {
      var art = liste.getAttribute('data-liste'), h = liste.closest('[data-block]'), b = h && karte[h.getAttribute('data-block')], ab = (b && +b.nrAb) || 0;
      Array.prototype.forEach.call(liste.querySelectorAll('.lw-kasten-eintrag'), function (e) {
        var nrEl = e.querySelector('.lw-kasten-nr'), nr = (+(nrEl && nrEl.getAttribute('data-nr')) || 0) + ab;
        if (nrEl) {
          if (art === 'ankreuz') nrEl.appendChild(el('span', { class: 'lw-pdf-kaestchen' }));
          else nrEl.appendChild(document.createTextNode(ZEICHEN_LISTE[art] || (art === 'nummern' || art === 'schritte' ? nr + '.' : String(nr))));
        }
        if (art === 'eingabe') { var inh = e.querySelector('.lw-kasten-eintrag-inhalt'); if (inh) inh.appendChild(el('div', { class: 'lw-pdf-schreiblinie' })); }
      });
    });
  }
  function jederKasten(doc, f) {
    (doc.seiten || []).forEach(function (se) { (se.rahmen || []).forEach(function (r) { (r.bloecke || []).forEach(function (b) { if (b && b.typ === 'kasten') f(b, r, se); }); }); });
  }
  /* Kasten über den Seitenrand: passt er auf eine leere Seite, rückt er ganz auf die nächste. Sonst bricht er an einer Eintragsgrenze um
     (Folgeteil: Beschriftung + «(Fortsetzung)», Nummern laufen weiter, die Lösung steht im letzten Teil). Arbeitet auf einer Kopie des Dokuments. */
  function paginiereKaesten(doc, behaelter) {
    var da = false; jederKasten(doc, function () { da = true; });
    if (!da || doc.art === 'praesentation') return doc;
    var d = JSON.parse(JSON.stringify(doc)), K = LW.kasten;
    if (LW.fassung && LW.fassung.wahl && LW.fassung.wahl() !== 'lehr') jederKasten(d, function (b) { delete b.loesung; });
    var runden = 0;
    for (var i = 0; i < d.seiten.length && runden < 400; i++) {
      var seite = d.seiten[i], rahmen = (seite.rahmen || []).filter(function (r) { return r && r.typ === 'text' && (r.bloecke || []).some(function (b) { return b && b.typ === 'kasten'; }); });
      if (!rahmen.length) continue;
      runden++;
      var s = E.rendereSeite(seite, { doc: d, bearbeitbar: false });
      kastenErgaenzen(s, blockKarte(d));
      behaelter.appendChild(s);
      var neu = null;
      rahmen.forEach(function (r) {
        if (neu) return;
        var rEl = s.querySelector('.lw-rahmen[data-rahmen="' + r.id + '"]'); if (!rEl) return;
        var rr = rEl.getBoundingClientRect(), cs = getComputedStyle(rEl);
        var grenze = rr.top + rEl.clientTop + rEl.clientHeight - (parseFloat(cs.paddingBottom) || 0), rahmenH = grenze - rr.top - (parseFloat(cs.paddingTop) || 0);
        var bi = -1;
        r.bloecke.forEach(function (b, k) {
          if (bi >= 0 || !b) return;
          var be = rEl.querySelector('[data-block="' + b.id + '"]');
          if (be && be.getBoundingClientRect().bottom > grenze + 1) bi = k;
        });
        if (bi < 0) return;
        var blk = r.bloecke[bi]; if (blk.typ !== 'kasten') return;
        var ke = rEl.querySelector('[data-block="' + blk.id + '"]'), kk = ke.getBoundingClientRect();
        var ganz = bi > 0 && kk.height <= rahmenH, n = 0, eintr = Array.prototype.slice.call(ke.querySelectorAll('.lw-kasten-eintrag')), total = (blk.eintraege || []).length;
        if (!ganz) {
          if (!eintr.length || eintr.length !== total) { if (bi > 0) ganz = true; else return; }
          else {
            var kcs = getComputedStyle(ke), reserve = (parseFloat(kcs.paddingBottom) || 0) + (parseFloat(kcs.borderBottomWidth) || 0);
            eintr.forEach(function (e) { if (e.getBoundingClientRect().bottom + reserve <= grenze) n = Math.max(n, +e.querySelector('.lw-kasten-nr').getAttribute('data-nr') || 0); });
            if (n === 0 && bi > 0) ganz = true;
            else if (n === 0) n = 1;
            if (!ganz && n >= total) return;   // alle Einträge passen: nur Lösung oder Rand ragt, nicht teilbar
          }
        }
        var rest;
        if (ganz) rest = r.bloecke.splice(bi);
        else {
          var kopf = K.teile(blk, { fassung: 'lehr' }).titel.replace(/ \(Fortsetzung\)$/, '');
          var tail = JSON.parse(JSON.stringify(blk));
          tail.id = LW.neueId('b'); tail.text = ''; tail.titel = kopf + ' (Fortsetzung)'; tail.eintraege = blk.eintraege.slice(n); tail.nrAb = (+blk.nrAb || 0) + n;
          blk.eintraege = blk.eintraege.slice(0, n); delete blk.loesung;
          r.bloecke.splice(bi + 1, 0, tail);
          rest = r.bloecke.splice(bi + 1);
        }
        var np = LW.neueSeite(d, seite.layout), ziel = np.rahmen.filter(function (x) { return x.rolle === r.rolle && x.typ === 'text'; })[0] || np.rahmen.filter(function (x) { return x.typ === 'text'; })[0] || np.rahmen[0];
        ziel.bloecke = rest; neu = np;
      });
      s.remove();
      if (neu) { d.seiten.splice(i + 1, 0, neu); }
    }
    return d;
  }

  /* hat(cp): hat die Schrift das Zeichen? */
  function messeSeite(seite, doc, behaelter, hat) {
    var s = E.rendereSeite(seite, { doc: doc, bearbeitbar: false });
    // Etappe 6: Marken von Kommentaren gehören nicht ins PDF. Sie werden vor dem Messen aufgelöst (der Text bleibt, die Hülle fällt weg),
    // damit keine Hinterlegung oder Linie aus der Bildschirm-Darstellung ins PDF gerät und der Text gleich umbricht wie ohne Marke.
    var marken = s.querySelectorAll('span[data-lw-kommentar]');
    if (marken.length) {
      var beruehrt = [];
      Array.prototype.forEach.call(marken, function (sp) {
        sp.removeAttribute('data-lw-kommentar'); sp.removeAttribute('class'); sp.removeAttribute('title'); sp.removeAttribute('tabindex');
        if (sp.attributes.length) return;   // trägt noch anderes (z. B. Textfarbe): Hülle bleibt, nur die Marke ist weg
        var e = sp.parentNode; while (sp.firstChild) e.insertBefore(sp.firstChild, sp); e.removeChild(sp);
        for (var v = e; v && v !== s && beruehrt.indexOf(v) < 0; v = v.parentNode) { beruehrt.push(v); if (v.hasAttribute && v.hasAttribute('data-block')) break; }
      });
      s.normalize();
      // Eine Marke, die mitten in fettem (kursivem …) Text beginnt oder endet, hat das Format-Element geteilt: Nachbarn mit gleichem Format
      // wieder zusammenlegen, sonst rückt der Browser die Zeichen an der Naht um Bruchteile eines Punkts anders als ohne Marke.
      var GLEICH = { B: 1, I: 1, U: 1, S: 1, SUB: 1, SUP: 1, MARK: 1 };
      var verbinde = function (e) {
        var k = e.firstChild;
        while (k) {
          var n = k.nextSibling;
          if (n && k.nodeType === 1 && n.nodeType === 1 && GLEICH[k.tagName] && k.tagName === n.tagName && k.attributes.length === n.attributes.length &&
              Array.prototype.every.call(k.attributes, function (a) { return n.getAttribute(a.name) === a.value; })) {
            while (n.firstChild) k.appendChild(n.firstChild);
            e.removeChild(n); k.normalize(); verbinde(k);
            continue;
          }
          k = n;
        }
      };
      beruehrt.forEach(function (e) { if (e.parentNode || e === s) verbinde(e); });
    }
    // Silbentrennung (Schalter je Dokument): weiche Trennstellen aus LW.sprache.trenne in die Wörter setzen. Der Browser bricht dann nur dort,
    // wo ein Wort sonst in die nächste Zeile müsste, und zeigt am Zeilenende den Trennstrich. Ohne Schalter oder ohne Sprachmodul: nichts.
    var trennt = doc && doc.silbentrennung === true && LW.sprache && typeof LW.sprache.trenne === 'function';
    if (trennt) { s.classList.add('lw-pdf-trennt'); try { weicheTrenner(s); } catch (e) { console.error('LW PDF Silbentrennung', e); } }
    kastenErgaenzen(s, blockKarte(doc));
    behaelter.appendChild(s);
    // Listenzeichen und Nummern sind per CSS gemalt (::before). Hier echte Elemente an gleicher Stelle, damit sie messbar sind.
    Array.prototype.forEach.call(s.querySelectorAll('p.lw-b[data-liste]'), function (p) {
      var e = +p.getAttribute('data-ebene') || 0;
      var nr = el('span', { class: 'lw-pdf-nr', text: p.getAttribute('data-nr') || '' });
      nr.style.cssText = 'position:absolute;top:0;left:' + (6 * e) + 'mm;width:6mm;box-sizing:border-box;padding-right:1.2mm;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums';
      p.insertBefore(nr, p.firstChild);
    });
    var lpUnterlage = LW.lpPdf ? LW.lpPdf.vorbereiten(s, seite, doc, behaelter) : null;   // Haken Lernpfad (59-lp-pdf.js): Seite als Bild unterlegen
    /* Ebenen: jedes Kind der Seite (Masterelemente, Rahmen in Stapelfolge, Foliennummer, Kopf- und Fusszeile …) ist eine Ebene.
       Gezeichnet wird Ebene für Ebene, so deckt ein Objekt einen Textrahmen dahinter ab und umgekehrt (wie in der Anzeige).
       Gemessen wird ungedreht; die Drehung setzt das PDF beim Zeichnen um die Mitte des Rahmens. */
    var masterListe = (doc.master && doc.master.elemente) || [], ebenen = [], ebeneVon = new Map();
    Array.prototype.forEach.call(s.children, function (k, i) {
      var info = { i: i, rahmen: null, objekt: false, drehung: 0, box: null };
      if (k.classList.contains('lw-rahmen')) {
        var mid = k.getAttribute('data-master'), rid = k.getAttribute('data-rahmen');
        var r = (mid ? masterListe : (seite.rahmen || [])).filter(function (x) { return x && x.id === (mid || rid); })[0] || null;
        if (r) {
          info.rahmen = r; info.master = !!mid;
          info.objekt = !!(r.typ && r.typ !== 'text');
          info.drehung = (((+r.drehung || 0) % 360) + 360) % 360;
        }
        k.style.transform = 'none';
      }
      ebenen.push(info); ebeneVon.set(k, i);
    });
    function ebene(e) {
      while (e && e.parentNode && e.parentNode !== s) e = e.parentNode;
      var i = ebeneVon.get(e);
      return i == null ? -1 : i;
    }
    function inObjekt(e) { var o = e.closest ? e.closest('.lw-objekt') : null; return !!(o && s.contains(o)); }
    // Inhalte, die diese Fassung nicht kennt: im Editor steht ein Hinweis; ins PDF gehört er nicht (Platz bleibt frei, Meldung an die Nutzerin).
    // Objekte eines angemeldeten Rahmentyps zeichnet das PDF als Bild; nur Unbekanntes zählt hier.
    var unbekannt = s.querySelectorAll('.lw-unbekannt'), nUnbekannt = 0;
    Array.prototype.forEach.call(unbekannt, function (u) {
      u.style.visibility = 'hidden';
      var o = u.closest('.lw-objekt'), typ = o && o.getAttribute('data-typ');
      if (!o || !(typ && LW.rahmentypen && LW.rahmentypen[typ])) nUnbekannt++;
    });
    var sr = s.getBoundingClientRect(), L = sr.left, T = sr.top;
    var d = { breite: sr.width, hoehe: sr.height, flaechen: [], linien: [], woerter: [], bilder: [], felder: [], zeichen: [], links: [], bloecke: {}, unbekannt: nUnbekannt, ebenen: ebenen, raster: lpUnterlage };
    function lage(r) { return { x: r.left - L, y: r.top - T, w: r.width, h: r.height }; }
    Array.prototype.forEach.call(s.children, function (k, i) {
      if (ebenen[i].rahmen) ebenen[i].box = lage(k.getBoundingClientRect());
      if (ebenen[i].objekt && ebenen[i].rahmen.link) ebenen[i].link = String(ebenen[i].rahmen.link);
    });
    var sbg = farbe(getComputedStyle(s).backgroundColor);
    if (sbg && sbg.a > 0 && !(sbg.r === 1 && sbg.g === 1 && sbg.b === 1)) d.flaechen.push({ x: 0, y: 0, w: sr.width, h: sr.height, c: sbg, e: -1 });
    // Bilder: Lage aus der gesetzten Grösse des img (die Bilddaten laden im DOM asynchron und werden hier nicht gebraucht)
    Array.prototype.forEach.call(s.querySelectorAll('figure.lw-bild[data-block] img'), function (img) {
      var r = img.getBoundingClientRect();
      if (r.width > 0.01 && r.height > 0.01 && !inObjekt(img)) d.bilder.push(Object.assign(lage(r), { blockId: img.parentNode.getAttribute('data-block'), e: ebene(img) }));
    });
    // Ausfüllfelder: die Fläche ist der Ort des Formularfelds
    Array.prototype.forEach.call(s.querySelectorAll('.lw-feld[data-block] .lw-feld-flaeche'), function (f) {
      var r = f.getBoundingClientRect();
      if (r.width > 0.01 && r.height > 0.01 && !inObjekt(f)) d.felder.push(Object.assign(lage(r), { blockId: f.parentNode.getAttribute('data-block'), e: ebene(f) }));
    });
    // Flächen und Linien aller Elemente (ohne Bilder: die werden als Bild gesetzt; ohne Objekte: die kommen als Ganzes als Bild)
    Array.prototype.forEach.call(s.querySelectorAll('*'), function (e) {
      if (e.tagName === 'IMG' || inObjekt(e)) return;
      var cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      var inline = cs.display === 'inline', rects = inline ? Array.prototype.slice.call(e.getClientRects()) : [e.getBoundingClientRect()];
      var bg = farbe(cs.backgroundColor), eb = ebene(e);
      rects.forEach(function (r) {
        if (r.width < 0.01 || r.height < 0.01) return;
        if (bg && bg.a > 0) d.flaechen.push({ x: r.left - L, y: r.top - T, w: r.width, h: r.height, c: bg, e: eb });
        if (inline) return;
        [['Top', 0], ['Bottom', 1], ['Left', 2], ['Right', 3]].forEach(function (sd) {
          var w = parseFloat(cs['border' + sd[0] + 'Width']) || 0, art = cs['border' + sd[0] + 'Style'], c = farbe(cs['border' + sd[0] + 'Color']);
          if (w <= 0 || art === 'none' || art === 'hidden' || !c || c.a === 0) return;
          var l = sd[1] === 2 ? r.left - w / 2 : sd[1] === 3 ? r.right - w / 2 : r.left - w / 2, t = sd[1] === 0 ? r.top - w / 2 : sd[1] === 1 ? r.bottom - w / 2 : r.top - w / 2;
          var ww = sd[1] < 2 ? r.width + w : w, hh = sd[1] < 2 ? w : r.height + w;
          d.linien.push({ x: l - L, y: t - T, w: ww, h: hh, c: c, art: art, e: eb });
        });
      });
      // Linien, die per ::before gezeichnet sind (Trennlinie über den Fussnoten)
      if (!inline && cs.position === 'absolute') {
        var pb = getComputedStyle(e, '::before'), pw = parseFloat(pb.borderTopWidth) || 0, pc = farbe(pb.borderTopColor), pbr = e.getBoundingClientRect();
        if (pb.content && pb.content !== 'none' && pb.content !== 'normal' && pb.position === 'absolute' && pw > 0 && pb.borderTopStyle !== 'none' && pc && pc.a > 0) {
          var pbw = parseFloat(pb.width) || 0;
          if (pbw > 0) d.linien.push({ x: pbr.left + (parseFloat(pb.left) || 0) - L, y: pbr.top + (parseFloat(pb.top) || 0) - T, w: pbw, h: pw, c: pc, art: pb.borderTopStyle, e: eb });
        }
      }
    });
    // Lage der Blöcke (Ziel für Sprünge und Lesezeichen) und Rechtecke der anklickbaren Stellen
    Array.prototype.forEach.call(s.querySelectorAll('[data-block]'), function (b) {
      var id = b.getAttribute('data-block'), r = b.getBoundingClientRect();
      if (id && !d.bloecke[id] && (r.width > 0.01 || r.height > 0.01)) d.bloecke[id] = lage(r);
    });
    function sichtbar(e) { var c2 = getComputedStyle(e); return c2.display !== 'none' && c2.visibility !== 'hidden' && !inObjekt(e); }
    Array.prototype.forEach.call(s.querySelectorAll('.lw-rahmen a[href], .lw-zusatz a[href]'), function (a) {
      var href = String(a.getAttribute('href') || '').trim();
      if (!href || !sichtbar(a)) return;
      var ziel = href.charAt(0) === '#' ? { block: href.slice(1) } : { uri: href };
      Array.prototype.forEach.call(a.getClientRects(), function (r) { if (r.width > 0.5 && r.height > 0.5) d.links.push(Object.assign(lage(r), ziel, { e: ebene(a) })); });
    });
    Array.prototype.forEach.call(s.querySelectorAll('.lw-rahmen span[data-lw-ref]'), function (a) {
      if (a.getAttribute('data-fehlt') === 'true' || !sichtbar(a)) return;
      Array.prototype.forEach.call(a.getClientRects(), function (r) { if (r.width > 0.5 && r.height > 0.5) d.links.push(Object.assign(lage(r), { block: a.getAttribute('data-lw-ref'), e: ebene(a) })); });
    });
    Array.prototype.forEach.call(s.querySelectorAll('.lw-vz-eintrag[data-ziel]'), function (a) {
      var r = a.getBoundingClientRect();
      if (r.width > 0.5 && r.height > 0.5 && sichtbar(a)) d.links.push(Object.assign(lage(r), { block: a.getAttribute('data-ziel'), e: ebene(a) }));
    });
    // Wörter (Text in Objekten nicht: der steckt im Bild des Objekts)
    var tw = document.createTreeWalker(s, NodeFilter.SHOW_TEXT), n, rg = document.createRange(), stile = new Map(), liste = [];
    while ((n = tw.nextNode())) {
      if (!/\S/.test(n.nodeValue)) continue;
      if (inObjekt(n.parentNode)) continue;
      var par = n.parentNode, st = stile.get(par);
      if (!st) { var cs0 = getComputedStyle(par); if (cs0.display === 'none' || cs0.visibility === 'hidden') { stile.set(par, 0); continue; } st = stilVon(par); stile.set(par, st); }
      if (!st) continue;
      var re = /\S+/g, m;
      while ((m = re.exec(n.nodeValue))) {
        stuecke(rg, n, m.index, m.index + m[0].length, trennt).forEach(function (sk, ski, alleSk) {
          var text = n.nodeValue.slice(sk.a, sk.b), karte = null;
          if (trennt && (text.indexOf(WEICH) >= 0 || n.nodeValue.charAt(sk.b) === WEICH)) {
            // Weiche Trennstellen sind kein Text. Nur wo die Zeile wirklich dort endet (das Wort geht in der nächsten Zeile weiter), steht ein Trennstrich.
            var roh = text, bricht = ski < alleSk.length - 1 && (roh.charAt(roh.length - 1) === WEICH || n.nodeValue.charAt(sk.b) === WEICH);
            text = ''; karte = [];
            for (var ci = 0; ci < roh.length; ci++) if (roh.charAt(ci) !== WEICH) { text += roh.charAt(ci); karte.push(ci); }
            if (bricht) { text += '-'; karte.push(Math.max(0, roh.length - 1)); }
            if (!text) return;
          }
          var lf = hat ? laeufe(text, hat) : [{ a: 0, b: text.length, ok: true }];
          lf.forEach(function (lauf) {
            var r = sk.r;
            if (lf.length > 1) { rg.setStart(n, sk.a + (karte ? karte[lauf.a] : lauf.a)); rg.setEnd(n, sk.a + (karte ? karte[lauf.b - 1] + 1 : lauf.b)); r = rg.getBoundingClientRect(); }
            if (r.width < 0.01 && r.height < 0.01) return;
            var t = text.slice(lauf.a, lauf.b);
            if (!lauf.ok) {
              d.zeichen.push({ t: t, x: r.left - L, y: r.top - T, w: r.width, h: r.height, bild: zeichenBild(t, r, getComputedStyle(par)), e: ebene(par) });
              return;
            }
            liste.push({ t: t, x: r.left - L, top: r.top - T, w: r.width, h: r.height, st: st, knoten: n, ext: r.left - L + r.width, e: ebene(par) });
          });
        });
      }
    }
    liste.forEach(function (w, k) {
      var nx = liste[k + 1];
      if (!nx) return;
      var gleicheZeile = Math.abs(nx.top - w.top) < w.h * 0.5 && nx.x >= w.x;
      if (!gleicheZeile) return;
      if (nx.x - (w.x + w.w) > w.st.fs * 0.1) w.leer = true;       // Wortzwischenraum: für die Textauswahl ein Leerzeichen anhängen
      if (nx.knoten === w.knoten) w.ext = nx.x;                    // Unterstreichung läuft über die Lücke durch
    });
    d.woerter = liste;
    return d;
  }

  /* ======================= Zeichnen ======================= */
  /* Drehung eines Rahmens: Matrix für «im Uhrzeigersinn um die Mitte» in PDF-Koordinaten (y nach oben, also Gegenrichtung).
     Ergebnis [a, b, c, d, e, f] wie der PDF-Operator cm; null = nicht gedreht. */
  function drehMatrix(info, X, Y) {
    if (!info || !info.drehung || !info.box) return null;
    var bx = info.box, cx = X(bx.x + bx.w / 2), cy = Y(bx.y + bx.h / 2), w = -info.drehung * Math.PI / 180, c = Math.cos(w), s = Math.sin(w);
    return [c, s, -s, c, cx - c * cx + s * cy, cy - s * cx - c * cy];
  }
  function anwenden(m, p) { return m ? { x: m[0] * p.x + m[2] * p.y + m[4], y: m[1] * p.x + m[3] * p.y + m[5] } : p; }
  function zeichneSeite(pdf, page, d, fonts, metrik, extra) {
    var L = window.PDFLib, B = page.getWidth(), H = page.getHeight(), F = B / d.breite;
    function X(v) { return v * F; }
    function Y(v) { return H - v * F; }
    function rechteck(r) {
      page.drawRectangle({ x: X(r.x), y: Y(r.y + r.h), width: r.w * F, height: r.h * F, color: L.rgb(r.c.r, r.c.g, r.c.b), opacity: r.c.a, borderWidth: 0 });
    }
    function linie(r) {
      if (r.art !== 'dotted' && r.art !== 'dashed') return rechteck(r);
      // gepunktete oder gestrichelte Linie (Füll-Linie im Verzeichnis, Rahmen): als Strichlinie, nicht als volle Linie
      var waag = r.w >= r.h, dick = Math.max(0.6, (waag ? r.h : r.w) * F), a = r.art === 'dotted' ? [dick, dick * 1.6] : [dick * 3, dick * 2];
      var start = waag ? { x: X(r.x), y: Y(r.y + r.h / 2) } : { x: X(r.x + r.w / 2), y: Y(r.y) }, ende = waag ? { x: X(r.x + r.w), y: start.y } : { x: start.x, y: Y(r.y + r.h) };
      page.drawLine({ start: start, end: ende, thickness: dick, color: L.rgb(r.c.r, r.c.g, r.c.b), opacity: r.c.a, dashArray: a });
    }
    // Bilder (an ihrer Stelle, Seitenverhältnis wie object-fit: contain) oder Platzhalter
    function bildBlock(b) {
      var bild = extra.bilder[b.blockId];
      if (bild) {
        var a = bild.height / bild.width, w = b.w, h = b.h, x = b.x, y = b.y;
        if (h / w > a) { h = w * a; y = b.y + (b.h - h) / 2; } else { w = h / a; x = b.x + (b.w - w) / 2; }
        page.drawImage(bild, { x: X(x), y: Y(y + h), width: w * F, height: h * F });
      } else {
        page.drawRectangle({ x: X(b.x), y: Y(b.y + b.h), width: b.w * F, height: b.h * F, color: L.rgb(0.953, 0.933, 0.902), borderColor: L.rgb(0.561, 0.243, 0.180), borderWidth: 0.75, borderDashArray: [3, 2] });
        var t = 'Bild fehlt', gr = Math.min(9, b.h * F * 0.4), f = fonts.rn;
        if (gr >= 4 && f.widthOfTextAtSize(t, gr) < b.w * F - 4) {
          page.drawText(t, { x: X(b.x) + (b.w * F - f.widthOfTextAtSize(t, gr)) / 2, y: Y(b.y + b.h / 2) - gr * 0.35, size: gr, font: f, color: L.rgb(0.561, 0.243, 0.180) });
        }
      }
    }
    // Zeichen, die die Schrift nicht hat: als Bild, wie der Browser sie zeigt
    function zeichen(z) {
      var bild = z.bild && extra.zeichenBilder[z.bild];
      if (bild) page.drawImage(bild, { x: X(z.x), y: Y(z.y + z.h), width: z.w * F, height: z.h * F });
    }
    var schluessel = new Map();
    function wort(w) {
      var f = fonts[fontKey(w.st)], size = w.st.fs * F;
      if (!f || (w.st.fam && !winAnsi(w.t))) f = fonts[(w.st.kursiv ? 'k' : 'r') + (w.st.fett ? 'f' : 'n')];   // Zeichen ausserhalb von WinAnsi: Inter
      var mt = w.st.met || metrik, basis = Y(w.top + w.h * mt.asc / (mt.asc - mt.desc));   // st.met: Haken Lernpfad (Questrial)
      var nat = f.widthOfTextAtSize(w.t, size), ziel = w.w * F, tc = 0;
      if (nat > 0 && Math.abs(ziel - nat) < nat * 0.25) tc = (ziel - nat) / Math.max(1, w.t.length);
      var key = schluessel.get(f);
      if (!key) { key = page.node.newFontDictionary(f.name, f.ref); schluessel.set(f, key); }
      var c = w.st.col;
      page.pushOperators(
        L.pushGraphicsState(), L.beginText(), L.setFillingRgbColor(c.r, c.g, c.b), L.setFontAndSize(key, size),
        L.setCharacterSpacing(tc), L.setTextMatrix(1, 0, 0, 1, X(w.x), basis)
      );
      if (w.st.fb) page.pushOperators.apply(page, LW.lpPdf.fett(w.st, size));   // Haken Lernpfad: künstlich fett (Questrial hat nur einen Schnitt)
      page.pushOperators(L.showText(f.encodeText(w.leer ? w.t + ' ' : w.t)), L.endText(), L.popGraphicsState());
      var breite = (w.ext - w.x) * F;
      if (w.st.ul) page.drawRectangle({ x: X(w.x), y: basis - size * 0.15, width: breite, height: size * 0.065, color: L.rgb(w.st.ul.r, w.st.ul.g, w.st.ul.b), borderWidth: 0 });
      if (w.st.st) page.drawRectangle({ x: X(w.x), y: basis + size * 0.27, width: breite, height: size * 0.065, color: L.rgb(w.st.st.r, w.st.st.g, w.st.st.b), borderWidth: 0 });
    }
    // Objekt (Form, freies Bild, …): das vorbereitete Bild füllt den Rahmen (wie object-fit: fill in der Anzeige)
    function objekt(info) {
      var img = info.rahmen && extra.objekte && extra.objekte.get(info.rahmen), bx = info.box;
      if (img && bx && bx.w > 0 && bx.h > 0) page.drawImage(img, { x: X(bx.x), y: Y(bx.y + bx.h), width: bx.w * F, height: bx.h * F });
    }
    // Nach Ebenen ordnen (-1 = die Seite selbst), dann Ebene für Ebene zeichnen
    var ebenen = d.ebenen || [], je = {};
    function fach(e) { var k = e == null ? -1 : e; return je[k] || (je[k] = { flaechen: [], linien: [], bilder: [], zeichen: [], woerter: [] }); }
    d.flaechen.forEach(function (x) { fach(x.e).flaechen.push(x); });
    d.linien.forEach(function (x) { fach(x.e).linien.push(x); });
    d.bilder.forEach(function (x) { fach(x.e).bilder.push(x); });
    d.zeichen.forEach(function (x) { fach(x.e).zeichen.push(x); });
    d.woerter.forEach(function (x) { fach(x.e).woerter.push(x); });
    if (LW.lpPdf) LW.lpPdf.zeichne(page, d, extra);   // Haken Lernpfad (59-lp-pdf.js): Unterlage (Hintergründe, Verläufe, Symbole) ganz unten
    [-1].concat(ebenen.map(function (x) { return x.i; })).forEach(function (i) {
      var info = i >= 0 ? ebenen[i] : null, inhalt = je[i], m = drehMatrix(info, X, Y);
      if (!(info && info.objekt) && !inhalt) return;
      if (m) page.pushOperators(L.pushGraphicsState(), L.concatTransformationMatrix(m[0], m[1], m[2], m[3], m[4], m[5]));
      if (info && info.objekt) objekt(info);
      if (inhalt) {
        inhalt.flaechen.forEach(rechteck); inhalt.linien.forEach(linie); inhalt.bilder.forEach(bildBlock);
        inhalt.zeichen.forEach(zeichen); inhalt.woerter.forEach(wort);
      }
      if (m) page.pushOperators(L.popGraphicsState());
    });
    sicherInhalt(page);
  }
  /* Eine Seite ohne Inhaltsstrom (leere Seite) lässt sich nicht einbetten (Broschüre). Darum immer einen, notfalls leeren, Inhaltsstrom. */
  function sicherInhalt(page) {
    if (!page.node.Contents()) { var L = window.PDFLib; page.pushOperators(L.pushGraphicsState(), L.popGraphicsState()); }
  }


  /* ======================= Links und Lesezeichen ======================= */
  /* Nur diese Schemata werden zu Links (nie javascript:, data:, file: …) */
  function sichereAdresse(href) {
    var m = /^(https?|mailto):/i.exec(String(href || '').trim());
    if (!m) return null;
    var a = String(href).trim();
    if (/[\u0000-\u001f\u007f]/.test(a)) return null;
    if (/^https?:/i.test(a)) { try { var u = new URL(a); if (!u.hostname) return null; } catch (e) { return null; } }
    return a;
  }
  /* Sprungziel «Block»: [Seite, /XYZ, links, oben, Zoom] (oben = Oberkante des Blocks), sonst die ganze Seite */
  function zielArray(pdf, seitenPdf, messungen, doc, blockId) {
    var L = window.PDFLib, nr = LW.dossier.index(doc).seiteVon[blockId], page = nr ? seitenPdf[nr - 1] : null;
    if (!page) return null;
    var d = messungen[nr - 1], lg = d && d.bloecke[blockId], H = page.getHeight(), F = page.getWidth() / d.breite;
    if (lg) return pdf.context.obj([page.ref, L.PDFName.of('XYZ'), L.PDFNull, Math.min(H, H - lg.y * F + 6), L.PDFNull]);
    return pdf.context.obj([page.ref, L.PDFName.of('Fit')]);
  }
  /* Anklickbare Stellen: Adressen (/URI) und Sprünge auf eine Seite (/GoTo). Aus den Rechtecken, die beim Messen gesammelt wurden.
     Dazu Links und Sprünge an Objekten (rahmen.link) über der ganzen Fläche des Objekts. Liegt die Stelle in einem gedrehten Rahmen,
     wird das Rechteck mitgedreht (Rect = umschliessendes Rechteck, QuadPoints = die gedrehte Fläche). */
  function setzeLinks(pdf, seitenPdf, messungen, doc, hinweise) {
    var L = window.PDFLib, anzahl = 0, ziele = {}, ohneZiel = 0;
    function blockZiel(id) { return ziele[id] === undefined ? (ziele[id] = zielArray(pdf, seitenPdf, messungen, doc, id)) : ziele[id]; }
    function seitenZiel(nr) { var pg = seitenPdf[nr]; return pg ? pdf.context.obj([pg.ref, L.PDFName.of('Fit')]) : null; }
    /* Ziel eines Objektlinks: Aktion oder null (Ziel fehlt) */
    function objektAktion(link, si) {
      var n = seitenPdf.length, z = null;
      if (/^(https?|mailto):/i.test(link)) { var uri = sichereAdresse(link); return uri ? pdf.context.obj({ Type: 'Action', S: 'URI', URI: L.PDFString.of(uri) }) : null; }
      if (link === 'naechste') z = seitenZiel(Math.min(n - 1, si + 1));
      else if (link === 'vorherige') z = seitenZiel(Math.max(0, si - 1));
      else if (link === 'erste') z = seitenZiel(0);
      else if (link === 'letzte') z = seitenZiel(n - 1);
      else if (link.charAt(0) === '@') { var nr = -1; (doc.seiten || []).forEach(function (s, k) { if (s.id === link.slice(1)) nr = k; }); z = nr >= 0 ? seitenZiel(nr) : null; }
      else if (link.charAt(0) === '#') z = blockZiel(link.slice(1));
      return z ? pdf.context.obj({ Type: 'Action', S: 'GoTo', D: z }) : null;
    }
    messungen.forEach(function (d, si) {
      var page = seitenPdf[si], F = page.getWidth() / d.breite, H = page.getHeight(), ebenen = d.ebenen || [];
      function X(v) { return v * F; }
      function Y(v) { return H - v * F; }
      function annot(k, aktion, info) {
        var m = drehMatrix(info, X, Y);
        var ecken = [[k.x, k.y + k.h], [k.x + k.w, k.y + k.h], [k.x + k.w, k.y], [k.x, k.y]].map(function (p) { return anwenden(m, { x: X(p[0]), y: Y(p[1]) }); });
        var xs = ecken.map(function (p) { return p.x; }), ys = ecken.map(function (p) { return p.y; });
        var eintrag = { Type: 'Annot', Subtype: 'Link', Rect: [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)], Border: [0, 0, 0], F: 4, A: aktion };
        // QuadPoints: unten links, unten rechts, oben rechts, oben links (so lesen es die gängigen Programme)
        if (m) eintrag.QuadPoints = [ecken[0], ecken[1], ecken[2], ecken[3]].reduce(function (a, p) { return a.concat([p.x, p.y]); }, []);
        page.node.addAnnot(pdf.context.register(pdf.context.obj(eintrag)));
        anzahl++;
      }
      d.links.forEach(function (k) {
        var aktion;
        if (k.uri != null) {
          var uri = sichereAdresse(k.uri);
          if (!uri) return;
          aktion = pdf.context.obj({ Type: 'Action', S: 'URI', URI: L.PDFString.of(uri) });
        } else {
          var z = blockZiel(k.block);
          if (!z) return;
          aktion = pdf.context.obj({ Type: 'Action', S: 'GoTo', D: z });
        }
        annot(k, aktion, k.e != null && k.e >= 0 ? ebenen[k.e] : null);
      });
      ebenen.forEach(function (info) {
        if (!info.objekt || !info.link || !info.box) return;
        var aktion = objektAktion(info.link, si);
        if (!aktion) { ohneZiel++; return; }
        annot(info.box, aktion, info);
      });
    });
    if (ohneZiel && hinweise) hinweise.push(ohneZiel === 1 ? 'Ein Objekt hat einen Link oder Sprung, dessen Ziel es nicht mehr gibt; im PDF ist es nicht anklickbar.' : ohneZiel + ' Objekte haben einen Link oder Sprung, dessen Ziel es nicht mehr gibt; im PDF sind sie nicht anklickbar.');
    return anzahl;
  }
  /* Lesezeichen (Gliederung): alle Überschriften, nach Ebene verschachtelt, Sprung an die Stelle der Überschrift */
  function setzeLesezeichen(pdf, seitenPdf, messungen, doc) {
    var L = window.PDFLib, ctx = pdf.context, liste = LW.dossier.ueberschriften(doc).filter(function (u) { return u.seite >= 1 && u.seite <= seitenPdf.length; });
    if (!liste.length) return 0;
    var wurzel = { kinder: [], ebene: 0 }, stapel = [wurzel];
    liste.forEach(function (u) {
      while (stapel.length > 1 && stapel[stapel.length - 1].ebene >= u.ebene) stapel.pop();
      var knoten = { u: u, ebene: u.ebene, kinder: [], ref: ctx.nextRef() };
      stapel[stapel.length - 1].kinder.push(knoten); stapel.push(knoten);
    });
    var wurzelRef = ctx.nextRef();
    function zaehle(k) { return k.kinder.reduce(function (n, c) { return n + 1 + zaehle(c); }, 0); }
    function baue(k, elternRef) {
      k.kinder.forEach(function (c, i) {
        var d = { Title: L.PDFHexString.fromText(c.u.text), Parent: elternRef, Dest: zielArray(pdf, seitenPdf, messungen, doc, c.u.blockId) || ctx.obj([seitenPdf[c.u.si].ref, L.PDFName.of('Fit')]) };
        if (i > 0) d.Prev = k.kinder[i - 1].ref;
        if (i < k.kinder.length - 1) d.Next = k.kinder[i + 1].ref;
        if (c.kinder.length) { d.First = c.kinder[0].ref; d.Last = c.kinder[c.kinder.length - 1].ref; d.Count = zaehle(c); }
        ctx.assign(c.ref, ctx.obj(d));
        baue(c, c.ref);
      });
    }
    baue(wurzel, wurzelRef);
    ctx.assign(wurzelRef, ctx.obj({ Type: 'Outlines', First: wurzel.kinder[0].ref, Last: wurzel.kinder[wurzel.kinder.length - 1].ref, Count: zaehle(wurzel) }));
    pdf.catalog.set(L.PDFName.of('Outlines'), wurzelRef);
    pdf.catalog.set(L.PDFName.of('PageMode'), L.PDFName.of('UseOutlines'));
    return liste.length;
  }

  /* ======================= Formularfelder ======================= */
  var DUNKEL = [0x2C / 255, 0x10 / 255, 0x0E / 255];
  var FELD_PT = 11;            // feste Schriftgrösse im Feld (nicht «auto», damit Apple Vorschau es richtig zeigt)
  /* Zeichen, die beim Ausfüllen vorkommen können: ihre Breiten und ihre Unicode-Zuordnung gehören ins PDF */
  function ausfuellZeichen(hat) {
    var s = '', cp;
    function dazu(a, b) { for (cp = a; cp <= b; cp++) if (hat(cp)) s += String.fromCodePoint(cp); }
    dazu(0x20, 0x7E); dazu(0xA0, 0x17F); dazu(0x2010, 0x2026); dazu(0x2030, 0x203A); dazu(0x20AC, 0x20AC); dazu(0x2122, 0x2122);
    return s;
  }
  function setzeFelder(pdf, seitenPdf, messungen, karte, ff) {
    var L = window.PDFLib, form = pdf.getForm(), namen = {}, anzahl = 0;
    function eindeutig(n) {
      n = String(n || 'feld').replace(/[^A-Za-z0-9_-]+/g, '_') || 'feld';
      var k = n, i = 2; while (namen[k]) k = n + '_' + (i++);
      namen[k] = 1; return k;
    }
    messungen.forEach(function (d, si) {
      var page = seitenPdf[si], F = page.getWidth() / d.breite, H = page.getHeight();
      d.felder.forEach(function (f) {
        var b = karte[f.blockId];
        if (!b || b.typ !== 'feld') return;
        var art = b.art === 'mehrzeilig' || b.art === 'ankreuz' ? b.art : 'text', name = eindeutig(b.name), feld;
        var ein = b.art === 'ankreuz' ? 0 : Math.min(1.5, f.h * F / 6);   // Textfelder etwas eingerückt, damit der Text nicht am Rand klebt
        var lage = { x: f.x * F + ein, y: H - (f.y + f.h) * F + ein, width: f.w * F - 2 * ein, height: f.h * F - 2 * ein, borderWidth: 0, backgroundColor: undefined, borderColor: undefined, textColor: L.rgb(DUNKEL[0], DUNKEL[1], DUNKEL[2]) };
        if (art === 'ankreuz') {
          feld = form.createCheckBox(name);
          feld.addToPage(page, lage);
        } else {
          feld = form.createTextField(name);
          if (art === 'mehrzeilig') feld.enableMultiline();
          lage.font = ff;
          feld.addToPage(page, lage);
          feld.setFontSize(FELD_PT);
        }
        if (b.pflicht) feld.enableRequired();
        var tu = String(b.beschriftung || b.name || '').trim();
        if (tu) feld.acroField.dict.set(L.PDFName.of('TU'), L.PDFHexString.fromText(tu));
        anzahl++;
      });
    });
    if (!anzahl) return 0;
    // Standard-Aussehen des Formulars: eingebettete Inter, 11 pt, dunkle Schrift. Programme, die das Feldbild beim Ausfüllen
    // neu zeichnen, finden die Schrift unter /DR.
    var acro = form.acroForm.dict, fontKey = ff.name;
    var dr = acro.lookup(L.PDFName.of('DR'));
    if (!dr) { dr = pdf.context.obj({}); acro.set(L.PDFName.of('DR'), dr); }
    var fd = dr.lookup(L.PDFName.of('Font'));
    if (!fd) { fd = pdf.context.obj({}); dr.set(L.PDFName.of('Font'), fd); }
    fd.set(L.PDFName.of(fontKey), ff.ref);
    var da = '/' + fontKey + ' ' + FELD_PT + ' Tf ' + DUNKEL.map(function (v) { return v.toFixed(3); }).join(' ') + ' rg';
    acro.set(L.PDFName.of('DA'), L.PDFString.of(da));
    form.getFields().forEach(function (feld) {
      if (feld instanceof L.PDFTextField) feld.acroField.dict.set(L.PDFName.of('DA'), L.PDFString.of(da));
    });
    form.updateFieldAppearances(ff);
    return anzahl;
  }

  /* ======================= Etappe 5: Video, Ton, Zeichnung als Bild ======================= */
  /* Video und Ton (typ 'medium'): das Vorschaubild (posterId) als Bild; ohne Vorschaubild das Bild des Rahmentyps (male/svg über alsPng).
     Zeichnung (typ 'zeichnung'): das Bild des Rahmentyps; kann er keines liefern, werden die Striche hier selbst gezeichnet. */
  function bytesAusDataUrl(d) { var b = atob(d.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function zeichnungPng(r, ppmm) {
    var c = document.createElement('canvas'); c.width = Math.max(1, Math.round((+r.b || 1) * ppmm)); c.height = Math.max(1, Math.round((+r.h || 1) * ppmm));
    var g = c.getContext('2d'); g.scale(ppmm, ppmm); g.lineCap = 'round'; g.lineJoin = 'round';
    (r.striche || []).forEach(function (s) {
      var p = s && s.punkte || []; if (p.length < 2) return;
      g.globalAlpha = +s.deck > 0 && +s.deck <= 1 ? +s.deck : 1; g.strokeStyle = /^#[0-9a-fA-F]{6}$/.test(s.farbe || '') ? s.farbe : '#2C100E'; g.lineWidth = +s.breite > 0 ? +s.breite : 0.6;
      g.beginPath(); g.moveTo(p[0], p[1]);
      if (p.length < 4) g.lineTo(p[0] + 0.01, p[1]); else for (var i = 2; i + 1 < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
      g.stroke();
    });
    var d = c.toDataURL('image/png');
    return { dataUrl: d, bytes: bytesAusDataUrl(d), bpx: c.width, hpx: c.height, mime: 'image/png' };
  }
  function objektAlsBild(r, doc) {
    var png = function () {
      return LW.objekte.alsPng(r, doc, { ppmm: 12 }).then(function (p) { if (!p || !p.bytes) throw new Error('leer'); return p; }, function (e) {
        if (r.typ === 'zeichnung') return zeichnungPng(r, 12);
        throw e;
      });
    };
    if (r.typ !== 'medium' || !r.posterId) return png();
    return LW.medien.hole(r.posterId).then(function (m) {
      if (!m || m.b64 == null) throw new Error('leer');
      return { bytes: m.bytes(), mime: m.typ, bpx: m.bpx, hpx: m.hpx };
    }).catch(png);
  }

  /* ======================= Das PDF ======================= */
  /* opt.formular: echte Formularfelder. Ergebnis: { pdf, hinweise: [Sätze für die Nutzerin] } */
  function baueDokument(doc, opt) {
    opt = opt || {};
    var behaelter = null, stil = null, messungen, regular = null, hinweise = [];
    function aufraeumen() { if (behaelter) behaelter.remove(); if (stil) stil.remove(); behaelter = stil = null; }
    return ladeBibliotheken().then(function () {
      return ttfSchnitt(false, false).then(function (t) { regular = t; });
    }).then(function () { return LW.lpPdf && LW.lpPdf.vorladen(); }).then(function () {   // Haken Lernpfad: Schrift Questrial vor dem Messen laden

      if (doc === LW.zustand.doc && E.syncAusDom) E.syncAusDom();
      // Vorlagen dieses Dokuments, enger gefasst als die des offenen Dokuments (es kann ein anderes Dokument sein)
      // Behelf: die Klasse «lw-feld» der Dialogfelder (30-editor.css, flex-direction: column) trifft auch die Ausfüllfelder auf der Seite.
      // Für das PDF gilt die Anordnung aus 60-kern.css (Beschriftung und Fläche in einer Zeile). Bitte an den Kern: dort beheben.
      var feldCss = '.lw-pdf-mess .lw-pdf-trennt,.lw-pdf-mess .lw-pdf-trennt *{-webkit-hyphens:manual !important;hyphens:manual !important}' +
        '.lw-pdf-mess .lw-seite .lw-feld{flex-direction:row}.lw-pdf-mess .lw-seite .lw-feld[data-art="mehrzeilig"]{flex-direction:column}' +
        '.lw-pdf-mess .lw-seite .lw-feld>span:first-child{font-weight:inherit;color:inherit}' +
        KASTEN_CSS;
      stil = el('style', { id: 'lw-pdf-vorlagen', text: LW.vorlagenCss(doc).split('.lw-seite [data-vorlage').join('.lw-pdf-mess .lw-seite [data-vorlage') + feldCss });
      document.head.appendChild(stil);
      behaelter = el('div', { 'aria-hidden': 'true', class: 'lw-pdf-mess' });
      behaelter.style.cssText = 'position:absolute;left:-20000px;top:0;zoom:1;pointer-events:none;';
      document.body.appendChild(behaelter);
      return Promise.all([
        document.fonts.load('400 16px Inter'), document.fonts.load('700 16px Inter'), document.fonts.load('italic 400 16px Inter'), document.fonts.load('italic 700 16px Inter')
      ].map(function (p) { return p.catch(function () { return null; }); })).then(function () { return document.fonts.ready; });
    }).then(function () {
      if (!regular.fk) regular.fk = window.fontkit.create(regular.sfnt);
      var hat = function (cp) { try { return regular.fk.hasGlyphForCodePoint(cp); } catch (e) { return true; } };
      doc = paginiereKaesten(doc, behaelter);
      messungen = (doc.seiten || []).map(function (seite) { return messeSeite(seite, doc, behaelter, hat); });
      aufraeumen();
      var benoetigt = { rn: true };
      messungen.forEach(function (m) { m.woerter.forEach(function (w) { benoetigt[fontKey(w.st)] = true; benoetigt[(w.st.kursiv ? 'k' : 'r') + (w.st.fett ? 'f' : 'n')] = true; }); });
      var L = window.PDFLib, pdf, karte = blockKarte(doc);
      return L.PDFDocument.create().then(function (p) {
        pdf = p; pdf.registerFontkit(window.fontkit);
        var keys = Object.keys(benoetigt), fonts = {}, metrik = { asc: regular.asc, desc: regular.desc }, extra = { bilder: {}, zeichenBilder: {} };
        // Bilder holen und einbetten (fehlt eines: Platzhalter und Hinweis, kein Abbruch)
        var fehlen = 0, kaputt = 0, gesehen = {}, eingebettet = {}, unbekannt = 0;
        messungen.forEach(function (m) { unbekannt += m.unbekannt; });
        var bildArbeit = [];
        messungen.forEach(function (m) { m.bilder.forEach(function (b) {
          if (gesehen[b.blockId]) return; gesehen[b.blockId] = 1;
          var blk = karte[b.blockId];
          if (!blk || !blk.medienId) { fehlen++; return; }
          if (!eingebettet[blk.medienId]) {
            eingebettet[blk.medienId] = LW.medien.hole(blk.medienId).then(function (med) {
              var bytes = med.bytes();
              return (med.typ === 'image/jpeg' ? pdf.embedJpg(bytes) : pdf.embedPng(bytes)).then(null, function () { return 'kaputt'; });
            }, function () { return 'fehlt'; });
          }
          bildArbeit.push(eingebettet[blk.medienId].then(function (img) {
            if (img === 'fehlt') fehlen++; else if (img === 'kaputt') kaputt++; else extra.bilder[b.blockId] = img;
          }));
        }); });
        // Objekte (freie Bilder, Formen, Masterelemente …): als Bild einbetten. Geht es nicht: Platz frei lassen, Hinweis, kein Abbruch.
        extra.objekte = new Map();   // je Rahmen-Objekt (Seriendruck-Kopien können gleiche IDs tragen)
        var objGesehen = new Map(), objBildFehlt = 0, objKaputt = 0, medienZahl = 0;
        messungen.forEach(function (m) { (m.ebenen || []).forEach(function (info) {
          var r = info.rahmen;
          if (!info.objekt || !r || objGesehen.has(r)) return;
          objGesehen.set(r, 1);
          if (r.typ !== 'bild' && !(LW.rahmentypen && LW.rahmentypen[r.typ])) return;   // unbekannter Typ: schon als «unbekannt» gezählt
          if (r.typ === 'medium') medienZahl++;
          bildArbeit.push(Promise.resolve().then(function () { return objektAlsBild(r, doc); }).then(function (p) {
            if (!p || !p.bytes) throw new Error('leer');
            return (p.mime === 'image/jpeg' ? pdf.embedJpg(p.bytes) : pdf.embedPng(p.bytes)).then(function (img) { extra.objekte.set(r, img); });
          }).catch(function (e) {
            console.warn('LW PDF Objekt ' + r.typ, e);
            if (r.typ === 'bild') objBildFehlt++; else objKaputt++;
          }));
        }); });
        // Zeichen ohne Glyphe
        var alsBild = {}, fehlend = {}, zbArbeit = {};
        messungen.forEach(function (m) { m.zeichen.forEach(function (z) {
          if (z.bild) { alsBild[z.t] = 1; if (!(z.bild in zbArbeit)) zbArbeit[z.bild] = pdf.embedPng(z.bild).then(function (img) { extra.zeichenBilder[z.bild] = img; }, function () { fehlend[z.t] = 1; delete alsBild[z.t]; }); }
          else fehlend[z.t] = 1;
        }); });
        Object.keys(zbArbeit).forEach(function (k) { bildArbeit.push(zbArbeit[k]); });
        if (LW.lpPdf) bildArbeit.push(LW.lpPdf.einbetten(pdf, messungen, extra));   // Haken Lernpfad: Unterlagen rechnen und einbetten
        return Promise.all(bildArbeit.concat(keys.map(function (k) {
          var lpf = LW.lpPdf && LW.lpPdf.schrift(k, pdf);   // Haken Lernpfad: Questrial
          if (lpf) return lpf.then(function (f) { fonts[k] = f; });
          if (k.length > 2) {   // Standardschrift des PDF (Helvetica, Times, Courier)
            var sn = PDF_STANDARD[k.charAt(2)], ix = (k.charAt(1) === 'f' ? 1 : 0) + (k.charAt(0) === 'k' ? 2 : 0);
            return pdf.embedFont(L.StandardFonts[sn[ix]]).then(function (f) { fonts[k] = f; });
          }
          return ttfSchnitt(k.charAt(0) === 'k', k.charAt(1) === 'f').then(function (t) {
            return pdf.embedFont(t.sfnt, { subset: true }).then(function (f) { fonts[k] = f; });
          });
        }))).then(function () {
          if (keys.some(function (k) { return k.length > 2; })) hinweise.push('Gewählte Schriften (Arial, Verdana, Century Gothic, Georgia, Times New Roman, Courier New) stehen im PDF als Helvetica, Times oder Courier, den Standardschriften jedes PDF-Programms. Nur Inter ist in der Datei eingebettet.');
          if (unbekannt) hinweise.push(unbekannt === 1 ? 'Ein Inhalt, den diese Fassung des Werkzeugs nicht kennt, fehlt im PDF (an seiner Stelle bleibt Platz frei).' : unbekannt + ' Inhalte, die diese Fassung des Werkzeugs nicht kennt, fehlen im PDF (an ihrer Stelle bleibt Platz frei).');
          if (fehlen) hinweise.push(fehlen === 1 ? 'Ein Bild fehlt in der Ablage; im PDF steht an seiner Stelle ein leerer Rahmen.' : fehlen + ' Bilder fehlen in der Ablage; im PDF steht an ihrer Stelle je ein leerer Rahmen.');
          if (kaputt) hinweise.push(kaputt === 1 ? 'Ein Bild liess sich nicht lesen; im PDF steht an seiner Stelle ein leerer Rahmen.' : kaputt + ' Bilder liessen sich nicht lesen; im PDF steht an ihrer Stelle je ein leerer Rahmen.');
          if (objBildFehlt) hinweise.push(objBildFehlt === 1 ? 'Ein freies Bild fehlt in der Ablage oder liess sich nicht lesen; im PDF bleibt an seiner Stelle Platz frei.' : objBildFehlt + ' freie Bilder fehlen in der Ablage oder liessen sich nicht lesen; im PDF bleibt an ihrer Stelle Platz frei.');
          if (objKaputt) hinweise.push(objKaputt === 1 ? 'Ein Objekt liess sich nicht in ein Bild umrechnen; im PDF bleibt an seiner Stelle Platz frei.' : objKaputt + ' Objekte liessen sich nicht in ein Bild umrechnen; im PDF bleibt an ihrer Stelle Platz frei.');
          // Etappe 5: Video und Ton stehen als Vorschaubild; Übergänge und Animationen entfallen ohne Hinweis (das PDF zeigt den Endzustand der Folie)
          if ((doc.seiten || []).some(function (sx) { return sx && sx.aufnahme && sx.aufnahme.medienId; })) hinweise.push('Sprachaufnahmen sind im PDF nicht enthalten.');
          if (Array.isArray(doc.kommentare) && doc.kommentare.length) hinweise.push('Kommentare sind im PDF nicht enthalten.');
          if (medienZahl) hinweise.push('Video/Audio ist im PDF nur als Bild enthalten: ' + (medienZahl === 1 ? 'Ein Video oder Ton steht' : medienZahl + ' Videos oder Töne stehen') + ' dort als Vorschaubild.');
          var zb = Object.keys(alsBild), zf = Object.keys(fehlend);
          if (zb.length) hinweise.push('Diese Zeichen hat die Schrift Inter nicht; sie stehen im PDF als kleines Bild, nicht als suchbarer Text: ' + zb.join(' '));
          if (zf.length) hinweise.push('Diese Zeichen kann das PDF nicht zeigen: ' + zf.join(' '));
          var seitenPdf = messungen.map(function (m) {
            var page = pdf.addPage([doc.format.b * MM, doc.format.h * MM]);
            zeichneSeite(pdf, page, m, fonts, metrik, extra);
            return page;
          });
          if (!seitenPdf.length) sicherInhalt(pdf.addPage([doc.format.b * MM, doc.format.h * MM]));
          try { setzeLinks(pdf, seitenPdf, messungen, doc, hinweise); } catch (e) { console.error('LW PDF Links', e); hinweise.push('Die anklickbaren Links konnten nicht in das PDF übernommen werden.'); }
          try { setzeLesezeichen(pdf, seitenPdf, messungen, doc); } catch (e) { console.error('LW PDF Lesezeichen', e); hinweise.push('Die Lesezeichen konnten nicht in das PDF übernommen werden.'); }
          var weiter = Promise.resolve();
          if (opt.formular) {
            // ganze Schrift (nicht nur die benutzten Zeichen), damit beim Ausfüllen jedes Zeichen da ist
            weiter = pdf.embedFont(regular.sfnt, { subset: false }).then(function (ff) {
              ff.encodeText(ausfuellZeichen(hat));
              if (!setzeFelder(pdf, seitenPdf, messungen, karte, ff)) throw fehlerDe('Dieses Dokument hat keine Ausfüllfelder. Füge zuerst ein Feld ein.');
            });
          }
          return weiter.then(function () {
            metadaten(pdf, doc.titel || 'Ohne Titel', doc);
            return { pdf: pdf, hinweise: hinweise };
          });
        });
      });
    }).catch(function (e) { aufraeumen(); throw deutsch(e); });
  }
  function metadaten(pdf, titel, doc) {
    pdf.setTitle(titel, { showInWindowTitleBar: true });
    pdf.setCreator('Lernwerkzeug'); pdf.setProducer('Lernwerkzeug (pdf-lib)');
    pdf.setLanguage(String((doc && doc.sprache) || 'de-CH'));
    pdf.setCreationDate(new Date()); pdf.setModificationDate(new Date());
  }

  /* Schnittstelle für andere Module (Seriendruck): PDF eines beliebigen Dokuments als Bytes, ohne Download.
     opt.art: 'pdf' (Standard) | 'formular'. Hinweise (fehlende Bilder, Zeichen) danach in LW.pdf.letzterBericht. */
  PDF.bytes = function (doc, opt) {
    opt = opt || {};
    if (!doc || !doc.seiten) return Promise.reject(fehlerDe('Es ist kein Dokument da.'));
    var formular = opt.art === 'formular';
    if (formular && !hatFelder(doc)) return Promise.reject(fehlerDe('Dieses Dokument hat keine Ausfüllfelder. Füge zuerst ein Feld ein.'));
    return baueDokument(doc, { formular: formular }).then(function (r) {
      PDF.letzterBericht = r.hinweise;
      return r.pdf.save({ updateFieldAppearances: false });
    }).then(function (b) { return b instanceof Uint8Array ? b : new Uint8Array(b); }, function (e) { throw deutsch(e); });
  };
  PDF.letzterBericht = [];
  /* Schrift Inter als TrueType für andere Module (Handzettel): lädt pdf-lib und fontkit, dann Promise wie intern (Rückgabe von woff2ZuTtf), je Schnitt einmal gerechnet */
  PDF.schrift = function (kursiv, fett) { return ladeBibliotheken().then(function () { return ttfSchnitt(!!kursiv, !!fett); }); };
  PDF.erzeuge = function (doc) { return PDF.bytes(doc || LW.zustand.doc, { art: 'pdf' }); };

  /* ======================= Broschüre ======================= */
  var A4_QUER = [841.89, 595.28];
  /* Reihenfolge der Seiten (0-basiert; -1 = leer) für doppelseitigen Druck, Wenden an der kurzen Kante */
  PDF.heftReihenfolge = function (anzahl) {
    var n = Math.max(4, Math.ceil(anzahl / 4) * 4), blaetter = [], k;
    function nr(i) { return i < anzahl ? i : -1; }
    for (k = 0; k < n / 4; k++) {
      blaetter.push([nr(n - 1 - 2 * k), nr(2 * k)]);          // vorn: links | rechts
      blaetter.push([nr(2 * k + 1), nr(n - 2 - 2 * k)]);      // hinten
    }
    return blaetter;
  };
  PDF.broschuere = function (doc) {
    doc = doc || LW.zustand.doc;
    if (!doc) return Promise.reject(fehlerDe('Es ist kein Dokument offen.'));
    if (doc.art !== 'dokument') return Promise.reject(fehlerDe('Die Broschüre gibt es nur für Dokumente, nicht für Präsentationen.'));
    var L, hinweise;
    return PDF.bytes(doc, { art: 'pdf' }).then(function (bytes) {
      hinweise = PDF.letzterBericht;
      L = window.PDFLib;
      return Promise.all([L.PDFDocument.load(bytes), L.PDFDocument.create()]);
    }).then(function (zwei) {
      var quelle = zwei[0], heft = zwei[1], seiten = quelle.getPages();
      seiten.forEach(sicherInhalt);
      return heft.embedPages(seiten).then(function (eingebettet) {
        PDF.heftReihenfolge(seiten.length).forEach(function (blatt) {
          var page = heft.addPage(A4_QUER), hb = A4_QUER[0] / 2;
          blatt.forEach(function (idx, pos) {
            if (idx < 0) return;
            var q = seiten[idx], pw = q.getWidth(), ph = q.getHeight(), sk = Math.min(hb / pw, A4_QUER[1] / ph);
            page.drawPage(eingebettet[idx], { x: pos * hb + (hb - pw * sk) / 2, y: (A4_QUER[1] - ph * sk) / 2, xScale: sk, yScale: sk });
          });
          sicherInhalt(page);
        });
        metadaten(heft, (doc.titel || 'Ohne Titel') + ' (Broschüre)', doc);
        return heft.save();
      });
    }).then(function (b) { PDF.letzterBericht = hinweise || []; return b; }, function (e) { throw deutsch(e); });
  };

  /* ======================= Befehle ======================= */
  function dateiname(doc, zusatz, fassung) {
    var t = String(doc.titel || 'Ohne Titel').replace(/[\\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Ohne Titel';
    return t + (fassung ? ' (' + fassung + ')' : '') + (zusatz || '') + '.pdf';
  }
  var WIE = {
    pdf: { name: 'Das PDF', zusatz: '', start: 'Das PDF wird erstellt …' },
    broschuere: { name: 'Die Broschüre', zusatz: '-Broschuere', start: 'Die Broschüre wird erstellt …' },
    formular: { name: 'Das ausfüllbare PDF', zusatz: ' (ausfüllbar)', start: 'Das ausfüllbare PDF wird erstellt …' }
  };
  function exportiere(wie) {
    var doc = LW.zustand.doc, w = WIE[wie], fassung = '';
    if (!doc) return false;
    // Fassung für den Export (Lehrperson, Lernende oder alles): erst den getippten Text ins Modell, dann filtern
    if (E.syncAusDom) E.syncAusDom();
    fassung = LW.fassung.zusatzName(doc);
    doc = LW.fassung.fuerExport(doc);
    if (PDF.laeuft) { ui.toast('Es wird schon eine PDF-Datei erstellt. Einen Moment bitte.', 'hinweis'); return false; }
    PDF.laeuft = true;
    ui.toast(w.start, 'hinweis');
    (wie === 'broschuere' ? PDF.broschuere(doc) : PDF.bytes(doc, { art: wie === 'formular' ? 'formular' : 'pdf' })).then(function (bytes) {
      var hinweise = (PDF.letzterBericht || []).slice();
      return LW.herunterladen(dateiname(doc, w.zusatz, fassung), bytes).then(function (ok) {
        if (ok !== false && hinweise.length) ui.toast('Nicht ganz übernommen: ' + hinweise.join(' '), 'hinweis', { dauer: 15000 });
      });
    }).catch(function (e) {
      console.error('LW PDF', e);
      ui.toast(w.name + ' konnte nicht erstellt werden: ' + deutsch(e).message, 'fehler');
    }).then(function () { PDF.laeuft = false; });
    return true;
  }
  function docDa() { return LW.zustand.doc ? true : 'Öffne zuerst ein Dokument.'; }
  function formularAktiv() {
    var g = docDa(); if (g !== true) return g;
    return hatFelder(LW.zustand.doc) ? true : 'Dieses Dokument hat keine Ausfüllfelder. Füge zuerst ein Feld ein.';
  }
  LW.befehl('export.pdf', { titel: 'Als PDF speichern', funktion: 'W38', aktiv: docDa, ausfuehren: function () { return exportiere('pdf'); } });
  LW.befehl('export.broschuere', {
    titel: 'Als Broschüre speichern (PDF)', funktion: 'W38',
    aktiv: function () {
      var g = docDa(); if (g !== true) return g;
      return LW.zustand.doc.art === 'dokument' ? true : 'Die Broschüre gibt es nur für Dokumente, nicht für Präsentationen.';
    },
    ausfuehren: function () { return exportiere('broschuere'); }
  });
  LW.befehl('export.pdf-formular', {
    titel: 'Ausfüllbares PDF für Lernende speichern', funktion: 'W38', aktiv: formularAktiv,
    ausfuehren: function () { return formularAktiv() === true ? exportiere('formular') : false; }
  });
  LW.befehl('export.pdf-dialog', {
    titel: 'PDF, Broschüre, Drucken …', funktion: 'W38', aktiv: docDa,
    ausfuehren: function () {
      var doc = LW.zustand.doc, istDok = doc.art === 'dokument', dlg;
      function weg(id) { return function () { dlg.schliessen(); LW.fuehreAus(id); }; }
      var drucken;
      // Drucken gibt es nur in der installierten App (LW.app.drucken, Befehl «app.drucken» ist dann aktiv); im Browser ehrlich sagen, dass es gesperrt ist.
      if (LW.app && LW.app.drucken && LW.befehlAktiv('app.drucken') === true) {
        drucken = el('div', { class: 'lw-feldgruppe' }, [
          el('h3', { text: 'Drucken' }),
          el('p', { class: 'lw-text-leise', text: 'Druckt das Dokument über die App.' }),
          ui.knopf('Drucken', '', function () { dlg.schliessen(); LW.app.drucken(); }, 'download')
        ]);
      } else {
        drucken = el('div', { class: 'lw-feldgruppe' }, [
          el('h3', { text: 'Drucken' }),
          el('div', { class: 'lw-hinweis lw-hinweis--hinweis' }, [
            ui.sym('warnung'),
            el('span', { class: 'lw-hinweis-text' }, [el('span', { class: 'lw-hinweis-art', text: 'Hinweis: ' }),
              'Direktes Drucken ist in einem Artefakt gesperrt. Weg: «PDF speichern» und die Datei danach in einem PDF-Programm drucken.'])
          ])
        ]);
      }
      var knoBr = ui.knopf('Broschüre speichern', '', istDok ? weg('export.broschuere') : function () {}, 'pdf');
      if (!istDok) { knoBr.setAttribute('aria-disabled', 'true'); knoBr.title = 'Nur für Dokumente'; }
      var teile = [
        el('div', { class: 'lw-feldgruppe' }, [
          el('h3', { text: 'PDF speichern' }),
          el('p', { class: 'lw-text-leise', text: 'Eine PDF-Datei mit allen Seiten. Der Text bleibt auswählbar und durchsuchbar.' }),
          ui.knopf('PDF speichern', 'haupt', weg('export.pdf'), 'pdf')
        ]),
        el('div', { class: 'lw-feldgruppe' }, [
          el('h3', { text: 'Broschüre speichern' }),
          el('p', { class: 'lw-text-leise', text: istDok
            ? 'Je zwei Seiten verkleinert nebeneinander auf A4 quer, in Heftreihenfolge. Beidseitig drucken, Wenden an der kurzen Kante, dann die Blätter in der Mitte falten. Die Seitenzahl wird mit leeren Seiten auf ein Vielfaches von 4 aufgefüllt.'
            : 'Die Broschüre gibt es nur für Dokumente, nicht für Präsentationen.' }),
          knoBr
        ])
      ];
      if (hatFelder(doc)) {
        teile.push(el('div', { class: 'lw-feldgruppe' }, [
          el('h3', { text: 'Ausfüllbares PDF' }),
          el('p', { class: 'lw-text-leise', text: 'Die Ausfüllfelder werden zu echten Formularfeldern. Lernende können das PDF am Computer oder Tablet ausfüllen und speichern.' }),
          ui.knopf('Ausfüllbares PDF speichern', '', weg('export.pdf-formular'), 'pdf')
        ]));
      }
      teile.push(drucken);
      dlg = ui.dialog({
        titel: 'PDF und Drucken', breite: 520, klasse: 'lw-dialog--pdf',
        inhalt: el('div', { class: 'lw-feldgruppe' }, teile),
        knoepfe: [{ text: 'Schliessen', art: 'ghost' }]
      });
      return true;
    }
  });

  LW.funktionEcht('W38', 'export.pdf-dialog');
})();
