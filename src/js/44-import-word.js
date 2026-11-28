/* == 44-import-word.js: W36 Word-Datei (.docx) als neues Dokument übernehmen. Bibliothek: mammoth (Text, Tabellen, Bilder), JSZip (Prüfung der Datei). == */
(function () {
  'use strict';
  var LW = window.LW, el = LW.ui.el, ui = LW.ui;
  var W = LW.wordImport = {};
  var MAX_BYTES = 40 * 1024 * 1024;
  var MAX_ENTPACKT = 600 * 1024 * 1024;   // Schutz vor ZIP-Bomben
  var SATZ_B = 165;                       // Satzspiegelbreite A4 (210 - 25 - 20) in mm
  var BILD_H_MAX = 240;                   // höchstens so hoch (mm), damit ein Bild auf eine Seite passt

  function fehler(text) { var e = new Error(text); e.klar = true; return e; }
  function istZahl(n) { return typeof n === 'number' && isFinite(n); }

  /* ---------- 1. Datei prüfen ---------- */
  function pruefeKopf(bytes) {
    if (!bytes || !bytes.length) throw fehler('Die Datei ist leer.');
    if (bytes.length > MAX_BYTES) throw fehler('Die Datei ist zu gross (über 40 MB).');
    if (bytes.length > 4 && bytes[0] === 0xD0 && bytes[1] === 0xCF && bytes[2] === 0x11 && bytes[3] === 0xE0) {
      throw fehler('Das ist ein altes Word-Format (.doc) oder eine geschützte Datei. Öffne sie in Word und speichere sie als «Word-Dokument (.docx)». Dann wähle sie noch einmal.');
    }
    if (bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) {
      throw fehler('Das ist eine PDF-Datei, keine Word-Datei. Gewählt werden kann nur eine .docx-Datei.');
    }
    if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4B) {
      throw fehler('Das ist keine Word-Datei (.docx). Möglicherweise wurde eine andere Datei umbenannt.');
    }
  }

  function textVonXml(xml) {
    var m = xml.match(/<w:t(?:\s[^>]*)?>[^<]*<\/w:t>/g) || [];
    return m.map(function (t) { return t.replace(/<[^>]*>/g, ''); }).join(' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  }
  function zaehle(xml, re) { var m = xml.match(re); return m ? m.length : 0; }

  /* Öffnet das ZIP, prüft, dass es ein Word-Dokument ist, und liest, was mammoth nicht übernimmt. */
  function untersuche(bytes) {
    return LW.ladeSkript('lib/jszip.min.js').then(function () { return window.JSZip.loadAsync(bytes); }).then(function (zip) {
      var summe = 0;
      zip.forEach(function (pfad, f) { summe += (f._data && f._data.uncompressedSize) || 0; });
      if (summe > MAX_ENTPACKT) throw fehler('Die Datei ist entpackt viel zu gross und wird nicht gelesen.');
      var doku = zip.file('word/document.xml');
      if (!doku) throw fehler('Das ist ein ZIP-Archiv, aber kein Word-Dokument (es fehlt «word/document.xml»). Vielleicht wurde eine Excel- oder PowerPoint-Datei umbenannt.');
      var info = { kopf: [], fuss: [], kopfzeile: null, fusszeile: null, kfBild: {}, kfTabelle: {}, ersteEigene: {}, tocFeld: false, kommentare: 0, textfelder: 0, formfelder: 0, aenderungen: 0, spalten: 0, formeln: 0, diagramme: 0, formen: 0, bildGetrimmt: 0 };
      var lesen = [doku.async('string').then(function (x) {
        x = x.replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, '');
        info.textfelder = zaehle(x, /<w:txbxContent[\s>]/g);
        info.formfelder = zaehle(x, /<w:ffData[\s>]/g) + zaehle(x, /<w:sdt[\s>]/g);
        info.aenderungen = zaehle(x, /<w:ins\s/g) + zaehle(x, /<w:del\s/g);
        info.spalten = zaehle(x, /<w:cols\s[^>]*w:num="([2-9]|\d\d+)"/g);
        info.formeln = zaehle(x, /<m:oMath[\s>]/g);
        info.diagramme = zaehle(x, /<c:chart[\s>]/g) + zaehle(x, /<dgm:relIds[\s>]/g);
        info.formen = zaehle(x, /<wps:wsp[\s>]/g) - info.textfelder;
        if (info.formen < 0) info.formen = 0;
        info.tocFeld = /<w:instrText[^>]*>\s*TOC\b/.test(x) || /w:instr="\s*TOC\b/.test(x);
        return kopfFussLesen(zip, x, info);
      })];
      zip.file(/^word\/(header|footer)\d*\.xml$/).forEach(function (f) {
        lesen.push(f.async('string').then(function (x) {
          var t = textVonXml(x);
          if (t) (/header/.test(f.name) ? info.kopf : info.fuss).push(t);
        }));
      });
      var kom = zip.file('word/comments.xml');
      if (kom) lesen.push(kom.async('string').then(function (x) { info.kommentare = zaehle(x, /<w:comment\s/g); }));
      return Promise.all(lesen).then(function () { return info; });
    }, function () {
      throw fehler('Die Datei ist beschädigt: Sie lässt sich nicht als Word-Datei (ZIP) öffnen.');
    });
  }

  /* ---------- Kopf- und Fusszeile aus der Datei (Standardzeile des ersten Abschnitts) ----------
     Text an Tabulatoren in links/Mitte/rechts geteilt; Felder PAGE → {seite}, NUMPAGES → {seiten}, STYLEREF → {kapitel},
     DATE → {datum}, TITLE → {titel}. Bilder und Tabellen in der Zeile werden nicht übernommen (nur gemeldet). Alles bleibt Text. */
  var FELD_PLATZ = { PAGE: '{seite}', NUMPAGES: '{seiten}', SECTIONPAGES: '{seiten}', STYLEREF: '{kapitel}', DATE: '{datum}', TIME: '', TITLE: '{titel}' };
  function feldPlatz(instr) { var w = String(instr || '').trim().split(/\s+/)[0].toUpperCase(); return Object.prototype.hasOwnProperty.call(FELD_PLATZ, w) ? FELD_PLATZ[w] : null; }
  function kfAusXml(xml) {
    var dom = new DOMParser().parseFromString(xml, 'application/xml');
    if (!dom || dom.getElementsByTagName('parsererror').length) return null;
    var res = { zeilen: [], bild: false, tabelle: false };
    function name(e) { return e.localName; }
    function absatz(p) {
      var text = '', felder = [];
      function geh(n) {
        Array.prototype.forEach.call(n.childNodes, function (k) {
          if (k.nodeType !== 1) return;
          var nm = name(k), oben = felder[felder.length - 1];
          if (nm === 'pPr' || nm === 'rPr' || nm === 'instrText' && !oben) return;
          if (nm === 'drawing' || nm === 'pict' || nm === 'object') { res.bild = true; return; }
          if (nm === 'fldSimple') {
            var pl = feldPlatz(k.getAttribute('w:instr'));
            if (pl !== null) { if (!felder.some(function (f) { return f.weg; })) text += pl; return; }
            geh(k); return;
          }
          if (nm === 'fldChar') {
            var typ = k.getAttribute('w:fldCharType');
            if (typ === 'begin') felder.push({ instr: '', ergebnis: false, weg: false });
            else if (typ === 'separate' && oben) {
              oben.ergebnis = true;
              var p2 = feldPlatz(oben.instr);
              if (p2 !== null) { if (!felder.slice(0, -1).some(function (f) { return f.weg; })) text += p2; oben.weg = true; }
            } else if (typ === 'end' && oben) {
              if (!oben.ergebnis) { var p3 = feldPlatz(oben.instr); if (p3 !== null && !felder.slice(0, -1).some(function (f) { return f.weg; })) text += p3; }
              felder.pop();
            }
            return;
          }
          if (nm === 'instrText') { if (oben && !oben.ergebnis) oben.instr += k.textContent || ''; return; }
          var still = felder.some(function (f) { return f.weg || !f.ergebnis; });
          if (nm === 't') { if (!still) text += k.textContent || ''; return; }
          if (nm === 'tab' && name(k.parentNode) === 'r') { if (!still) text += '\t'; return; }
          if (nm === 'br' || nm === 'cr') { if (!still) text += ' '; return; }
          geh(k);
        });
      }
      geh(p);
      var jc = p.getElementsByTagNameNS('*', 'jc')[0];
      return { text: text, jc: jc ? jc.getAttribute('w:val') : '' };
    }
    function block(n) {
      Array.prototype.forEach.call(n.childNodes, function (k) {
        if (k.nodeType !== 1) return;
        if (name(k) === 'p') res.zeilen.push(absatz(k));
        else if (name(k) === 'tbl') { res.tabelle = true; if (/\S/.test(k.textContent || '')) res.tabelleText = true; }
        else if (name(k) === 'sdt' || name(k) === 'sdtContent' || name(k) === 'customXml') block(k);
      });
    }
    block(dom.documentElement);
    if (dom.getElementsByTagNameNS('*', 'drawing').length || dom.getElementsByTagNameNS('*', 'pict').length) res.bild = true;
    var z = { links: '', mitte: '', rechts: '' };
    function dazu(k, t) { t = t.replace(/\s+/g, ' ').trim(); if (t) z[k] = (z[k] ? z[k] + ' ' : '') + t; }
    res.zeilen.forEach(function (a) {
      if (!/\S/.test(a.text)) return;
      var teile = a.text.split('\t');
      if (teile.length === 1) dazu(a.jc === 'center' ? 'mitte' : (a.jc === 'right' || a.jc === 'end') ? 'rechts' : 'links', teile[0]);
      else { dazu('links', teile[0]); dazu('mitte', teile[1]); dazu('rechts', teile.slice(2).join(' ')); }
    });
    ['links', 'mitte', 'rechts'].forEach(function (k) { z[k] = z[k].slice(0, 300); });
    res.zeile = z;
    return res;
  }
  function kopfFussLesen(zip, dokXml, info) {
    var rels = zip.file('word/_rels/document.xml.rels');
    if (!rels) return null;
    var sect = /<w:sectPr[\s>][\s\S]*?<\/w:sectPr>/.exec(dokXml);
    if (!sect) return null;
    var sp = sect[0];
    var titlePg = /<w:titlePg(\s*\/>|\s+w:val="(1|true|on)"\s*\/>)/.test(sp);
    return rels.async('string').then(function (rx) {
      var ziele = {}, re = /<Relationship\s[^>]*>/g, m;
      while ((m = re.exec(rx))) {
        var id = /\sId="([^"]+)"/.exec(m[0]), t = /\sTarget="([^"]+)"/.exec(m[0]);
        if (id && t) ziele[id[1]] = t[1];
      }
      function ref(art, typ) {
        var r = new RegExp('<w:' + art + 'Reference\\s[^>]*>', 'g'), mm;
        while ((mm = r.exec(sp))) {
          var ty = /w:type="([^"]+)"/.exec(mm[0]), id = /r:id="([^"]+)"/.exec(mm[0]);
          if (ty && ty[1] === typ && id && ziele[id[1]]) return 'word/' + ziele[id[1]].replace(/^\/?(word\/)?/, '');
        }
        return null;
      }
      var arbeit = [];
      [['header', 'kopfzeile'], ['footer', 'fusszeile']].forEach(function (x) {
        var pfad = ref(x[0], 'default'), f = pfad && zip.file(pfad);
        if (f) arbeit.push(f.async('string').then(function (xml) {
          var r = kfAusXml(xml);
          if (!r) return;
          if (r.bild) info.kfBild[x[1]] = true;
          if (r.tabelle) info.kfTabelle[x[1]] = true;
          if (r.zeile.links || r.zeile.mitte || r.zeile.rechts) info[x[1]] = { links: r.zeile.links, mitte: r.zeile.mitte, rechts: r.zeile.rechts, ersteAnders: titlePg };
        }));
        var pf = titlePg && ref(x[0], 'first'), ff = pf && zip.file(pf);
        if (ff) arbeit.push(ff.async('string').then(function (xml) {
          var r = kfAusXml(xml);
          if (r && (r.zeile.links || r.zeile.mitte || r.zeile.rechts)) info.ersteEigene[x[1]] = true;
        }));
      });
      return Promise.all(arbeit);
    });
  }

  /* ---------- 2. mammoth: HTML in totem Dokument zerlegen ---------- */
  var STILE = (function () {
    var s = ['p[style-name=\'Title\'] => p.lw-titel:fresh', 'p[style-name=\'Titel\'] => p.lw-titel:fresh',
      'u => u', 'highlight => mark', 'br[type=\'page\'] => hr.lw-umbruch'];
    for (var i = 1; i <= 6; i++) {
      s.push('p[style-name=\'Heading ' + i + '\'] => h' + i + ':fresh');
      s.push('p[style-name=\'Überschrift ' + i + '\'] => h' + i + ':fresh');
      s.push('p[style-name=\'Ueberschrift ' + i + '\'] => h' + i + ':fresh');
    }
    /* Inhaltsverzeichnis und Bildbeschriftung (Namen englisch und deutsch, gross und klein) */
    for (var t = 1; t <= 9; t++) {
      ['toc ' + t, 'TOC ' + t, 'Verzeichnis ' + t, 'Inhaltsverzeichnis ' + t].forEach(function (n) { s.push('p[style-name=\'' + n + '\'] => p.lw-toc.lw-toc-' + Math.min(t, 3) + ':fresh'); });
    }
    ['TOC Heading', 'TOCHeading', 'Inhaltsverzeichnisüberschrift'].forEach(function (n) { s.push('p[style-name=\'' + n + '\'] => p.lw-toc-titel:fresh'); });
    ['Caption', 'caption', 'Beschriftung'].forEach(function (n) { s.push('p[style-name=\'' + n + '\'] => p.lw-beschriftung:fresh'); });
    /* Listen, die Word nur über die Formatvorlage («Aufzählungszeichen 2») in Ebenen teilt, nicht über die Listenebene */
    [['List Bullet', 'Aufzählungszeichen', 'ul'], ['List Number', 'Listennummer', 'ol']].forEach(function (x) {
      for (var e = 2; e <= 4; e++) {
        [x[0], x[1]].forEach(function (name) { s.push('p[style-name=\'' + name + ' ' + e + '\'] => ' + x[2] + '.lw-e' + (e - 1) + ' > li.lw-e' + (e - 1) + ':fresh'); });
      }
    });
    return s;
  })();

  function umwandeln(bytes) {
    return LW.ladeSkript('lib/mammoth.browser.min.js').then(function () {
      var ab = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
      return window.mammoth.convertToHtml({ arrayBuffer: ab }, {
        styleMap: STILE,
        convertImage: window.mammoth.images.imgElement(function (bild) {
          return bild.read('base64').then(function (b64) { return { src: 'data:' + (bild.contentType || 'application/octet-stream') + ';base64,' + b64 }; });
        })
      });
    }, function (e) { throw e; }).then(null, function (e) {
      if (e && e.klar) throw e;
      console.error('LW Word-Import', e);
      throw fehler('Die Word-Datei konnte nicht gelesen werden. Sie ist vermutlich beschädigt. Öffne sie in Word, speichere sie neu als «Word-Dokument (.docx)» und übernimm sie noch einmal.');
    });
  }

  /* Inline-Inhalt eines Knotens als Teile: { typ:'html', html } | { typ:'bild', src, alt } | { typ:'umbruch' }.
     Es werden nur die erlaubten Auszeichnungen ausgegeben, Text immer maskiert; danach läuft alles noch durch LW.saeubern. */
  function teile(wurzel, ctx) {
    var out = [], buf = '', stack = [], hatInhalt = false;
    function zu() { for (var i = stack.length - 1; i >= 0; i--) buf += stack[i].zu; }
    function auf() { for (var i = 0; i < stack.length; i++) buf += stack[i].auf; }
    function trenne(t) { zu(); if (buf) out.push({ typ: 'html', html: buf }); buf = ''; if (t) out.push(t); auf(); }
    function gehe(n) {
      Array.prototype.forEach.call(n.childNodes, function (k) {
        if (k.nodeType === 3) { if (k.nodeValue) { buf += LW.esc(k.nodeValue); if (/\S/.test(k.nodeValue)) hatInhalt = true; } return; }
        if (k.nodeType !== 1) return;
        var t = k.tagName.toLowerCase();
        if (t === 'img') { hatInhalt = true; trenne({ typ: 'bild', src: k.getAttribute('src') || '', alt: k.getAttribute('alt') || '' }); return; }
        if (t === 'hr') { trenne({ typ: 'umbruch' }); return; }
        if (t === 'br') { buf += '<br>'; return; }
        if (t === 'script' || t === 'style') return;
        if (t === 'a') {
          var h = k.getAttribute('href') || '';
          var fn = /^#(footnote|endnote)-(\d+)$/.exec(h);
          if (fn) {   // Verweisziffer: echte Fussnote (span[data-lw-fn]); der Text kommt aus der Fussnotenliste am Schluss
            var key = fn[1] + '-' + fn[2];
            var zif = (k.textContent || '').replace(/[\[\]\s]/g, '') || '1';
            var fid = ctx.noteFid[key] || (ctx.noteFid[key] = LW.neueId('f'));
            ctx.noteNr[key] = zif;
            buf += '<span data-lw-fn="' + LW.esc(fid) + '">' + LW.esc(zif) + '</span>'; hatInhalt = true; return;
          }
          if (/^#(footnote|endnote)-ref-/.test(h)) return;   // Rücksprung in der Fussnotenliste
          if (/^(https?:|mailto:)/i.test(h)) {
            stack.push({ auf: '<a href="' + LW.esc(h) + '">', zu: '</a>' }); buf += stack[stack.length - 1].auf; gehe(k); buf += stack.pop().zu;
          } else if (h.length > 1 && h.charAt(0) === '#') {   // interner Link (Textmarke in Word): wird am Ende einer Überschrift zugeordnet oder entfernt
            stack.push({ auf: '<a href="#' + ANKER + LW.esc(encodeURIComponent(h.slice(1))) + '">', zu: '</a>' }); buf += stack[stack.length - 1].auf; gehe(k); buf += stack.pop().zu;
          } else {
            if (!h && k.getAttribute('id')) { if (ctx.offeneAnker) ctx.offeneAnker.push(k.getAttribute('id')); }
            else if (h && h.charAt(0) !== '#') ctx.linksWeg = (ctx.linksWeg || 0) + 1;
            gehe(k);
          }
          return;
        }
        if (t === 'sup' && nurNotenZiffer(k)) { gehe(k); return; }   // Fussnotenziffer nicht zusätzlich hochstellen
        var tag = { strong: 'b', b: 'b', em: 'i', i: 'i', u: 'u', s: 's', strike: 's', del: 's', sub: 'sub', sup: 'sup' }[t];
        if (tag) { stack.push({ auf: '<' + tag + '>', zu: '</' + tag + '>' }); buf += '<' + tag + '>'; gehe(k); buf += stack.pop().zu; return; }
        if (t === 'mark') { stack.push({ auf: '<mark data-farbe="gelb">', zu: '</mark>' }); buf += '<mark data-farbe="gelb">'; gehe(k); buf += stack.pop().zu; return; }
        if ((t === 'p' || t === 'div') && hatInhalt && !/<br>$/.test(buf)) buf += '<br>';
        gehe(k);
      });
    }
    gehe(wurzel);
    trenne(null);
    return out;
  }
  var ANKER = 'lw-anker-';
  function nurNotenZiffer(sup) {
    var a = sup.querySelector('a[href^="#footnote-"], a[href^="#endnote-"]');
    return !!a && !/^#(footnote|endnote)-ref-/.test(a.getAttribute('href')) && (sup.textContent || '').trim() === (a.textContent || '').trim();
  }
  function leer(html) { return !LW.textAus(html).replace(/[\s​]/g, ''); }

  /* Teile in Blöcke/Marker verwandeln und an items hängen */
  function teileZuItems(ts, vorlage, liste, items, ctx) {
    ts.forEach(function (t) {
      if (t.typ === 'umbruch') { items.push({ typ: 'umbruch' }); return; }
      if (t.typ === 'bild') { items.push({ typ: 'bild-roh', src: t.src, alt: t.alt }); return; }
      var h = LW.saeubern(t.html);
      if (leer(h)) return;
      var b = LW.neuerBlock(vorlage, h);
      b.liste = liste || null;
      items.push(b);
    });
  }

  function tabelleBauen(t, items, ctx) {
    var zeilen = Array.prototype.slice.call(t.rows || []);
    if (!zeilen.length) return;
    var gitter = [], nsp = 0;
    zeilen.forEach(function (tr, r) {
      gitter[r] = gitter[r] || [];
      var c = 0;
      Array.prototype.forEach.call(tr.cells, function (zelle) {
        while (gitter[r][c]) c++;
        var cs = Math.max(1, Math.min(50, parseInt(zelle.getAttribute('colspan'), 10) || 1));
        var rs = Math.max(1, Math.min(zeilen.length - r, parseInt(zelle.getAttribute('rowspan'), 10) || 1));
        var ts = teile(zelle, ctx), html = [];
        ts.forEach(function (x) {
          if (x.typ === 'html') { var h = LW.saeubern(x.html); if (!leer(h)) html.push(h); }
          else if (x.typ === 'bild') ctx.bilderInTabellen++;
        });
        gitter[r][c] = { html: html.join('<br>'), cs: cs, rs: rs };
        for (var i = 0; i < rs; i++) for (var j = 0; j < cs; j++) {
          if (i === 0 && j === 0) continue;
          gitter[r + i] = gitter[r + i] || [];
          gitter[r + i][c + j] = { weg: true };
        }
        c += cs;
      });
      nsp = Math.max(nsp, gitter[r].length);
    });
    for (var r = 0; r < gitter.length; r++) {
      gitter[r] = gitter[r] || [];
      for (var c = 0; c < nsp; c++) if (!gitter[r][c]) gitter[r][c] = { html: '', cs: 1, rs: 1 };
    }
    // Kopfzeile: erste Zeile nur aus th (Word-Kennzeichnung «Kopfzeile wiederholen»)
    var erste = zeilen[0].cells, kopf = erste.length > 0 && Array.prototype.every.call(erste, function (c) { return c.tagName === 'TH'; }) ? 1 : 0;
    var sp = []; for (var k = 0; k < nsp; k++) sp.push(1);
    items.push({ id: LW.neueId('b'), typ: 'tabelle', kopfzeilen: kopf, spalten: sp, zeilen: gitter });
    ctx.tabellen++;
  }

  function listeBauen(l, ebene, items, ctx) {
    var art = l.tagName.toLowerCase() === 'ol' ? 'nummer' : 'punkt';
    Array.prototype.forEach.call(l.children, function (li) {
      if (li.tagName.toLowerCase() !== 'li') return;
      var cm = /(?:^|\s)lw-e([1-3])(?:\s|$)/.exec(li.getAttribute('class') || '');
      var eb = cm ? Math.max(ebene, +cm[1]) : ebene;
      var klon = li.cloneNode(true);
      Array.prototype.slice.call(klon.children).forEach(function (k) { if (/^(ul|ol)$/i.test(k.tagName)) klon.removeChild(k); });
      teileZuItems(teile(klon, ctx), 'standard', { art: art, ebene: Math.min(3, eb) }, items, ctx);
      Array.prototype.forEach.call(li.children, function (k) {
        if (/^(ul|ol)$/i.test(k.tagName)) listeBauen(k, ebene + 1, items, ctx);
      });
    });
  }

  function blockBauen(k, items, ctx) {
    var t = k.tagName.toLowerCase();
    if (/^h[1-6]$/.test(t)) {
      var n = parseInt(t.charAt(1), 10), vorher = items.length;
      ctx.offeneAnker = [];
      teileZuItems(teile(k, ctx), n === 1 ? 'u1' : n === 2 ? 'u2' : 'u3', null, items, ctx);
      var ziel = null;
      for (var q = vorher; q < items.length; q++) if (items[q].typ === 'absatz') { ziel = items[q]; break; }
      if (ziel) ctx.offeneAnker.forEach(function (a) { if (!ctx.ankerZiel[a]) ctx.ankerZiel[a] = ziel.id; });
      ctx.offeneAnker = null;
    } else if (t === 'p' && k.classList.contains('lw-toc')) {
      // Zeile eines Inhaltsverzeichnisses: das ganze Verzeichnis wird EIN Verzeichnis-Block (Inhalt berechnet das Werkzeug)
      var ebene = k.classList.contains('lw-toc-1') ? 1 : k.classList.contains('lw-toc-2') ? 2 : 3;
      var letzter = items[items.length - 1];
      if (letzter && letzter.typ === 'verzeichnis' && letzter === ctx.tocLetzter) { letzter.ebenen = Math.max(letzter.ebenen, ebene); return; }
      var titel = null;
      if (letzter && letzter.typ === 'toc-titel') { titel = letzter.text; items.pop(); }
      var vz = LW.dossier.neuesVerzeichnis('inhalt', titel == null ? undefined : titel, ebene);
      items.push(vz); ctx.tocLetzter = vz; ctx.verzeichnisse++;
    } else if (t === 'p' && k.classList.contains('lw-toc-titel')) {
      items.push({ typ: 'toc-titel', text: (k.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 200) });
    } else if (t === 'p' && k.classList.contains('lw-beschriftung') && items.length && items[items.length - 1].typ === 'bild-roh' && !items[items.length - 1].beschriftung) {
      // Bildbeschriftung direkt nach dem Bild: am Bild ablegen, ohne «Abbildung 1:» (die Nummer rechnet das Werkzeug)
      var bt = (k.textContent || '').replace(/\s+/g, ' ').trim()
        .replace(/^(Abbildung|Abb\.?|Figure|Fig\.?|Bild|Grafik)\s*\d*(\.\d+)*\s*[:.\-–—]?\s*/i, '').slice(0, 500);
      if (bt) { items[items.length - 1].beschriftung = bt; ctx.beschriftungen++; }
    } else if (t === 'p' && k.classList.contains('lw-beschriftung')) {
      teileZuItems(teile(k, ctx), 'standard', null, items, ctx);
    } else if (t === 'p') {
      teileZuItems(teile(k, ctx), k.classList.contains('lw-titel') ? 'titel' : 'standard', null, items, ctx);
    } else if (t === 'ul' || t === 'ol') {
      var ersterId = k.firstElementChild && k.firstElementChild.getAttribute('id') || '';
      if (/^(footnote|endnote)-/.test(ersterId)) { ctx.notenListen.push(k); return; }
      listeBauen(k, 0, items, ctx);
    } else if (t === 'table') {
      tabelleBauen(k, items, ctx);
    } else if (t === 'hr') {
      items.push({ typ: 'umbruch' });
    } else if (t === 'script' || t === 'style') {
      /* nie */
    } else if (k.children.length && Array.prototype.some.call(k.children, function (c) { return /^(p|h[1-6]|ul|ol|table|div|blockquote)$/i.test(c.tagName); })) {
      Array.prototype.forEach.call(k.children, function (c) { blockBauen(c, items, ctx); });
    } else {
      teileZuItems(teile(k, ctx), 'standard', null, items, ctx);
    }
  }

  /* Fuss- und Endnoten der Datei werden echte Fussnoten: Text nach ctx.fussnoten[fnId] (die Ziffer steht schon als span im Text) */
  function notenSammeln(ctx) {
    ctx.notenListen.forEach(function (ol) {
      Array.prototype.forEach.call(ol.children, function (li) {
        var id = li.getAttribute('id') || '', m = /^(footnote|endnote)-(\d+)$/.exec(id);
        if (!m) return;
        var fid = ctx.noteFid[m[1] + '-' + m[2]];
        if (!fid) { ctx.notenOhneZiffer++; return; }
        var html = teile(li, ctx).filter(function (x) { return x.typ === 'html'; }).map(function (x) { return x.html; }).join('<br>');
        html = LW.saeubern(html).replace(/^(\s|<br>)+/, '').replace(/(\s|<br>)+$/, '');
        ctx.fussnoten[fid] = { html: html };
        if (m[1] === 'endnote') ctx.endnoten++; else ctx.noten++;
      });
    });
  }
  /* Interne Links: Ziel ist eine Überschrift → a[href="#blockId"], sonst Text behalten (gezählt) */
  function ankerAufloesen(items, ctx) {
    function los(html) {
      if (html.indexOf('#' + ANKER) < 0) return html;
      var tp = document.createElement('template'); tp.innerHTML = html;
      Array.prototype.forEach.call(tp.content.querySelectorAll('a[href^="#' + ANKER + '"]'), function (a) {
        var name = '';
        try { name = decodeURIComponent(a.getAttribute('href').slice(ANKER.length + 1)); } catch (e) { name = ''; }
        var ziel = ctx.ankerZiel[name];
        if (ziel) { a.setAttribute('href', '#' + ziel); ctx.ankerGut++; }
        else { ctx.ankerWeg++; while (a.firstChild) a.parentNode.insertBefore(a.firstChild, a); a.remove(); }
      });
      return LW.saeubern(tp.innerHTML);
    }
    items.forEach(function (it) {
      if (it.typ === 'absatz') it.html = los(it.html || '');
      else if (it.typ === 'tabelle') (it.zeilen || []).forEach(function (z) { z.forEach(function (c) { if (c && !c.weg && c.html) c.html = los(c.html); }); });
    });
    Object.keys(ctx.fussnoten).forEach(function (k) { ctx.fussnoten[k].html = los(ctx.fussnoten[k].html); });
  }

  /* ---------- 3. Bilder ---------- */
  function bildMedium(roh, docId, ctx) {
    var key = roh.src;
    if (ctx.medien[key]) return ctx.medien[key];
    var m = /^data:([^;,]+)/.exec(roh.src) || [];
    var typ = m[1] || 'unbekannt';
    ctx.medien[key] = LW.medien.ausDataUrl(roh.src, 'word-bild').then(function (med) { return LW.medien.speichere(med, docId); }).then(null, function (e) {
      var kurz = typ.replace(/^image\/(x-)?/, '').toUpperCase();
      if (!ctx.bildFehler[kurz]) ctx.bildFehler[kurz] = 0;
      return null;
    });
    return ctx.medien[key];
  }
  function bilderEinsetzen(items, docId, ctx) {
    var kette = Promise.resolve(), ergebnis = [];
    items.forEach(function (it, i) {
      if (it.typ !== 'bild-roh') { ergebnis[i] = it; return; }
      kette = kette.then(function () { return bildMedium(it, docId, ctx); }).then(function (med) {
        if (!med) {
          var typ = (/^data:([^;,]+)/.exec(it.src) || [])[1] || 'unbekannt';
          var kurz = typ.replace(/^image\/(x-)?/, '').toUpperCase();
          ctx.bildFehler[kurz] = (ctx.bildFehler[kurz] || 0) + 1;
          ergebnis[i] = null; return;
        }
        var b = Math.min(SATZ_B, med.bpx * 25.4 / 96);
        var v = med.hpx / med.bpx;
        if (b * v > BILD_H_MAX) b = BILD_H_MAX / v;
        b = Math.round(b * 10) / 10;
        var blk = LW.neuerBildblock(med, b);
        blk.alt = String(it.alt || '').replace(/\s+/g, ' ').trim().slice(0, 1000);
        if (it.beschriftung) blk.beschriftung = it.beschriftung;
        if (!blk.alt) ctx.bilderOhneAlt++;
        ctx.bilder++;
        ergebnis[i] = blk;
      });
    });
    return kette.then(function () { return ergebnis.filter(function (x) { return x; }); });
  }

  /* ---------- 4. Seiten füllen (messen am gezeichneten Satzspiegel) ---------- */
  function istUeberschrift(doc, b) {
    var v = b.typ === 'absatz' && doc.vorlagen[b.vorlage];
    return !!v && (v.ebene > 0 || b.vorlage === 'titel');
  }
  function schriftenLaden() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(['400 11pt Inter', '700 11pt Inter', 'italic 400 11pt Inter'].map(function (f) { return document.fonts.load(f).catch(function () {}); }))
      .then(function () { return document.fonts.ready; }).catch(function () {});
  }
  function verteilen(doc, items) {
    return schriftenLaden().then(function () {
      var vorlage = doc.seiten[0].rahmen[0];
      var huelle = el('div', { 'aria-hidden': 'true', style: { position: 'fixed', left: '-30000px', top: '0', visibility: 'hidden', pointerEvents: 'none' } });
      huelle.appendChild(el('style', { text: LW.vorlagenCss(doc) }));
      document.body.appendChild(huelle);
      function ueberlauf(bloecke) {
        var seite = { id: 's_mess', layout: 'text', notizen: '', rahmen: [{ id: 'r_mess', typ: 'text', platzhalter: null, rolle: 'haupt', x: vorlage.x, y: vorlage.y, b: vorlage.b, h: vorlage.h, bloecke: bloecke }] };
        // Die Messseite steht kurz im Dokument, damit Fussnoten (Platz unten im Satzspiegel) und Verzeichnisse mitgerechnet werden
        doc.seiten.push(seite); LW.dossier.vergiss();
        try {
          var sEl = LW.editor.rendereSeite(seite, { doc: doc });
          huelle.appendChild(sEl);
          var r = sEl.querySelector('.lw-rahmen');
          var u = r.scrollHeight - r.clientHeight;
          huelle.removeChild(sEl);
          return u;
        } finally { doc.seiten.pop(); LW.dossier.vergiss(); }
      }
      var seiten = [], cur = [], zuVoll = [];
      function abschliessen(mitRest) {
        if (!cur.length) return;
        var rest = [];
        if (mitRest) while (cur.length > 1 && istUeberschrift(doc, cur[cur.length - 1])) rest.unshift(cur.pop());   // Überschrift nicht allein am Seitenende
        seiten.push(cur); cur = rest;
      }
      try {
        items.forEach(function (it) {
          if (it.typ === 'umbruch') { abschliessen(false); return; }
          var probe = cur.concat([it]);
          if (ueberlauf(probe) <= 2) { cur = probe; return; }
          if (cur.length) { abschliessen(true); }
          cur.push(it);
          if (cur.length === 1 && ueberlauf(cur) > 2) zuVoll.push(seiten.length);   // allein zu gross: bleibt allein, Werkzeug meldet «Seite zu voll»
        });
        abschliessen(false);
      } finally { huelle.remove(); }
      return { seiten: seiten, zuVoll: zuVoll };
    });
  }

  /* ---------- 5. Bericht ---------- */
  function uebersetzeMeldungen(msgs) {
    var unbekannteStile = {}, elemente = {}, sonst = {}, extern = 0;
    msgs.forEach(function (m) {
      var t = String(m.message || '');
      var s = /^Unrecognised (paragraph|run|table) style: '([^']*)'/.exec(t);
      if (s) { unbekannteStile[s[2]] = 1; return; }
      var e = /^An unrecognised element was ignored: (.*)$/.exec(t);
      if (e) { elemente[e[1]] = (elemente[e[1]] || 0) + 1; return; }
      if (/external image|linked files/i.test(t)) { extern++; return; }
      sonst[t] = (sonst[t] || 0) + 1;
    });
    var l = [];
    var sk = Object.keys(unbekannteStile);
    if (sk.length) l.push('Formatvorlagen von Word, die das Lernwerkzeug nicht kennt (als «Standard» übernommen): ' + sk.slice(0, 8).join(', ') + (sk.length > 8 ? ' und ' + (sk.length - 8) + ' weitere' : ''));
    var ek = Object.keys(elemente);
    if (ek.length) l.push('Nicht erkannte Word-Elemente (weggelassen): ' + ek.slice(0, 8).map(function (k) { return k + (elemente[k] > 1 ? ' (' + elemente[k] + '×)' : ''); }).join(', ') + (ek.length > 8 ? ' und weitere' : ''));
    if (extern) l.push(wort(extern, 'Bild ist', 'Bilder sind') + ' in Word nur verknüpft (Adresse im Netz oder andere Datei) und fehlt hier. Füge es in Word fest ein und übernimm die Datei neu.');
    var ns = Object.keys(sonst).reduce(function (n, k) { return n + sonst[k]; }, 0);
    if (ns) l.push(wort(ns, 'weitere technische Meldung', 'weitere technische Meldungen') + ' der Umwandlung: Einzelne Teile der Datei wurden nicht erkannt. Vergleiche das Ergebnis mit dem Original.');
    return l;
  }
  function kurz(t, n) { return t.length > n ? t.slice(0, n - 1) + '…' : t; }
  function wort(n, e, m) { return n + ' ' + (n === 1 ? e : m); }

  function berichtBauen(a) {
    var u = a.zahlen, nicht = [], hinweise = [];
    var teilsatz = [wort(u.seiten, 'Seite', 'Seiten'), wort(u.absaetze, 'Absatz', 'Absätze') + (u.ueberschriften ? ' (davon ' + wort(u.ueberschriften, 'Überschrift', 'Überschriften') + ')' : ''),
      u.listenpunkte ? wort(u.listenpunkte, 'Listenpunkt', 'Listenpunkte') : '', wort(u.tabellen, 'Tabelle', 'Tabellen'), wort(u.bilder, 'Bild', 'Bilder')].filter(Boolean);
    var uebernommen = ['Neues Dokument «' + a.titel + '» (A4): ' + teilsatz.join(', ') + '.'];
    if (u.noten) uebernommen.push(wort(u.noten, 'Fussnote', 'Fussnoten') + ': als ' + (u.noten === 1 ? 'echte Fussnote' : 'echte Fussnoten') + ' übernommen (Ziffer im Text, Text unten auf der Seite).');
    if (a.endnoten) uebernommen.push('Endnoten (' + a.endnoten + '): als Fussnoten übernommen. Sie stehen jetzt unten auf der Seite statt am Schluss.');
    if (a.notenOhneZiffer) nicht.push(wort(a.notenOhneZiffer, 'Fussnote', 'Fussnoten') + ' ohne Ziffer im Text: nicht übernommen.');
    var z = a.zip;
    function kfText(k) { return [k.links, k.mitte, k.rechts].filter(function (x) { return x; }).join(' | '); }
    [['kopfzeile', 'Kopfzeile', z.kopf], ['fusszeile', 'Fusszeile', z.fuss]].forEach(function (x) {
      var k = z[x[0]];
      if (k) uebernommen.push(x[1] + ' als Text: «' + kurz(kfText(k), 80) + '»' + (/\{seite\}|\{seiten\}/.test(kfText(k)) ? ', mit Seitenzahl' : '') + (k.ersteAnders ? ', erste Seite ohne ' + x[1] : '') + '.');
      else if (x[2].length) nicht.push(x[1] + ': «' + kurz(x[2].join(' / '), 80) + '» (nur eine besondere ' + x[1] + ', zum Beispiel der ersten Seite, nicht die gewöhnliche).');
      if (z.kfBild[x[0]]) nicht.push('Bild in der ' + x[1] + ': nicht übernommen (die ' + x[1] + ' hier enthält nur Text).');
      if (z.kfTabelle[x[0]]) nicht.push('Tabelle in der ' + x[1] + ': nicht übernommen (die ' + x[1] + ' hier enthält nur Text).');
      if (k && z.ersteEigene[x[0]]) nicht.push('Eigene ' + x[1] + ' der ersten Seite: nicht übernommen. Die erste Seite bleibt hier ohne ' + x[1] + '.');
    });
    if (a.verzeichnisse) uebernommen.push(a.verzeichnisse === 1 ? 'Inhaltsverzeichnis: als Verzeichnis übernommen. Das Werkzeug berechnet die Einträge und Seitenzahlen aus den Überschriften neu.'
      : 'Inhaltsverzeichnisse (' + a.verzeichnisse + '): als Verzeichnisse übernommen. Das Werkzeug berechnet die Einträge und Seitenzahlen aus den Überschriften neu.');
    else if (z.tocFeld) hinweise.push('Die Datei enthält ein Inhaltsverzeichnis, das nicht erkannt wurde. Füge bei Bedarf hier ein neues Inhaltsverzeichnis ein.');
    if (a.beschriftungen) uebernommen.push(wort(a.beschriftungen, 'Bildbeschriftung', 'Bildbeschriftungen') + ': als Beschriftung am Bild übernommen. Die Nummer «Abbildung N» rechnet das Werkzeug.');
    if (a.ankerGut) uebernommen.push(wort(a.ankerGut, 'interner Link', 'interne Links') + ' auf eine Überschrift: als Sprung übernommen.');
    if (a.ankerWeg) nicht.push(wort(a.ankerWeg, 'interner Link', 'interne Links') + ' auf eine Stelle, die keine Überschrift ist: Der Text ist da, der Sprung fehlt.');
    // Etappe 6 (abgestimmt): Kommentare aus Word kommen nicht mit; der Bericht nennt die Zahl (Antworten zählen in Word als eigene Kommentare).
    if (z.kommentare) nicht.push(wort(z.kommentare, 'Kommentar', 'Kommentare') + ' aus Word (Antworten mitgezählt): nicht übernommen. Der kommentierte Text ist da.');
    if (z.textfelder) nicht.push(wort(z.textfelder, 'Textfeld', 'Textfelder') + ': nicht als freier Rahmen übernommen, Text darin kann fehlen.');
    if (z.formfelder) nicht.push(wort(z.formfelder, 'Formularfeld oder Inhaltssteuerelement', 'Formularfelder oder Inhaltssteuerelemente') + ' von Word (Textfeld, Kontrollkästchen, Auswahl): nur der Text darin ist übernommen, das Feld selbst fehlt. Setze es hier neu als Ausfüllfeld.');
    if (a.linksWeg) nicht.push(wort(a.linksWeg, 'Link', 'Links') + ' mit einer Adresse, die das Lernwerkzeug nicht zulässt (nur http, https und mailto): Der Text ist da, der Link fehlt.');
    if (z.aenderungen) nicht.push('Änderungsverfolgung (' + wort(z.aenderungen, 'Eintrag', 'Einträge') + '): übernommen ist der Text mit allen Änderungen angenommen, die Markierungen und gelöschter Text fehlen.');
    if (z.spalten) nicht.push('Mehrere Textspalten: der Text steht in einer Spalte.');
    if (z.formeln) nicht.push(wort(z.formeln, 'Formel', 'Formeln') + ' (Formeleditor) fehlen.');
    if (z.diagramme) nicht.push(wort(z.diagramme, 'Diagramm oder SmartArt-Grafik', 'Diagramme oder SmartArt-Grafiken') + ' fehlen.');
    if (z.formen > 0) nicht.push(wort(z.formen, 'gezeichnete Form', 'gezeichnete Formen') + ' fehlen.');
    Object.keys(a.bildFehler).forEach(function (f) {
      if (f === 'PNG' || f === 'JPEG' || f === 'JPG') nicht.push(wort(a.bildFehler[f], 'Bild', 'Bilder') + ' (' + f + ') ' + (a.bildFehler[f] === 1 ? 'ist' : 'sind') + ' beschädigt und nicht übernommen. Füge das Bild in Word neu ein.');
      else nicht.push(wort(a.bildFehler[f], 'Bild', 'Bilder') + ' im Format ' + f + ': kann der Browser nicht zeigen, nicht übernommen. Speichere es in Word als PNG oder JPEG neu ein.');
    });
    if (a.bilderInTabellen) nicht.push(wort(a.bilderInTabellen, 'Bild', 'Bilder') + ' in Tabellenzellen: nicht übernommen.');
    uebersetzeMeldungen(a.meldungen).forEach(function (t) { nicht.push(t); });
    if (u.bilder && a.bilderOhneAlt) hinweise.push(wort(a.bilderOhneAlt, 'Bild', 'Bilder') + ' ohne Alternativtext in Word. Ergänze ihn im Dokument.');
    if (a.zuVoll.length) hinweise.push('Seite ' + a.zuVoll.map(function (n) { return n + 1; }).join(', ') + ': ein einzelner Block (z. B. eine lange Tabelle) ist höher als eine Seite. Das Werkzeug meldet dort «Seite zu voll». Eine lange Tabelle teilst du im Tabellenmenü mit «Kopfzeile wiederholen (Tabelle teilen)».');
    hinweise.push('Die Seiten wurden neu verteilt. Nur Seitenumbrüche, die in Word von Hand gesetzt waren, bleiben an derselben Stelle.');
    var allgemein = 'Immer verloren gehen: Schriftart, Schriftgrösse, Farben, Ausrichtung, Tabellenrahmen und Spaltenbreiten, Seitenränder. Es gelten die Formatvorlagen des Lernwerkzeugs.';
    return { uebernommen: uebernommen, nichtUebernommen: nicht, hinweise: hinweise, allgemein: allgemein, zahlen: u };
  }

  /* ---------- 6. Hauptweg ---------- */
  function titelAusName(name) {
    var t = String(name || '').replace(/^.*[\\/]/, '').replace(/\.docx$/i, '').replace(/[_]+/g, ' ').trim();
    return t || 'Word-Dokument';
  }

  W.ausBytes = function (daten, dateiname, opt) {
    opt = opt || {};
    var bytes;
    try {
      bytes = daten instanceof Uint8Array ? daten : new Uint8Array(daten);
      pruefeKopf(bytes);
    } catch (e) { return Promise.reject(e); }
    var zip, mm;
    return untersuche(bytes).then(function (info) { zip = info; return umwandeln(bytes); }).then(function (res) {
      mm = res;
      var tot = new DOMParser().parseFromString('<!DOCTYPE html><html><body>' + res.value + '</body></html>', 'text/html');
      var ctx = { noteNr: {}, noteFid: {}, notenListen: [], fussnoten: {}, tabellen: 0, bilderInTabellen: 0, bilder: 0, bilderOhneAlt: 0, medien: {}, bildFehler: {},
        noten: 0, endnoten: 0, notenOhneZiffer: 0, verzeichnisse: 0, beschriftungen: 0, ankerZiel: {}, offeneAnker: null, ankerGut: 0, ankerWeg: 0 };
      var items = [];
      Array.prototype.forEach.call(tot.body.children, function (k) { blockBauen(k, items, ctx); });
      // Titel eines Inhaltsverzeichnisses ohne Verzeichnis dahinter: gewöhnlicher Absatz
      items = items.map(function (it) { return it.typ === 'toc-titel' ? (it.text ? LW.neuerBlock('standard', LW.esc(it.text)) : null) : it; }).filter(Boolean);
      notenSammeln(ctx);
      ankerAufloesen(items, ctx);
      if (!items.length) throw fehler('Das Dokument ist leer: Es enthält weder Text noch Tabellen noch Bilder.');
      var d = LW.neuesDokument(titelAusName(dateiname), 'dokument');
      if (Object.keys(ctx.fussnoten).length) d.fussnoten = ctx.fussnoten;
      return bilderEinsetzen(items, d.id, ctx).then(function (fertig) {
        if (!fertig.some(function (x) { return x.typ !== 'umbruch'; })) throw fehler('Das Dokument enthält nur Bilder, die der Browser nicht lesen kann. Es wurde nichts übernommen.');
        return verteilen(d, fertig).then(function (v) {
          if (!fertig.some(function (x) { return x.typ === 'verzeichnis'; })) return v;
          // Mit Verzeichnis: ein zweites Mal verteilen, wenn die Überschriften im Dokument stehen (das Verzeichnis zeigt dann seine volle Länge)
          d.seiten = v.seiten.map(function (bl) { var s = LW.neueSeite(d, 'text'); s.rahmen[0].bloecke = bl; return s; });
          if (LW.dossier.vergiss) LW.dossier.vergiss();
          return verteilen(d, fertig);
        });
      }).then(function (v) {
        if (LW.dossier.vergiss) LW.dossier.vergiss();
        if (zip.kopfzeile) d.kopfzeile = zip.kopfzeile;
        if (zip.fusszeile) d.fusszeile = zip.fusszeile;
        if (!v.seiten.length) throw fehler('Das Dokument ist leer: Es enthält weder Text noch Tabellen noch Bilder.');
        d.seiten = v.seiten.map(function (bl) { var s = LW.neueSeite(d, 'text'); s.rahmen[0].bloecke = bl; return s; });
        var z = { seiten: d.seiten.length, absaetze: 0, ueberschriften: 0, listenpunkte: 0, tabellen: 0, bilder: 0, noten: ctx.noten };
        d.seiten.forEach(function (s) { s.rahmen[0].bloecke.forEach(function (b) {
          if (b.typ === 'tabelle') z.tabellen++;
          else if (b.typ === 'bild') z.bilder++;
          else if (b.typ === 'absatz') {
            z.absaetze++;
            if (b.liste) z.listenpunkte++;
            var vl = d.vorlagen[b.vorlage]; if (vl && vl.ebene > 0 || b.vorlage === 'titel') z.ueberschriften++;
          }
        }); });
        var bericht = berichtBauen({ titel: d.titel, zahlen: z, zip: zip, meldungen: mm.messages || [], bildFehler: ctx.bildFehler, linksWeg: ctx.linksWeg || 0, bilderInTabellen: ctx.bilderInTabellen,
          bilderOhneAlt: ctx.bilderOhneAlt, zuVoll: v.zuVoll, endnoten: ctx.endnoten, notenOhneZiffer: ctx.notenOhneZiffer, verzeichnisse: ctx.verzeichnisse,
          beschriftungen: ctx.beschriftungen, ankerGut: ctx.ankerGut, ankerWeg: ctx.ankerWeg });
        return LW.ablage.speichern(d).then(function () {
          if (opt.oeffnen === false) return null;
          return LW.oeffne(d.id);
        }).then(function () { return { docId: d.id, bericht: bericht }; }, function (e) {
          return LW.ablage.loeschen(d.id).catch(function () {}).then(function () { console.error('LW Word-Import', e); throw fehler(LW.fehlerText ? LW.fehlerText(e, 'Das Dokument konnte nicht gespeichert werden') : 'Das Dokument konnte nicht gespeichert werden. Versuche es noch einmal.'); });
        });
      }, function (e) {
        return LW.ablage.loeschen(d.id).catch(function () {}).then(function () { throw e; });
      });
    });
  };

  /* ---------- 7. Oberfläche ---------- */
  function zeigeBericht(r, name) {
    function liste(l) { return el('ul', { class: 'lw-text-leise' }, l.map(function (t) { return el('li', { text: t }); })); }
    var teile = [el('h3', { text: 'Übernommen' }), liste(r.uebernommen)];
    teile.push(el('h3', { text: 'Nicht übernommen' }));
    if (r.nichtUebernommen.length) teile.push(liste(r.nichtUebernommen));
    teile.push(el('p', { class: 'lw-text-leise', text: r.allgemein }));
    teile.push(el('h3', { text: 'Gut zu wissen' }));
    teile.push(liste(r.hinweise));
    ui.dialog({ titel: 'Word-Datei übernommen', breite: 560, inhalt: el('div', { class: 'lw-feldgruppe lw-wi-bericht', data: { datei: name } }, teile),
      knoepfe: [{ text: 'Schliessen', art: 'ghost' }] });
  }
  function waehle() {
    var eingabe = el('input', { type: 'file', accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    eingabe.addEventListener('change', function () {
      var f = eingabe.files && eingabe.files[0];
      if (!f) return;
      if (f.size > MAX_BYTES) { ui.toast('Die Datei ist zu gross (über 40 MB). Es wurde nichts verändert.', 'fehler'); return; }
      var lauf = function () {
        var fort = ui.fortschritt ? ui.fortschritt('Word-Datei wird gelesen …') : null;
        if (!fort) ui.toast('Word-Datei wird gelesen …', 'hinweis');
        return f.arrayBuffer().then(function (ab) { return W.ausBytes(new Uint8Array(ab), f.name); }).then(function (r) {
          if (fort) fort.fertig('Word-Datei übernommen: ' + f.name, 'ok');
          zeigeBericht(r.bericht, f.name);
        }).catch(function (e) {
          console.error('LW Word-Import', e);
          if (e && e.klar && e.message) {
            var t = e.message + ' Es wurde nichts verändert.';
            if (fort) fort.fertig(t, 'fehler'); else ui.toast(t, 'fehler');
            return;
          }
          var was = 'Die Datei konnte nicht gelesen werden, es wurde nichts verändert';
          if (fort) fort.fehler(was, e);
          else if (ui.fehler) ui.fehler(was, e);
          else ui.toast(was + '. Versuche es noch einmal.', 'fehler');
        });
      };
      if (LW.einmal) LW.einmal('import.docx', 'Das Übernehmen der Word-Datei', lauf); else lauf();
    });
    eingabe.click();
    return true;
  }
  LW.befehl('import.docx', { titel: 'Word-Datei übernehmen', funktion: 'W36', ausfuehren: waehle });
  LW.funktionEcht('W36', 'import.docx');
})();
