/* == 84-diagramme.js: Diagramme aus Zahlen (W33, P10). Besitzer: Paket «Diagramme und Formeln» ==
   Bibliothek: Chart.js 4.6.2 (MIT), liegt bei der Seite (lib/chart.umd.min.js) und wird erst beim ersten Diagramm geladen.
   Im Dokument: Bildblock mit Feld `diagramm` = { v:1, art, titel, kategorien:[…], reihen:[{ name, werte:[Zahl|null] }], legende, werte, achseX, achseY, altAuto }.
   Nicht drin (bewusst): Farben wählen, zweite Achse, gestapelte Säulen, echte (in Word/PowerPoint bearbeitbare) Diagramme im Export. */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, el = LW.ui.el, ui = LW.ui, G = LW.grafik;
  var ARTEN = [
    { id: 'saeulen', name: 'Säulen', wort: 'Säulendiagramm' },
    { id: 'balken', name: 'Balken (liegend)', wort: 'Balkendiagramm' },
    { id: 'linien', name: 'Linien', wort: 'Liniendiagramm' },
    { id: 'kreis', name: 'Kreis', wort: 'Kreisdiagramm' },
    { id: 'ring', name: 'Ring', wort: 'Ringdiagramm' }
  ];
  var MAX_ZEILEN = 20, MAX_REIHEN = 6, V = 0.6;   // V = Höhe / Breite des Bildes
  /* Farben: gut unterscheidbar, auch bei Rot-Grün-Schwäche (Reihenfolge nach Okabe und Ito, dazu das Kupferbraun des Werkzeugs).
     Später kann ein Farbdesign sie mit LW.diagramme.setzeFarben([...]) ersetzen. */
  var FARBEN = ['#0072B2', '#E69F00', '#009E73', '#8F3E2E', '#CC79A7', '#56B4E9', '#4C3826', '#F0E442'];
  var TEXT = '#2C100E', LINIE = '#D9CDBD';

  function rund(art) { return art === 'kreis' || art === 'ring'; }
  function artDef(id) { for (var i = 0; i < ARTEN.length; i++) if (ARTEN[i].id === id) return ARTEN[i]; return ARTEN[0]; }

  /* Zahl aus Text: «12,5», «1'234.50», «1 234», «45 %». Leer -> null, unlesbar -> NaN */
  function zahl(t) {
    if (typeof t === 'number') return isFinite(t) ? t : NaN;
    var s = String(t == null ? '' : t).replace(/[\s  '’%]/g, '').replace(/−/g, '-');
    if (!s) return null;
    var p = s.lastIndexOf('.'), k = s.lastIndexOf(',');
    if (p >= 0 && k >= 0) s = p > k ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.');
    else if (k >= 0) s = s.replace(',', '.');
    return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  function zahlText(n) {
    if (n == null || !isFinite(n)) return '';
    return (Math.round(n * 1000) / 1000).toLocaleString('de-CH', { maximumFractionDigits: 3 });
  }

  /* Bringt Diagrammdaten in feste Form (auch für Daten aus einer Datei: nie ungeprüft übernehmen) */
  function ordne(d) {
    d = d && typeof d === 'object' ? d : {};
    var kat = (Array.isArray(d.kategorien) ? d.kategorien : []).slice(0, MAX_ZEILEN).map(function (k) { return String(k == null ? '' : k).slice(0, 80); });
    var reihen = (Array.isArray(d.reihen) ? d.reihen : []).slice(0, MAX_REIHEN).map(function (r) {
      r = r && typeof r === 'object' ? r : {};
      var w = (Array.isArray(r.werte) ? r.werte : []).slice(0, kat.length).map(function (x) { return typeof x === 'number' && isFinite(x) ? x : null; });
      while (w.length < kat.length) w.push(null);
      return { name: String(r.name == null ? '' : r.name).slice(0, 80), werte: w };
    });
    if (!reihen.length) reihen.push({ name: '', werte: kat.map(function () { return null; }) });
    return {
      v: 1, art: artDef(d.art).id, titel: String(d.titel == null ? '' : d.titel).slice(0, 160), kategorien: kat, reihen: reihen,
      legende: d.legende !== false, werte: !!d.werte, achseX: String(d.achseX == null ? '' : d.achseX).slice(0, 80), achseY: String(d.achseY == null ? '' : d.achseY).slice(0, 80),
      altAuto: typeof d.altAuto === 'string' ? d.altAuto : null
    };
  }
  /* Prüft, ob sich etwas zeichnen lässt. -> '' oder ein Satz, was fehlt */
  function mangel(d) {
    if (!d.kategorien.length) return 'Trage mindestens eine Zeile mit einer Zahl ein.';
    var hatZahl = false, i, j;
    for (i = 0; i < d.reihen.length; i++) for (j = 0; j < d.kategorien.length; j++) if (d.reihen[i].werte[j] != null) hatZahl = true;
    if (!hatZahl) return 'Trage mindestens eine Zahl ein.';
    if (rund(d.art)) {
      var w = d.reihen[0].werte, summe = 0;
      for (j = 0; j < w.length; j++) { if (w[j] != null && w[j] < 0) return 'Ein ' + artDef(d.art).wort + ' kann keine negativen Zahlen zeigen. Nimm Säulen oder Balken.'; summe += w[j] || 0; }
      if (!(summe > 0)) return 'Für ein ' + artDef(d.art).wort + ' braucht es in der ersten Zahlenspalte mindestens eine Zahl über null.';
    }
    return '';
  }
  /* Alternativtext aus den Daten (kurz: unter 250 Zeichen, sonst mahnt die Barrierefreiheits-Prüfung) */
  function altText(d) {
    var a = artDef(d.art), kopf = a.wort + (d.titel ? ' «' + d.titel + '»' : '') + '. ';
    var reihen = rund(d.art) ? d.reihen.slice(0, 1) : d.reihen, teile = [];
    reihen.forEach(function (r) {
      var w = [];
      d.kategorien.forEach(function (k, i) { if (r.werte[i] != null) w.push((k || 'Zeile ' + (i + 1)) + ' ' + zahlText(r.werte[i])); });
      if (w.length) teile.push((reihen.length > 1 || r.name ? (r.name || 'Reihe') + ': ' : '') + w.join(', ') + '.');
    });
    var text = kopf + teile.join(' ');
    if (text.length > 240) {
      var n = 0; reihen.forEach(function (r) { r.werte.forEach(function (x) { if (x != null) n++; }); });
      text = kopf + n + ' Werte in ' + d.kategorien.length + (d.kategorien.length === 1 ? ' Gruppe' : ' Gruppen') + (reihen.length > 1 ? ' und ' + reihen.length + ' Reihen' : '') + '. Die Zahlen stehen im Text daneben.';
    }
    return text.slice(0, 249);
  }

  /* ---------- Zeichnen mit Chart.js ---------- */
  function lade() {
    if (window.Chart && typeof window.Chart === 'function') return Promise.resolve(window.Chart);
    return LW.ladeSkript('lib/chart.umd.min.js').then(function () {
      if (typeof window.Chart !== 'function') throw new Error('Die Diagramm-Bibliothek ist geladen, aber unbrauchbar.');
      return window.Chart;
    });
  }
  function hell(hex) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) > 150; }
  /* Zeichnet d auf eine Leinwand der Breite px und gibt die Chart-Instanz zurück (Aufrufer ruft danach .destroy()). */
  function zeichne(Chart, canvas, d, px) {
    var hoch = Math.round(px * V), fs = Math.max(10, Math.round(px / 46)), r = rund(d.art);
    canvas.width = px; canvas.height = hoch;
    var reihen = r ? d.reihen.slice(0, 1) : d.reihen;
    var schrift = { family: 'Inter, system-ui, sans-serif', size: fs };
    var datasets = reihen.map(function (reihe, i) {
      var farbe = FARBEN[i % FARBEN.length];
      var ds = { label: reihe.name || (reihen.length > 1 ? 'Reihe ' + (i + 1) : ''), data: reihe.werte.slice() };
      if (r) { ds.backgroundColor = d.kategorien.map(function (_, k) { return FARBEN[k % FARBEN.length]; }); ds.borderColor = '#FFFFFF'; ds.borderWidth = Math.max(1, px / 400); }
      else if (d.art === 'linien') { ds.borderColor = farbe; ds.backgroundColor = farbe; ds.borderWidth = Math.max(2, px / 320); ds.pointRadius = Math.max(3, px / 230); ds.tension = 0; ds.spanGaps = true; }
      else { ds.backgroundColor = farbe; ds.borderWidth = 0; ds.maxBarThickness = px / 6; }
      return ds;
    });
    var zeigeLegende = d.legende && (r || reihen.length > 1 || !!reihen[0].name);
    var weiss = { id: 'lwWeiss', beforeDraw: function (c) { var g = c.ctx; g.save(); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, c.width, c.height); g.restore(); } };
    var werte = { id: 'lwWerte', afterDatasetsDraw: function (c) {
      if (!d.werte) return;
      var g = c.ctx; g.save(); g.font = '500 ' + Math.round(fs * 0.9) + 'px Inter, system-ui, sans-serif';
      c.data.datasets.forEach(function (ds, di) {
        var meta = c.getDatasetMeta(di); if (meta.hidden) return;
        meta.data.forEach(function (e, k) {
          var w = ds.data[k]; if (w == null) return;
          var t = zahlText(w);
          if (r) {
            if (e.endAngle - e.startAngle < 0.2) return;   // zu schmales Stück: keine Zahl
            var m = (e.startAngle + e.endAngle) / 2, rad = (e.innerRadius + e.outerRadius) / 2 + (d.art === 'kreis' ? e.outerRadius * 0.12 : 0);
            g.fillStyle = hell(ds.backgroundColor[k]) ? TEXT : '#FFFFFF'; g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText(t, e.x + Math.cos(m) * rad, e.y + Math.sin(m) * rad);
          } else if (d.art === 'balken') {
            g.fillStyle = TEXT; g.textBaseline = 'middle'; g.textAlign = w < 0 ? 'right' : 'left';
            g.fillText(t, e.x + (w < 0 ? -1 : 1) * fs * 0.3, e.y);
          } else {
            g.fillStyle = TEXT; g.textAlign = 'center'; g.textBaseline = w < 0 ? 'top' : 'bottom';
            g.fillText(t, e.x, e.y + (w < 0 ? 1 : -1) * fs * (d.art === 'linien' ? 0.55 : 0.2));
          }
        });
      });
      g.restore();
    } };
    function achse(titel, mitGitter) {
      return { title: { display: !!titel, text: titel, font: schrift, color: TEXT }, ticks: { font: schrift, color: TEXT }, grid: { display: mitGitter, color: LINIE, lineWidth: Math.max(1, px / 800) }, border: { color: TEXT }, beginAtZero: true };
    }
    var liegend = d.art === 'balken';
    var cfg = {
      type: d.art === 'linien' ? 'line' : d.art === 'kreis' ? 'pie' : d.art === 'ring' ? 'doughnut' : 'bar',
      data: { labels: d.kategorien.map(function (k, i) { return k || 'Zeile ' + (i + 1); }), datasets: datasets },
      options: {
        responsive: false, animation: false, devicePixelRatio: 1, locale: 'de-CH', events: [],
        indexAxis: liegend ? 'y' : 'x',
        layout: { padding: { top: fs * (d.werte ? 1.4 : 0.6), right: fs * (d.werte && liegend ? 3 : 1), bottom: fs * 0.5, left: fs * 0.5 } },
        plugins: {
          legend: { display: zeigeLegende, position: r ? 'right' : 'bottom', labels: { font: schrift, color: TEXT, boxWidth: fs * 1.2, boxHeight: fs * 0.9, padding: fs * 0.7 } },
          title: { display: !!d.titel, text: d.titel, color: TEXT, font: { family: schrift.family, size: Math.round(fs * 1.25), weight: '600' }, padding: { bottom: fs * 0.8 } },
          tooltip: { enabled: false }
        }
      },
      plugins: [weiss, werte]
    };
    if (!r) cfg.options.scales = { x: achse(liegend ? d.achseY : d.achseX, liegend), y: achse(liegend ? d.achseX : d.achseY, !liegend) };
    if (d.art === 'linien') cfg.options.scales.x.offset = true;   // Punkte nicht auf den Rand setzen (sonst stossen Zahl und Achse zusammen)
    return new Chart(canvas, cfg);
  }
  /* Fertiges PNG (1600 px breit) -> Promise<Blob> */
  function png(d) {
    return lade().then(function (Chart) {
      var c = document.createElement('canvas');
      var schriftDa = document.fonts && document.fonts.load ? document.fonts.load('16px Inter').catch(function () {}) : Promise.resolve();
      return Promise.resolve(schriftDa).then(function () {
        var ch = zeichne(Chart, c, d, 1600);
        return G.blobAusCanvas(c).then(function (b) { ch.destroy(); return b; }, function (e) { ch.destroy(); throw e; });
      });
    });
  }

  /* ---------- Daten aus einer Tabelle im Text ---------- */
  function ausTabelle(blockId) {
    var f = blockId ? LW.block(blockId) : null, t = f && f.block;
    if (!t || t.typ !== 'tabelle' || !Array.isArray(t.zeilen) || !t.zeilen.length) return null;
    var gitter = t.zeilen.map(function (z) { return z.map(function (c) { return c && !c.weg ? LW.textAus(c.html || '').replace(/\s+/g, ' ').trim() : ''; }); });
    return ausGitter(gitter, (t.kopfzeilen || 0) > 0 ? true : null);
  }
  /* Gitter aus Texten -> { kopf, kategorien, reihen }. Erste Spalte = Bezeichnungen. kopfSicher: true = erste Zeile sind Titel, false = sind Daten, null = selbst erkennen. */
  function ausGitter(gitter, kopfSicher) {
    gitter = gitter.filter(function (z) { return z.some(function (c) { return String(c).trim(); }); });
    if (!gitter.length) return null;
    var breite = Math.max.apply(null, gitter.map(function (z) { return z.length; }));
    if (breite < 2) { gitter = gitter.map(function (z) { return ['', z[0]]; }); breite = 2; }
    var erste = gitter[0], kopf = kopfSicher === true;
    if (kopfSicher == null) {
      var zahlen = erste.slice(1).map(zahl);
      kopf = zahlen.every(function (n) { return n === null || isNaN(n); });                       // Wörter in der ersten Zeile: Namen der Reihen
      // Jahreszahlen als Spaltentitel («Monat | 2025 | 2026»): links oben steht ein Wort, rechts nur ganze Zahlen von 1900 bis 2100
      if (!kopf && gitter.length > 1 && String(erste[0]).trim() && isNaN(zahl(erste[0])) && zahlen.every(function (n) { return n !== null && n >= 1900 && n <= 2100 && n % 1 === 0; })) kopf = true;
    }
    if (kopf && gitter.length < 2) kopf = false;
    var zeilen = (kopf ? gitter.slice(1) : gitter).slice(0, MAX_ZEILEN), nReihen = Math.min(MAX_REIHEN, breite - 1), reihen = [];
    for (var j = 0; j < nReihen; j++) {
      reihen.push({ name: kopf ? String(erste[j + 1] || '') : '', werte: zeilen.map(function (z) { var n = zahl(z[j + 1]); return n === null || isNaN(n) ? null : n; }) });
    }
    return { kopf: !!kopf, kategorien: zeilen.map(function (z) { return String(z[0] || ''); }), reihen: reihen, gekuerzt: (kopf ? gitter.length - 1 : gitter.length) > MAX_ZEILEN || breite - 1 > MAX_REIHEN };
  }

  /* ---------- Dialog ---------- */
  function beispiel() {
    return ordne({ art: 'saeulen', titel: '', kategorien: ['', '', ''], reihen: [{ name: '', werte: [null, null, null] }] });
  }
  function dialog(blockId, start) {
    if (!G.bearbeitenOk('Ein Diagramm')) return false;
    var ort = G.merkeOrt(), vorhanden = blockId ? G.finde(blockId) : null;
    if (blockId && (!vorhanden || !vorhanden.block.diagramm)) { ui.toast('Dieses Diagramm gibt es nicht mehr.', 'hinweis'); return false; }
    var neu = !vorhanden, hinweisStart = '';
    var d;
    if (vorhanden) d = ordne(vorhanden.block.diagramm);
    else if (start) d = ordne(start);
    else {
      var t = ort.inTabelle ? ausTabelle(ort.inTabelle.blockId) : null;
      d = t ? ordne({ art: 'saeulen', kategorien: t.kategorien, reihen: t.reihen }) : beispiel();
      if (t) hinweisStart = 'Die Zahlen stammen aus der Tabelle, in der die Schreibmarke steht.' + (t.gekuerzt ? ' Übernommen sind höchstens ' + MAX_ZEILEN + ' Zeilen und ' + MAX_REIHEN + ' Zahlenspalten.' : '');
    }
    var rahmen = vorhanden ? vorhanden.rahmen : G.zielRahmen(ort);
    var breiteStart = vorhanden ? +vorhanden.block.b || 120 : G.passeBreite(rahmen, 140, V);
    var altVonHand = vorhanden && !G.altIstAuto(vorhanden.block, vorhanden.block.diagramm) ? vorhanden.block.alt : null;

    var fArt = el('select', { class: 'lw-auswahl', 'aria-label': 'Art des Diagramms', 'data-feld': 'art' }, ARTEN.map(function (a) { return el('option', { value: a.id, text: a.name }); }));
    fArt.value = d.art;
    var fTitel = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '160', value: d.titel, 'aria-label': 'Titel des Diagramms', 'data-feld': 'titel' });
    var fLegende = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'legende' }); fLegende.checked = d.legende;
    var fWerte = el('input', { type: 'checkbox', class: 'lw-schalter', 'data-feld': 'werte' }); fWerte.checked = d.werte;
    var fAchseX = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '80', value: d.achseX, 'aria-label': 'Beschriftung unten', 'data-feld': 'achse-x' });
    var fAchseY = el('input', { class: 'lw-eingabe', type: 'text', maxlength: '80', value: d.achseY, 'aria-label': 'Beschriftung links', 'data-feld': 'achse-y' });
    var fBreite = el('input', { class: 'lw-eingabe lw-eingabe--zahl', type: 'number', min: '30', max: String(Math.floor(rahmen ? rahmen.b : 300)), step: '5', value: String(Math.round(breiteStart)), 'aria-label': 'Breite in Millimetern', 'data-feld': 'breite' });
    var fAlt = el('textarea', { class: 'lw-eingabe', rows: '2', maxlength: '400', 'aria-label': 'Alternativtext', 'data-feld': 'alt' });
    var altFolgt = !altVonHand;
    fAlt.addEventListener('input', function () { altFolgt = !fAlt.value.trim(); });
    var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });
    var gitter = el('table', { class: 'lw-dg-gitter', 'data-feld': 'daten' });
    var leinwand = el('canvas', { class: 'lw-dg-vorschau', role: 'img', 'aria-label': 'Vorschau des Diagramms' });
    var vorschauText = el('p', { class: 'lw-text-leise lw-dg-vorschau-text', 'aria-live': 'polite' });
    var achsenBox = el('div', { class: 'lw-gf-paar' }, [G.zeile('Beschriftung unten', fAchseX), G.zeile('Beschriftung links', fAchseY)]);
    var chart = null, zu = false, timer = null, ungueltig = 0;

    /* Gitter: Zustand steht in den Eingabefeldern; lies() macht daraus d */
    function zelle(wert, art, r, c) {
      var i = el('input', { class: 'lw-eingabe lw-dg-zelle', type: 'text', value: wert, 'data-z': String(r), 'data-s': String(c), inputmode: art === 'zahl' ? 'decimal' : null,
        'aria-label': art === 'reihe' ? 'Name der Zahlenreihe ' + c : art === 'kat' ? 'Bezeichnung Zeile ' + r : 'Zahl Zeile ' + r + ', Reihe ' + c });
      i.addEventListener('input', plane);
      return i;
    }
    function baueGitter() {
      gitter.textContent = '';
      var kopf = el('tr', {}, [el('th', { text: 'Bezeichnung', scope: 'col' })].concat(d.reihen.map(function (r, j) { return el('th', { scope: 'col' }, zelle(r.name, 'reihe', 0, j + 1)); })));
      gitter.appendChild(el('thead', {}, kopf));
      gitter.appendChild(el('tbody', {}, d.kategorien.map(function (k, i) {
        return el('tr', {}, [el('td', {}, zelle(k, 'kat', i + 1, 0))].concat(d.reihen.map(function (r, j) { return el('td', {}, zelle(r.rohtext && r.rohtext[i] != null ? r.rohtext[i] : zahlText(r.werte[i]), 'zahl', i + 1, j + 1)); })));
      })));
      kopf.querySelectorAll('input').forEach(function (i) { i.placeholder = 'Name der Reihe'; });
    }
    function lies() {
      ungueltig = 0;
      var kat = [], reihen = d.reihen.map(function () { return { name: '', werte: [], rohtext: [] }; });
      gitter.querySelectorAll('input').forEach(function (i) {
        var r = +i.getAttribute('data-z'), c = +i.getAttribute('data-s');
        i.removeAttribute('aria-invalid');
        if (r === 0) reihen[c - 1].name = i.value.trim();
        else if (c === 0) kat[r - 1] = i.value.trim();
        else {
          var n = zahl(i.value);
          if (n !== null && isNaN(n)) { ungueltig++; i.setAttribute('aria-invalid', 'true'); n = null; }
          reihen[c - 1].werte[r - 1] = n; reihen[c - 1].rohtext[r - 1] = i.value;
        }
      });
      d.kategorien = kat; d.reihen = reihen;
      d.art = fArt.value; d.titel = fTitel.value.trim(); d.legende = fLegende.checked; d.werte = fWerte.checked;
      d.achseX = fAchseX.value.trim(); d.achseY = fAchseY.value.trim();
    }
    /* Für Zeichnen und Speichern: leere Zeilen am Ende weg, feste Form */
    function sauber() {
      var s = ordne(d), n = s.kategorien.length;
      while (n > 0 && !s.kategorien[n - 1] && s.reihen.every(function (r) { return r.werte[n - 1] == null; })) n--;
      s.kategorien = s.kategorien.slice(0, n); s.reihen.forEach(function (r) { r.werte = r.werte.slice(0, n); });
      var m = s.reihen.length;
      while (m > 1 && !s.reihen[m - 1].name && s.reihen[m - 1].werte.every(function (x) { return x == null; })) m--;
      s.reihen = s.reihen.slice(0, m);
      return s;
    }
    function zeigeVorschau() {
      timer = null; if (zu) return;
      lies();
      achsenBox.hidden = rund(d.art);
      var s = sauber(), m = ungueltig ? 'In ' + (ungueltig === 1 ? 'einem Feld' : ungueltig + ' Feldern') + ' steht keine Zahl. Erlaubt sind Ziffern, Komma oder Punkt, zum Beispiel 12,5.' : mangel(s);
      if (altFolgt) fAlt.placeholder = altText(s);
      if (chart) { chart.destroy(); chart = null; }
      if (m) { leinwand.hidden = true; vorschauText.textContent = m; return; }
      vorschauText.textContent = rund(s.art) && s.reihen.length > 1 ? 'Ein ' + artDef(s.art).wort + ' zeigt nur die erste Zahlenspalte.' : '';
      leinwand.hidden = false;
      lade().then(function (Chart) { if (zu) return; if (chart) chart.destroy(); chart = zeichne(Chart, leinwand, s, 800); leinwand.style.width = '100%'; leinwand.style.height = 'auto'; }, function (e) { vorschauText.textContent = 'Die Vorschau geht nicht: ' + (e && e.message ? e.message : e); });
    }
    function plane() { clearTimeout(timer); timer = setTimeout(zeigeVorschau, 200); }
    function aendereGitter(fn) { lies(); fn(); baueGitter(); zeigeVorschau(); }
    /* Einfügen aus Excel oder einer anderen Tabelle (Tabulatoren und Zeilen) */
    gitter.addEventListener('paste', function (e) {
      var roh = e.clipboardData ? e.clipboardData.getData('text/plain') : '';
      if (!roh || (roh.indexOf('\t') < 0 && roh.replace(/\s+$/, '').indexOf('\n') < 0)) return;   // einzelner Wert: normales Einfügen
      e.preventDefault();
      var zellen = roh.replace(/\r/g, '').split('\n').map(function (z) { return z.split('\t'); });
      var t = ausGitter(zellen, null);
      if (!t) return;
      function nimm(x) { aendereGitter(function () { d.kategorien = x.kategorien; d.reihen = x.reihen; }); }
      nimm(t);
      var text = 'Eingefügt: ' + t.kategorien.length + ' Zeilen, ' + t.reihen.length + (t.reihen.length === 1 ? ' Zahlenspalte.' : ' Zahlenspalten.') + (t.gekuerzt ? ' Mehr hat nicht Platz.' : '');
      // Erste Zeile besteht aus Zahlen: Das Werkzeug kann nicht wissen, ob es Titel sind. Die Nutzerin entscheidet mit einem Knopf.
      if (!t.kopf && t.kategorien.length > 1) ui.toast(text, 'ok', { knoepfe: [{ text: 'Erste Zeile sind Titel', aktion: function () { if (!zu) nimm(ausGitter(zellen, true)); } }] });
      else ui.toast(text, 'ok');
    });
    [fArt, fLegende, fWerte].forEach(function (f) { f.addEventListener('change', zeigeVorschau); });
    [fTitel, fAchseX, fAchseY].forEach(function (f) { f.addEventListener('input', plane); });

    var gitterKnoepfe = el('div', { class: 'lw-gf-knoepfe' }, [
      ui.knopf('Zeile dazu', 'klein', function () { aendereGitter(function () { if (d.kategorien.length >= MAX_ZEILEN) { ui.toast('Mehr als ' + MAX_ZEILEN + ' Zeilen haben in einem Diagramm nicht Platz.', 'hinweis'); return; } d.kategorien.push(''); d.reihen.forEach(function (r) { r.werte.push(null); if (r.rohtext) r.rohtext.push(''); }); }); }, 'plus'),
      ui.knopf('Letzte Zeile weg', 'klein', function () { aendereGitter(function () { if (d.kategorien.length <= 1) return; d.kategorien.pop(); d.reihen.forEach(function (r) { r.werte.pop(); if (r.rohtext) r.rohtext.pop(); }); }); }),
      ui.knopf('Zahlenspalte dazu', 'klein', function () { aendereGitter(function () { if (d.reihen.length >= MAX_REIHEN) { ui.toast('Mehr als ' + MAX_REIHEN + ' Zahlenspalten haben in einem Diagramm nicht Platz.', 'hinweis'); return; } d.reihen.push({ name: '', werte: d.kategorien.map(function () { return null; }) }); }); }, 'plus'),
      ui.knopf('Letzte Spalte weg', 'klein', function () { aendereGitter(function () { if (d.reihen.length > 1) d.reihen.pop(); }); })
    ]);
    gitterKnoepfe.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('data-knopf', ['zeile-dazu', 'zeile-weg', 'spalte-dazu', 'spalte-weg'][i]); });
    if (altVonHand) fAlt.value = altVonHand;

    var inhalt = el('div', { class: 'lw-gf lw-dg' }, [
      el('div', { class: 'lw-gf-links lw-feldgruppe' }, [
        el('div', { class: 'lw-gf-paar' }, [G.zeile('Art', fArt), G.zeile('Titel (freiwillig)', fTitel)]),
        el('h3', { text: 'Zahlen' }),
        hinweisStart ? el('p', { class: 'lw-text-leise', text: hinweisStart }) : null,
        el('p', { class: 'lw-text-leise', text: 'Links steht, was gezählt wird, rechts die Zahl. Aus Excel kopierte Zellen kannst du hier einfügen.' }),
        el('div', { class: 'lw-dg-gitter-rahmen' }, gitter), gitterKnoepfe,
        el('label', { class: 'lw-schalter-zeile' }, [fWerte, 'Zahlen ins Diagramm schreiben']),
        el('label', { class: 'lw-schalter-zeile' }, [fLegende, 'Legende zeigen']),
        achsenBox,
        G.zeile('Breite auf der Seite in mm', fBreite, 'lw-gf-zeile--schmal'),
        G.zeile('Alternativtext für Vorleseprogramme (leer lassen: wird aus den Zahlen gebildet)', fAlt),
        fehler
      ]),
      el('div', { class: 'lw-gf-rechts' }, [el('h3', { text: 'Vorschau' }), el('div', { class: 'lw-dg-vorschau-rahmen lw-hell' }, [leinwand, vorschauText])])
    ]);
    function meldeFehler(t) { fehler.textContent = t; fehler.hidden = false; return false; }
    var knoepfe = [];
    if (!neu) knoepfe.push({ text: 'Diagramm löschen', art: 'ghost', id: 'loeschen', aktion: function () { G.loeschen('Diagramm löschen', blockId); return true; } });
    knoepfe.push({ text: 'Abbrechen', art: 'ghost', id: 'abbrechen' });
    var laeuft = false;
    knoepfe.push({ text: neu ? 'Einfügen' : 'Übernehmen', art: 'haupt', id: 'ok', aktion: function () {
      if (laeuft) return false;
      lies();
      if (ungueltig) return meldeFehler('In ' + (ungueltig === 1 ? 'einem Feld' : ungueltig + ' Feldern') + ' steht keine Zahl. Die Felder sind markiert.');
      var s = sauber(), m = mangel(s);
      if (m) return meldeFehler(m);
      var breite = parseFloat(fBreite.value);
      if (!(breite >= 30)) return meldeFehler('Die Breite muss mindestens 30 mm sein.');
      var alt = altText(s), hand = altFolgt ? null : fAlt.value;
      function setze(block, r) {
        block.b = G.passeBreite(r, breite, V); block.v = V;
        var daten = ordne(s);
        G.setzeAlt(block, daten, alt, hand);
        block.diagramm = daten;
      }
      laeuft = true;
      return png(s).then(function (blob) {
        return neu ? G.einfuegen('Diagramm einfügen', blob, 'diagramm.png', ort, setze) : G.ersetzen('Diagramm ändern', blockId, blob, 'diagramm.png', setze);
      }).then(function (id) {
        laeuft = false;
        var f = G.finde(id);
        if (f) E.zeige(f.seite.id, id);
        ui.toast(neu ? 'Diagramm eingefügt. Doppelklick darauf: Zahlen ändern.' : 'Diagramm geändert.', 'ok');
        return true;
      }, function (e) { laeuft = false; meldeFehler('Das Diagramm konnte nicht ' + (neu ? 'eingefügt' : 'geändert') + ' werden: ' + (e && e.message ? e.message : e)); return false; });
    } });
    baueGitter();
    var dlg = ui.dialog({ titel: neu ? 'Diagramm einfügen' : 'Diagramm bearbeiten', breite: 920, klasse: 'lw-dialog--diagramm', inhalt: inhalt, knoepfe: knoepfe, ohneEnter: true,
      beimSchliessen: function () { zu = true; clearTimeout(timer); if (chart) { chart.destroy(); chart = null; } } });
    zeigeVorschau();
    return dlg;
  }

  /* ---------- Befehle ---------- */
  G.art('diagramm', { name: 'Diagramm', befehl: 'diagramm.bearbeiten' });
  LW.befehl('diagramm.einfuegen', { titel: 'Diagramm aus Zahlen einfügen', funktion: 'W33', aktiv: G.aktiv, ausfuehren: function (arg) {
    var id = typeof arg === 'string' ? arg : E.festGewaehlt(), f = id ? G.finde(id) : null;
    if (f && f.block.diagramm) return dialog(id);                  // ein Diagramm ist gewählt: dieses bearbeiten
    return dialog(null, arg && typeof arg === 'object' ? arg : null);
  } });
  LW.befehl('diagramm.bearbeiten', { titel: 'Diagramm bearbeiten', versteckt: true, aktiv: G.aktiv, ausfuehren: function (arg) {
    var id = typeof arg === 'string' ? arg : E.festGewaehlt(), f = id ? G.finde(id) : null;
    if (!f || !f.block.diagramm) { ui.toast('Wähle zuerst ein Diagramm: Klicke darauf.', 'hinweis'); return false; }
    return dialog(id);
  } });

  LW.diagramme = {
    ARTEN: ARTEN, zahl: zahl, ordne: ordne, mangel: mangel, altText: altText, ausGitter: ausGitter, png: png, dialog: dialog,
    alle: function (doc) { return G.alle('diagramm', doc); },
    farben: function () { return FARBEN.slice(); },
    setzeFarben: function (liste) { if (Array.isArray(liste) && liste.length && liste.every(function (f) { return /^#[0-9a-fA-F]{6}$/.test(f); })) FARBEN = liste.slice(); }
  };
  LW.funktionEcht('W33', 'diagramm.einfuegen');
})();
