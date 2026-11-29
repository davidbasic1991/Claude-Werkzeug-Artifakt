/* == js/51b-randreiter.js: Rand-Reiter (Dossier-Bauteile Hälfte A, kf) ==
   Reiter am Aussenrand jeder Seite, einer je Kapitel (Überschrift 1) oder je Abschnitt, optional eine zweite Ebene (Überschrift 2 des aktuellen Kapitels).
   Der Reiter des Kapitels, in dem die Seite liegt, ist aktiv, die anderen sind inaktiv: Das ergibt sich je Seite von selbst (D.index, ix.kapitel).
   Daten (optional, fehlt alles: kein Reiter):  doc.kopffuss.reiter = { an: bool, stil: 'original'|'rund'|'eckig'|'stufen'|'mitte-nr'|'mitte-dunkel'|'balken',
     quelle: 'kapitel'|'abschnitt', ebene2: bool, farbe: '#RRGGBB' (aktiver Reiter), beschriftung: { schluessel: Text }, farben: { schluessel: '#RRGGBB' } }
   Schlüssel eines Reiters: die Kennung des Überschrift-Blocks (Kapitel), 'ab<n>' (Abschnitt n, ab 0).
   Gezeichnet wird als Zusatz auf der Seite (class lw-zusatz lw-rr), innen am Seitenrand: So bleibt der Reiter auch im PDF auf dem Blatt. ES5. */
(function () {
  'use strict';
  var LW = window.LW, D = LW.dossier, ui = LW.ui, el = ui.el;
  if (!D) return;

  /* Masse in mm. nur: 'aktiv' zeigt nur den aktiven Reiter. lage: 'oben' | 'mitte'. text: 'name' | 'nr' | 'kurz' | 'kein'. */
  var STILE = {
    'original': { name: 'Register, Text gedreht', kennung: 'A3-07·B', b: 6.5, h: 30, abst: 1, oben: 12, lage: 'oben', text: 'name', drehen: true, rund: 2.2, gr: 7, vor: 1,
      ina: { bg: '#F3E9E1', fg: '#C5AD9F', rand: '#EFE3D9' }, akt: { bg: '#5B3726', fg: '#FFFFFF' } },
    'rund': { name: 'Oben, rund, Kapitelnummer', kennung: 'A3-07·V1', b: 7, h: 7, abst: 1.2, oben: 10, lage: 'oben', text: 'nr', drehen: false, rund: 99, gr: 9, vor: 1,
      ina: { bg: '#EFE4D2', fg: '#391809' }, akt: { bg: '#8B4303', fg: '#FFFFFF' } },
    'eckig': { name: 'Oben, eckig mit Linie', kennung: 'A3-07·V2', b: 7, h: 7, abst: 1.2, oben: 10, lage: 'oben', text: 'nr', drehen: false, rund: 0, gr: 9, vor: 1,
      ina: { bg: '#FFFFFF', fg: '#000000', rand: '#000000' }, akt: { bg: '#000000', fg: '#FFFFFF', rand: '#000000' } },
    'stufen': { name: 'Stufen je Kapitel versetzt', kennung: 'A3-07·V3', b: 7, h: 8, abst: 1, oben: 10, lage: 'oben', text: 'nr', drehen: false, rund: 2.2, gr: 9, vor: 1.2, stufe: 1.6,
      palette: [['#391809', '#FFFFFF'], ['#8B4303', '#FFFFFF'], ['#ECA204', '#391809'], ['#70330D', '#FFFFFF'], ['#B99268', '#FFFFFF']], inaDeckkraft: 0.85,
      ina: { bg: '#391809', fg: '#FFFFFF' }, akt: { bg: '#8B4303', fg: '#FFFFFF' } },
    'mitte-nr': { name: 'Mitte, nur aktives Kapitel', kennung: 'A3-07·V4', b: 7, h: 13, abst: 1, oben: 10, lage: 'mitte', text: 'nr', drehen: false, rund: 0, gr: 10, vor: 0, nur: 'aktiv',
      ina: { bg: '#FFFFFF', fg: '#2E4A66', rand: '#2E4A66' }, akt: { bg: '#2E4A66', fg: '#FFFFFF' } },
    'mitte-dunkel': { name: 'Mitte, Kurzname, dunkel', kennung: 'A3-07·V5', b: 6.5, h: 10, abst: 1, oben: 10, lage: 'mitte', text: 'kurz', drehen: true, rund: 1.6, gr: 7, vor: 1.2,
      ina: { bg: '#2B2622', fg: '#ECA204', deckkraft: 0.7 }, akt: { bg: '#2B2622', fg: '#ECA204' } },
    'balken': { name: 'Nur Balken', kennung: 'A3-07·V6', b: 2.5, h: 14, abst: 1, oben: 12, lage: 'oben', text: 'kein', drehen: false, rund: 1.2, gr: 7, vor: 1,
      ina: { bg: '#1F6F78', fg: '#FFFFFF', deckkraft: 0.5 }, akt: { bg: '#1F6F78', fg: '#FFFFFF' } }
  };
  var STIL_IDS = ['original', 'rund', 'eckig', 'stufen', 'mitte-nr', 'mitte-dunkel', 'balken'];
  var MUSTER = [{ text: 'Einstieg', sub: ['Ziele', 'Material'] }, { text: 'Wissen', sub: ['Grundlagen', 'Vertiefung'] }, { text: 'Anwenden', sub: [] }, { text: 'Anhang', sub: [] }];

  function klon(x) { return JSON.parse(JSON.stringify(x)); }
  function hexOk(h) { return typeof h === 'string' && /^#[0-9a-fA-F]{6}$/.test(h) ? h : null; }
  function reiterCfg(doc) { var k = doc && doc.kopffuss, r = k && typeof k === 'object' ? k.reiter : null; return r && typeof r === 'object' ? r : null; }
  function stilVon(cfg) { return STILE[cfg && cfg.stil] || STILE.original; }

  /* ---------- Daten: welche Reiter, welcher aktiv ----------
     Ergebnis: [{ key, text, on, nr, sub: [{ key, text, on, nr }] }]  (sub nur beim aktiven Reiter und mit cfg.ebene2) */
  function daten(doc, ix, si, cfg) {
    var ab = ix.ab[si] || 0, u = ix.ueberschriften, out = [];
    function h1(a) { return u.filter(function (x) { return x.ebene === 1 && (a == null || (x.ab || 0) === a); }); }
    function unter(von, bis) {   // Überschriften 2 zwischen den Überschriften-Positionen von und bis (Indizes in u)
      var l = [], idx = 0;
      for (var i = von + 1; i < bis; i++) if (u[i].ebene === 2) l.push(u[i]);
      return l.map(function (x) { idx++; return { key: x.blockId, text: x.text, on: false, nr: idx, si: x.si }; });
    }
    function mitUnter(eintrag, von, bis) {
      if (!cfg.ebene2 || !eintrag.on) return eintrag;
      var s = unter(von, bis), cur = -1; s.forEach(function (x, i) { if (x.si <= si) cur = i; });
      if (cur >= 0) s[cur].on = true;
      eintrag.sub = s; return eintrag;
    }
    if (cfg.quelle === 'abschnitt') {
      var liste = LW.abschnitte ? LW.abschnitte(doc) : [{ nr: 0, vonSeite: 0, bisSeite: doc.seiten.length - 1 }];
      liste.forEach(function (a, i) {
        var erste = u.filter(function (x) { return x.ebene === 1 && (x.ab || 0) === a.nr; })[0], e = { key: 'ab' + a.nr, text: erste ? erste.text : 'Abschnitt ' + (a.nr + 1), on: a.nr === ab, nr: i + 1, sub: null };
        if (e.on && cfg.ebene2) {   // zweite Ebene: die Überschriften 1 des Abschnitts
          var hs = h1(a.nr), cur = -1; hs.forEach(function (x, k) { if (x.si <= si) cur = k; });
          e.sub = hs.map(function (x, k) { return { key: x.blockId, text: x.text, on: k === cur, nr: k + 1 }; });
        }
        out.push(e);
      });
      return out;
    }
    var alle = h1(null), cur = -1;
    alle.forEach(function (x, k) { if (x.si <= si) cur = k; });   // Kapitel der Seite: die letzte Überschrift 1 bis und mit dieser Seite
    alle.forEach(function (x, k) {
      var e = { key: x.blockId, text: x.text, on: k === cur, nr: k + 1, sub: null }, von = u.indexOf(x), nxt = alle[k + 1], bis = nxt ? u.indexOf(nxt) : u.length;
      out.push(mitUnter(e, von, bis));
    });
    return out;
  }
  function beschriftet(cfg, e, art, sub) {
    var b = cfg.beschriftung && typeof cfg.beschriftung === 'object' ? cfg.beschriftung[e.key] : '';
    b = typeof b === 'string' ? b.trim() : '';
    if (art === 'nr') return b || String(sub ? e.nr : e.nr);
    if (art === 'kurz') return b || String(e.text || '').replace(/\s+/g, '').slice(0, 3).toUpperCase();
    return b || e.text || '';
  }

  /* ---------- Zeichnen ----------
     Baut das Zusatz-Element (Seitengrösse pf in mm) und gibt es zurück oder null. opt.muster: Beispieldaten statt echter Kapitel (Vorschau). */
  function baue(doc, ix, si, pf, cfg, links, opt) {
    opt = opt || {};
    var st = stilVon(cfg), items;
    if (opt.muster) items = MUSTER.map(function (m, i) { return { key: 'm' + i, text: m.text, on: i === 1, nr: i + 1, sub: i === 1 && cfg.ebene2 ? m.sub.map(function (t, k) { return { key: 'm' + i + '-' + k, text: t, on: k === 0, nr: k + 1 }; }) : null }; });
    else items = daten(doc, ix, si, cfg);
    if (!items.length) return null;
    var wurzel = document.createElement('div');
    wurzel.className = 'lw-zusatz lw-rr lw-rr--' + (STILE[cfg.stil] ? cfg.stil : 'original');
    wurzel.setAttribute('contenteditable', 'false'); wurzel.setAttribute('data-rr-stil', cfg.stil || 'original');
    wurzel.style.left = '0'; wurzel.style.top = '0'; wurzel.style.width = pf.b + 'mm'; wurzel.style.height = pf.h + 'mm';
    var sicht = st.nur === 'aktiv' ? items.filter(function (e) { return e.on; }) : items;
    var n = sicht.length, hoehe = st.h, verf = pf.h - 2 * st.oben;
    if (n * (st.h + st.abst) > verf && n > 0) hoehe = Math.max(4, Math.floor((verf / n - st.abst) * 10) / 10);
    var gesamt = n * (hoehe + st.abst) - st.abst, start = st.lage === 'mitte' ? (pf.h - gesamt) / 2 : st.oben;
    function farbeAkt(e) { return hexOk(cfg.farben && cfg.farben[e.key]) || hexOk(cfg.farbe) || st.akt.bg; }
    function tab(e, i, top, h, b, innen, sub) {
      var t = document.createElement('span'), an = e.on, gr = sub ? Math.max(5, st.gr - 1.5) : st.gr, pal = st.palette ? st.palette[i % st.palette.length] : null;
      t.className = 'lw-rr-tab' + (an ? ' lw-rr-on' : '') + (st.drehen ? ' lw-rr-dreh' : '') + (sub ? ' lw-rr-sub' : '');
      t.setAttribute('data-rr-key', e.key);
      var bg, fg, rand = null, dk = 1;
      if (an) { bg = pal && !hexOk(cfg.farbe) && !(cfg.farben && cfg.farben[e.key]) ? pal[0] : farbeAkt(e); fg = pal && bg === pal[0] ? pal[1] : st.akt.fg; rand = st.akt.rand || null; if (st.akt.deckkraft) dk = st.akt.deckkraft; }
      else { bg = pal ? pal[0] : st.ina.bg; fg = pal ? pal[1] : st.ina.fg; rand = st.ina.rand || null; dk = st.ina.deckkraft || st.inaDeckkraft || 1; if (cfg.stil === 'mitte-dunkel' && hexOk(cfg.farbe)) bg = hexOk(cfg.farbe); }
      if (!an && cfg.stil === 'balken' && hexOk(cfg.farbe)) bg = hexOk(cfg.farbe);
      if (an && cfg.stil === 'mitte-dunkel' && hexOk(cfg.farbe)) bg = hexOk(cfg.farbe);
      var vor = an ? st.vor : 0, breite = b + vor, st2 = st.stufe && !sub ? st.stufe * i : 0;
      var rechts = links ? false : true;   // Seitenrand rechts (Normalfall) oder links (linke Seite einer Doppelseite)
      t.style.top = top + 'mm'; t.style.height = h + 'mm'; t.style.width = breite + 'mm';
      var abstandRand = innen + st2 + (an ? 0 : 0);
      if (rechts) { t.style.left = (pf.b - abstandRand - breite) + 'mm'; } else { t.style.left = (abstandRand) + 'mm'; }
      var r = st.rund >= 99 ? '999px' : st.rund + 'mm', ro = rechts ? '' : '';
      t.style.borderRadius = rechts ? r + ' 0 0 ' + r : '0 ' + r + ' ' + r + ' 0';
      if (!(st.rund > 0)) t.style.borderRadius = '0';
      if (st.rund >= 99) t.style.borderRadius = '999px';
      t.style.background = bg; t.style.color = fg; t.style.opacity = dk < 1 ? String(dk) : '';
      t.style.fontSize = gr + 'pt';
      t.style.border = rand ? '0.25mm solid ' + rand : '0';
      if (rand) { if (rechts) t.style.borderRight = '0'; else t.style.borderLeft = '0'; }
      if (st.text !== 'kein') t.textContent = beschriftet(cfg, e, st.text, sub);
      t.title = e.text || '';
      return t;
    }
    var yAkt = start, dimmer = 0;
    sicht.forEach(function (e, i) {
      var top = start + i * (hoehe + st.abst);
      if (e.on) yAkt = top;
      wurzel.appendChild(tab(e, items.indexOf(e), top, hoehe, st.b, 0, false));
    });
    var aktiv = sicht.filter(function (e) { return e.on && e.sub && e.sub.length; })[0];
    if (aktiv) {   // zweite Ebene: neben dem aktiven Reiter nach innen, ab dessen Höhe
      var sb = Math.max(3, st.b * 0.85), sh = Math.max(4, Math.min(hoehe * 0.7, 20)), m = aktiv.sub.length, sv = pf.h - yAkt - st.oben;
      if (m * (sh + st.abst) > sv) sh = Math.max(3.5, Math.floor((sv / m - st.abst) * 10) / 10);
      aktiv.sub.forEach(function (e, i) { wurzel.appendChild(tab(e, i, yAkt + i * (sh + st.abst), sh, sb, st.b + st.vor + 0.6, true)); });
    }
    return wurzel;
  }
  /* beschriftet: Reihenfolge (cfg, e, art, sub) – Hilfsaufruf mit vertauschten Argumenten oben vermeiden */
  var beschriftetKern = beschriftet;

  function reiterAn(doc) { var c = reiterCfg(doc); return !!(c && c.an === true); }
  function seiteLinks(doc, si) { return !!(LW.bogenLage && LW.bogenAktiv && LW.bogenAktiv(doc) && LW.bogenLage(doc, si) === 'links'); }

  /* ---------- Auf der Seite ---------- */
  if (D.schmuecke && !D.schmuecke.lwRR) {
    var schmueckeKern = D.schmuecke;
    D.schmuecke = function (sEl, seite, opt) {
      schmueckeKern.apply(this, arguments);
      try {
        opt = opt || {};
        var doc = opt.doc || LW.zustand.doc;
        if (!doc || doc.art !== 'dokument' || !sEl || !reiterAn(doc)) return;
        var si = doc.seiten.indexOf(seite);
        if (si < 0) for (var q = 0; q < doc.seiten.length; q++) if (doc.seiten[q].id === seite.id) { si = q; break; }
        if (si < 0) return;
        Array.prototype.forEach.call(sEl.querySelectorAll(':scope > .lw-rr'), function (z) { z.remove(); });
        var ix = D.index(doc), pf = D.seitenFormat(doc, si), w = baue(doc, ix, si, pf, reiterCfg(doc), seiteLinks(doc, si), {});
        if (w) sEl.appendChild(w);
      } catch (e) { console.error('LW Rand-Reiter', e); }
    };
    D.schmuecke.lwRR = true;
  }
  /* Doppelklick auf einen Reiter öffnet den Dialog */
  document.addEventListener('dblclick', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.lw-rr-tab') : null;
    if (t && LW.zustand.modus === 'bearbeiten') LW.fuehreAus('randreiter.zeigen');
  });

  /* ---------- Dialog ---------- */
  function sperrGrund() {
    var doc = LW.zustand.doc;
    if (!doc) return 'Öffne zuerst ein Dokument.';
    if (doc.art !== 'dokument') return 'Rand-Reiter gibt es nur in Dokumenten.';
    if (LW.zustand.modus !== 'bearbeiten') return 'Rand-Reiter lassen sich nur im Modus «Bearbeiten» ändern.';
    if (doc.nurLesen) return 'Dieses Dokument ist nur zum Lesen offen.';
    return true;
  }
  /* Zeilen der Beschriftung: Reiter der ersten Ebene (und der zweiten, wenn eingeschaltet) mit Standardtext */
  function beschriftungsZeilen(doc, cfg) {
    var ix = D.index(doc), u = ix.ueberschriften, out = [];
    if (cfg.quelle === 'abschnitt') {
      (LW.abschnitte ? LW.abschnitte(doc) : [{ nr: 0 }]).forEach(function (a) {
        var e = u.filter(function (x) { return x.ebene === 1 && (x.ab || 0) === a.nr; })[0];
        out.push({ key: 'ab' + a.nr, text: e ? e.text : 'Abschnitt ' + (a.nr + 1), ebene: 1 });
      });
      if (cfg.ebene2) u.filter(function (x) { return x.ebene === 1; }).forEach(function (x) { out.push({ key: x.blockId, text: x.text, ebene: 2 }); });
      return out;
    }
    u.forEach(function (x) { if (x.ebene === 1 || (cfg.ebene2 && x.ebene === 2)) out.push({ key: x.blockId, text: x.text, ebene: x.ebene }); });
    return out;
  }
  function dialog() {
    var g = sperrGrund();
    if (g !== true) { ui.toast(g, 'hinweis'); return false; }
    var doc = LW.zustand.doc, cfg = klon(reiterCfg(doc) || { an: false, stil: 'original', quelle: 'kapitel', ebene2: false });
    cfg.beschriftung = cfg.beschriftung || {}; cfg.farben = cfg.farben || {}; if (!STILE[cfg.stil]) cfg.stil = 'original'; if (cfg.quelle !== 'abschnitt') cfg.quelle = 'kapitel';
    var start = JSON.stringify(cfg), pf = doc.format;
    var an = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'reiter-an' }); an.checked = cfg.an === true;
    var quelle = el('select', { class: 'lw-auswahl', 'data-feld': 'reiter-quelle', 'aria-label': 'Ein Reiter je' }, [el('option', { value: 'kapitel', text: 'Kapitel (Überschrift 1)' }), el('option', { value: 'abschnitt', text: 'Abschnitt' })]);
    quelle.value = cfg.quelle;
    var e2 = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'reiter-ebene2' }); e2.checked = cfg.ebene2 === true;
    var farbe = el('input', { type: 'color', class: 'lw-eingabe', 'data-feld': 'reiter-farbe', 'aria-label': 'Farbe des aktiven Reiters', value: (hexOk(cfg.farbe) || STILE[cfg.stil].akt.bg).toLowerCase() });
    var farbeStd = ui.knopf('Farbe des Stils', 'klein', function () { delete cfg.farbe; farbe.value = STILE[cfg.stil].akt.bg.toLowerCase(); neu(); });
    var gal = el('div', { class: 'lw-rr-gal', role: 'group', 'aria-label': 'Reiter-Stil', 'data-galerie': 'randreiter' });
    var zeilenBox = el('div', { class: 'lw-rr-zeilen', 'data-reiter-zeilen': '' });

    function miniFuer(id) {
      var c = klon(cfg); c.stil = id; c.an = true;
      var box = el('div', { class: 'lw-rr-mini', 'aria-hidden': 'true' }), seite = el('div', { class: 'lw-rr-mini-seite' });
      seite.style.width = pf.b + 'mm'; seite.style.height = pf.h + 'mm';
      seite.style.left = -(pf.b - 70) + 'mm'; seite.style.top = STILE[id].lage === 'mitte' ? -(pf.h / 2 - 50) + 'mm' : '0';   // Ausschnitt: rechter Rand, vergrössert (Reiter sind sonst nur Striche)
      var real = D.index(doc), echt = daten(doc, real, 0, c).length >= 2;
      try {
        var w = baue(doc, real, Math.max(0, doc.seiten.length > 1 ? Math.min(1, doc.seiten.length - 1) : 0), { b: pf.b, h: pf.h }, c, false, { muster: !echt });
        if (w) seite.appendChild(w);
      } catch (e) { console.error('LW Rand-Reiter', e); }
      box.appendChild(seite); return box;
    }
    function galerie() {
      gal.textContent = '';
      STIL_IDS.forEach(function (id) {
        var s = STILE[id], b = el('button', { type: 'button', class: 'lw-rr-gal-knopf', 'data-stil': id, 'aria-pressed': cfg.stil === id ? 'true' : 'false', title: s.name }, [
          miniFuer(id), el('span', { class: 'lw-rr-gal-name' }, [el('b', { text: s.name }), el('small', { text: s.kennung })])]);
        b.addEventListener('click', function () { cfg.stil = id; cfg.an = true; an.checked = true; if (!hexOk(cfg.farbe)) farbe.value = s.akt.bg.toLowerCase(); neu(); });
        gal.appendChild(b);
      });
    }
    function zeilen() {
      zeilenBox.textContent = '';
      var l = beschriftungsZeilen(doc, cfg);
      if (!l.length) { zeilenBox.appendChild(el('p', { class: 'lw-text-leise', text: 'Noch keine Überschriften im Dokument. Der Reiter erscheint, sobald es eine Überschrift 1 gibt.' })); return; }
      l.forEach(function (z) {
        var t = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '40', placeholder: z.text, value: cfg.beschriftung[z.key] || '', 'aria-label': 'Beschriftung für «' + z.text + '»', 'data-feld': 'reiter-text', 'data-key': z.key });
        t.addEventListener('input', function () { var v = t.value.replace(/[\r\n]+/g, ' '); if (v.trim()) cfg.beschriftung[z.key] = v; else delete cfg.beschriftung[z.key]; galerie(); });
        var c = el('input', { class: 'lw-eingabe', type: 'color', value: (hexOk(cfg.farben[z.key]) || hexOk(cfg.farbe) || STILE[cfg.stil].akt.bg).toLowerCase(), 'aria-label': 'Farbe des aktiven Reiters «' + z.text + '»', 'data-feld': 'reiter-farbe-je', 'data-key': z.key });
        c.addEventListener('input', function () { cfg.farben[z.key] = c.value.toUpperCase(); galerie(); });
        zeilenBox.appendChild(el('div', { class: 'lw-rr-zeile', 'data-ebene': String(z.ebene) }, [el('span', { class: 'lw-rr-zname', text: (z.ebene === 2 ? '↳ ' : '') + z.text }), t, c]));
      });
    }
    function neu() { galerie(); zeilen(); }
    an.addEventListener('change', function () { cfg.an = an.checked; });
    quelle.addEventListener('change', function () { cfg.quelle = quelle.value; neu(); });
    e2.addEventListener('change', function () { cfg.ebene2 = e2.checked; neu(); });
    farbe.addEventListener('input', function () { cfg.farbe = farbe.value.toUpperCase(); neu(); });
    neu();
    var inhalt = el('div', { class: 'lw-kfd lw-rr-dlg' }, [
      el('p', { class: 'lw-text-leise', text: 'Reiter am Seitenrand zeigen, in welchem Kapitel du bist: Der Reiter des aktuellen Kapitels ist ausgefüllt, die anderen blass. Die Beschriftung kannst du je Kapitel ändern.' }),
      el('label', { class: 'lw-schalter-zeile' }, [an, 'Rand-Reiter anzeigen']),
      el('div', { class: 'lw-rr-opt' }, [el('label', { class: 'lw-feld' }, [el('span', { text: 'Ein Reiter je' }), quelle]), el('label', { class: 'lw-schalter-zeile' }, [e2, 'Zweite Ebene (Überschrift 2 des aktuellen Kapitels)'])]),
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'Stil' }), gal]),
      el('div', { class: 'lw-rr-opt' }, [el('label', { class: 'lw-feld' }, [el('span', { text: 'Farbe des aktiven Reiters' }), farbe]), farbeStd]),
      el('div', { class: 'lw-kfd-block' }, [el('h3', { text: 'Beschriftung je Kapitel' }), zeilenBox])
    ]);
    return ui.dialog({ eingabe: true, titel: 'Rand-Reiter', breite: 680, klasse: 'lw-dialog--randreiter', inhalt: inhalt, knoepfe: [
      { text: 'Abbrechen', art: 'ghost', id: 'abbrechen' },
      { text: 'Übernehmen', art: 'haupt', id: 'ok', aktion: function () {
        if (JSON.stringify(cfg) === start) return true;
        var neuCfg = klon(cfg);
        if (!Object.keys(neuCfg.beschriftung).length) delete neuCfg.beschriftung;
        if (!Object.keys(neuCfg.farben).length) delete neuCfg.farben;
        if (!neuCfg.farbe) delete neuCfg.farbe;
        LW.aendern('Rand-Reiter', function (d) { if (!d.kopffuss || typeof d.kopffuss !== 'object') d.kopffuss = {}; d.kopffuss.reiter = neuCfg; });
        return true;
      } }
    ] });
  }
  LW.befehl('randreiter.zeigen', { titel: 'Rand-Reiter …', aktiv: sperrGrund, ausfuehren: function () { return dialog(); } });
  LW.befehl('randreiter.umschalten', { titel: 'Rand-Reiter ein-/ausschalten', aktiv: sperrGrund, ausfuehren: function () {
    var c = reiterCfg(LW.zustand.doc);
    LW.aendern('Rand-Reiter', function (d) {
      if (!d.kopffuss || typeof d.kopffuss !== 'object') d.kopffuss = {};
      var r = d.kopffuss.reiter && typeof d.kopffuss.reiter === 'object' ? d.kopffuss.reiter : { stil: 'original', quelle: 'kapitel', ebene2: false };
      r.an = !(c && c.an === true); d.kopffuss.reiter = r;
    });
    return true;
  } });

  LW.randreiter = { STILE: STILE, STIL_IDS: STIL_IDS, daten: daten, baue: baue, dialog: dialog, beschriftet: beschriftetKern };
})();
