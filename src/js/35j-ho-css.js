/* == 35j-ho-css.js: CSS-Regeln in <style> lesen und ändern (BAUPLAN Task 4.2, D13). Reine Logik, kein DOM.
   Eigener CSS-Leser auf dem Rohtext der <style>-Elemente (LW.hoQuelle.rohtext); alle Positionen sind absolut in analyse.src.
   Jede Änderung geht über LW.hoQuelle.ersetzeBereich: nur die betroffene Stelle wird neu geschrieben, alles ausserhalb bleibt Byte für Byte.
   Fehler kommen als { fehler: 'regel' | 'nicht-bearbeitbar' | 'name' | 'wert' | 'eigenschaft' | 'selektor' | 'ort' } zurück, nie still (dazu die Fehler von hoQuelle).

   LW.hoCss.regeln(a) -> [{ nr, styleQ, selektor, s, e, media?, bearbeitbar, innenS, innenE, eigenschaften:[{ name, wert, wichtig, s, e, wertS, wertE, semi }] }]
     nr 1-basiert über die ganze Datei; styleQ = Kennung des <style> (a.el-Index + 1); selektor ohne Kommentare, Leerraum zu einem Leerzeichen;
     s/e = Regel von der ersten Selektor-Zeichen bis hinter «}»; innenS/innenE = Inhalt der Klammern; media = Kette der umgebenden @-Blöcke
     (@media, @supports, @layer, @container …, verschachtelt mit « > » verbunden); @page/@font-face/@keyframes/… als Regel mit bearbeitbar:false.
     Eigenschaft: s/e = Name bis Wertende (mit !important, ohne Semikolon), wertS/wertE = nur der Wert (ohne !important), semi = Position des «;» oder null.
     Verschachtelte Regeln innerhalb einer Regel (CSS-Nesting) werden nicht aufgelistet. Das Ergebnis wird je Analyse gemerkt (nicht verändern).
   LW.hoCss.setze(a, nr, name, wert|null) -> string | { fehler }
   LW.hoCss.neueRegel(a, selektor) -> string | { fehler } */
(function () {
  'use strict';
  var LW = window.LW = window.LW || {};
  var C = LW.hoCss = {};
  function Q() { return LW.hoQuelle; }

  /* ---------- Leser: Bausteine ---------- */
  var OFFEN = false;   // Hilfsmerkmal: der letzte Baustein (Kommentar, String, url) war nicht geschlossen
  function ws(c) { return c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f'; }
  function identZ(c) { return !!c && (/[A-Za-z0-9_\-]/.test(c) || c > '\u007f'); }
  function kommentarEnde(t, i) { var j = t.indexOf('*/', i + 2); if (j < 0) { OFFEN = true; return t.length; } return j + 2; }
  function stringEnde(t, i) {
    var q = t[i], j = i + 1, n = t.length;
    while (j < n) {
      var c = t[j];
      if (c === '\\') { j += (t[j + 1] === '\r' && t[j + 2] === '\n') ? 3 : 2; continue; }
      if (c === q) return j + 1;
      if (c === '\n' || c === '\r' || c === '\f') { OFFEN = true; return j; }   // Zeilenende beendet einen String (CSS: bad string)
      j++;
    }
    OFFEN = true; return n;
  }
  function urlVor(t, i) { return i >= 3 && t.slice(i - 3, i).toLowerCase() === 'url' && !(i >= 4 && identZ(t[i - 4])); }
  function urlEnde(t, i) {   // i = Position nach «(»; -1: mit Anführungszeichen, normal weiter
    var j = i, n = t.length;
    while (j < n && ws(t[j])) j++;
    if (t[j] === '"' || t[j] === "'") return -1;
    while (j < n) { var c = t[j]; if (c === '\\') { j += 2; continue; } if (c === ')') return j + 1; j++; }
    OFFEN = true; return n;
  }
  /* Sucht ab i das erste Zeichen aus stops auf Tiefe 0 (Klammern, Kommentare, Strings, url(), Escapes übersprungen).
     tief: Start innerhalb eines {-Blocks, gesucht wird dessen schliessendes «}» (Rückgabe: dessen Position). Nichts gefunden: end. */
  function stopp(t, i, end, stops, tief) {
    var st = tief ? ['}'] : [];
    while (i < end) {
      var c = t[i];
      if (c === '/' && t[i + 1] === '*') { i = kommentarEnde(t, i); continue; }
      if (c === '"' || c === "'") { i = stringEnde(t, i); continue; }
      if (c === '\\') { i += 2; continue; }
      if (!tief && st.length === 0 && stops.indexOf(c) >= 0) return i;
      if (st.length && c === st[st.length - 1]) { if (tief && st.length === 1) return i; st.pop(); i++; continue; }
      if (c === '(') { if (urlVor(t, i)) { var u = urlEnde(t, i + 1); if (u >= 0) { i = u; continue; } } st.push(')'); }
      else if (c === '[') st.push(']');
      else if (c === '{') st.push('}');
      i++;
    }
    return end;
  }
  function glaette(roh) {   // Selektor lesbar: Kommentare weg, Leerraum ausserhalb von Strings zu einem Leerzeichen
    var o = '', i = 0, n = roh.length, c, j;
    while (i < n) {
      c = roh[i];
      if (c === '/' && roh[i + 1] === '*') { j = roh.indexOf('*/', i + 2); i = j < 0 ? n : j + 2; o += ' '; continue; }
      if (c === '"' || c === "'") { j = stringEnde(roh, i); o += roh.slice(i, j); i = j; continue; }
      if (c === '\\') { o += roh.slice(i, i + 2); i += 2; continue; }
      if (ws(c)) { o += ' '; i++; continue; }
      o += c; i++;
    }
    return o.replace(/ +/g, ' ').trim();
  }

  /* ---------- Leser: Eigenschaften einer Regel ---------- */
  function deklarationen(t, i, end, base) {
    var out = [];
    while (i < end) {
      var c = t[i];
      if (ws(c) || c === ';') { i++; continue; }
      if (c === '/' && t[i + 1] === '*') { i = kommentarEnde(t, i); continue; }
      var s = i, j = i;
      for (;;) {
        j = stopp(t, j, end, ';{}', false);
        if (j >= end || t[j] !== '{') break;
        if (/^--[^\s:]*\s*:/.test(t.slice(s, j))) { j = stopp(t, j + 1, end, '', true) + 1; continue; }   // benutzerdefiniert: {…} gehört zum Wert
        break;
      }
      if (j < end && t[j] === '{') { i = stopp(t, j + 1, end, '', true) + 1; continue; }   // verschachtelte Regel: überspringen
      if (j > end) j = end;
      var colon = t.indexOf(':', s);
      if (colon < 0 || colon >= j) { i = j + 1; continue; }
      var name = t.slice(s, colon).trim();
      if (!name || /[\s"'{}();]/.test(name)) { i = j + 1; continue; }
      var wS = colon + 1; while (wS < j && ws(t[wS])) wS++;
      var dE = j;
      for (;;) {
        while (dE > wS && ws(t[dE - 1])) dE--;
        if (dE - 2 >= wS && t[dE - 1] === '/' && t[dE - 2] === '*') { var k = t.lastIndexOf('/*', dE - 3); if (k >= wS) { dE = k; continue; } }
        break;
      }
      var wE = dE, wichtig = false, m = /\s*!\s*important$/i.exec(t.slice(wS, dE));
      if (m) { wichtig = true; wE = wS + m.index; }
      out.push({ name: name, wert: t.slice(wS, wE), wichtig: wichtig, s: base + s, e: base + dE, wertS: base + wS, wertE: base + wE, semi: (j < end && t[j] === ';') ? base + j : null });
      i = j + 1;
    }
    return out;
  }

  /* ---------- Leser: Regeln einer <style>-Datei ---------- */
  var BLOCKART = /^(media|supports|layer|container|document|scope|starting-style)$/;
  function liste(t, i, end, base, media, sty, aus, oben) {
    while (i < end) {
      var c = t[i];
      if (ws(c) || c === '}') { i++; continue; }
      if (c === '/' && t[i + 1] === '*') { i = kommentarEnde(t, i); continue; }
      if (t.substr(i, 4) === '<!--') { i += 4; continue; }
      if (t.substr(i, 3) === '-->') { i += 3; continue; }
      var s = i, j = stopp(t, i, end, ';{}', false);
      if (j >= end) break;   // unvollständig am Ende
      var d = t[j];
      if (d === ';') { if (oben) oben.push({ s: base + s, e: base + j + 1 }); i = j + 1; continue; }
      if (d === '}') { i = j + 1; continue; }
      var close = stopp(t, j + 1, end, '', true), eEnd = close < end ? close + 1 : end;
      var sel = glaette(t.slice(s, j));
      if (oben) oben.push({ s: base + s, e: base + eEnd });
      var nm = /^@-?(?:[a-z]+-)?([a-z-]+)/i.exec(sel);
      if (sel[0] === '@' && nm && BLOCKART.test(nm[1].toLowerCase())) { liste(t, j + 1, close, base, media.concat([sel]), sty, aus, null); i = eEnd; continue; }
      var at = sel[0] === '@', art = at && nm ? nm[1].toLowerCase() : '';
      var R = { nr: aus.length + 1, styleQ: sty, selektor: sel, s: base + s, e: base + eEnd, bearbeitbar: !at,
        innenS: base + j + 1, innenE: base + close, eigenschaften: /keyframes$/.test(art) ? [] : deklarationen(t, j + 1, close, base) };
      if (media.length) R.media = media.join(' > ');
      aus.push(R);
      i = eEnd;
    }
  }
  function alles(a) {
    if (a._lwCss) return a._lwCss;
    var regeln = [], styles = [], el = a.el || [];
    for (var i = 0; i < el.length; i++) {
      if (el[i].tagName !== 'style' || el[i].lwImTemplate) continue;
      var r = Q().rohtext(a, i + 1);
      if (!r || r.fehler) continue;
      var oben = [];
      liste(r.text, 0, r.text.length, r.s, [], i + 1, regeln, oben);
      styles.push({ q: i + 1, s: r.s, e: r.e, oben: oben });
    }
    var res = { regeln: regeln, styles: styles };
    Object.defineProperty(a, '_lwCss', { value: res, enumerable: false });
    return res;
  }
  C.regeln = function (a) { return alles(a).regeln; };

  /* ---------- Prüfung von Wert und Selektor ---------- */
  function sauber(w, benutzer) {   // keine Zeichenfolge, die aus der Eigenschaft/Regel ausbricht
    if (typeof w !== 'string' || !w.trim() || /<\/style|<!--|-->/i.test(w)) return false;
    var i = 0, n = w.length, st = [], c, j;
    while (i < n) {
      c = w[i];
      if (c === '/' && w[i + 1] === '*') { OFFEN = false; i = kommentarEnde(w, i); if (OFFEN) return false; continue; }
      if (c === '"' || c === "'") { OFFEN = false; j = stringEnde(w, i); if (OFFEN) return false; i = j; continue; }
      if (c === '\\') { if (i + 1 >= n) return false; i += 2; continue; }
      if (c === '(' && urlVor(w, i)) { OFFEN = false; j = urlEnde(w, i + 1); if (j >= 0) { if (OFFEN) return false; i = j; continue; } }
      if (c === '(') st.push(')'); else if (c === '[') st.push(']');
      else if (c === '{') { if (!benutzer) return false; st.push('}'); }
      else if (c === ')' || c === ']' || c === '}') { if (!st.length || st[st.length - 1] !== c) return false; st.pop(); }
      else if (c === ';' && !st.length) return false;
      i++;
    }
    return st.length === 0;
  }
  var NAME = /^(--[^\s:;{}()"'\\]+|-?[A-Za-z_][A-Za-z0-9_-]*)$/;
  function nameKey(n) { return n.slice(0, 2) === '--' ? n : n.toLowerCase(); }

  /* ---------- Hilfen für Einzug und Stil ---------- */
  function zeilenEinzug(src, pos) {
    var ls = src.lastIndexOf('\n', pos - 1) + 1, t = src.slice(ls, pos);
    return /^[ \t]*$/.test(t) ? t : '';
  }
  function schlussLeer(t) { return /[ \t\r\n\f]*$/.exec(t)[0]; }
  function trenner(a, regeln) {   // Schreibweise zwischen Name und Wert: erste Eigenschaft der Datei mit schlichtem « : »
    for (var i = 0; i < regeln.length; i++) for (var k = 0; k < regeln[i].eigenschaften.length; k++) {
      var p = regeln[i].eigenschaften[k], sep = a.src.slice(p.s + p.name.length, p.wertS);
      if (/^[ \t]*:[ \t]*$/.test(sep)) return sep;
    }
    return ': ';
  }
  function einzugEinheit(a, regeln) {
    for (var i = 0; i < regeln.length; i++) {
      var R = regeln[i], p = R.eigenschaften[0];
      if (!R.bearbeitbar || R.media || !p) continue;
      var ind = zeilenEinzug(a.src, p.s), base = zeilenEinzug(a.src, R.s);
      if (ind && ind.indexOf(base) === 0 && ind.length > base.length) return ind.slice(base.length);
    }
    return '  ';
  }

  /* ---------- setze ---------- */
  C.setze = function (a, nr, name, wert) {
    var A = alles(a), R = (nr === (nr | 0) && nr >= 1) ? A.regeln[nr - 1] : null;
    if (!R) return { fehler: 'regel' };
    if (!R.bearbeitbar) return { fehler: 'nicht-bearbeitbar' };
    name = String(name == null ? '' : name).trim();
    if (!NAME.test(name)) return { fehler: 'name' };
    var key = nameKey(name), treffer = R.eigenschaften.filter(function (p) { return nameKey(p.name) === key; });
    var src = a.src;
    if (wert === null || wert === undefined) {
      if (!treffer.length) return { fehler: 'eigenschaft' };
      var bereiche = treffer.map(function (p) { return loeschBereich(src, R, p); });
      var neu = Q().ersetzeBereich(a, bereiche[bereiche.length - 1][0], bereiche[bereiche.length - 1][1], '');
      for (var k = bereiche.length - 2; k >= 0 && typeof neu === 'string'; k--) neu = neu.slice(0, bereiche[k][0]) + neu.slice(bereiche[k][1]);   // von hinten nach vorn: frühere Positionen bleiben gültig
      return neu;
    }
    wert = String(wert).trim();
    if (!sauber(wert, name.slice(0, 2) === '--')) return { fehler: 'wert' };
    if (treffer.length) {   // die letzte gilt
      var p = treffer[treffer.length - 1], eigenWichtig = /!\s*important$/i.test(wert);
      return Q().ersetzeBereich(a, p.wertS, eigenWichtig ? p.e : p.wertE, wert);
    }
    return fuegeAn(a, R, A.regeln, name, wert);
  };
  function fuegeAn(a, R, alle, name, wert) {
    var src = a.src, P = R.eigenschaften, eol = a.zeilenende;
    if (P.length) {
      var L = P[P.length - 1], gap = schlussLeer(src.slice(R.innenS, L.s)), sep = src.slice(L.s + L.name.length, L.wertS);
      if (!/^[ \t]*:[ \t]*$/.test(sep)) sep = ': ';
      var neuD = name + sep + wert;
      if (L.semi !== null) return Q().ersetzeBereich(a, L.semi + 1, L.semi + 1, gap + neuD + ';');
      return Q().ersetzeBereich(a, L.e, L.e, ';' + gap + neuD);
    }
    var d = name + trenner(a, alle) + wert + ';', inner = src.slice(R.innenS, R.innenE);
    if (/[\r\n]/.test(inner)) return Q().ersetzeBereich(a, R.innenS, R.innenS, eol + zeilenEinzug(src, R.s) + einzugEinheit(a, alle) + d);
    if (inner === '') return Q().ersetzeBereich(a, R.innenS, R.innenE, d);
    if (inner.trim() === '') return Q().ersetzeBereich(a, R.innenS, R.innenE, ' ' + d + ' ');
    return Q().ersetzeBereich(a, R.innenS, R.innenS, ' ' + d);
  }
  function loeschBereich(src, R, p) {   // [von, bis) einer zu entfernenden Eigenschaft
    var end0 = p.semi !== null ? p.semi + 1 : p.e;
    var ls = src.lastIndexOf('\n', p.s - 1) + 1, le = src.indexOf('\n', end0), vorn = src.slice(ls, p.s);
    var hinten = src.slice(end0, le < 0 ? src.length : le);
    if (ls >= R.innenS && le >= 0 && /^[ \t]*$/.test(vorn) && /^[ \t]*\r?$/.test(hinten)) return [ls, le + 1];   // steht allein in der Zeile
    var ps = p.s; while (ps > 0 && (src[ps - 1] === ' ' || src[ps - 1] === '\t')) ps--;
    if (p.semi === null) return [ps, p.e];
    var nach = /^[ \t]*/.exec(src.slice(end0))[0], nc = src[end0 + nach.length];
    if (nc === undefined || nc === '}' || nc === '\n' || nc === '\r') return [ps, end0];   // letzte in der Zeile: Leerraum davor mitnehmen
    return [p.s, end0 + nach.length];
  }

  /* ---------- neueRegel ---------- */
  C.neueRegel = function (a, selektor) {
    var sel = String(selektor == null ? '' : selektor).trim();
    if (!sel || sel[0] === '@' || !sauber(sel, false)) return { fehler: 'selektor' };
    var A = alles(a), src = a.src, eol = a.zeilenende, st = A.styles.length ? A.styles[A.styles.length - 1] : null;
    if (!st) return neuesStyle(a, sel);
    var vorlage = null, i;
    for (i = A.regeln.length - 1; i >= 0; i--) if (A.regeln[i].styleQ === st.q && !A.regeln[i].media && A.regeln[i].bearbeitbar) { vorlage = A.regeln[i]; break; }
    if (!vorlage) for (i = A.regeln.length - 1; i >= 0; i--) if (!A.regeln[i].media && A.regeln[i].bearbeitbar) { vorlage = A.regeln[i]; break; }
    var mehrzeilig = vorlage ? /[\r\n]/.test(src.slice(vorlage.innenS, vorlage.innenE)) : true;
    var sp;
    var vorlageSel = vorlage ? src.slice(vorlage.s, vorlage.innenS - 1).replace(/[ \t\r\n\f]*$/, '') : '';
    sp = vorlage ? src.slice(vorlage.s + vorlageSel.length, vorlage.innenS - 1) : ' ';
    var base = vorlage && !vorlage.media ? zeilenEinzug(src, vorlage.s) : '';
    var regel = base + sel + sp + '{' + (mehrzeilig ? eol + base : '') + '}';
    var o = st.oben;
    if (!o.length) {
      if (src.slice(st.s, st.e).trim() === '') return Q().ersetzeBereich(a, st.s, st.e, eol + regel + eol);
      return Q().ersetzeBereich(a, st.e, st.e, eol + regel + eol);
    }
    var sepT = eol;
    if (o.length >= 2) { var g = src.slice(o[o.length - 2].e, o[o.length - 1].s); if (g.trim() === '') sepT = g.replace(/[ \t]*$/, ''); }
    return Q().ersetzeBereich(a, o[o.length - 1].e, o[o.length - 1].e, sepT + regel);
  };
  function neuesStyle(a, sel) {
    var src = a.src, eol = a.zeilenende, head = null;
    for (var i = 0; i < a.el.length; i++) if (a.el[i].tagName === 'head') { head = a.el[i]; break; }
    var L = head && head.sourceCodeLocation;
    if (!L || !L.endTag) return { fehler: 'ort' };
    var at = L.endTag.startOffset, ls = src.lastIndexOf('\n', at - 1) + 1;
    if (/^[ \t]*$/.test(src.slice(ls, at))) {   // </head> steht allein in der Zeile: Einzug der Kinder übernehmen
      var ind = zeilenEinzug(src, ls === 0 ? 0 : at) + '  ';
      for (var k = 0; k < a.el.length; k++) {
        var n = a.el[k], l = n.sourceCodeLocation;
        if (n.parentNode === head && l && l.startTag && l.startTag.startOffset > L.startTag.endOffset) { var e1 = zeilenEinzug(src, l.startTag.startOffset); if (e1) ind = e1; break; }
      }
      return Q().ersetzeBereich(a, ls, ls, ind + '<style>' + eol + ind + sel + ' {' + eol + ind + '}' + eol + ind + '</style>' + eol);
    }
    return Q().ersetzeBereich(a, at, at, '<style>' + eol + sel + ' {' + eol + '}' + eol + '</style>');
  }
})();
