/* == 17k-bs-a.js: Bauteile der Hälfte A in der Galerie «Bausteine» (LW.varianten, 17g). ==
   Gruppen: «Nachschlagen» (Glossar, Literaturliste, Sprungkarten; 53b), «Titelseiten», «Trennseiten» (69b, als Teil «objekte»),
   «Schaubilder» (65b, als Teil «objekte», eine Gruppe aus Formen und Textrahmen), «Piktogramme» (64b, als Absatz mit Symbol im Absatzanfang).
   Registriert wird erst beim Start-Ereignis, weil 53b/64b/65b/69b nach 17g geladen werden.
   Schalter: stil A/B/C/frei färbt um (Text und Zelleninhalt bleiben), form/fuellung wo sinnvoll.
   Die Gruppen werden nur ergänzt: die Befehle und Galerien von 53b/69b/65b/64b bleiben unverändert. ES5. == */
(function () {
  'use strict';
  var LW = window.LW, V = LW.varianten, fertig = false;
  if (!V) return;

  function rund(z) { return Math.round(z * 100) / 100; }
  /* Farben in einem Datenobjekt (JSON) ersetzen: map = { '#aabbcc': '#112233' } (kleingeschrieben) */
  function umfaerben(obj, map) {
    var n = 0; Object.keys(map).forEach(function (k) { n++; });
    if (!n) return obj;
    var t = JSON.stringify(obj).replace(/#[0-9a-fA-F]{6}/g, function (m) { var z = map[m.toLowerCase()]; return z || m; });
    return JSON.parse(t);
  }
  function klar(html) { return String(html || '').replace(/<[^>]*>/g, ''); }
  function seitenBreite() {
    var d = LW.zustand && LW.zustand.doc;
    return d && d.format ? d.format.b - ((d.raender && d.raender.l) || 20) - ((d.raender && d.raender.r) || 20) : 160;
  }

  /* ---------- Nachschlagen ---------- */
  var BRAUN = { dunkelA: '#391809', mittelA: '#5a3d29', linieA: '#d8ccbe', balken: '#8a5a3a', orange: '#eca204', blau: '#2e4a66', sand: '#efe4d2', creme: '#fbf5e9' };
  function nsMap(s) {
    var m = {}, p;
    if (s.stil === 'B') { m[BRAUN.dunkelA] = '#5b3726'; m[BRAUN.mittelA] = '#7d4b33'; m[BRAUN.linieA] = '#e5d7c7'; m[BRAUN.balken] = '#7d4b33'; }
    else if (s.stil === 'C') { m[BRAUN.dunkelA] = '#5b3a29'; m[BRAUN.mittelA] = '#80523a'; m[BRAUN.balken] = '#80523a'; }
    else if (s.stil === 'frei') {
      p = V.palette('frei');
      m[BRAUN.dunkelA] = p.auftrag.toLowerCase(); m[BRAUN.mittelA] = p.wissen.toLowerCase(); m[BRAUN.balken] = p.wissen.toLowerCase();
      m[BRAUN.orange] = p.lerncheck.toLowerCase(); m[BRAUN.blau] = p.blau.toLowerCase(); m[BRAUN.sand] = p.flaeche.toLowerCase(); m[BRAUN.creme] = p.creme.toLowerCase();
      m[BRAUN.linieA] = p.linie.toLowerCase();
    }
    return m;
  }
  function tabelleTeil(b) {
    var T = { kopfzeilen: b.kopfzeilen || 0, spalten: b.spalten.slice(), zeilen: b.zeilen.map(function (z) { return z.map(function (c) { return c; }); }) };
    if (b.abw) T.abw = b.abw;   // Kopffläche heisst im Dokument «kopf» (17g übersetzt ältere Angaben)
    if (b.stil) T.stil = b.stil;
    return { rolle: 'tabelle', tabelle: T };
  }
  function nsTeile(s, katalogId) {
    var k = LW.nachschlagen && LW.nachschlagen.finde(katalogId);
    if (!k) return [];
    var bl = umfaerben(k.bauen(LW.zustand.doc), nsMap(s));
    return bl.filter(function (b) { return b.typ === 'tabelle'; }).map(tabelleTeil);
  }
  var FUELL_GLOSSAR = { voll: 'glossar-a', hell: 'glossar-c-hell', rand: 'glossar-v2', balken: 'glossar-v1' };
  var FUELL_LIT = { voll: 'literatur-a', hell: 'literatur-b', rand: 'literatur-v1' };
  var FUELL_SPR = { hell: 'sprung-a', voll: 'sprung-v2', rand: 'sprung-v1' };

  function literaturBlock(s) {
    var f = V.farbe(s, 'auftrag'), t = V.farbe(s, 'text'), w = V.farbe(s, 'wissen');
    var kopf = { rolle: 'ueberschrift', absatz: { html: 'Literatur', vorlage: { groesse: 14, fett: true, farbe: f, danach: 6, linieUnten: { breite: 1, farbe: w, stil: 'voll', abstand: 0 } } } };
    function fett(h) { return { rolle: 'quelle', absatz: { html: '<b>' + h + '</b>', vorlage: { groesse: 11, farbe: t, davor: 4, danach: 1 } } }; }
    function punkt(h) { return { rolle: 'seite', absatz: { html: h, vorlage: { groesse: 10.5, farbe: t, danach: 1, einzugLinks: 5, einzugErste: -4 }, liste: { art: 'punkt', ebene: 0 } } }; }
    return [kopf, fett('Careum Verlag, Band HKB A (2021):'), punkt('Kapitel 2, S. 50 bis 52'), punkt('Kapitel 4, S. 61'), fett('Hep Verlag, Lehrmittel 2:'), punkt('S. 12 bis 18'), punkt('abgerufen am 12.03.2025')];
  }

  var NS_VAR = [
    { name: 'Lernpfad 1.05', s: { stil: 'A', fuellung: 'voll' } }, { name: 'Lernpfad 2.06', s: { stil: 'B', fuellung: 'voll' } }, { name: 'Arbeitsdossier', s: { stil: 'C', fuellung: 'voll' } },
    { name: 'Hell', s: { stil: 'A', fuellung: 'hell' } }, { name: 'Umrandet', s: { stil: 'B', fuellung: 'rand' } }, { name: 'Balken', s: { stil: 'C', fuellung: 'balken' } }
  ];
  function registriereNachschlagen() {
    V.registriere({ id: 'ns-glossar', name: 'Glossar', gruppe: 'Nachschlagen', beschreibung: 'Begriff und Definition', schalter: ['stil', 'fuellung'], standard: { stil: 'A', fuellung: 'voll' },
      varianten: NS_VAR, bau: function (s) { return nsTeile(s, FUELL_GLOSSAR[s.fuellung] || 'glossar-a'); } });
    V.registriere({ id: 'ns-literatur', name: 'Literaturliste', gruppe: 'Nachschlagen', beschreibung: 'Kürzel, Titel, Seiten', schalter: ['stil', 'fuellung'], standard: { stil: 'A', fuellung: 'voll' },
      varianten: [NS_VAR[0], NS_VAR[1], NS_VAR[2], { name: 'Quellenkasten', s: { stil: 'A', fuellung: 'hell' } }, { name: 'Kürzel orange', s: { stil: 'A', fuellung: 'rand' } }, { name: 'Als Absätze', s: { stil: 'A', fuellung: 'balken' } }],
      bau: function (s) { return s.fuellung === 'balken' ? literaturBlock(s) : nsTeile(s, FUELL_LIT[s.fuellung] || 'literatur-a'); } });
    V.registriere({ id: 'ns-sprung', name: 'Sprungkarten', gruppe: 'Nachschlagen', beschreibung: 'Zwei Karten mit Seitenangabe', schalter: ['stil', 'fuellung'], standard: { stil: 'A', fuellung: 'hell' },
      varianten: [{ name: 'Lernpfad 1.05', s: { stil: 'A', fuellung: 'hell' } }, { name: 'Lernpfad 2.06', s: { stil: 'B', fuellung: 'hell' } }, { name: 'Arbeitsdossier', s: { stil: 'C', fuellung: 'hell' } },
        { name: 'Sand, orange', s: { stil: 'A', fuellung: 'rand' } }, { name: 'Dunkle Karten', s: { stil: 'A', fuellung: 'voll' } }],
      bau: function (s) { return nsTeile(s, FUELL_SPR[s.fuellung] || 'sprung-a'); } });
  }

  /* ---------- Hilfen für Teil «objekte» ---------- */
  function kopie(o) { return JSON.parse(JSON.stringify(o)); }
  function textBloecke(r) { return (r && r.bloecke) || []; }
  /* Texte der alten Objekte (gleiche Reihenfolge der Textrahmen) in die neuen übernehmen, damit beim Umschalten nichts verloren geht */
  function textUebernehmen(neue, alte) {
    if (!alte || !alte.length) return;
    var na = neue.filter(function (r) { return r.typ === 'text' && textBloecke(r).length; }), al = alte.filter(function (r) { return r.typ === 'text' && textBloecke(r).length; });
    if (na.length !== al.length) return;
    na.forEach(function (r, i) {
      var a = al[i];
      if (textBloecke(a).length !== textBloecke(r).length) return;
      textBloecke(r).forEach(function (b, j) {
        var ab = textBloecke(a)[j];
        if (b.typ === 'absatz' && ab.typ === 'absatz' && klar(b.html) !== klar(ab.html)) {
          // Zeichenformat des neuen Absatzes behalten, Text des alten setzen
          var d = document.createElement('div'); d.innerHTML = b.html;
          var t = d; while (t.firstElementChild && !/^(BR)$/.test(t.firstElementChild.tagName)) t = t.firstElementChild;
          if (t === d) b.html = ab.html; else { t.textContent = klar(ab.html); b.html = d.innerHTML; }
        }
      });
    });
  }
  function ortSeite(ort) { return ort.seite; }
  /* Hat die Seite schon Inhalt? Objekte ausser dem Haupttextrahmen, oder Text im Haupttextrahmen */
  function seiteBeschrieben(seite, doc) {
    return (seite.rahmen || []).some(function (r) {
      if (r.typ && r.typ !== 'text') return true;
      if (r.rolle !== 'haupt') return true;
      var bl = LW.rahmenBloecke ? LW.rahmenBloecke(r, doc) : (r.bloecke || []);
      return bl.some(function (b) { return b && (b.typ && b.typ !== 'absatz' || LW.textAus(b.html || '').trim()); });
    });
  }
  function vorschauHuelle(inhalt, breite) {
    var d = LW.ui.el('div', { class: 'lw-var-vorschau' });
    d.style.cssText = 'width:' + (breite || 150) + 'px;max-width:100%;margin:0 auto';
    d.appendChild(inhalt); return d;
  }

  /* ---------- Titel- und Trennseiten ---------- */
  var FAM_ROLLEN = {
    A: { dunkel: 'auftrag', akzent: 'wissen', sand: 'einstieg', gelb: 'lerncheck', creme: 'creme', beige: 'flaeche', linie: 'linie', pille: 'kbalken', kbalken: 'kbalken', kchip: 'chip', band: 'flaeche', streifen: 'flaeche' },
    B: { dunkel: 'auftrag', akzent: 'wissen', orange: 'lerncheck', sand: 'einstieg', creme: 'creme', linie: 'linie', pille: 'kbalken', oliv: 'gruen', olivtext: 'text' },
    C: { dunkel: 'auftrag', akzent: 'wissen', ocker: 'lerncheck', sand: 'einstieg', beige: 'flaeche', kasten: 'creme', tag: 'flaeche', text: 'text', fliess: 'text' }
  };
  function seitenMap(fam, s) {
    var nat = LW.dossierSeiten.palette(fam), ziel = V.palette(s.stil), r = FAM_ROLLEN[fam] || {}, m = {};
    Object.keys(r).forEach(function (k) { if (nat[k] && ziel[r[k]]) m[String(nat[k]).toLowerCase()] = ziel[r[k]].toLowerCase(); });
    return m;
  }
  function seitenArt(v) {
    var fam = v.familie, mitStil = fam === 'A' || fam === 'B' || fam === 'C';
    V.registriere({
      id: 'sv-' + v.id, name: v.name, gruppe: v.gruppe, beschreibung: v.beschreibung, schalter: mitStil ? ['stil'] : [], standard: { stil: mitStil ? fam : 'A' },
      varianten: [{ name: 'Standard', s: mitStil ? { stil: fam } : {} }],
      vorschau: function () { return LW.dossierSeiten.hat(v.id) ? vorschauHuelle(LW.dossierSeiten.vorschau(v.id), 150) : null; },
      bau: function (s) {
        return [{ rolle: 'seite', objekte: function (st, VV, ort, doc) {
          var DS = LW.dossierSeiten, seite = ortSeite(ort), neu = DS.baue(doc, v.id), rahmen = neu.rahmen.filter(function (r) { return r.rolle !== 'haupt'; });
          // Befund Opus B (V29): Eine Titel-/Trennseite auf einer Seite mit Inhalt kommt auf eine NEUE Seite danach, statt darüber zu liegen
          if (!(ort.ersetzen && ort.ersetzen.length) && seiteBeschrieben(seite, doc)) {
            var ns = LW.neueSeite(doc, 'text'), i = doc.seiten.indexOf(seite);
            doc.seiten.splice(i < 0 ? doc.seiten.length : i + 1, 0, ns);
            seite = ns;
            setTimeout(function () { if (LW.editor && LW.editor.zeige) LW.editor.zeige(ns.id); }, 300);
          }
          if (mitStil && st.stil !== fam) {
            var map = seitenMap(fam, st), used = {};
            rahmen = rahmen.map(function (r) { return umfaerben(r, map); });
            rahmen.forEach(function (r) { textBloecke(r).forEach(function (b) { if (b.vorlage && doc.vorlagen[b.vorlage]) used[b.vorlage] = 1; }); });
            Object.keys(used).forEach(function (id) {
              var nid = id + '-' + st.stil, vo = umfaerben(doc.vorlagen[id], map);
              vo.id = nid; vo.name = (doc.vorlagen[id].name || id) + ' (' + st.stil + ')'; vo.folge = nid; doc.vorlagen[nid] = vo;
              rahmen.forEach(function (r) { textBloecke(r).forEach(function (b) { if (b.vorlage === id) b.vorlage = nid; }); });
            });
          }
          textUebernehmen(rahmen, ort.ersetzen);
          // Neue Seite wie die erste Seite behandeln: Rahmen vor den Haupttext legen, damit dieser lesbar bleibt
          rahmen.forEach(function (r) { seite.rahmen.push(r); });
          return rahmen;
        } }];
      }
    });
  }
  function registriereSeiten() {
    if (!LW.dossierSeiten) return;
    LW.dossierSeiten.vorlagen().forEach(seitenArt);
  }

  /* ---------- Schaubilder ---------- */
  var SB_ROLLEN = { dunkel: 'auftrag', mittel: 'kbalken', akzent: 'wissen', rand: 'einstieg', band: 'einstieg', hell: 'flaeche', creme: 'creme', hervor: 'lerncheck' };
  function sbMap(s) {
    if (s.stil !== 'frei') return {};
    var nat = LW.schaubildFormen.PALETTEN.A, ziel = V.palette('frei'), m = {};
    Object.keys(SB_ROLLEN).forEach(function (k) { if (nat[k] && ziel[SB_ROLLEN[k]]) m[String(nat[k]).toLowerCase()] = ziel[SB_ROLLEN[k]].toLowerCase(); });
    return m;
  }
  function sbOpt(s, art) {
    var SF = LW.schaubildFormen;
    return { pal: s.stil === 'frei' ? 'A' : s.stil, form: s.form, fuell: s.fuellung === 'balken' ? 'hell' : s.fuellung };
  }
  function schaubildArt(v) {
    var SF = LW.schaubildFormen, nat = SF.PALETTEN;
    function std(x) { return { stil: x, form: nat[x].stil[0], fuellung: nat[x].stil[1] }; }
    V.registriere({
      id: 'sb-' + v.id, name: v.name, gruppe: 'Schaubilder', beschreibung: v.kennung, schalter: ['stil', 'form', 'fuellung'], standard: std('A'),
      varianten: [{ name: 'Familie A', s: std('A') }, { name: 'Familie B', s: std('B') }, { name: 'Familie C', s: std('C') }],
      vorschau: function (s, VV) {
        var vs = VV.voll(VV.art('sb-' + v.id), s);
        return vorschauHuelle(SF.vorschau(SF.erzeuge(v.id, { pal: vs.stil === 'frei' ? 'A' : vs.stil, form: vs.form, fuell: vs.fuellung === 'balken' ? 'hell' : vs.fuellung })), 220);
      },
      bau: function (s) {
        return [{ rolle: 'bild', objekte: function (st, VV, ort, doc) {
          var seite = ortSeite(ort), op = sbOpt(st), m = doc.format, ra = doc.raender || { l: 20, r: 20, o: 20, u: 20 };
          var nutzb = m.b - ra.l - ra.r, nutzh = m.h - ra.o - ra.u, pa = doc.art === 'praesentation';
          var bz = Math.min(pa ? m.b * 0.8 : 170, nutzb > 40 ? nutzb : m.b * 0.8);
          var E = SF.erzeuge(v.id, { pal: op.pal, form: op.form, fuell: op.fuell, b: bz });
          if (E.h > (nutzh > 40 ? nutzh : m.h * 0.9)) E = SF.erzeuge(v.id, { pal: op.pal, form: op.form, fuell: op.fuell, b: bz * (nutzh > 40 ? nutzh : m.h * 0.9) / E.h });
          var teile = E.teile, map = sbMap(st);
          if (Object.keys(map).length) teile = teile.map(function (r) { var k = umfaerben(r, map); Object.keys(r).forEach(function (q) { delete r[q]; }); Object.keys(k).forEach(function (q) { r[q] = k[q]; }); return r; });
          var ox, oy;
          if (ort.ersetzen && ort.ersetzen.length) {
            ox = Math.min.apply(null, ort.ersetzen.map(function (r) { return r.x; })); oy = Math.min.apply(null, ort.ersetzen.map(function (r) { return r.y; }));
          } else { ox = (m.b - E.b) / 2; oy = Math.max(ra.o, (m.h - E.h) / 2); }
          teile.forEach(function (r) { r.x = rund(r.x + ox); r.y = rund(r.y + oy); });
          textUebernehmen(teile, ort.ersetzen);
          // Wie ein eingefügtes Bild: Fliesstext läuft über und unter dem Schaubild weiter (Umfluss «Oben und unten»); beim Schalterwechsel bleibt die Wahl des alten Schaubilds
          var uf = ort.ersetzen && ort.ersetzen.length ? ort.ersetzen[0].umfluss : (pa ? null : 'oben-unten');
          if (uf) teile.forEach(function (r) { r.umfluss = uf; if (r.typ === 'text') r.umflussIgnorieren = true; });
          teile.forEach(function (r) { seite.rahmen.push(r); });
          LW.objekte.logik.gruppieren(teile, LW.neueId('g'), seite);
          return teile;
        } }];
      }
    });
  }
  function registriereSchaubilder() {
    if (!LW.schaubildFormen || !LW.objekte || !LW.objekte.logik) return;
    var SF = LW.schaubildFormen;
    SF.VORLAGEN.forEach(schaubildArt);
  }

  /* ---------- Piktogramme ---------- */
  var SPRITE_OK = {};
  function spriteEinrichten(name) {
    if (SPRITE_OK[name]) return true;
    var sv = LW.vorrat && LW.vorrat.symbol ? LW.vorrat.symbol(name) : null; if (!sv) return false;
    var host = document.getElementById('lw-pk-sprite');
    if (!host) {
      host = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); host.setAttribute('id', 'lw-pk-sprite'); host.setAttribute('aria-hidden', 'true');
      host.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden'); document.body.appendChild(host);
    }
    // Punkte (Füllung) als dicke Punkte mit Strich zeichnen: so gilt für jede Farbe dasselbe Symbol
    var pfad = String(sv.pfad).replace(/<circle ([^>]*?)r="[\d.]+" fill="__F__"\/>/g, '<circle $1r="0.05"/>').replace(/__F__/g, 'none');
    var sy = document.createElementNS('http://www.w3.org/2000/svg', 'symbol'); sy.setAttribute('id', 's-' + name); sy.setAttribute('viewBox', '0 0 24 24'); sy.innerHTML = pfad;
    host.appendChild(sy); SPRITE_OK[name] = true; return true;
  }
  function pikto(m) {
    return {
      id: 'pk-' + m.id, name: 'Piktogramm ' + m.wort, gruppe: 'Piktogramme', beschreibung: 'Symbol mit Wort im Absatz', schalter: ['stil', 'form', 'fuellung', 'akzent', 'icon', 'groesse'],
      standard: { stil: 'A', form: 'pille', fuellung: 'voll', akzent: 'wissen', icon: 'an', groesse: 'normal' },
      akzente: ['auftrag', 'wissen', 'einstieg', 'lerncheck', 'nachschlagen', 'kbalken', 'gruen', 'blau'],
      varianten: [{ name: 'Pille', s: {} }, { name: 'Pille Lernpfad B', s: { stil: 'B', akzent: 'auftrag' } }, { name: 'Pille Dossier C', s: { stil: 'C', akzent: 'auftrag' } }, { name: 'Nur Symbol (Kreis)', s: { groesse: 'kompakt' } },
        { name: 'Umrandet', s: { fuellung: 'rand', akzent: 'auftrag' } }, { name: 'Hell', s: { fuellung: 'hell' } }, { name: 'Eckig', s: { form: 'eckig', fuellung: 'rand', akzent: 'blau' } }],
      vorschau: function (s, VV) {
        /* eigene Vorschau: die Absatzvorlage hat einen grossen rechten Einzug (Seitenbreite), der in der Kachel nur einen Strich übrig liess */
        spriteEinrichten(m.name);
        var t = this.bau(s)[0].absatz, v = t.vorlage, nurSym = s.groesse === 'kompakt';
        var d = LW.ui.el('div', { class: 'lw-var-vorschau' }); d.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:14px 8px;min-height:70px;font-family:"Century Gothic","TeX Gyre Adventor",sans-serif';
        var p = document.createElement('div'), c = 'display:inline-flex;align-items:center;gap:.4em;font-size:34px;font-weight:700;line-height:1.2;white-space:nowrap;box-sizing:border-box;';
        c += 'padding:' + (nurSym ? '.35em' : '.3em .85em .3em .6em') + ';border-radius:' + (nurSym && s.form !== 'eckig' ? '50%' : (v.ecken ? Math.min(v.ecken, 20) + 'px' : '0')) + ';color:' + (v.farbe || '#2A1A10') + ';';
        if (v.flaeche) c += 'background:' + v.flaeche + ';';
        [['linieOben', 'top'], ['linieUnten', 'bottom'], ['linieLinks', 'left'], ['linieRechts', 'right']].forEach(function (x) { var l = v[x[0]]; if (l && l.breite) c += 'border-' + x[1] + ':' + Math.max(2, l.breite * 1.5) + 'px solid ' + l.farbe + ';'; });
        p.setAttribute('style', c);
        if (v.symbol && VV.symbolUrl) { var i = document.createElement('span'); i.setAttribute('style', 'display:inline-block;flex:0 0 auto;width:1.3em;height:1.3em;background:' + VV.symbolUrl(v.symbol, v.symbolFarbe || v.farbe || '#2A1A10') + ' center/contain no-repeat'); p.appendChild(i); }
        var w = String(t.html || '').replace(/&nbsp;/g, ''); if (w) { var sp = document.createElement('span'); sp.textContent = w; p.appendChild(sp); }
        d.appendChild(p); return d;
      },
      bau: function (s) {
        spriteEinrichten(m.name);
        var f = V.farbe(s, s.akzent), pal = V.palette(s.stil), nurSymbol = s.groesse === 'kompakt', v = { groesse: 10, fett: true, innen: 3, ecken: nurSymbol && s.form !== 'eckig' ? 20 : V.ecken(s, true), davor: 2, danach: 6 };
        var wort = nurSymbol ? '' : m.wort;
        v.einzugRechts = Math.max(0, rund(seitenBreite() - (nurSymbol ? 14 : 22 + wort.length * 2.4 + (s.icon === 'an' ? 0 : -6))));
        if (s.fuellung === 'voll') { v.flaeche = f; v.farbe = V.aufFlaeche(f); v.symbolFarbe = v.farbe; }
        else if (s.fuellung === 'hell') { v.flaeche = V.mischen(f, '#FFFFFF', 0.86); v.farbe = pal.text; v.symbolFarbe = f; }
        else if (s.fuellung === 'rand') { var l = { breite: 1, farbe: f, stil: 'voll', abstand: 0 }; v.linieOben = l; v.linieUnten = l; v.linieLinks = l; v.linieRechts = l; v.farbe = f; v.symbolFarbe = f; }
        else { v.linieLinks = { breite: 3, farbe: f, stil: 'voll', abstand: 0 }; v.ecken = 0; v.farbe = pal.text; v.symbolFarbe = f; }
        if (s.icon === 'an' || nurSymbol) v.symbol = m.name;
        return [{ rolle: 'pille', name: 'Piktogramm', absatz: { html: wort || '&nbsp;', vorlage: v } }];
      }
    };
  }
  function registrierePiktogramme() {
    var P = LW.piktogramme; if (!P || !LW.vorrat) return;
    var wahl = P.MOTIVE.filter(function (m) { return P.ARBEITSAUFTRAG.indexOf(m.id) >= 0; });
    wahl.forEach(function (m) { spriteEinrichten(m.name); V.registriere(pikto(m)); });
  }
  /* alle Symbole des Dossier-Satzes vorab: Dokumente mit Piktogramm-Vorlagen zeigen das Symbol auch nach dem Öffnen */
  function alleSprites() {
    if (!LW.piktogramme) return;
    LW.piktogramme.MOTIVE.forEach(function (m) { spriteEinrichten(m.name); });
  }

  function start() {
    if (fertig || !V.registriere) return; fertig = true;
    var teile = [registriereNachschlagen, registriereSeiten, registriereSchaubilder, function () { alleSprites(); registrierePiktogramme(); }];
    teile.forEach(function (f) { try { if (f !== registriereNachschlagen || LW.nachschlagen) f(); } catch (e) { if (window.console) console.error('17k-bs-a:', e); } });
  }
  LW.an('start', start);
  if (document.readyState === 'complete' && LW.nachschlagen && LW.piktogramme) start();
})();
