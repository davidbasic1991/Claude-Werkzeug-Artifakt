/* == 14-band.js: Menüband im Glas-Design: Reiterzeile, eine flache Werkzeugzeile mit runden Symbolknöpfen und Namensschild,
   Drehregler für die Schriftgrösse, Knopf «Mehr» für alles, was nicht in die Zeile passt. Alle 60 Funktionen bleiben. Besitzer: Paket Band == */
(function () {
  'use strict';
  var LW = window.LW, el = LW.ui.el, ui = LW.ui;

  /* ---------- Daten der 68 Funktionen ---------- */
  function lies(id) { var t = document.getElementById(id); try { return t ? JSON.parse(t.textContent) : []; } catch (e) { return []; } }
  LW.FUNKTIONEN = lies('lw-daten-funktionen');
  LW.DC_BEFEHLE = lies('lw-daten-dc-befehle');
  LW.funktion = function (nr) { return LW.FUNKTIONEN.filter(function (f) { return f.id === nr; })[0] || null; };
  LW.ETAPPEN = { 1: 'Kern', 2: 'Austausch', 3: 'Dossier', 4: 'Gestalten und Einfügen', 5: 'Vorführen', 6: 'Sprache und Überarbeiten' };
  var etappeVon = {};
  [[1, 'W7 W11 W15 W17 W18 W19 W20 W21 W38 P6 P27'], [2, 'W29 W31 W35 W36 W37 P26'], [3, 'W22 W23 W24 W25 W26 W27 W28 W30'],
   [4, 'W32 W33 W34 P1 P2 P3 P4 P5 P7 P8 P12 P13 P15'], [5, 'P14 P17 P18 P19 P20 P21 P22 P23 P24'], [6, 'W1 W2 W3 W4 W5 W6 W8 W9 W10 W12 W13 W14 W16']]
    .forEach(function (x) { x[1].split(' ').forEach(function (nr) { etappeVon[nr] = x[0]; }); });
  LW.etappe = function (nr) { var f = LW.funktion(nr); if (f && f.mergedInto) nr = f.mergedInto; return etappeVon[nr] || null; };
  /* Einstufung aus Etappe 0: was im Artefakt geht (Einschätzung, noch nicht getestet) */
  var einschr = {
    W1: 'nur Deutsch (Schweiz)', W2: 'nur Deutsch (Schweiz); einzelne Absätze lassen sich von der Prüfung ausnehmen', W5: 'im PDF nur mit Trennmustern', W9: 'nur Vorlesen, mit der Stimme des Geräts; Diktieren ist auf Wunsch nicht gebaut',
    W16: 'der Schutz im Werkzeug schützt vor Versehen; wirklich verschlüsselt ist nur die Projektdatei mit Kennwort; in Word nur schwach', W29: 'Felder im PDF ja, in Word einfacher', W32: 'im Export als Formen', W33: 'in Word als Bild',
    W34: 'im Export als Bild', W35: 'die Prüfung geht, ein barrierefreies PDF ist schwierig', W36: 'nicht jede Formatierung', W37: 'nicht jede Formatierung', P26: 'nicht jede Formatierung',
    W38: 'direktes Drucken ist im Browser gesperrt, der Weg geht über das PDF', P2: 'Import unvollständig', P3: 'Import unvollständig', P4: 'Import unvollständig',
    P14: 'bis 20 MB je Datei', P18: 'das zweite Fenster öffnest du selbst', P20: 'in PowerPoint noch nicht am Gerät geprüft', P21: 'in PowerPoint gehen nur Eingänge, Verschwinden und Ausblenden, der Rest wird Einblenden', P23: 'neben dem Chat ist das Mikrofon gesperrt, im eigenen Browser-Tab und in der App geht es'
  };
  var zusatz = { W3: 1, W6: 1, W10: 1 };
  /* Auf Wunsch des Besitzers nicht gebaut (Entscheid vom 26.11.2026). Der Knopf bleibt und sagt das ehrlich. */
  LW.weggelassen = { W13: 'Änderungen nachverfolgen ist auf Wunsch nicht gebaut. Zum Nachsehen, was sich geändert hat, gibt es «Vergleichen».' };
  LW.einstufung = function (nr) {
    if (zusatz[nr]) return 'Nur mit Zusatzdienst möglich («Frage an Claude»; der Text geht dabei an Claude).';
    if (einschr[nr]) return 'Mit Einschränkung möglich: ' + einschr[nr] + '.';
    return 'Im Werkzeug möglich.';
  };
  LW.nummern = function (nr) { // «W20 / P11»
    var zus = LW.FUNKTIONEN.filter(function (f) { return f.mergedInto === nr; }).map(function (f) { return f.id; });
    return [nr].concat(zus).join(' / ');
  };
  var STAND = { j: 'ja', t: 'teilweise', n: 'nicht gefunden', u: 'unklar' };
  LW.standChip = function (wert) { return el('span', { class: 'lw-chip lw-chip--' + (STAND[wert] ? wert : 'u'), text: STAND[wert] || 'unklar' }); };

  /* ---------- Auskunft für «noch gespielt» ---------- */
  LW.auskunft = function (nr) {
    var f = LW.funktion(nr); if (!f) return;
    var echt = !!LW.echt[nr], et = LW.etappe(nr);
    var zeilen = [nr].concat(LW.FUNKTIONEN.filter(function (x) { return x.mergedInto === nr; }).map(function (x) { return x.id; })).map(function (id) {
      var x = LW.funktion(id);
      return el('tr', {}, [el('td', { class: 'lw-spalte-id', text: id }), el('td', { text: x.name }),
        el('td', {}, LW.standChip(x.designcraft)), el('td', {}, LW.standChip(x.wordcraft)), el('td', {}, LW.standChip(x.deckcraft))]);
    });
    /* A2: sichtbare Wörter laut Wörterliste («verfügbar» / «noch nicht verfügbar», ohne «Etappe» und «Artefakt») */
    var inhalt = el('div', {}, [
      el('p', {}, [el('span', { class: 'lw-marke-stand lw-marke-stand--' + (echt ? 'echt' : 'gespielt'), text: echt ? 'verfügbar' : 'noch nicht verfügbar' }),
        ' ', echt ? 'Diese Funktion arbeitet mit deinem Inhalt.' : (LW.weggelassen[nr] || 'Diese Funktion ist hier noch nicht verfügbar. Der Knopf zeigt darum nur diese Auskunft.')]),
      el('p', { text: LW.weggelassen[nr] && !echt ? 'Nicht geplant.' : (et ? 'Geplant im Bereich «' + LW.ETAPPEN[et] + '». ' : '') + LW.einstufung(nr) }),
      el('h3', { text: 'Vergleich der drei Programme' }),
      el('table', { class: 'lw-tabelle-ui' }, [
        el('thead', {}, el('tr', {}, ['Nr.', 'Funktion', 'DesignCraft', 'WordCraft', 'DeckCraft'].map(function (t) { return el('th', { text: t }); }))),
        el('tbody', {}, zeilen)]),
      el('p', { class: 'lw-text-leise', text: 'Stand der Programme: aus Befehlsliste und Code-Lesen, nicht getestet.' })
    ]);
    ui.dialog({ titel: LW.nummern(nr) + ' · ' + f.name, breite: 640, inhalt: inhalt,
      knoepfe: [{ text: 'Alle Funktionen ansehen', art: 'ghost', aktion: function () { LW.zeigeAnsicht('funktionen'); } }, { text: 'Schliessen', art: 'haupt' }] });
  };
  LW.funktionAusfuehren = function (nr) {
    if (LW.echt[nr]) return LW.fuehreAus(LW.echt[nr]);
    LW.auskunft(nr); return false;
  };

  /* ---------- Aufbau des Bands ----------
     Ein Teil ist: F(Funktion) · B(Befehl) · '|' (Trennstrich, schliesst die Gruppe) · G(Gruppe) · ein Sonderfeld
     ({ vorlagenFeld }, { schriftFeld }, { dreh }). LW.BAND[n].teile bleibt eine flache Liste (das Befehlsfeld liest sie).
     Felder eines Teils: kurz (Name), name (längerer Name für Vorlesehilfen), sym (Symbol), tipp (Namensschild, sonst der Name), menu (Einträge) oder oeffne(anker)
     (eigenes Menü), text (Knopf zeigt Symbol und Wort), rang (was bei schmalem Fenster zuerst in «Mehr» wandert: hohe Zahl zuerst). */
  function F(nr, kurz, sym, menu, mehr) { return zu({ f: nr, kurz: kurz, sym: sym, menu: menu }, mehr); }
  function B(befehl, kurz, sym, mehr) { return zu({ b: befehl, kurz: kurz, sym: sym }, mehr); }
  function G(name, klasse, innen, sichtbar) { return { gruppe: name, klasse: klasse, innen: !!innen, sichtbar: !!sichtbar }; }   // sichtbar: Gruppenname steht klein vor den Knöpfen
  /* Knopf für einen Reiter des Fensters «Material» (Befehl material.zeigen mit dem Reiter) */
  function M(reiter, kurz, sym, wort) { return { b: 'material.zeigen', kurz: kurz, sym: sym, material: reiter, name: kurz + ' (Material)', tipp: kurz, wort: !!wort }; }
  function zu(t, mehr) { if (mehr) Object.keys(mehr).forEach(function (k) { t[k] = mehr[k]; }); return t; }
  function zielName() { var id = LW.zielVorlage ? LW.zielVorlage() : null, d = LW.zustand.doc; return id && d && d.vorlagen[id] ? d.vorlagen[id].name : null; }
  /* Wert der Formatvorlage des aktuellen Absatzes. Steht die Schreibmarke noch nirgends, zeigt das Band die Werte von «Standard» (ändern geht erst im Text). */
  function zielWert(feld) {
    var d = LW.zustand.doc; if (!d) return null;
    var dw = LW.direkt ? LW.direkt.wert(feld) : null; if (dw != null) return dw;   // direkt formatierter Text: sein Wert, sonst der der Formatvorlage
    var id = LW.zielVorlage ? LW.zielVorlage() : null, v = (id && d.vorlagen[id]) || d.vorlagen.standard;
    return v ? v[feld] : null;
  }
  function komma(z) { return String(z).replace('.', ','); }
  /* Direktes Formatieren (Modul direktformat): Mit markiertem Text gilt der Knopf für den Text, mit blosser Schreibmarke für die Formatvorlage (wie bisher). */
  function befehlFuer(feld) { return LW.direkt ? LW.direkt.befehl(feld) : 'vorlage.' + feld; }
  function zielText(feld) { return LW.direkt ? LW.direkt.ziel(feld) : null; }
  /* Menü, das die Formatvorlage ändert: sagt oben, wen es trifft, und zeigt den heutigen Wert als gewählt. */
  /* Tastatur: Wer einen Knopf oder Regler im Band mit der Tastatur bedient, bleibt dort. Der Editor holt den Fokus nach einer
     Änderung in den Text zurück; sonst landete die nächste Taste (Pfeil, Enter) im Dokument. Mit der Maus ändert sich nichts. */
  function mitFokus(fn) {
    var vor = document.activeElement, band = document.getElementById('lw-band');
    var merk = vor && band && band.contains(vor) && vor.matches(':focus-visible') ? vor : null;
    var erg = fn();
    if (merk) {
      var zurueck = function () {
        var a = document.activeElement;
        if (a === merk || !document.body.contains(merk) || merk.hidden) return;
        if (!a || a === document.body || (a.classList && a.classList.contains('lw-rahmen'))) merk.focus({ preventScroll: true });
      };
      zurueck(); requestAnimationFrame(zurueck); setTimeout(zurueck, 120);
    }
    return erg;
  }
  /* Solange das Menü eines Knopfs offen ist, trägt der Knopf aria-expanded="true" (dann schweigt auch sein Namensschild). */
  function menuAn(anker, x, y, eintraege) {
    eintraege = eintraege.map(function (e) {
      if (!e || e === 'trenner' || !e.aktion) return e;
      var k = {}; Object.keys(e).forEach(function (n) { k[n] = e[n]; });
      k.aktion = function () { return mitFokus(e.aktion); };
      return k;
    });
    var m = ui.menu(x, y, eintraege);
    if (!m || !m.parentNode) return m;
    var lage = m.parentNode;
    anker.setAttribute('aria-expanded', 'true'); anker.lwMenu = m;
    var mo = new MutationObserver(function () {
      if (lage.contains(m)) return;
      mo.disconnect();
      if (anker.lwMenu === m) { anker.lwMenu = null; anker.setAttribute('aria-expanded', 'false'); }
    });
    mo.observe(lage, { childList: true });
    return m;
  }
  function wahlMenu(anker, eintraege, kopf) {
    var r = anker.getBoundingClientRect();
    var m = menuAn(anker, r.left, r.bottom + 6, eintraege);
    if (!m) return null;
    m.classList.add('lw-band-menu');
    var knoepfe = m.querySelectorAll('.lw-menu-eintrag'), i = 0;
    eintraege.forEach(function (e) {
      if (!e || e === 'trenner') return;
      var b = knoepfe[i]; i += 1; if (!b) return;
      if (e.gewaehlt != null) { b.setAttribute('role', 'menuitemradio'); b.setAttribute('aria-checked', e.gewaehlt ? 'true' : 'false'); }
      if (e.farbe) b.insertBefore(el('i', { class: 'lw-band-farbfeld', 'aria-hidden': 'true', style: { backgroundColor: e.farbe } }), b.firstChild);
    });
    if (kopf) m.insertBefore(el('div', { class: 'lw-band-menu-kopf', text: kopf }), m.firstChild);
    return m;
  }
  function trifftAlle(feld) { var dz = zielText(feld || 'farbe'); if (dz) return 'Gilt für den ' + (dz === 'dieser Absatz' ? 'Absatz' : 'markierten Text'); var n = zielName(); return n ? 'Ändert alle Absätze mit der Formatvorlage «' + n + '»' : null; }
  var ZEILEN = [1, 1.15, 1.25, 1.4, 1.5, 2];
  function menuZeilen(anker) {
    var akt = +zielWert('zeilenhoehe') || 0, werte = ZEILEN.slice();
    if (akt && werte.indexOf(akt) < 0) { werte.push(akt); werte.sort(function (a, b) { return a - b; }); }
    var direkt = !!zielText('zeilenhoehe'), n = zielName();
    var eintraege = werte.map(function (w) {
      return { text: komma(w === Math.round(w) ? w.toFixed(1) : w), gewaehlt: w === akt, aktion: function () { LW.fuehreAus(direkt ? 'text.zeilenabstand' : 'vorlage.zeilenhoehe', w); } };
    });
    if (direkt) {   // Absatz direkt; wer die ganze Formatvorlage meint, wählt sie hier
      if (LW.direkt.wert('zeilenhoehe')) eintraege.push('trenner', { text: 'Zurück auf die Formatvorlage', aktion: function () { LW.fuehreAus('text.zeilenabstand', 'auto'); } });
      if (n) eintraege.push('trenner', { text: 'Für alle Absätze mit «' + n + '» …', aktion: function () {
        wahlMenu(anker, werte.map(function (w) { return { text: komma(w === Math.round(w) ? w.toFixed(1) : w), aktion: function () { LW.fuehreAus('vorlage.zeilenhoehe', w); } }; }), 'Ändert alle Absätze mit der Formatvorlage «' + n + '»'); } });
    }
    wahlMenu(anker, eintraege, direkt ? 'Gilt für den Absatz' : trifftAlle('zeilenhoehe'));
  }
  var farbWahl = null;
  function menuFarbe(anker) {
    var d = LW.zustand.doc, akt = String(zielWert('farbe') || '').toUpperCase(), nachFarbe = {}, folge = [];
    /* Angeboten werden nur Farben, die das Werkzeug kennt: die Farben des Designs (Rollen). Dazu wie im Dialog «Formatvorlagen» die freie Wahl. */
    (LW.FARBROLLEN || []).forEach(function (x) {
      var hex = LW.farbe(d, '@' + x[0], null); if (!hex) return;
      if (!nachFarbe[hex]) { nachFarbe[hex] = []; folge.push(hex); }
      nachFarbe[hex].push(x[1]);
    });
    var eintraege = folge.map(function (hex) {
      return { text: nachFarbe[hex].join(' / '), farbe: hex, gewaehlt: hex === akt, aktion: function () { LW.fuehreAus(befehlFuer('farbe'), hex); } };
    });
    if (akt && folge.indexOf(akt) < 0) eintraege.unshift({ text: 'Jetzige Farbe', farbe: akt, gewaehlt: true, aktion: function () {} });
    eintraege.push('trenner');
    eintraege.push({ text: 'Andere Farbe …', aktion: function () {
      if (!farbWahl) {
        farbWahl = el('input', { type: 'color', class: 'lw-nur-leser', tabindex: '-1', 'aria-label': 'Andere Schriftfarbe wählen' });
        farbWahl.addEventListener('change', function () { LW.fuehreAus(befehlFuer('farbe'), farbWahl.value); });
        document.getElementById('lw-band').appendChild(farbWahl);
      }
      farbWahl.value = /^#[0-9A-F]{6}$/.test(akt) ? akt : '#2C100E';
      try { if (farbWahl.showPicker) farbWahl.showPicker(); else farbWahl.click(); } catch (e) { farbWahl.click(); }
    } });
    if (zielText('farbe') && LW.direkt.wert('farbe')) eintraege.push({ text: 'Automatisch (Farbe der Formatvorlage)', aktion: function () { LW.fuehreAus('text.farbe', 'auto'); } });
    wahlMenu(anker, eintraege, trifftAlle('farbe'));
  }
  function menuAusrichtung(anker) {
    var akt = LW.aktuelleAusrichtung ? LW.aktuelleAusrichtung() : null;
    wahlMenu(anker, [['links', 'Linksbündig'], ['mitte', 'Zentriert'], ['rechts', 'Rechtsbündig']].map(function (x) {
      return { text: x[1], gewaehlt: x[0] === akt, aktion: function () { LW.fuehreAus('text.ausrichtung', x[0]); } };
    }));
  }
  var REITER = [
    { id: 'start', name: 'Start', teile: [
      G('Zwischenablage'),
      B('bearbeiten.einfuegen', 'Einfügen', 'klemmbrett', { name: 'Einfügen aus der Zwischenablage' }), B('bearbeiten.ausschneiden', 'Ausschneiden', 'schere', { rang: 32 }), B('bearbeiten.kopieren', 'Kopieren', 'kopie', { rang: 31 }),
      F('W18', 'Format übertragen', 'pinsel', null, { rang: 50 }),
      '|', G('Schrift', 'schrift'),
      { schriftFeld: true }, { dreh: true },
      G('Zeichenformat', 'format', true),
      B('text.fett', 'Fett', 'fett'), B('text.kursiv', 'Kursiv', 'kursiv'), B('text.unterstrichen', 'Unterstrichen', 'unterstrichen', { rang: 20 }),
      B('vorlage.farbe', 'Schriftfarbe', null, { farbe: true, oeffne: menuFarbe, vorlage: true }),
      F('W21', 'Textmarker', 'marker', function () {
        return LW.MARKERFARBEN.map(function (fb) { return { text: LW.MARKERNAMEN[fb], aktion: function () { LW.fuehreAus('text.marker', fb); } }; })
          .concat(['trenner', { text: 'Marker entfernen', aktion: function () { LW.fuehreAus('text.marker', 'keine'); } }]); }, { tipp: 'Hervorheben (Textmarker)' }),
      B('text.format-weg', 'Formatierung löschen', 'format-weg', { tipp: 'Direkte Formatierung entfernen (Schrift, Grösse, Farbe, Zeilenabstand)', rang: 40 }),
      '|', G('Absatz'),
      B('liste.punkt', 'Aufzählung', 'liste-punkt'), B('liste.nummer', 'Nummerierung', 'liste-nummer'),
      F('W19', 'Listen', 'einzug', function () { return [
        { text: 'Aufzählung', aktion: function () { LW.fuehreAus('liste.punkt'); } }, { text: 'Nummerierung', aktion: function () { LW.fuehreAus('liste.nummer'); } }, 'trenner',
        { text: 'Einrücken', kuerzel: 'Tab', aktion: function () { LW.fuehreAus('liste.einruecken'); } }, { text: 'Ausrücken', kuerzel: '⇧Tab', aktion: function () { LW.fuehreAus('liste.ausruecken'); } }]; },
        { tipp: 'Listen: einrücken und ausrücken', rang: 90 }),
      B('text.ausrichtung', 'Ausrichtung', 'aus-links', { oeffne: menuAusrichtung, ausrichtung: true, rang: 60 }),
      B('vorlage.zeilenhoehe', 'Zeilenabstand', 'zeilenabstand', { oeffne: menuZeilen, vorlage: true, rang: 70 }),
      B('tabelle.werkzeug', 'Tabelle', 'tabelle', { rang: 80 }),
      B('ansicht.absatzmarken', 'Absatzmarken', 'absatzmarke', { tipp: 'Absatzmarken ein- oder ausblenden (⌘8)', rang: 85 }),
      '|', G('Formatvorlagen'),
      { vorlagenFeld: true }, F('W17', 'Formatvorlagen', 'vorlagen', null, { text: true }),
      '|', F('W11', 'Suchen und Ersetzen', 'suche') ] },
    /* A5: «Neue Seite» (bei Präsentationen «Neue Folie») mit dem vorhandenen Befehl seite.neu. A11: «wort» = kurze sichtbare Beschriftung
       (höchstens 4 bis 6 je Reiter; bei wenig Platz fallen die Beschriftungen zuerst weg, siehe ordne). A10: «nur» = Werkzeug nur für diese
       Dokumentart; ist es für das offene Dokument gesperrt, wird es ausgeblendet statt grau gezeigt (siehe fremdeArt). */
    { id: 'einfuegen', name: 'Einfügen', teile: [
      B('seite.neu', 'Neue Seite', 'plus', { name: 'Neue Seite einfügen', seitenWort: true, wort: true }), '|',
      F('W20', 'Tabelle', 'tabelle', null, { wort: true }), B('tabelle.stil', 'Tabellenstil', 'tabelle-stil'), '|',
      F('P12', 'Bilder', 'bild', null, { wort: 'Bild', material: 'fotos' }), F('P7', 'Formen', 'formen', null, { wort: 'Form', material: 'formen' }), F('W32', 'SmartArt', 'organigramm', null, { material: 'schaubilder' }),
      F('W33', 'Diagramme', 'diagramm-balken', null, { material: 'diagramme' }), F('W34', 'Formeln', 'formel'),
      F('P13', 'Symbole', 'stern', null, { material: 'icons' }), '|',
      F('W30', 'Bausteine', 'bausteine', null, { wort: true }), B('kasten.einfuegen', 'Baustein (Kasten)', 'kasten'), B('sonderzeichen.zeigen', 'Sonderzeichen', 'omega'),
      B('autotext.einfuegen', 'Textbaustein einfügen', 'textbaustein'), B('autotext.zeigen', 'Textbausteine verwalten', 'ordner'), B('vault.suche', 'Im Vault suchen', 'suche'), '|',
      F('P14', 'Video und Audio', 'video'), F('P15', 'Links', 'verbindung'), F('W27', 'Bildbeschriftung', 'beschriftung') ] },
    /* Runde 2 (Paket kern): Reiter «Material». Jeder Knopf: Darüberfahren (200 ms) zeigt die 10 häufig genutzten Dinge zum direkten
       Einfügen (LW.material.schwebe), Klick öffnet das Fenster «Material» auf dem passenden Reiter (LW.material.zeige). */
    { id: 'material', name: 'Material', teile: [
      M('fotos', 'Fotos', 'bild', true), M('illustrationen', 'Illustrationen', 'pinsel'), M('icons', 'Icons', 'stern', true), M('piktogramme', 'Piktogramme', 'sprechblase', true),
      M('emojis', 'Emojis', 'mat-smiley'), M('figuren', 'Figuren', 'mat-figur'), '|',
      M('formen', 'Formen', 'formen', true), M('schaubilder', 'Schaubilder', 'organigramm'), M('diagramme', 'Diagramme', 'diagramm-balken'), '|',
      M('muster', 'Muster', 'raster'), M('farben', 'Farben', 'palette', true), '|',
      M('web', 'Im Web suchen', 'globus', true) ] },
    { id: 'gestaltung', name: 'Gestaltung', teile: [
      B('vorlagenpaket.zeigen', 'Vorlagen und Designsysteme', 'bibliothek', { wort: 'Vorlagen' }), '|',   /* Runde 3 (Paket editor) */
      F('P1', 'Folienformat', 'folie', null, { nur: 'praesentation' }), F('P2', 'Folienmaster', 'master', null, { nur: 'praesentation' }), F('P3', 'Folienlayouts', 'raster', null, { nur: 'praesentation', wort: true }),
      F('P4', 'Designs', 'palette', null, { wort: true }), F('P5', 'Foliennummern', 'folie-nummer', null, { nur: 'praesentation' }), F('P8', 'Ausrichten', 'ausrichten'), '|',
      B('seite.quer', 'Quer / Hoch', 'seite-quer', { nur: 'dokument' }), B('seitenvorlage.zeigen', 'Aus Vorlage', 'seite-plus', { nur: 'dokument', wort: true }), F('W22', 'Kopf- und Fusszeile', 'kopffuss', null, { nur: 'dokument', wort: true }), F('W5', 'Silbentrennung', 'trennung'), '|',
      F('P20', 'Übergänge', 'uebergang', null, { nur: 'praesentation', wort: true }), F('P21', 'Animationen', 'animation', null, { nur: 'praesentation' }) ] },
    { id: 'verweise', name: 'Verweise', teile: [ F('W23', 'Inhaltsverzeichnis', 'gliederung', null, { nur: 'dokument', wort: true }), F('W24', 'Navigation', 'kompass', null, { wort: true }),
      F('W25', 'Fussnoten', 'fussnote', null, { nur: 'dokument', wort: true }), F('W26', 'Verweise und Links', 'lesezeichen', null, { wort: true }) ] },
    { id: 'felder', name: 'Felder', teile: [ F('W29', 'Ausfüllfelder', 'feld', null, { wort: true }), F('W31', 'Seriendruck', 'brief', null, { wort: true }), F('W28', 'Lehr- und Lernendenfassung', 'abschluss', null, { wort: true }) ] },
    /* A6: W13 «Änderungen» ist auf Wunsch nicht gebaut und steht darum nicht mehr im Band (LW.weggelassen bleibt für das Verzeichnis «Funktionen»). */
    { id: 'pruefen', name: 'Prüfen', teile: [
      F('W7', 'Wörter zählen', 'zaehler'), F('W1', 'Rechtschreibung', 'abc-haken', null, { wort: true }), B('sprache.wellen', 'Wellenlinien', 'welle'), F('W2', 'Prüfsprache', 'globus'), F('W3', 'Grammatik', 'stift-linie'), F('W4', 'Autokorrektur', 'haken-doppelt'), F('W6', 'Thesaurus', 'buch-offen'), '|',
      B('stilsuche.zeigen', 'Stilsuche', 'auge'), B('pruefregeln.zeigen', 'Prüfregeln', 'klemmbrett-haken', { wort: true }), B('pruefregeln.zeit', 'Zeitbilanz', 'sanduhr'), B('pruefregeln.lernziele', 'Lernziele prüfen', 'ziel'), F('W8', 'Lesbarkeit', 'buch'), '|',
      F('W9', 'Vorlesen', 'lautsprecher'), F('W10', 'Übersetzen', 'pfeil-austausch'), '|', F('W12', 'Kommentare', 'sprechblase', null, { wort: true }), F('W14', 'Vergleichen', 'vergleich', null, { wort: true }), '|',
      F('W16', 'Schutz', 'schloss'), F('W35', 'Barrierefreiheit', 'zugang', null, { wort: true }) ] },
    { id: 'ansicht', name: 'Ansicht', teile: [
      F('P6', 'Seiten sortieren', 'sortieren'), B('lineal.zeigen', 'Lineal', 'lineal'), B('pdfwerkstatt.zeigen', 'PDF-Werkstatt', 'pdf', { wort: true }), '|',
      F('P17', 'Präsentation', 'abspielen', null, { nur: 'praesentation', wort: true }), F('P18', 'Referentenansicht', 'referent', null, { nur: 'praesentation', wort: true }), F('P19', 'Notizen (Folie oder Seite)', 'notizbuch', null, { wort: 'Notizen' }), '|',
      F('P22', 'Zeichnen', 'stift'), F('P23', 'Aufzeichnen', 'mikrofon') ] },
    /* A9: Reiter «Export» nur mit Ausgaben («Speichern als») und Eingängen («Übernehmen»). Die Dokumentbefehle dokument.klassenkopie,
       dokument.lernsituation und dokument.papierkorb stehen im Menü «Dokument» am Titel (Paket rahmen); «Sichern und Fassungen» bleibt zusätzlich hier.
       A12: Dieselben Befehle wie die Karten der Ansicht «Export» (17-panel.js). */
    { id: 'export', name: 'Export', teile: [
      G('Speichern als', null, false, true),
      F('W38', 'PDF', 'pdf', function () {
        /* Überall gleich (Band, Ansicht «Export», Befehlsfeld): Wer eine benannte Ausgabe wählt, bekommt sie sofort. */
        function e(text, id) { var a = LW.befehlAktiv(id); return { text: text, aktion: function () { LW.fuehreAus(id); }, gesperrt: a === true ? null : (typeof a === 'string' ? a : 'Das geht gerade nicht.') }; }
        var d = LW.zustand.doc, m = [e('Als PDF speichern', 'export.pdf')];
        if (!d || d.art === 'dokument') m.push(e('Als Broschüre speichern', 'export.broschuere'));   // A10: bei Präsentationen ausgeblendet statt gesperrt
        if (LW.befehle['export.pdf-formular']) m.push(e('Ausfüllbares PDF für Lernende speichern', 'export.pdf-formular'));
        m.push('trenner');
        m.push(LW.befehle['app.drucken'] && LW.befehlAktiv('app.drucken') === true ? e('Drucken', 'app.drucken')
          : { text: 'Drucken', aktion: function () {}, gesperrt: 'Direktes Drucken geht im Browser nicht. Speichere das PDF und drucke es von dort.' });
        return m; }, { name: 'Als PDF speichern', tipp: 'Als PDF oder Broschüre speichern', wort: true }),
      F('W37', 'Word', 'seite-runter', null, { name: 'Als Word-Datei speichern', tipp: 'Als Word-Datei speichern', wort: true }),
      F('P27', 'PowerPoint', 'folie-runter', null, { name: 'Als PowerPoint speichern', tipp: 'Als PowerPoint speichern', wort: true }),
      F('P24', 'Handzettel', 'drucker', null, { name: 'Handzettel als PDF speichern', tipp: 'Handzettel als PDF speichern', nur: 'praesentation', wort: true }),
      B('projekt.speichern', 'Projektdatei speichern', 'download'),
      '|', G('Übernehmen', null, false, true),
      F('W36', 'Word-Datei übernehmen', 'seite-hoch'), F('P26', 'PowerPoint übernehmen', 'folie-hoch'),
      B('import.html', 'HTML-Dossier übernehmen', 'globus'), B('projekt.laden', 'Projektdatei übernehmen', 'ordner'),
      '|', F('W15', 'Sichern und Fassungen', 'sichern') ] }
  ];
  LW.BAND = REITER;   // vollständig: das Befehlsfeld (18-befehlsfeld.js) liest alle Funktionen daraus
  /* M21 (David, 28.11.2026; OBERFLAECHE-SPEZIFIKATION.md): jede Sache an einem Ort.
     Reiter «Material» entfällt (die elf Arten stehen in der Werkzeugleiste, 58-werkzeugleiste.js), Reiter «Export» entfällt
     (Ausgaben stehen in der Ansicht «Export», Eingänge in der Bibliothek unter «Datei übernehmen», «Sichern und Fassungen» im Menü am
     Dokumenttitel). Im Reiter «Einfügen» entfallen Bilder, Formen, SmartArt, Diagramme, Symbole (stehen in der Werkzeugleiste).
     Nichts geht verloren: LW.BAND und alle Befehle bleiben, «Befehle suchen» findet sie. */
  var OHNE_REITER = { material: 1, 'export': 1 }, OHNE_EINFUEGEN = { P12: 1, P7: 1, W32: 1, W33: 1, P13: 1 };
  REITER.forEach(function (r) {
    if (OHNE_REITER[r.id]) r.verborgen = true;
    if (r.id === 'einfuegen') r.teile.forEach(function (t) { if (t && t.f && OHNE_EINFUEGEN[t.f]) t.verborgen = true; });
  });
  REITER = REITER.filter(function (r) { return !r.verborgen; }).map(function (r) {
    if (r.id !== 'einfuegen') return r;
    var teile = [];
    r.teile.forEach(function (t) {
      if (t && t.verborgen) return;
      if (t === '|' && (!teile.length || teile[teile.length - 1] === '|')) return;   // keine doppelten Trennstriche
      teile.push(t);
    });
    while (teile.length && teile[teile.length - 1] === '|') teile.pop();
    return { id: r.id, name: r.name, teile: teile };
  });
  /* ---------- Kontextreiter (wie in Word und PowerPoint) ----------
     Eigene Daten neben REITER (nicht in LW.BAND: Alle Befehle stehen im Befehlsfeld schon). «wennDa(stand)» sagt, ob der Reiter da ist.
     Ein Teil mit «wenn» steht nur in der Zeile, solange die Bedingung gilt. Es werden nur vorhandene Befehle eingeordnet. */
  /* Menüs der Kontextreiter: am Knopf, der jetzige Stand ist abgehakt. */
  function wahlEintrag(befehl, arg, text, gewaehlt) {
    var a = LW.befehlAktiv(befehl);
    return { text: text, gewaehlt: gewaehlt, gesperrt: a === true ? null : (typeof a === 'string' && a ? a : 'Das geht gerade nicht.'), aktion: function () { LW.fuehreAus(befehl, arg); } };
  }
  function menuFassung(anker) {
    var rs = LW.objekte ? LW.objekte.gewaehlteRahmen() : [];
    var staende = rs.map(function (r) { return r.fassung === 'lehr' || r.fassung === 'lern' ? r.fassung : 'alle'; });
    var stand = staende.length && staende.every(function (x) { return x === staende[0]; }) ? staende[0] : null;
    wahlMenu(anker, [['lehr', 'Nur für die Lehrperson'], ['lern', 'Nur für Lernende'], ['alle', 'Für beide Fassungen']].map(function (x) {
      return wahlEintrag('objekt.fassung-' + x[0], undefined, x[1], x[0] === stand);
    }), stand ? null : 'Die gewählten Objekte haben verschiedene Fassungen');
  }
  /* Die Tabelle unter der Schreibmarke -> { block, zeile } | null */
  function tabelleHier() {
    var a = LW.editor && LW.editor.auswahl(), id = a && a.inTabelle ? a.inTabelle.blockId : kontextStand.blockId, f = id ? LW.block(id) : null;
    return f && f.block.typ === 'tabelle' ? { block: f.block, zeile: a && a.inTabelle ? a.inTabelle.zeile : null } : null;
  }
  function kopfzeileAn() { var t = tabelleHier(); return !!t && t.block.kopfzeilen > 0; }
  function menuTabellenstil(anker) {
    var t = tabelleHier(); if (!t || !LW.tabellen) return;
    var jetzt = LW.tabellen.stilVon(t.block);
    wahlMenu(anker, LW.tabellen.stile.map(function (x) { return wahlEintrag('tabelle.stil', x.id, x.name, x.id === jetzt); }));
  }
  function menuAmpel(anker) {
    var t = tabelleHier(); if (!t || !LW.tabellen) return;
    var z = t.zeile != null && t.block.zeilen[t.zeile] ? t.block.zeilen[t.zeile][0] : null, jetzt = z ? z.ampel || 'keine' : null, farben = LW.tabellen.ampel;
    wahlMenu(anker, ['gr', 'ge', 'or', 'ro'].map(function (c) { return wahlEintrag('tabelle.ampel', c, farben[c].form + ' ' + farben[c].text, c === jetzt); })
      .concat(['trenner', wahlEintrag('tabelle.ampel', 'keine', 'Ohne Ampel', jetzt === 'keine')]));
  }
  /* Gesperrte Objekte: Diese Befehle weisen ab (13-objekte, 63-ausrichten). Ihre Knöpfe sind dann sichtbar gesperrt und nennen den Weg. */
  function auswahlGesperrt() { return !!LW.objekte && LW.objekte.gewaehlteRahmen().some(function (r) { return !!r.gesperrt; }); }
  function sperrGrund(t) {
    return t.sperrbar && auswahlGesperrt() ? 'Gesperrt, kann nicht ' + t.sperrbar + ' werden. Entsperren: Knopf «Entsperren», Rechtsklick oder ⌥⌘L.' : null;
  }
  function rahmenDabei() { return !!LW.objekte && LW.objekte.gewaehlteRahmen().some(function (r) { return r.typ === 'text' || r.typ === 'bild'; }); }
  var kontextStand = { id: null, art: null, blockId: null };   // art: 'frei' | 'block' (nur beim Bild)
  function bildFrei() { return kontextStand.art === 'frei'; }
  function bildImText() { return kontextStand.art === 'block'; }
  function formGewaehlt() { return !!LW.objekte && LW.objekte.gewaehlteRahmen().some(function (r) { return r.typ === 'form'; }); }
  var KONTEXT = [
    { id: 'k-objekt', name: 'Objekt', kontext: true, wennDa: function (s) { return s.id === 'k-objekt'; }, teile: [
      G('Anordnen'),
      B('objekt.vorn', 'Ganz nach vorn', 'k-ganz-vorn'), B('objekt.vor', 'Eine Ebene nach vorn', 'k-ebene-vor'),
      B('objekt.zurueck', 'Eine Ebene nach hinten', 'k-ebene-zurueck'), B('objekt.hinten', 'Ganz nach hinten', 'k-ganz-hinten'),
      B('ausrichten.zeigen', 'Ausrichten', 'ausrichten', { name: 'Ausrichten, verteilen, anordnen', tipp: 'Ausrichten, verteilen, anordnen', wort: true }),
      '|', G('Gruppe und Sperre'),
      B('objekt.gruppieren', 'Gruppieren', 'k-gruppieren'), B('objekt.gruppe-aufheben', 'Gruppierung aufheben', 'k-gruppe-auf'),
      B('objekt.sperren', 'Sperren', 'schloss'), B('objekt.entsperren', 'Entsperren', 'k-schloss-offen'),
      '|', G('Lage und Drehung'),
      B('objekt.lage', 'Lage und Grösse', 'k-lage', { wort: true, sperrbar: 'geändert' }), B('ausrichten.drehen90', 'Um 90° drehen', 'k-dreh-rechts', { sperrbar: 'gedreht' }),
      B('ausrichten.drehung-null', 'Drehung zurücksetzen', 'k-dreh-null', { sperrbar: 'gedreht' }),
      '|', G('Gestaltung'),
      B('form.eigenschaften', 'Form bearbeiten', 'formen', { tipp: 'Form bearbeiten (Text, Farben, Linie)', wort: true, wenn: formGewaehlt }),
      B('rahmen.gestalten', 'Rahmen gestalten', 'k-rahmen', { wort: true, wenn: rahmenDabei }),
      B('rahmen.stil-kopieren', 'Gestaltung kopieren', 'k-pipette', { wenn: rahmenDabei }), B('rahmen.stil-einfuegen', 'Gestaltung einfügen', 'pinsel', { wenn: rahmenDabei }),
      B('rahmen.stil-entfernen', 'Gestaltung entfernen', 'format-weg', { wenn: rahmenDabei }),
      B('objekt.link', 'Link oder Sprung', 'verbindung'),
      B('objekt.fassung-alle', 'Fassung', 'abschluss', { name: 'Fassung des Objekts', tipp: 'Fassung: Lehrperson, Lernende oder beide', oeffne: menuFassung }),
      '|', B('objekt.duplizieren', 'Duplizieren', 'kopie'), B('objekt.loeschen', 'Objekt löschen', 'k-papierkorb', { sperrbar: 'gelöscht' }) ] },
    { id: 'k-bild', name: 'Bild', kontext: true, wennDa: function (s) { return s.id === 'k-bild'; }, teile: [
      G('Bild'),
      B('bild.ersetzen', 'Ersetzen', 'k-ersetzen', { name: 'Bild ersetzen', tipp: 'Bild ersetzen', wort: true }),
      B('bild.zuschneiden', 'Zuschneiden', 'k-zuschneiden', { name: 'Bild mit der Maus zuschneiden', tipp: 'Zuschneiden mit der Maus', wort: true }),
      B('bild.zuschneiden-prozent', 'Zuschneiden mit Prozentwerten', 'k-prozent'),
      B('bild.drehen', 'Nach links drehen', 'k-dreh-links', { arg: { richtung: 'links' } }), B('bild.drehen', 'Nach rechts drehen', 'k-dreh-rechts', { arg: { richtung: 'rechts' } }),
      B('bild.verhaeltnis', 'Originalverhältnis', 'k-verhaeltnis', { name: 'Originalverhältnis wiederherstellen', tipp: 'Originalverhältnis wiederherstellen', wenn: bildFrei }),
      '|', G('Beschreiben'),
      B('bild.alttext', 'Alternativtext', 'k-alttext', { wort: true }),
      B('bild.beschriftung', 'Beschriftung', 'beschriftung', { name: 'Bildbeschriftung', tipp: 'Bildbeschriftung', wort: true, wenn: bildImText }),
      '|', G('Platzierung'),
      B('bild.loesen', 'Vom Text lösen', 'k-loesen', { name: 'Bild vom Text lösen (frei platzieren)', tipp: 'Bild vom Text lösen (frei platzieren)', wort: true, wenn: bildImText }),
      B('bild.einsetzen', 'In den Text setzen', 'k-in-text', { name: 'Bild in den Text setzen', wort: true, wenn: bildFrei }),
      '|', G('Anordnen'),
      B('objekt.vorn', 'Ganz nach vorn', 'k-ganz-vorn', { wenn: bildFrei }), B('objekt.hinten', 'Ganz nach hinten', 'k-ganz-hinten', { wenn: bildFrei }),
      B('ausrichten.zeigen', 'Ausrichten', 'ausrichten', { name: 'Ausrichten, verteilen, anordnen', tipp: 'Ausrichten, verteilen, anordnen', wenn: bildFrei }),
      B('objekt.lage', 'Lage und Grösse', 'k-lage', { wenn: bildFrei }), B('rahmen.gestalten', 'Rahmen gestalten', 'k-rahmen', { wenn: bildFrei }),
      B('objekt.link', 'Link oder Sprung', 'verbindung', { wenn: bildFrei }), B('objekt.duplizieren', 'Duplizieren', 'kopie', { wenn: bildFrei }),
      B('objekt.loeschen', 'Bild löschen', 'k-papierkorb', { wenn: bildFrei }),
      '|', B('bild.werkzeug', 'Alle Bildwerkzeuge', 'bild', { tipp: 'Bilder: einfügen, ersetzen, zuschneiden, drehen' }) ] },
    { id: 'k-tabelle', name: 'Tabelle', kontext: true, wennDa: function (s) { return s.id === 'k-tabelle'; }, teile: [
      G('Einfügen', null, false, true),
      B('tabelle.zeile-oben', 'Zeile darüber einfügen', 'k-zeile-oben'), B('tabelle.zeile-unten', 'Zeile darunter einfügen', 'k-zeile-unten'),
      B('tabelle.spalte-links', 'Spalte links einfügen', 'k-spalte-links'), B('tabelle.spalte-rechts', 'Spalte rechts einfügen', 'k-spalte-rechts'),
      '|', G('Löschen', null, false, true),
      B('tabelle.zeile-loeschen', 'Zeile löschen', 'k-zeile-weg'), B('tabelle.spalte-loeschen', 'Spalte löschen', 'k-spalte-weg'), B('tabelle.loeschen', 'Tabelle löschen', 'k-papierkorb'),
      '|', G('Aufbau'),
      B('tabelle.kopfzeile', 'Kopfzeile', 'k-kopfzeile', { name: 'Kopfzeile', tipp: 'Kopfzeile ein- oder ausschalten', wort: true, gedrueckt: kopfzeileAn }),
      B('tabelle.teilen', 'Tabelle teilen', 'k-teilen', { name: 'Zu lange Tabelle auf neue Seite teilen (Kopfzeile wird wiederholt)', tipp: 'Zu lange Tabelle auf neue Seite teilen (Kopfzeile wird wiederholt)' }),
      B('tabelle.breiten', 'Spaltenbreiten gleichmässig', 'k-breiten'),
      B('tabelle.sortieren-auf', 'Sortieren aufsteigend', 'k-sort-auf'), B('tabelle.sortieren-ab', 'Sortieren absteigend', 'k-sort-ab'),
      '|', G('Aussehen'),
      B('tabelle.stil', 'Tabellenstil', 'tabelle-stil', { wort: true, oeffne: menuTabellenstil }), B('tabelle.ampel', 'Ampel der Zeile', 'k-ampel', { wort: 'Ampel', oeffne: menuAmpel }) ] }
  ];
  /* Symbole nur für die Kontextreiter, selbst gezeichnet (24er-Kasten) */
  var KASTEN = '<rect x="3" y="4" width="18" height="16" rx="1.5"/>';
  var KSYMBOLE = {
    'ganz-vorn': '<rect x="8" y="8" width="12" height="12" rx="1.5" fill="currentColor"/><path d="M4 15V5a1 1 0 0 1 1-1h10"/>',
    'ganz-hinten': '<path d="M3 3h12v5H8v7H3z" fill="currentColor"/><rect x="8" y="8" width="13" height="13" rx="1.5"/>',
    'ebene-vor': '<rect x="3" y="9" width="12" height="12" rx="1.5"/><path d="M19 15V4"/><path d="m16 7 3-3 3 3"/>',
    'ebene-zurueck': '<rect x="3" y="3" width="12" height="12" rx="1.5"/><path d="M19 9v11"/><path d="m16 17 3 3 3-3"/>',
    'gruppieren': '<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/><rect x="7" y="7" width="6" height="6"/><rect x="11" y="11" width="6" height="6"/>',
    'gruppe-auf': '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M15 9h4V5"/><path d="M9 15H5v4"/>',
    'schloss-offen': '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.7-1.5"/>',
    'lage': '<path d="M12 3v18"/><path d="M3 12h18"/><path d="m9 6 3-3 3 3"/><path d="m9 18 3 3 3-3"/><path d="m6 9-3 3 3 3"/><path d="m18 9 3 3-3 3"/>',
    'dreh-rechts': '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    'dreh-links': '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    'dreh-null': '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><ellipse cx="12" cy="12" rx="2.5" ry="3.5"/>',
    'rahmen': '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/>',
    'pipette': '<path d="m14 6 4 4"/><path d="M17 3a2.8 2.8 0 0 1 4 4l-3 3-4-4z"/><path d="m15 9-9 9-3 3 3-3v-3l9-9"/>',
    'papierkorb': '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 14h10l1-14"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'ersetzen': '<path d="M4 9a8 8 0 0 1 14-3l2 2"/><path d="M20 3v5h-5"/><path d="M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M4 21v-5h5"/>',
    'zuschneiden': '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M2 6h14a2 2 0 0 1 2 2v14"/>',
    'prozent': '<path d="M5 1.5V17a2 2 0 0 0 2 2h15.5"/><path d="M1.5 5H17a2 2 0 0 1 2 2v15.5"/><path d="m15 9-6 6"/><circle cx="9.5" cy="9.5" r="1.4"/><circle cx="14.5" cy="14.5" r="1.4"/>',
    'verhaeltnis': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 12V9h3"/><path d="M17 12v3h-3"/>',
    'alttext': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h6"/>',
    'loesen': '<path d="M3 5h18"/><path d="M3 20h18"/><rect x="5" y="9" width="8" height="7" rx="1"/><path d="m15 14 5-5"/><path d="M16 9h4v4"/>',
    'in-text': '<path d="M3 5h18"/><path d="M3 20h18"/><rect x="3" y="9" width="8" height="7" rx="1"/><path d="M14 10h7"/><path d="M14 15h7"/>',
    'zeile-oben': '<rect x="3" y="13" width="18" height="8" rx="1.5"/><path d="M12 13v8"/><path d="M12 3v6"/><path d="M9 6h6"/>',
    'zeile-unten': '<rect x="3" y="3" width="18" height="8" rx="1.5"/><path d="M12 3v8"/><path d="M12 15v6"/><path d="M9 18h6"/>',
    'spalte-links': '<rect x="13" y="3" width="8" height="18" rx="1.5"/><path d="M13 12h8"/><path d="M6 9v6"/><path d="M3 12h6"/>',
    'spalte-rechts': '<rect x="3" y="3" width="8" height="18" rx="1.5"/><path d="M3 12h8"/><path d="M18 9v6"/><path d="M15 12h6"/>',
    'zeile-weg': '<rect x="3" y="3" width="18" height="7" rx="1.5"/><path d="m9 14 6 6"/><path d="m15 14-6 6"/>',
    'spalte-weg': '<rect x="3" y="3" width="7" height="18" rx="1.5"/><path d="m14 9 6 6"/><path d="m20 9-6 6"/>',
    'kopfzeile': KASTEN + '<path d="M3 9h18V5.5A1.5 1.5 0 0 0 19.5 4h-15A1.5 1.5 0 0 0 3 5.5z" fill="currentColor"/><path d="M12 9v11"/>',
    'teilen': '<rect x="4" y="3" width="16" height="7" rx="1.5"/><rect x="4" y="14" width="16" height="7" rx="1.5"/><path d="M4 6h16"/><path d="M4 17h16"/><path d="M2 12h3"/><path d="M10.5 12h3"/><path d="M19 12h3"/>',
    'breiten': KASTEN + '<path d="M9 4v16"/><path d="M15 4v16"/>',
    'sort-auf': '<path d="M6 20V4"/><path d="m3 7 3-3 3 3"/><path d="M12 7h3"/><path d="M12 12h6"/><path d="M12 17h9"/>',
    'sort-ab': '<path d="M6 4v16"/><path d="m3 17 3 3 3-3"/><path d="M12 7h9"/><path d="M12 12h6"/><path d="M12 17h3"/>',
    'ampel': '<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="17" r="1.8"/>'
  };
  if (LW.glas && LW.glas.symbol) Object.keys(KSYMBOLE).forEach(function (n) { LW.glas.symbol('k-' + n, KSYMBOLE[n], 24); });

  var ALLE_REITER = REITER.concat(KONTEXT);
  function reiterVon(id) { return ALLE_REITER.filter(function (r) { return r.id === id; })[0] || null; }
  function istDa(r) { return !r.kontext || r.wennDa(kontextStand); }
  function sichtbareReiter() { return ALLE_REITER.filter(istDa); }

  /* Was ist gewählt? -> { id, art, blockId } | null (null = jetzt nichts ändern). Liest nur, fasst weder Fokus noch Auswahl an. */
  function liesKontext() {
    var z = LW.zustand, nichts = { id: null, art: null, blockId: null };
    if (z.ansicht && z.ansicht !== 'editor') return null;   // Band ist dort nicht in Gebrauch
    if (!z.doc || z.doc.nurLesen || LW.gesperrt()) return nichts;
    var O = LW.objekte, E = LW.editor, B_ = LW.bilder;
    var rs = O ? O.gewaehlteRahmen() : [];
    if (rs.length) {
      /* Ein freies Bild mit Zusatzdaten (Symbol, Schaubild …) ändern die Bildbefehle nicht: Es gilt als Objekt. */
      if (rs.length === 1 && rs[0].typ === 'bild' && B_ && !B_.fremd(rs[0], false)) return { id: 'k-bild', art: 'frei', blockId: null };
      return { id: 'k-objekt', art: null, blockId: null };
    }
    if (!E) return nichts;
    var fest = E.festGewaehlt ? E.festGewaehlt() : null, f = fest ? LW.block(fest) : null;
    if (f && f.block.typ === 'bild' && B_ && !B_.fremd(f.block, true)) return { id: 'k-bild', art: 'block', blockId: fest };
    /* Ein Bildbefehl läuft noch (Dialog, Zuschneiden, Neuzeichnen): 60-bilder.js stellt die Auswahl danach wieder her. */
    if (kontextStand.id === 'k-bild' && B_ && B_.haelt && B_.haelt()) return null;
    var a = E.auswahl();
    if (a.inTabelle) return { id: 'k-tabelle', art: null, blockId: a.inTabelle.blockId };
    /* Liegt der Fokus im Band, in einem Menü oder Dialog und steht die Auswahl nirgends im Text, bleibt der Stand, solange es den Block noch gibt. */
    var fok = document.activeElement;
    if (!a.rahmenId && kontextStand.blockId && LW.block(kontextStand.blockId) && fok && fok.closest && fok.closest('#lw-band, #lw-menues, [role="dialog"]')) return null;
    return nichts;
  }
  /* Kontextreiter zeigen oder wegnehmen. Erscheinen wechselt nie den aktiven Reiter. Fällt der aktive weg, kommt der vorher gewählte zurück.
     -> true, wenn die Werkzeugzeile neu gezeichnet wurde. */
  function pruefeKontext() {
    var s = liesKontext(); if (!s) return false;
    var gleich = s.id === kontextStand.id, alt = kontextStand.id;
    var fok = document.activeElement, inhalt = document.getElementById('lw-band-inhalt');
    var wegTab = !gleich && alt ? document.getElementById('lw-band-reiter-' + alt) : null;
    var hatteFokus = !!fok && ((wegTab && fok === wegTab) || (alt === aktiv && inhalt && inhalt.contains(fok)));
    kontextStand = s;
    if (gleich) return false;
    var faellt = aktiv === alt;
    if (faellt) aktiv = zurueck;
    zeichneReiter();
    if (faellt) zeichneInhalt(true);
    if (hatteFokus) { var t = document.getElementById('lw-band-reiter-' + aktiv); if (t) t.focus({ preventScroll: true }); }   // nur wenn der Fokus auf etwas stand, das jetzt weg ist
    return faellt;
  }
  var aktiv = 'start', zurueck = 'start', knoepfe = [], mehrKnopf = null, imMehr = [], gezeigtArt = null;

  /* Der Stand «echt / noch gespielt» steht nicht mehr sichtbar im Band (nur noch in der Ansicht «Funktionen»).
     Er bleibt als verstecktes Merkmal am Knopf, für niemanden sicht- oder hörbar. */
  function marke(nr) {
    var echt = !!LW.echt[nr];
    return el('span', { class: 'lw-marke-stand lw-marke-stand--' + (echt ? 'echt' : 'gespielt'), hidden: true, text: echt ? 'echt' : 'noch gespielt', data: { stand: echt ? 'echt' : 'gespielt' } });
  }
  function befehlVon(t) { return t.f ? LW.echt[t.f] : t.b; }
  /* Nichts ins DOM schreiben, was schon so dasteht (jede Attributänderung stösst sonst eine Stilberechnung an). Gibt true zurück, wenn geschrieben wurde. */
  var tippGeaendert = false;   // data-tipp hat sich im laufenden Durchgang geändert: dann müssen die Namensschilder neu ausgerichtet werden
  function setzeAttr(e, n, v) { if (e.getAttribute(n) === v) return false; e.setAttribute(n, v); if (n === 'data-tipp') tippGeaendert = true; return true; }
  function entferneAttr(e, n) { if (!e.hasAttribute(n)) return false; e.removeAttribute(n); if (n === 'data-tipp') tippGeaendert = true; return true; }
  /* befehlAktiv je Durchgang nur einmal pro Befehl rechnen (aktualisiere setzt den Merker; sonst wird frisch gerechnet) */
  var aktivMerk = null;
  function aktivVon(id) {
    if (!aktivMerk) return LW.befehlAktiv(id);
    if (!Object.prototype.hasOwnProperty.call(aktivMerk, id)) aktivMerk[id] = LW.befehlAktiv(id);
    return aktivMerk[id];
  }
  function grundVon(t) {   // null = geht; sonst der Grund als Text
    var id = befehlVon(t);
    if (!id || !LW.befehle[id]) return null;
    var a = aktivVon(id);
    return a === true ? sperrGrund(t) : (typeof a === 'string' && a ? a : 'Das geht gerade nicht.');
  }
  /* A5: Wörter, die sich nach der Dokumentart richten («Neue Seite» / «Neue Folie»). */
  function seitenWort() { var d = LW.zustand.doc; return d && d.art === 'praesentation' ? 'Folie' : 'Seite'; }
  function kurzVon(t) { return t.seitenWort ? t.kurz.replace('Seite', seitenWort()) : t.kurz; }
  function nameVon(t) { return t.seitenWort ? (t.name || t.kurz).replace('Seite', seitenWort()) : (t.name || t.kurz); }
  function wortVon(t) { return typeof t.wort === 'string' ? t.wort : kurzVon(t); }
  /* A10: Werkzeug nur für eine Dokumentart (t.nur). Es fällt aus der Zeile, wenn ein anderes Dokument offen ist UND der Befehl dafür
     gesperrt ist (dieselbe Sperre, die ihn bisher grau machte). Geht ein solches Werkzeug auch im anderen Dokument (z. B. Übergänge), bleibt es. */
  function fremdeArt(t) {
    var d = LW.zustand.doc;
    if (!t.nur || !d || d.art === t.nur) return false;
    return !!grundVon(t);
  }
  function ausgeblendet(t) { return !!t && ((!!t.nur && fremdeArt(t)) || (!!t.wenn && !t.wenn())); }
  function artSig(r) { return r.teile.map(function (t) { return ausgeblendet(t) ? 1 : 0; }).join('') + '|' + seitenWort(); }
  function oeffneMenu(t, anker) {
    if (t.oeffne) { t.oeffne(anker); return; }
    var r = anker.getBoundingClientRect(); menuAn(anker, r.left, r.bottom + 6, t.menu());
  }
  /* Dieselbe echte Aktion, ob der Knopf in der Zeile steht oder im Menü «Mehr» (dann ist der Anker der Knopf «Mehr»). */
  function ausloesen(t, anker) {
    if (t.material && LW.material && LW.material.zeige && !(t.f && grundVon(t))) { LW.material.zeige(t.material); return; }
    if (t.f) {
      if (!LW.echt[t.f]) { LW.auskunft(t.f); return; }
      if (t.menu) { oeffneMenu(t, anker); return; }
      mitFokus(function () { return LW.fuehreAus(LW.echt[t.f]); }); return;
    }
    if (t.oeffne || t.menu) {
      var g = grundVon(t);
      if (g) { ui.toast(g, 'hinweis'); return; }
      oeffneMenu(t, anker); return;
    }
    var gesperrt = sperrGrund(t); if (gesperrt) { ui.toast(gesperrt, 'hinweis'); return; }
    mitFokus(function () { return LW.fuehreAus(t.b, t.arg); }); plane();
  }
  function bandKnopf(t) {
    var bild = t.farbe ? el('span', { class: 'lw-band-farbe', 'aria-hidden': 'true' }, [el('b', { text: 'A' }), el('i')]) : ui.sym(t.sym || (t.f ? 'funktionen' : 'marke'));
    var b = el('button', { type: 'button', class: 'lw-band-knopf' + (t.text ? ' lw-band-knopf--text' : t.wort ? ' lw-band-knopf--wort' : ''), 'aria-label': nameVon(t) },
      [bild, el('span', { class: t.text || t.wort ? 'lw-band-wort' : 'lw-nur-leser', text: t.wort ? wortVon(t) : kurzVon(t) })]);
    if (t.f) { b.setAttribute('data-funktion', t.f); b.appendChild(marke(t.f)); }
    else b.setAttribute('data-befehl', t.b);
    if (t.menu || t.oeffne) { b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false'); }
    b.addEventListener('mousedown', function (e) { e.preventDefault(); }); // Auswahl im Text behalten
    b.addEventListener('click', function () { ausloesen(t, b); });
    if (t.material) materialSchwebe(b, t);
    return b;
  }
  /* Runde 2: Schwebe-Auswahl am Knopf. Öffnet nur bei Maus (200 ms darüber) oder mit Pfeil nach unten, nie bei blossem Tastaturfokus,
     nie auf Geräten ohne Hover. Solange sie offen ist, trägt der Knopf aria-expanded="true" (das Namensschild schweigt, 05-glas.css). */
  var schwebeUhr = null;
  function ohneHover() { return !!(window.matchMedia && window.matchMedia('(hover: none)').matches); }
  function schwebeGeht(b, t) {
    return !!(LW.material && LW.material.schwebe) && !b.hidden && !(t.f && grundVon(t)) && !(ui.dialogOffen && ui.dialogOffen()) && !document.querySelector('#lw-menues > .lw-menu');
  }
  function materialSchwebe(b, t) {
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.addEventListener('mouseenter', function () {
      clearTimeout(schwebeUhr);
      if (ohneHover()) return;
      if (LW.material && LW.material.vorbereiten && schwebeGeht(b, t)) LW.material.vorbereiten(t.material);
      schwebeUhr = setTimeout(function () { if (b.matches(':hover') && schwebeGeht(b, t)) LW.material.schwebe(b, t.material); }, 200);
    });
    b.addEventListener('mouseleave', function () { clearTimeout(schwebeUhr); if (LW.material && LW.material.schwebeWeg) LW.material.schwebeWeg(b); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' || e.altKey || e.metaKey || e.ctrlKey || !schwebeGeht(b, t)) return;
      e.preventDefault(); LW.material.schwebe(b, t.material, { tastatur: true });
    });
  }
  function tippVon(t, grund) {
    var def = LW.befehle[befehlVon(t)], name = t.tipp || (t.seitenWort ? nameVon(t) : t.kurz);
    var dz = t.b === 'vorlage.farbe' ? zielText('farbe') : t.b === 'vorlage.zeilenhoehe' ? zielText('zeilenhoehe') : null;
    if (dz) name += ' · ' + dz;
    else if (t.vorlage && zielName()) name += ' · Formatvorlage «' + zielName() + '»';
    else if (def && def.kuerzel && !t.menu && !t.oeffne) name += ' (' + def.kuerzel + ')';
    return grund ? name + ' · ' + grund : name;
  }
  function vorlagenFeld() {
    var s = el('select', { class: 'lw-band-feld', 'aria-label': 'Formatvorlage des Absatzes', id: 'lw-band-vorlage' });
    s.addEventListener('change', function () { if (s.value) mitFokus(function () { return LW.fuehreAus('vorlage.setzen', s.value); }); });
    return el('span', { class: 'lw-band-huelle lw-band-huelle--vorlage', 'data-tipp': 'Formatvorlage des Absatzes' }, s);
  }
  function fuelleVorlagenFeld() {
    var s = document.getElementById('lw-band-vorlage'); if (!s) return;
    var akt = LW.aktuelleVorlage ? LW.aktuelleVorlage() : null, liste = LW.vorlagenListe ? LW.vorlagenListe() : [];
    var sig = liste.map(function (v) { return v.id + ':' + v.name; }).join('|');
    if (s.getAttribute('data-sig') !== sig) {
      s.textContent = '';
      s.appendChild(el('option', { value: '', text: 'Formatvorlage' }));
      liste.forEach(function (v) { s.appendChild(el('option', { value: v.id, text: v.name })); });
      s.setAttribute('data-sig', sig);
    }
    s.value = akt || '';
  }

  /* ---------- Schriftart der Formatvorlage ---------- */
  function schriftFeld() {
    var s = el('select', { class: 'lw-band-feld', 'aria-label': 'Schriftart der Formatvorlage', id: 'lw-band-schrift' });
    s.addEventListener('change', function () { if (mitFokus(function () { return LW.fuehreAus(befehlFuer('schrift'), s.value); }) === false) fuelleSchriftFeld(); });
    return el('span', { class: 'lw-band-huelle lw-band-huelle--schrift', 'data-tipp': 'Schriftart' }, s);
  }
  var SCHRIFT_TEXT = { 'Inter': 'Inter (Standard)', 'Century Gothic': 'Century Gothic (in Word)' };
  function fuelleSchriftFeld() {
    var s = document.getElementById('lw-band-schrift'); if (!s) return;
    var akt = zielWert('schrift') || 'Inter', liste = ((zielText('schrift') && LW.SCHRIFTEN_DIREKT) || LW.SCHRIFTEN || ['Inter']).slice();   // markierter Text: alle Schriften des Exports; Formatvorlage: wie bisher
    if (liste.indexOf(akt) < 0) liste.push(akt);   // z. B. aus einer übernommenen Datei: zeigen, was gilt
    var sig = liste.join('|');
    if (s.getAttribute('data-sig') !== sig) {
      s.textContent = '';
      liste.forEach(function (n) { s.appendChild(el('option', { value: n, text: SCHRIFT_TEXT[n] || n })); });
      s.setAttribute('data-sig', sig);
    }
    s.value = akt;
    var n = zielName(), dz = zielText('schrift');
    setzeAttr(s.parentNode, 'data-tipp', dz ? 'Schriftart · ' + dz : n ? 'Schriftart · Formatvorlage «' + n + '»' : 'Schriftart der Formatvorlage');
    setzeAttr(s, 'aria-label', dz ? 'Schriftart des markierten Textes' : n ? 'Schriftart der Formatvorlage «' + n + '»' : 'Schriftart der Formatvorlage');
    if ((dz || n) && aktivVon(befehlFuer('schrift')) === true) entferneAttr(s, 'aria-disabled'); else setzeAttr(s, 'aria-disabled', 'true');
  }

  /* ---------- Drehregler Schriftgrösse (Beschreibung 7.3; Rechnung wie in der Vorlage) ----------
     Bogen 270 Grad von -135 bis +135 Grad (0 Grad = oben), Kreis mit Radius 31 im 76er-Kasten. */
  var DREH = { MIN: 6, MAX: 72, START: -135, BOGEN: 270 }, drehEl = null, drehGezeigt = null;
  function punktAuf(w) { var r = (w - 90) * Math.PI / 180; return [38 + 31 * Math.cos(r), 38 + 31 * Math.sin(r)]; }
  function drehZeige(v) {
    if (!drehEl) return;
    drehGezeigt = v;
    var imBogen = Math.min(DREH.MAX, Math.max(DREH.MIN, v));
    var w = DREH.START + DREH.BOGEN * (imBogen - DREH.MIN) / (DREH.MAX - DREH.MIN);
    var p0 = punktAuf(DREH.START), p = punktAuf(w);
    var bogen = drehEl.querySelector('.lw-dreh-bogen');
    /* Am kleinsten Wert hat der Bogen keine Länge: Dann bleibt nur der Griffpunkt. */
    bogen.setAttribute('d', 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + 'A31 31 0 ' + (w - DREH.START > 180 ? 1 : 0) + ' 1 ' + p[0].toFixed(2) + ' ' + p[1].toFixed(2));
    ['.lw-dreh-knauf', '.lw-dreh-punkt'].forEach(function (k) { var c = drehEl.querySelector(k); c.setAttribute('cx', p[0].toFixed(2)); c.setAttribute('cy', p[1].toFixed(2)); });
    drehEl.querySelector('b').textContent = komma(v);
    drehEl.setAttribute('aria-valuenow', String(imBogen));
    var n = zielName(), dz = zielText('groesse');
    drehEl.setAttribute('aria-valuetext', komma(v) + ' Punkt' + (dz ? ', ' + dz : n ? ', Formatvorlage «' + n + '»' : ''));
  }
  function drehSetze(v, zusammen) {
    v = Math.round(Math.min(DREH.MAX, Math.max(DREH.MIN, v)));
    if (v === zielWert('groesse')) { drehZeige(v); return; }
    if (mitFokus(function () { return LW.fuehreAus(befehlFuer('groesse'), { wert: v, zusammen: !!zusammen }); }) === false) { drehZeige(+zielWert('groesse') || 11); return; }
    drehZeige(v);
  }
  function drehSchritt(d) {
    var jetzt = +zielWert('groesse') || drehGezeigt || 11;
    drehSetze(d > 0 ? Math.floor(jetzt) + 1 : Math.ceil(jetzt) - 1);   // von 10,5 geht es auf 11 oder 10
  }
  function drehregler() {
    var NS = 'http://www.w3.org/2000/svg';
    function s(tag, attrs) { var e = document.createElementNS(NS, tag); Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }
    var svg = s('svg', { viewBox: '0 0 76 76', 'aria-hidden': 'true' });
    svg.appendChild(s('circle', { class: 'lw-dreh-bahn', cx: 38, cy: 38, r: 31 }));
    svg.appendChild(s('path', { class: 'lw-dreh-bogen' }));
    svg.appendChild(s('circle', { class: 'lw-dreh-knauf', r: 7 }));
    svg.appendChild(s('circle', { class: 'lw-dreh-punkt', r: 3.5 }));
    drehEl = el('div', { class: 'lw-dreh', id: 'lw-band-dreh', role: 'slider', tabindex: '0', 'aria-label': 'Schriftgrösse der Formatvorlage',
      'aria-valuemin': String(DREH.MIN), 'aria-valuemax': String(DREH.MAX), 'aria-valuenow': '11', 'data-tipp': 'Schriftgrösse' }, [svg, el('b', { text: '11' })]);
    function ausMaus(e) {
      var r = drehEl.getBoundingClientRect();
      var w = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI;
      if (Math.abs(w) > 158) return;            // Lücke unten: nicht von 72 auf 6 springen
      w = Math.min(135, Math.max(-135, w));
      drehSetze(DREH.MIN + (w - DREH.START) / DREH.BOGEN * (DREH.MAX - DREH.MIN), gezogen);   // ein Zug mit der Maus ist EIN Schritt für «Rückgängig»
      gezogen = true;
    }
    var zieht = false, gezogen = false;
    drehEl.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      e.preventDefault();                        // Auswahl im Text behalten
      try { drehEl.setPointerCapture(e.pointerId); } catch (err) { /* egal */ }
      zieht = true; gezogen = false; drehEl.focus({ preventScroll: true }); ausMaus(e);
    });
    drehEl.addEventListener('pointermove', function (e) { if (zieht) ausMaus(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { drehEl.addEventListener(n, function () { zieht = false; }); });
    drehEl.addEventListener('wheel', function (e) { e.preventDefault(); if (e.deltaY) drehSchritt(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    drehEl.addEventListener('keydown', function (e) {
      var d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); drehSchritt(d); return; }
      if (e.key === 'Home') { e.preventDefault(); drehSetze(DREH.MIN); }
      if (e.key === 'End') { e.preventDefault(); drehSetze(DREH.MAX); }
      if (e.key === 'PageUp') { e.preventDefault(); drehSetze((+zielWert('groesse') || 11) + 4); }
      if (e.key === 'PageDown') { e.preventDefault(); drehSetze((+zielWert('groesse') || 11) - 4); }
    });
    function rund(zeichen, name, d) {
      var b = el('button', { type: 'button', class: 'lw-band-rund lw-band-rund--klein lw-w', 'aria-label': name, 'data-tipp': name, text: zeichen });
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () { drehSchritt(d); });
      return b;
    }
    return el('div', { class: 'lw-band-regler', role: 'group', 'aria-label': 'Schriftgrösse der Formatvorlage' }, [rund('−', 'Schrift kleiner', -1), drehEl, rund('+', 'Schrift grösser', 1)]);
  }
  function fuelleDreh() {
    if (!drehEl || !document.body.contains(drehEl)) return;
    var n = zielName(), dz = zielText('groesse'), g = +zielWert('groesse') || 11, geht = (!!n || !!dz) && aktivVon(befehlFuer('groesse')) === true;
    drehZeige(g);
    setzeAttr(drehEl, 'data-tipp', dz ? 'Schriftgrösse · ' + dz : n ? 'Schriftgrösse · Formatvorlage «' + n + '»' : 'Schriftgrösse der Formatvorlage');
    setzeAttr(drehEl, 'aria-label', dz ? 'Schriftgrösse des markierten Textes' : n ? 'Schriftgrösse der Formatvorlage «' + n + '»' : 'Schriftgrösse der Formatvorlage');
    var regler = drehEl.parentNode;
    Array.prototype.forEach.call(regler.children, function (k) { if (geht) entferneAttr(k, 'aria-disabled'); else setzeAttr(k, 'aria-disabled', 'true'); });
  }

  /* ---------- Zeile zeichnen ---------- */
  function zeichneInhalt(neuerReiter) {
    var ziel = document.getElementById('lw-band-inhalt'); if (!ziel) return;
    if (LW.material && LW.material.schwebeZu) LW.material.schwebeZu(false);   // ihr Knopf verschwindet gleich
    ziel.textContent = ''; knoepfe = []; drehEl = null; mehrKnopf = null; imMehr = [];
    var r = reiterVon(aktiv);
    var gruppe = null, innen = null, platz = 0;
    gezeigtArt = artSig(r);
    function lege(e) { (innen || gruppe || ziel).appendChild(e); }
    r.teile.forEach(function (t) {
      if (t === '|') { gruppe = null; innen = null; ziel.appendChild(el('i', { class: 'lw-strich', 'aria-hidden': 'true' })); return; }
      if (t.gruppe) {
        var g = el('div', { class: 'lw-band-gruppe' + (t.klasse ? ' lw-band-gruppe--' + t.klasse : ''), role: 'group', 'aria-label': t.gruppe });
        if (t.sichtbar) g.appendChild(el('span', { class: 'lw-band-gruppe-name', 'aria-hidden': 'true', text: t.gruppe }));
        if (t.innen && gruppe) { gruppe.appendChild(g); innen = g; } else { ziel.appendChild(g); gruppe = g; innen = null; }
        return;
      }
      if (t.vorlagenFeld) { lege(vorlagenFeld()); return; }
      if (t.schriftFeld) { lege(schriftFeld()); return; }
      if (t.dreh) { lege(drehregler()); return; }
      if (t.b && !LW.befehle[t.b]) return; // Modul fehlt (getrennter Bau): kein leerer Knopf
      if (ausgeblendet(t)) return;          // A10: Werkzeug der anderen Dokumentart; Kontextreiter: Bedingung des Teils
      var b = bandKnopf(t); platz += 1;
      /* beschriftete Hauptknöpfe wandern zuletzt in «Mehr» */
      knoepfe.push([b, t, t.rang != null ? t.rang : (r.id === 'start' ? null : t.wort ? platz - 1000 : platz)]); lege(b);
    });
    mehrKnopf = el('button', { type: 'button', class: 'lw-band-rund lw-band-mehr lw-w', 'aria-label': 'Mehr Werkzeuge', 'data-tipp': 'Mehr', 'aria-haspopup': 'menu', 'aria-expanded': 'false', hidden: true }, ui.sym('mehr'));
    mehrKnopf.addEventListener('mousedown', function (e) { e.preventDefault(); });
    mehrKnopf.addEventListener('click', function () {
      var rr = mehrKnopf.getBoundingClientRect();
      menuAn(mehrKnopf, rr.right - 256, rr.bottom + 6, imMehr.map(function (x) {
        var t = x[1], g = (t.f && (t.menu || !LW.echt[t.f])) ? null : grundVon(t);
        return { text: (t.wort ? nameVon(t) : kurzVon(t)) + (t.menu || t.oeffne ? ' …' : ''), gesperrt: g, aktion: function () { ausloesen(t, mehrKnopf); } };
      }));
    });
    ziel.appendChild(mehrKnopf);
    /* C9: Inhalt und Reiter verbunden (Name kommt vom Reiter) */
    ziel.setAttribute('aria-label', r.name);
    ziel.setAttribute('aria-labelledby', 'lw-band-reiter-' + r.id);
    ziel.setAttribute('data-reiter', r.id);
    if (neuerReiter && !LW.glas.ruhig()) { ziel.classList.remove('lw-herein'); void ziel.offsetWidth; ziel.classList.add('lw-herein'); }
    aktualisiere();
    ordne();
  }

  /* ---------- Was nicht in die Zeile passt, wandert in «Mehr» ----------
     Gemessen wird mit der Klasse lw-band--mess (alles linksbündig und in natürlicher Breite). Nichts fällt weg:
     Jeder versteckte Knopf steht mit derselben Aktion im Menü des Knopfs «Mehr» am Zeilenende. */
  function ordne() {
    var ziel = document.getElementById('lw-band-inhalt');
    if (!ziel || !mehrKnopf || !ziel.clientWidth) return;
    var striche = ziel.querySelectorAll('.lw-strich'), gruppen = ziel.querySelectorAll('.lw-band-gruppe');
    knoepfe.forEach(function (x) { x[0].hidden = false; });
    Array.prototype.forEach.call(striche, function (s) { s.hidden = false; });
    Array.prototype.forEach.call(gruppen, function (g) { g.hidden = false; });
    mehrKnopf.hidden = true; imMehr = [];
    ziel.classList.remove('lw-band--knapp');
    ziel.classList.add('lw-band--mess');
    function passt() {
      var kinder = ziel.children, letztes = null, i;
      for (i = kinder.length - 1; i >= 0; i--) if (!kinder[i].hidden) { letztes = kinder[i]; break; }
      if (!letztes) return true;
      var rz = ziel.getBoundingClientRect(), pad = parseFloat(getComputedStyle(ziel).paddingRight) || 0;
      return letztes.getBoundingClientRect().right <= rz.right - pad + .5;
    }
    function raeume() {   // leere Gruppen und überzählige Trennstriche ausblenden
      Array.prototype.forEach.call(gruppen, function (g) { g.hidden = !g.querySelector('.lw-band-knopf:not([hidden]), select, .lw-dreh'); });
      var kinder = Array.prototype.filter.call(ziel.children, function (k) { return k !== mehrKnopf; }), davor = false, offen = null;
      kinder.forEach(function (k) {
        if (k.classList.contains('lw-strich')) { k.hidden = true; if (davor) offen = k; return; }
        if (k.hidden) return;
        if (offen) { offen.hidden = false; offen = null; }
        davor = true;
      });
    }
    raeume();
    /* A11: Reicht der Platz nicht, fallen zuerst die Beschriftungen weg (nur Symbol, Name im Namensschild), erst dann wandert etwas in «Mehr». */
    if (!passt() && ziel.querySelector('.lw-band-knopf--wort, .lw-band-gruppe-name')) ziel.classList.add('lw-band--knapp');
    if (!passt()) {
      mehrKnopf.hidden = false;
      var folge = knoepfe.filter(function (x) { return x[2] != null; }).sort(function (a, b) { return b[2] - a[2]; });
      for (var i = 0; i < folge.length && !passt(); i++) { folge[i][0].hidden = true; imMehr.push(folge[i]); raeume(); }
      imMehr.sort(function (a, b) { return knoepfe.indexOf(a) - knoepfe.indexOf(b); });
    }
    ziel.classList.remove('lw-band--mess');
    richteTipps();
  }
  /* Namensschilder am Fensterrand: nicht abschneiden, sondern am Knopf links- oder rechtsbündig ausrichten. */
  var tippMass = null;
  function richteTipps() {
    var band = document.getElementById('lw-band'); if (!band || !band.offsetWidth) return;
    if (!tippMass) { try { tippMass = document.createElement('canvas').getContext('2d'); } catch (e) { tippMass = null; } }
    if (!tippMass) return;
    tippMass.font = '500 11.5px ' + (getComputedStyle(band).fontFamily || 'sans-serif');
    Array.prototype.forEach.call(band.querySelectorAll('[data-tipp]'), function (b) {
      if (b.hidden || !b.offsetWidth) return;
      var r = b.getBoundingClientRect(), halb = (tippMass.measureText(b.getAttribute('data-tipp')).width + 24) / 2, mitte = r.left + r.width / 2;
      b.classList.toggle('lw-band-tipp--ab-links', mitte - halb < 6);
      b.classList.toggle('lw-band-tipp--ab-rechts', mitte - halb >= 6 && mitte + halb > window.innerWidth - 6);
    });
  }
  var ordneGeplant = false;
  function planeOrdnen() { if (ordneGeplant) return; ordneGeplant = true; requestAnimationFrame(function () { ordneGeplant = false; ordne(); }); }

  /* Die Reiter werden einmal angelegt und danach nur umgeschaltet: So gleitet die Markierung, und die Schrift wird erst dunkel, wenn sie ankommt. */
  function zeichneReiter() {
    var ziel = document.getElementById('lw-band-reiter'); if (!ziel) return;
    ziel.classList.toggle('lw-mit-kontext', !!kontextStand.id);
    var da = ziel.querySelectorAll('[role="tab"]');
    if (da.length === ALLE_REITER.length) {
      Array.prototype.forEach.call(da, function (b) {
        var r = reiterVon(b.getAttribute('data-reiter')), an = r.id === aktiv;
        if (b.hidden !== !istDa(r)) b.hidden = !istDa(r);
        if (b.getAttribute('aria-selected') !== (an ? 'true' : 'false')) b.setAttribute('aria-selected', an ? 'true' : 'false');
        b.setAttribute('tabindex', an ? '0' : '-1');
      });
      return;
    }
    Array.prototype.slice.call(da).forEach(function (b) { b.remove(); });
    ALLE_REITER.forEach(function (r) {
      var b = el('button', { type: 'button', role: 'tab', id: 'lw-band-reiter-' + r.id, 'aria-selected': r.id === aktiv ? 'true' : 'false', 'aria-controls': 'lw-band-inhalt', data: { reiter: r.id }, text: r.name, tabindex: r.id === aktiv ? '0' : '-1' });
      if (r.kontext) { b.classList.add('lw-band-reiter-kontext'); b.setAttribute('aria-label', r.name + ' (Kontextreiter zur Auswahl)'); b.hidden = !istDa(r); b.addEventListener('mousedown', function (e) { e.preventDefault(); }); }   // Auswahl behalten
      b.addEventListener('click', function () { LW.bandReiter(r.id); setzeKlappe(false); });
      b.addEventListener('keydown', function (e) {
        var liste = sichtbareReiter(), i = liste.indexOf(r), n = liste.length;
        if (e.key === 'ArrowRight') { LW.bandReiter(liste[(i + 1) % n].id, true); }
        if (e.key === 'ArrowLeft') { LW.bandReiter(liste[(i - 1 + n) % n].id, true); }
        if (e.key === 'Home') { e.preventDefault(); LW.bandReiter(liste[0].id, true); }
        if (e.key === 'End') { e.preventDefault(); LW.bandReiter(liste[n - 1].id, true); }
      });
      ziel.appendChild(b);
    });
  }
  LW.bandReiter = function (id, fokus) {
    var r = reiterVon(id); if (!r || !istDa(r)) return;
    var neu = aktiv !== id;
    aktiv = id; if (!r.kontext) zurueck = id;
    zeichneReiter(); zeichneInhalt(neu);
    if (fokus) { var b = document.querySelector('#lw-band-reiter [data-reiter="' + id + '"]'); if (b) b.focus(); }
  };

  /* ---------- Werkzeugzeile ein- und ausklappen ---------- */
  function setzeKlappe(zu) {
    var band = document.getElementById('lw-band'), k = document.getElementById('lw-band-klappe');
    if (!band || !k) return;
    if (band.classList.contains('lw-band--zu') === !!zu) return;
    band.classList.toggle('lw-band--zu', !!zu);
    k.setAttribute('aria-expanded', zu ? 'false' : 'true');
    k.setAttribute('data-tipp', zu ? 'Werkzeugzeile ausklappen' : 'Werkzeugzeile einklappen');
    k.setAttribute('aria-label', zu ? 'Werkzeugzeile ausklappen' : 'Werkzeugzeile einklappen');
    if (!zu) planeOrdnen();
    /* Ohne Bewegung («Bewegung reduzieren») kommt kein Übergangsende: Die Randzonen der Seitenbereiche trotzdem nachführen. */
    requestAnimationFrame(function () { if (LW.glas.zonenLage) LW.glas.zonenLage(); });
  }
  LW.bandKlappe = function (zu) { var band = document.getElementById('lw-band'); if (zu == null) zu = band && !band.classList.contains('lw-band--zu'); setzeKlappe(zu); };

  function setzeTipp(b, text) { if (text) setzeAttr(b, 'data-tipp', text); else entferneAttr(b, 'data-tipp'); }
  function aktualisiere() {
    aktivMerk = {}; tippGeaendert = false;
    try { aktualisiere1(); } finally { aktivMerk = null; }
  }
  function aktualisiere1() {
    /* A10: Hat sich geändert, welche Werkzeuge zur Dokumentart passen (anderes Dokument geladen, Sperre aufgehoben), Zeile neu zeichnen. */
    var r0 = reiterVon(aktiv);
    var zi = document.getElementById('lw-band-inhalt');
    if (r0 && zi && gezeigtArt !== null && artSig(r0) !== gezeigtArt) {
      var drin = zi.contains(document.activeElement);
      zeichneInhalt(false);
      if (drin) { var rk = document.getElementById('lw-band-reiter-' + aktiv); if (rk) rk.focus({ preventScroll: true }); }   // der Knopf ist weg: Fokus auf den Reiter
      return;
    }
    knoepfe.forEach(function (x) {
      var b = x[0], t = x[1], id = befehlVon(t);
      if (t.f) {
        var m = b.querySelector('.lw-marke-stand'), echt = !!LW.echt[t.f];
        if (m && (m.getAttribute('data-stand') === 'echt') !== echt) m.replaceWith(marke(t.f));
      }
      var grund = (!id || !LW.befehle[id]) ? null : grundVon(t);
      if (grund) setzeAttr(b, 'aria-disabled', 'true'); else entferneAttr(b, 'aria-disabled');
      setzeTipp(b, t.text && !grund ? null : tippVon(t, grund));
      var def = id && LW.befehle[id], gedrueckt = t.gedrueckt || (def && def.gedrueckt);
      if (gedrueckt) setzeAttr(b, 'aria-pressed', gedrueckt() ? 'true' : 'false');
      if (t.farbe) {
        var f = zielWert('farbe'), strich = b.querySelector('.lw-band-farbe i');
        var fz = /^#[0-9a-fA-F]{3,8}$/.test(f || '') ? f : '#2C100E';
        if (strich && strich.getAttribute('data-farbe') !== fz) { strich.setAttribute('data-farbe', fz); strich.style.backgroundColor = fz; }
      }
      if (t.ausrichtung) {
        var aus = (LW.aktuelleAusrichtung && LW.aktuelleAusrichtung()) || 'links', u = b.querySelector('use');
        if (u && u.getAttribute('href') !== '#s-aus-' + aus) u.setAttribute('href', '#s-aus-' + aus);
      }
    });
    fuelleVorlagenFeld(); fuelleSchriftFeld(); fuelleDreh();
    var v = LW.verlaufStand(), ru = document.querySelector('[data-verlauf="rueck"]'), wi = document.querySelector('[data-verlauf="vor"]');
    if (ru) { if (v.rueck) entferneAttr(ru, 'aria-disabled'); else setzeAttr(ru, 'aria-disabled', 'true'); setzeAttr(ru, 'data-tipp', 'Rückgängig' + (v.letzter ? ': ' + v.letzter : '') + ' (⌘Z)'); }
    if (wi) { if (v.vor) entferneAttr(wi, 'aria-disabled'); else setzeAttr(wi, 'aria-disabled', 'true'); }
    if (tippGeaendert) richteTipps();   // misst jeden Knopf (Layout): nur nötig, wenn sich ein Namensschild geändert hat
  }
  var timer = null;
  function plane() { clearTimeout(timer); timer = setTimeout(function () { if (!pruefeKontext()) aktualisiere(); }, 60); }

  LW.befehl('bearbeiten.rueckgaengig', { titel: 'Rückgängig', kuerzel: '⌘Z', ausfuehren: function () { return LW.rueckgaengig(); } });
  LW.befehl('bearbeiten.wiederholen', { titel: 'Wiederholen', kuerzel: '⇧⌘Z', ausfuehren: function () { return LW.wiederholen(); } });

  LW.an('start', function () {
    var v = document.getElementById('lw-band-verlauf');
    if (v) {
      [['rueckgaengig', 'Rückgängig', 'rueck', '⌘Z', function () { LW.rueckgaengig(); }], ['wiederholen', 'Wiederholen', 'vor', '⇧⌘Z', function () { LW.wiederholen(); }]].forEach(function (x) {
        var b = el('button', { type: 'button', class: 'lw-band-rund lw-w', 'aria-label': x[1], 'data-tipp': x[1] + ' (' + x[3] + ')', 'data-verlauf': x[2], on: { click: x[4] } }, ui.sym(x[0]));
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        v.appendChild(b);
      });
    }
    var k = document.getElementById('lw-band-klappe');
    if (k) k.addEventListener('click', function () { LW.bandKlappe(); });
    zeichneReiter(); zeichneInhalt();
    var ziel = document.getElementById('lw-band-inhalt');
    if (ziel && window.ResizeObserver) new ResizeObserver(planeOrdnen).observe(ziel);
    addEventListener('resize', planeOrdnen);
  });
  ['auswahl', 'doc-geaendert', 'doc-geladen', 'funktion-echt', 'modus', 'befehl-neu', 'hilfe', 'schutz'].forEach(function (e) { LW.an(e, plane); });
  ['ansicht', 'modus'].forEach(function (e) { LW.an(e, planeOrdnen); });
  LW.an('ansicht', plane);
  LW.bandHilfen = {
    mitFokus: mitFokus, menuAn: menuAn, wahlMenu: wahlMenu, grundVon: grundVon,
    tippVon: tippVon, befehlVon: befehlVon, marke: marke, nameVon: nameVon,
    kurzVon: kurzVon, aktivVon: aktivVon, zielName: zielName, zielWert: zielWert,
    befehlFuer: befehlFuer, zielText: zielText, menuFarbe: menuFarbe, menuZeilen: menuZeilen,
    menuAusrichtung: menuAusrichtung, menuFassung: menuFassung, menuTabellenstil: menuTabellenstil,
    menuAmpel: menuAmpel, kopfzeileAn: kopfzeileAn, sperrGrund: sperrGrund,
    rahmenDabei: rahmenDabei, formGewaehlt: formGewaehlt, tabelleHier: tabelleHier,
    drehregler: drehregler, fuelleDreh: fuelleDreh, materialSchwebe: materialSchwebe
  };
})();
