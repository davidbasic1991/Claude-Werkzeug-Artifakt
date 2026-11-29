/* == 58c-panel-a.js: Einfüge-Panel, Hälfte A. Meldet alles an, was nicht schon über LW.varianten ins Panel kommt. ==
   Kategorien: verzeichnisse (Inhalts-/Abbildungs-/Tabellen-/Stichwortverzeichnis), diagramme (Diagrammarten, Mermaid-Vorlagen, Formeln),
   formen (alle Formen, Dossier-Nummernkreise und -Pfeile), schaubilder (alte Schaubild-Arten, 12), symbole (Dossier-Piktogramme, Symbol-Dialog, Sonderzeichen).
   Die Vorschaubilder kommen aus den Quellmodulen (Mini-SVG der Diagramme/Schaubilder, F.pfad der Formen, Symbol-Vorrat), nichts wird neu gezeichnet ausser den
   kleinen Verzeichnis-Vorschauen. Angemeldet beim Ereignis 'start' (dann sind alle Module da). Doku der API: 58b-einfuegepanel.js. == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el, E = LW.editor;
  var FARBE = '#5B3726';

  function befehlOk(id) { return function () { return LW.befehle && LW.befehle[id] ? LW.befehlAktiv(id) : 'Diese Funktion ist hier nicht verfügbar.'; }; }
  function fuehre(id, arg) { return function () { return LW.fuehreAus ? LW.fuehreAus(id, arg) : false; }; }
  /* Kachel-Vorschau: Mini-Grafik zentriert; Promise-Ergebnisse werden nachgereicht */
  function huelle(quelle) {
    var box = el('div', { class: 'lw-ep-symbol', style: 'color:' + FARBE });
    function setze(x) { if (x && x.nodeType) box.appendChild(x); }
    var r; try { r = quelle(); } catch (e) { console.error('Panel A Vorschau', e); r = null; }
    if (r && typeof r.then === 'function') r.then(setze, function () { /* ohne Bild */ }); else setze(r);
    return box;
  }
  function mini(html) { return function () { var d = el('div', { class: 'lw-var-vorschau lw-ep-mini' }); d.innerHTML = html; return d; }; }   // feste Zeichenfolgen aus diesem Modul
  function reg(kat, e) { if (!e.suchwoerter) e.suchwoerter = ''; return LW.einfuegePanel.registriere(kat, e); }

  /* ---------- Verzeichnisse ---------- */
  var ROWS = [['1', 'Einstieg', 3, 1], ['1.1', 'Worum es geht', 4, 2], ['2', 'Wissen', 7, 1], ['3', 'Lerncheck', 14, 1]];
  var KAPS = { Einstieg: ['E', '#b99268'], Wissen: ['W', '#8b4303'], Lerncheck: ['LC', '#eca204'] };
  function zeile(stil, r) {
    var lead = '', st = 'display:flex;align-items:center;gap:3px;font-size:6.5pt;line-height:1.25;padding:1px 0;', txt = r[1], bold = r[3] === 1, ein = r[3] === 2 ? 'padding-left:8px;' : '';
    var punkte = '<span style="flex:1;border-bottom:1px dotted #8A7060;margin:0 2px;height:6px"></span>', zahl = '<span>' + r[2] + '</span>';
    if (stil === 'v1' || stil === 'v3' || stil === 'v4' || stil === 'z' || stil === 'v2') lead = r[0] + ' ';
    switch (stil) {
      case 'a': lead = '<span style="background:' + (KAPS[r[1]] ? KAPS[r[1]][1] : '#5a3d29') + ';color:#fff;border-radius:6px;padding:0 3px;font-size:5.5pt;font-weight:700">' + (KAPS[r[1]] ? KAPS[r[1]][0] : 'V') + '</span>'; break;
      case 'c': txt = r[1].toUpperCase(); st += 'font-variant:small-caps;letter-spacing:.3px;'; break;
      case 'v1': st += bold ? 'background:#EADFD2;padding:1px 3px;font-weight:700;' : ein; punkte = '<span style="flex:1"></span>'; break;
      case 'v2': lead = '<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:' + FARBE + ';color:#fff;font-size:5.5pt;text-align:center;line-height:11px">' + r[0].charAt(0) + '</span>'; break;
      case 'v3': st += 'border-left:3px solid #8B4303;padding-left:3px;'; punkte = '<span style="flex:1"></span>'; break;
      case 'v4': lead = '<span style="display:inline-block;min-width:12px;border:1px solid ' + FARBE + ';font-size:5.5pt;text-align:center">' + r[0] + '</span>'; punkte = '<span style="flex:1"></span>'; break;
      default: break;
    }
    if (stil === 'b' || stil === 'standard' || stil === 'c' || stil === 'z') st += ein;
    if (bold && (stil === 'b' || stil === 'standard' || stil === 'v2' || stil === 'a')) st += 'font-weight:700;';
    return '<div style="' + st + '">' + lead + '<span>' + txt + '</span>' + punkte + zahl + '</div>';
  }
  function vzVorschau(stil, art) {
    var rows = ROWS;
    if (stil === 'z') rows = ROWS.filter(function (r) { return r[3] === 1; });
    if (art === 'abbildungen') rows = [['', 'Abbildung 1: Modell', 4, 1], ['', 'Abbildung 2: Ablauf', 9, 1], ['', 'Abbildung 3: Skizze', 12, 1]];
    if (art === 'tabellen') rows = [['', 'Tabelle 1: Übersicht', 5, 1], ['', 'Tabelle 2: Vergleich', 10, 1], ['', 'Tabelle 3: Zahlen', 13, 1]];
    if (art === 'stichwort') rows = [['', 'Autonomie', 4, 1], ['', 'Bedürfnis', 6, 1], ['', 'Ressource', 9, 1], ['', 'Zielbild', 12, 1]];
    return '<div style="font-family:\'Century Gothic\',\'TeX Gyre Adventor\',sans-serif;color:#2A1A10">' + rows.map(function (r) { return zeile(art === 'inhalt' ? stil : 'standard', r); }).join('') + '</div>';
  }
  function einfuegeVz(art, stilId) {
    return function () {
      if (!LW.verzeichnis || !LW.dossier) return false;
      var st = null; LW.verzeichnis.STILE.forEach(function (x) { if (x.id === stilId) st = x; });
      st = st || LW.verzeichnis.STILE[0];
      E.syncAusDom();
      return LW.verzeichnis.einfuegen(art, LW.dossier.VERZEICHNISSE[art] || 'Verzeichnis', st.ebenen || 3, 'marke', E.auswahl(),
        { stil: st.id, fuell: st.fuell, nummern: !!st.nummern, legende: !!st.legende, farbe: '' });
    };
  }
  function anmeldenVerzeichnisse() {
    if (!LW.verzeichnis || !LW.verzeichnis.STILE) return;
    var ok = befehlOk('verzeichnis.einfuegen');
    LW.verzeichnis.STILE.forEach(function (st) {
      reg('verzeichnisse', { id: 'vz:inhalt:' + st.id, name: 'Inhaltsverzeichnis · ' + st.name, kurz: st.name, gruppe: 'Inhaltsverzeichnis (Stile)', aktiv: ok,
        suchwoerter: 'Inhaltsverzeichnis Inhalt Kapitel Überschriften Seitenzahlen Verzeichnis ' + st.name, vorschau: mini(vzVorschau(st.id, 'inhalt')), einfuegen: einfuegeVz('inhalt', st.id) });
    });
    [['abbildungen', 'Abbildungsverzeichnis', 'Bilder Abbildungen Beschriftung Grafik'], ['tabellen', 'Tabellenverzeichnis', 'Tabellen Beschriftung Übersicht'],
      ['stichwort', 'Stichwortverzeichnis', 'Stichwörter Register Index Begriffe']].forEach(function (a) {
      reg('verzeichnisse', { id: 'vz:' + a[0], name: a[1], gruppe: 'Weitere Verzeichnisse', aktiv: ok, suchwoerter: a[2] + ' Verzeichnis', vorschau: mini(vzVorschau('standard', a[0])), einfuegen: einfuegeVz(a[0], 'standard') });
    });
    reg('verzeichnisse', { id: 'vz:dialog', name: 'Verzeichnis mit Einstellungen …', gruppe: 'Weitere Verzeichnisse', symbol: 'liste-punkt', aktiv: ok,
      suchwoerter: 'Verzeichnis Dialog Stil Ebenen Füllzeichen Farbe', einfuegen: fuehre('verzeichnis.einfuegen') });
  }

  /* ---------- Diagramme, Mermaid, Formeln ---------- */
  function anmeldenDiagramme() {
    var M = LW.diagramme && LW.diagramme.material;
    if (M && LW.befehle['diagramm.einfuegen']) {
      var liste = []; try { liste = M.liste() || []; } catch (e) { console.error('Panel A Diagramme', e); }
      liste.forEach(function (x) {
        var id = String(x.id);
        reg('diagramme', { id: 'dg:' + id, name: x.name, gruppe: x.gruppe === 'Aus Text' ? 'Diagramm aus Text (Mermaid-Vorlagen)' : 'Diagramm aus Zahlen',
          suchwoerter: (Array.isArray(x.woerter) ? x.woerter.join(' ') : x.woerter || '') + ' ' + (x.gruppe || '') + ' Diagramm Grafik',
          aktiv: befehlOk(x.gruppe === 'Aus Text' ? 'mermaid.einfuegen' : 'diagramm.einfuegen'),
          vorschau: function () { return huelle(function () { return M.vorschau(id, 56); }); },
          einfuegen: function () { return M.einfuegen(id); } });
      });
    }
    if (LW.befehle['formel.einfuegen']) {
      [['leer', 'Formel schreiben …', '', 'Formel LaTeX Gleichung Mathematik'], ['bruch', 'Bruch', '\\frac{a}{b}', 'Bruch Division Mathematik', 'a⁄b'],
        ['pyth', 'Satz des Pythagoras', 'a^{2}+b^{2}=c^{2}', 'Pythagoras Dreieck Quadrat Mathematik', 'a² + b² = c²'], ['wurzel', 'Wurzel', '\\sqrt{x}', 'Wurzel Mathematik', '√x'],
        ['summe', 'Summe', '\\sum_{i=1}^{n} x_i', 'Summe Sigma Mathematik', 'Σ xᵢ'], ['kreis', 'Kreisfläche', 'A = \\pi r^{2}', 'Kreis Fläche Pi Mathematik', 'A = π r²'],
        ['schnitt', 'Durchschnitt', '\\overline{x} = \\frac{x_1+x_2+x_3}{3}', 'Durchschnitt Mittelwert Mathematik', 'x̄ = (x₁+x₂+x₃)/3'], ['prozent', 'Prozentsatz', 'p = \\frac{W}{G} \\cdot 100\\,\\%', 'Prozent Prozentrechnung Mathematik', 'p = W/G · 100 %']
      ].forEach(function (f) {
        reg('diagramme', { id: 'fm:' + f[0], name: f[1], gruppe: 'Formeln', aktiv: befehlOk('formel.einfuegen'), suchwoerter: f[3] + ' Formel Gleichung',
          vorschau: f[4] ? function () { return el('div', { class: 'lw-ep-symbol', style: 'color:' + FARBE + ';font-size:15px;font-family:serif;font-style:italic', text: f[4] }); } : undefined, symbol: f[4] ? undefined : 'formel',
          einfuegen: f[2] ? fuehre('formel.einfuegen', { latex: f[2] }) : fuehre('formel.einfuegen') });
      });
    }
  }

  /* ---------- Formen: alle Formen, Dossier-Nummernkreise und -Pfeile ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function formSvg(form, b, h, stil) {   // stil: { fuell, strich, deck, lw, nurText }
    var g = LW.formen.pfad(form, b, h, stil.lw || 1.2), sc = Math.min(52 / b, 52 / h), s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 ' + b + ' ' + h); s.setAttribute('width', String(Math.max(4, Math.round(b * sc)))); s.setAttribute('height', String(Math.max(4, Math.round(h * sc))));
    s.setAttribute('aria-hidden', 'true'); s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    g.teile.forEach(function (t) {
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', t.d); if (t.regel) p.setAttribute('fill-rule', t.regel);
      var fuell = t.art === 'form' ? stil.fuell : t.art === 'spitze' ? stil.strich : 'none';
      p.setAttribute('fill', fuell || 'none'); if (t.art === 'form' && stil.deck) p.setAttribute('fill-opacity', String(stil.deck));
      p.setAttribute('stroke', stil.strich || 'none'); p.setAttribute('stroke-width', String(stil.lw || 1.2)); p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('vector-effect', 'non-scaling-stroke');
      s.appendChild(p);
    });
    return s;
  }
  /* Rückmeldung nach dem Einfügen einer Form (die Form-Befehle melden selbst nichts); art = «Form», «Linie», «Pfeil» … */
  function meldeForm(art, erfolg) {
    if (erfolg) ui.toast(art + ' eingefügt. Doppelklick darauf: bearbeiten.', 'ok');
    return erfolg;
  }
  function formArt(e) {
    if (LW.formen.istLinie && LW.formen.istLinie(e.form)) return 'Linie';
    return { 'Pfeile': 'Pfeil', 'Sprechblasen': 'Sprechblase', 'Klammern und Linien': 'Klammer' }[e.gruppe] || 'Form';
  }
  function anmeldenFormen() {
    var F = LW.formen; if (!F || !F.eintraege || !F.pfad || !LW.befehle['form.einfuegen']) return;
    var ok = befehlOk('form.einfuegen');
    F.eintraege().forEach(function (e) {
      reg('formen', { id: 'fo:' + e.id, name: e.name, gruppe: e.gruppe, aktiv: ok, suchwoerter: (e.woerter || '') + ' ' + e.gruppe + ' ' + String(e.id).replace(/-/g, ' ') + ' Form',
        vorschau: function () { return huelle(function () { return formSvg(e.form, e.b, e.h, { fuell: FARBE, strich: FARBE, deck: 0.25, lw: 1.2 }); }); },
        einfuegen: function () { return meldeForm(formArt(e), LW.fuehreAus('form.einfuegen', e.id)); } });
    });
    if (!F.nummernkreis || !F.dossierPfeile || !F.dossierEinfuegen) return;
    var FAM = { A: 'Lernpfad 1.05', B: 'Lernpfad 2.06', C: 'Dossier' };
    (F.dossierFamilien || ['A', 'B', 'C']).forEach(function (f) {
      for (var n = 1; n <= 20; n++) (function (n) {
        var o = F.nummernkreis(n, f);
        reg('formen', { id: 'fo:nr:' + f + ':' + n, name: 'Nummernkreis ' + n, kurz: String(n), gruppe: 'Nummernkreise · ' + FAM[f], aktiv: ok, suchwoerter: 'Nummer Zahl Kreis Schritt Reihenfolge Nummernkreis ' + n + ' ' + FAM[f],
          vorschau: function () {
            var a = f === 'C' ? 'color:' + o.linie + ';border:1.5px solid ' + o.linie + ';background:#fff;border-radius:3px' : 'color:#fff;background:' + o.fuellung + ';border-radius:50%';
            return el('div', { class: 'lw-ep-symbol' }, [el('span', { style: 'display:inline-grid;place-items:center;width:34px;height:34px;font-weight:700;font-size:15px;' + a, text: String(n) })]);
          },
          einfuegen: function () { return meldeForm('Nummernkreis', !!F.dossierEinfuegen(o.form, o)); } });
      })(n);
      F.dossierPfeile(f).forEach(function (p) {
        reg('formen', { id: 'fo:pf:' + f + ':' + p.id, name: p.name, gruppe: 'Pfeile und Trennzeichen · ' + FAM[f], aktiv: ok, suchwoerter: 'Pfeil Weiter Richtung Prozess Kreislauf Trennzeichen Schritt ' + FAM[f],
          vorschau: function () {
            if (!p.o.fuellung && !p.o.linie && p.o.text) return el('div', { class: 'lw-ep-symbol', style: 'color:' + p.o.textfarbe + ';font-size:28px;font-weight:700', text: p.o.text });
            var c = p.o.fuellung || p.o.linie, box = el('div', { class: 'lw-ep-symbol' }), s = formSvg(p.form, p.o.b, p.o.h, { fuell: c, strich: c, deck: 1, lw: 1 });
            box.appendChild(s); if (p.o.text) box.appendChild(el('span', { style: 'position:absolute;font-size:9px;font-weight:700;color:#fff', text: p.o.text })); box.style.position = 'relative';
            return box;
          },
          einfuegen: function () { return meldeForm(p.o.text && !p.o.fuellung && !p.o.linie ? 'Trennzeichen' : 'Pfeil', !!F.dossierEinfuegen(p.form, p.o)); } });
      });
    });
  }

  /* ---------- Schaubilder (altes Schaubild, Dialog mit gewählter Art) ---------- */
  function anmeldenSchaubilder() {
    var S = LW.schaubild; if (!S || !S.ARTEN || !LW.diagramme || !LW.diagramme.miniSvg || !LW.befehle['schaubild.einfuegen']) return;
    S.ARTEN.forEach(function (a) {
      reg('schaubilder', { id: 'sc:' + a.id, name: a.name, gruppe: 'Schaubild mit Dialog (Text eingeben)', aktiv: befehlOk('schaubild.einfuegen'),
        suchwoerter: (a.wort || '') + ' ' + (a.woerter || '') + ' Schaubild SmartArt Grafik',
        vorschau: function () { return huelle(function () { return LW.diagramme.miniSvg(a.icon, 56, a.name); }); },
        einfuegen: fuehre('schaubild.einfuegen', { art: a.id }) });
    });
  }

  /* ---------- Symbole: Dossier-Piktogramme, Symbol-Dialog, Sonderzeichen ---------- */
  var letzteMarke = null;   // letzte Schreibmarke im Text (das Suchfeld des Panels nimmt sie sonst weg)
  document.addEventListener('selectionchange', function () { var m = E.merkeAuswahl(); if (m) letzteMarke = m; });
  var ZEICHEN_WOERTER = { 'Anführungszeichen': 'Gänsefüsschen Guillemets Zitat', 'Pfeile': 'Pfeil Richtung Weiter Zurück', 'Mathematik': 'rechnen Rechenzeichen Zahl', 'Brüche': 'Bruch Hälfte Viertel',
    'Striche': 'Gedankenstrich Bindestrich Strich', 'Leerzeichen': 'Abstand geschütztes Leerzeichen' };
  function anmeldenSymbole() {
    if (LW.befehle['symbol.einfuegen']) {
      reg('symbole', { id: 'sy:dialog', name: 'Symbol aus der Sammlung …', gruppe: 'Symbole wählen', symbol: 'stern', aktiv: befehlOk('symbol.einfuegen'), suchwoerter: 'Symbol Icon Zeichen Sammlung Dialog', einfuegen: fuehre('symbol.einfuegen') });
      var P = LW.piktogramme, V = LW.vorrat;
      if (P && P.MOTIVE && V && V.symbolSvg) P.MOTIVE.forEach(function (m) {
        reg('symbole', { id: 'sy:pk:' + m.id, name: m.wort, gruppe: 'Dossier-Piktogramme', aktiv: befehlOk('symbol.einfuegen'), suchwoerter: 'Piktogramm Symbol Dossier Icon ' + m.id,
          vorschau: function () {
            var box = el('div', { class: 'lw-ep-symbol' }), svg = V.symbolSvg(m.name, '#5B3726', 2);
            if (svg) { box.innerHTML = svg; var s = box.firstChild; if (s && s.setAttribute) { s.setAttribute('width', '44'); s.setAttribute('height', '44'); } }
            return box;
          },
          einfuegen: fuehre('symbol.einfuegen', { name: m.name }) });
      });
    }
    var Z = LW.sonderzeichen;
    if (Z && Z.KATALOG && Z.fuegeEin) {
      if (LW.befehle['sonderzeichen.zeigen']) reg('symbole', { id: 'sz:dialog', name: 'Sonderzeichen suchen …', gruppe: 'Sonderzeichen', symbol: 'omega', aktiv: befehlOk('sonderzeichen.zeigen'), suchwoerter: 'Sonderzeichen Zeichen Dialog Unicode Codepunkt', einfuegen: fuehre('sonderzeichen.zeigen') });
      Z.KATALOG.forEach(function (g) {
        g.zeichen.forEach(function (z) {
          reg('symbole', { id: 'sz:' + z.codepunkt, name: z.sichtbar ? z.zeichen + '  ' + z.codepunkt : 'Leerzeichen ' + z.codepunkt, kurz: z.zeichen, gruppe: 'Sonderzeichen: ' + g.gruppe,
            suchwoerter: g.gruppe + ' ' + (ZEICHEN_WOERTER[g.gruppe] || '') + ' ' + z.unicodeName + ' ' + z.codepunkt + ' Sonderzeichen',
            aktiv: function () { var a = LW.gesperrt && LW.gesperrt(); if (a) return a; return E.auswahl().rahmenId || letzteMarke ? true : 'Setze zuerst die Schreibmarke an die Stelle im Text, wo das Zeichen stehen soll.'; },
            vorschau: function () { return el('div', { class: 'lw-ep-symbol', style: 'color:' + FARBE + ';font-size:' + (z.sichtbar ? '30px' : '11px') + ';text-align:center', text: z.sichtbar ? z.zeichen : z.codepunkt }); },
            einfuegen: function () {
              var sel = window.getSelection();
              if ((!sel.rangeCount || !E.merkeAuswahl()) && letzteMarke) E.setzeAuswahl(letzteMarke);   // Suchfeld des Panels hatte die Schreibmarke genommen
              E.syncAusDom(); return Z.fuegeEin(z.zeichen);
            } });
        });
      });
    }
  }

  function anmelden() {
    if (!LW.einfuegePanel) return;
    [anmeldenVerzeichnisse, anmeldenDiagramme, anmeldenFormen, anmeldenSchaubilder, anmeldenSymbole].forEach(function (f) {
      try { f(); } catch (e) { console.error('Panel A', f.name, e); }
    });
  }
  LW.an('start', function () { setTimeout(anmelden, 0); });   // erst nach den Start-Handlern der anderen Module (sie melden Befehle wie symbol.einfuegen erst dort an)
})();
