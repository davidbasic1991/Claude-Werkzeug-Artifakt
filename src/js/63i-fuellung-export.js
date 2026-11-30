/* == 63i-fuellung-export.js: Export- und Import-Helfer fuer Fuellfarben (PDF, Word, PowerPoint; Farbeimer). ==
   Haelt die gesamte Export-/Import-Logik fuer Abstufungen, Verlaeufe, Bilder und Strukturen ausserhalb der
   Kern-Exportdateien, sodass dort nur kurze Haken mit Kennung Farbeimer noetig sind. */
(function (root) {
  'use strict';
  var LW = root.LW = root.LW || {};
  var F = LW.fuellung;
  var FE = LW.fuellungExport = {};

  function hexOhne(doc, wert) {
    var h = wert ? LW.farbe(doc, wert, null) : null;
    return h ? h.replace(/^#/, '').toUpperCase() : null;
  }

  /* ---------- Word-Export: w:shd fuer Absaetze und Tabellenzellen ---------- */
  /* Struktur -> verlustfrei als Word-Schattierungsmuster (w:shd w:val).
     Verlauf -> Annaeherung mit erster Stoppfarbe (Word kennt keine Verlaeufe in w:shd).
     Bild -> null (Word kennt keine Bildfuellung in w:shd). */
  FE.wordShading = function (D, doc, wert, art) {
    var a = F && art ? F.normArt(art) : null;
    if (a) {
      if (a.art === 'struktur') {
        var fg = hexOhne(doc, a.farbe) || '2C100E';
        var bg = hexOhne(doc, a.hintergrund) || 'FFFFFF';
        return { type: a.muster, color: fg, fill: bg };
      }
      if (a.art === 'verlauf') {
        var ef = hexOhne(doc, a.stopps[0].farbe);
        return ef ? { type: D ? D.ShadingType.CLEAR : 'clear', color: 'auto', fill: ef } : null;
      }
      if (a.art === 'bild') return null;
    }
    var h = hexOhne(doc, wert);
    if (!h) return null;
    return { type: D ? D.ShadingType.CLEAR : 'clear', color: 'auto', fill: h };
  };

  /* ---------- Word-Import: w:shd (Absatz/Zelle) und a:spPr (Form/Textfeld) ---------- */
  function att(el, name) {
    if (!el || !el.getAttribute) return null;
    return el.getAttribute('w:' + name) || el.getAttribute(name);
  }
  function kind1(el, localName) {
    if (!el || !el.childNodes) return null;
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 1 && (n.localName === localName || n.nodeName === localName || n.nodeName.slice(n.nodeName.indexOf(':') + 1) === localName)) return n;
    }
    return null;
  }
  function kinder(el, localName) {
    var out = [];
    if (!el || !el.childNodes) return out;
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 1 && (n.localName === localName || n.nodeName === localName || n.nodeName.slice(n.nodeName.indexOf(':') + 1) === localName)) out.push(n);
    }
    return out;
  }
  function hexPruef(v) {
    if (!v || typeof v !== 'string') return null;
    var s = v.replace(/^#/, '').toUpperCase();
    return /^[0-9A-F]{6}$/.test(s) ? '#' + s : null;
  }

  /* Liest <w:shd w:val="..." w:color="..." w:fill="..."/> -> { wert, art } oder null */
  FE.wordShdLesen = function (shd) {
    if (!shd) return null;
    var val = att(shd, 'val') || 'clear';
    if (val === 'nil') return null;
    var fill = hexPruef(att(shd, 'fill'));
    var color = hexPruef(att(shd, 'color'));
    if (val === 'clear' || val === 'solid') {
      var h = val === 'solid' ? (color || fill) : fill;
      return h ? { wert: h, art: null } : null;
    }
    /* Pruefen ob bekanntes Strukturmuster */
    var bekannt = false;
    if (F && F.STRUKTUREN) {
      for (var i = 0; i < F.STRUKTUREN.length; i++) {
        if (F.STRUKTUREN[i].id === val) { bekannt = true; break; }
      }
    }
    if (bekannt) {
      var fg = color || '#2C100E', bg = fill || '#FFFFFF';
      return { wert: fg, art: { art: 'struktur', muster: val, farbe: fg, hintergrund: bg } };
    }
    return fill ? { wert: fill, art: null } : null;
  };

  /* OOXML DrawingML schemeClr -> LW-Rolle */
  var SCHEME_ZU_ROLLE = {
    bg1: 'hintergrund', lt1: 'hintergrund', tx1: 'text', dk1: 'text',
    bg2: 'flaeche', lt2: 'flaeche', tx2: 'ueberschrift', dk2: 'ueberschrift',
    accent1: 'akzent', accent2: 'akzent', accent3: 'linie', accent4: 'akzent', accent5: 'akzent', accent6: 'akzent'
  };
  function dmlFarbeLesen(el) {
    if (!el) return null;
    var srgb = kind1(el, 'srgbClr');
    if (srgb) {
      var hx = hexPruef(srgb.getAttribute('val'));
      if (!hx) return null;
      var lm = kind1(srgb, 'lumMod'), lo = kind1(srgb, 'lumOff');
      if (lm && F && F.abstufen) {
        var mv = parseInt(lm.getAttribute('val'), 10) || 100000;
        var ov = lo ? (parseInt(lo.getAttribute('val'), 10) || 0) : 0;
        var pct = ov > 0 ? Math.round(ov / 1000) : Math.round((mv / 1000) - 100);
        if (pct) return F.abstufen(hx, pct);
      }
      return hx;
    }
    var sch = kind1(el, 'schemeClr');
    if (sch) {
      var r = SCHEME_ZU_ROLLE[sch.getAttribute('val')];
      if (!r) return null;
      var lm2 = kind1(sch, 'lumMod'), lo2 = kind1(sch, 'lumOff');
      if (lm2) {
        var mv2 = parseInt(lm2.getAttribute('val'), 10) || 100000;
        var ov2 = lo2 ? (parseInt(lo2.getAttribute('val'), 10) || 0) : 0;
        var pct2 = ov2 > 0 ? Math.round(ov2 / 1000) : Math.round((mv2 / 1000) - 100);
        if (pct2) return '@' + r + '/' + pct2;
      }
      return '@' + r;
    }
    return null;
  }

  /* OOXML pattFill prst -> w:shd Muster */
  var PATT_ZU_SHD = {
    pct5: 'pct5', pct10: 'pct10', pct20: 'pct20', pct25: 'pct25', pct50: 'pct50',
    horz: 'horzStripe', ltHorz: 'thinHorzStripe', dkHorz: 'horzStripe',
    vert: 'vertStripe', ltVert: 'thinVertStripe', dkVert: 'vertStripe',
    dnDiag: 'diagStripe', ltDnDiag: 'thinDiagStripe', dkDnDiag: 'diagStripe',
    upDiag: 'reverseDiagStripe', ltUpDiag: 'thinDiagStripe', dkUpDiag: 'reverseDiagStripe',
    cross: 'horzCross', smGrid: 'thinHorzCross', lgGrid: 'horzCross',
    diagCross: 'diagCross', smCheck: 'pct50', trell: 'thinDiagCross'
  };

  /* Liest Fuellung aus <wps:spPr> / <a:spPr> (solidFill, gradFill, pattFill, blipFill) -> { fuellung, fuellungArt } oder null */
  FE.wordSpPrFuellung = function (spPr, rels) {
    if (!spPr) return null;
    if (kind1(spPr, 'noFill')) return null;

    var sf = kind1(spPr, 'solidFill');
    if (sf) {
      var c = dmlFarbeLesen(sf);
      return c ? { fuellung: c, fuellungArt: null } : null;
    }

    var gf = kind1(spPr, 'gradFill');
    if (gf) {
      var lst = kind1(gf, 'gsLst'), gs = kinder(lst, 'gs'), stopps = [];
      gs.forEach(function (g) {
        var pos = Math.round((parseInt(g.getAttribute('pos'), 10) || 0) / 1000);
        var fc = dmlFarbeLesen(g);
        if (!fc) return;
        var alEl = kind1(kind1(g, 'srgbClr') || kind1(g, 'schemeClr'), 'alpha');
        var dk = alEl ? Math.round((parseInt(alEl.getAttribute('val'), 10) || 100000) / 1000) / 100 : 1;
        stopps.push({ pos: pos, farbe: fc, deckkraft: dk });
      });
      if (stopps.length >= 2) {
        var lin = kind1(gf, 'lin'), pth = kind1(gf, 'path');
        var form = pth ? 'radial' : 'linear';
        var ang = lin ? Math.round((parseInt(lin.getAttribute('ang'), 10) || 0) / 60000) : 180;
        var art = F ? F.normArt({ art: 'verlauf', form: form, winkel: ang, stopps: stopps }) : { art: 'verlauf', form: form, winkel: ang, stopps: stopps };
        return { fuellung: art.stopps[0].farbe, fuellungArt: art };
      }
    }

    var pf = kind1(spPr, 'pattFill');
    if (pf) {
      var prst = pf.getAttribute('prst') || 'pct20';
      var muster = PATT_ZU_SHD[prst] || 'pct20';
      var fg = dmlFarbeLesen(kind1(pf, 'fgClr')) || '#2C100E';
      var bg = dmlFarbeLesen(kind1(pf, 'bgClr')) || '#FFFFFF';
      return { fuellung: fg, fuellungArt: { art: 'struktur', muster: muster, farbe: fg, hintergrund: bg } };
    }

    var bf = kind1(spPr, 'blipFill');
    if (bf && rels) {
      var blip = kind1(bf, 'blip');
      var rid = blip ? (blip.getAttribute('r:embed') || blip.getAttribute('embed')) : null;
      if (rid && rels[rid]) {
        return {
          fuellung: null,
          fuellungArt: { art: 'bild', relPfad: rels[rid], einpassen: kind1(bf, 'tile') ? 'kacheln' : 'strecken' }
        };
      }
    }
    return null;
  };

  /* Liest alle Tabellenzell-Schattierungen aus einem Word-XML-DOM (nach Tabellenindex, Zeile, Spalte) */
  FE.EIGEN = 'FEFDFC';   /* Kennung eigener Zellfarben im w:color (bei w:val="clear" ohne Wirkung) */
  FE.wordTabellenShd = function (dom, nurEigene) {
    var out = [];
    if (!dom || !dom.getElementsByTagNameNS) return out;
    var NS_W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    var tbls = dom.getElementsByTagNameNS(NS_W, 'tbl');
    for (var t = 0; t < tbls.length; t++) {
      var tabMap = {}, trs = kinder(tbls[t], 'tr');
      for (var r = 0; r < trs.length; r++) {
        var tcs = kinder(trs[r], 'tc');
        for (var c = 0; c < tcs.length; c++) {
          var tcPr = kind1(tcs[c], 'tcPr');
          var shd = tcPr ? kind1(tcPr, 'shd') : null;
          var res = FE.wordShdLesen(shd);
          if (res && nurEigene && !res.art && String(att(shd, 'color') || '').toUpperCase() !== FE.EIGEN) res = null;
          if (res) tabMap[r + ':' + c] = res;
        }
      }
      out.push(tabMap);
    }
    return out;
  };

  /* ---------- PowerPoint- & PDF-Hilfen: Verlauf/Struktur auf Canvas malen ---------- */
  FE.alsPngDataUrl = function (doc, wert, art, wPx, hPx) {
    if (typeof document === 'undefined' || !F) return null;
    var a = F.normArt(art);
    if (!a || a.art === 'bild') return null;
    var c = document.createElement('canvas');
    c.width = Math.max(2, Math.min(1200, Math.round(wPx || 200)));
    c.height = Math.max(2, Math.min(1200, Math.round(hPx || 120)));
    var g = c.getContext('2d');
    var st = F.canvasStil(g, doc, wert, a, c.width, c.height);
    if (!st) return null;
    g.fillStyle = st;
    g.fillRect(0, 0, c.width, c.height);
    return c.toDataURL('image/png');
  };

  /* PowerPoint-Export: Fuellfarbe fuer Form/Rahmen/Zelle/Absatz (Hex ohne #) */
  FE.pptxFarbe = function (doc, wert, art) {
    var a = F && art ? F.normArt(art) : null;
    if (a) {
      var ef = F.ersteFarbe(doc, wert, a);
      return ef ? ef.replace(/^#/, '').toUpperCase() : null;
    }
    return hexOhne(doc, wert);
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = FE;
})(typeof window !== 'undefined' ? window : global);
