/* == js/64b-piktogramme.js: Piktogramm-Satz «Dossier» (Dossier-Bau Hälfte A, Kürzel ic) ==
   Eigene Zeichnungen (viewBox 24, Linien- und kleine Flächenzeichnungen) für alle Motive aus KATALOG A4-04 und die zwölf Arbeitsauftrags-Symbole.
   Sie kommen als Kategorie «Dossier» in LW.vorrat.symbole (Namen «d-…») und erscheinen darum im Dialog «Symbol einfügen» (64-symbole.js).
   Teile mit Füllung tragen fill="__F__"; LW.vorrat.symbolSvg setzt dort die Symbolfarbe ein.
   Darstellungen (LW.piktogramme.DARSTELLUNGEN): a Kreis gefüllt (weisses Icon) · b Pille mit Icon und Wort · c Linienicon · quadrat · umriss · dunkel · eckig · hell.
   LW.piktogramme.baue(name, farbe, darstellung, wort) -> { svg, b, h } (eigenständiger SVG-Text, Farben aufgelöst; b und h in Einheiten, b/h = Seitenverhältnis).
   Das Bild im Dokument bleibt ein gewöhnliches Bild (PNG), die Daten stehen in bild.symbol = { name, farbe, rolle, darstellung, wort }. ES5. == */
(function () {
  'use strict';
  var LW = window.LW, V = LW.vorrat;
  var P = LW.piktogramme = {};
  var KAT = 'Dossier';
  var SAND = '#EFDCB8', HELLKREIS = '#E8DED6';

  /* [id, Wort, weitere Wörter, Zeichnung] */
  var IC = [
    /* die zwölf Arbeitsauftrags-Symbole */
    ['lesen', 'Lesen', 'buch offen lektüre text', '<path d="M3 5.5C5.5 4.5 9 4.5 12 6.5C15 4.5 18.5 4.5 21 5.5V18.5C18.5 17.5 15 17.5 12 19.5C9 17.5 5.5 17.5 3 18.5Z"/><path d="M12 6.5V19.5"/>'],
    ['schreiben', 'Schreiben', 'stift auftrag einstieg ergebnissicherung notieren', '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>'],
    ['einzel', 'Einzelarbeit', 'person eine allein einzel', '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>'],
    ['partner', 'Partnerarbeit', 'zwei personen tandem partner', '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19c0-3.2 2.4-5 5.5-5s5.5 1.8 5.5 5"/><path d="M13.5 14.2c.8-.2 1.6-.2 2.5-.2 3.1 0 5.5 1.8 5.5 5"/>'],
    ['gruppe', 'Gruppenarbeit', 'drei personen gruppe team', '<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M6.5 20c0-3.3 2.4-5.2 5.5-5.2s5.5 1.9 5.5 5.2"/><path d="M1.5 18c0-2.5 1.6-4 3.5-4M22.5 18c0-2.5-1.6-4-3.5-4"/>'],
    ['recherche', 'Recherche', 'computer internet suchen laptop', '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/><circle cx="11" cy="10" r="2.5"/><path d="M13 12l2.5 2.5"/>'],
    ['video', 'Video', 'film clip schauen', '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9l5 3-5 3z"/>'],
    ['zuhoeren', 'Zuhören', 'kopfhörer hören audio podcast', '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'],
    ['diskutieren', 'Diskutieren', 'gespräch sprechblasen austausch', '<path d="M3 4.5h11v8H8l-3 3v-3H3z"/><path d="M10 15.5h5l3.5 3v-3H21v-8h-4"/>'],
    ['zeit', 'Zeit', 'uhr zeitangabe minuten', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'],
    ['lerncheck', 'Lerncheck', 'fähnchen flagge selbsteinschätzung', '<path d="M5 21V4M5 4h12l-2.5 4 2.5 4H5"/>'],
    ['loesung', 'Lösung', 'haken richtig korrekt', '<path d="M4 12.5l5 5L20 6.5"/>'],
    /* Motive aus A4-01 bis A4-04 */
    ['kompass', 'Kompass', 'wegweiser orientierung', '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'],
    ['ziel', 'Zielscheibe', 'lernziel ziel treffer', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/>'],
    ['stern', 'Stern', 'vertiefung umriss favorit', '<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z"/>'],
    ['stern-voll', 'Stern gefüllt', 'vertiefung favorit', '<path fill="__F__" d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z"/>'],
    ['rettung', 'Rettungsring', 'hilfe unterstützung', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.5 3.5M18.4 5.6l-3.5 3.5M5.6 18.4l3.5-3.5M18.4 18.4l-3.5-3.5"/>'],
    ['hakenkreis', 'Haken im Kreis', 'fertig wenn erledigt station', '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'],
    ['doppel', 'Doppelpfeil', 'schneller fertig weiter vorwärts', '<path d="M5 6l6 6-6 6M12 6l6 6-6 6"/>'],
    ['blase', 'Sprechblase', 'kernfrage frage dialog', '<path d="M4 5h16v11H11l-4 4v-4H4z"/>'],
    ['sprechblase-rund', 'Sprechblase rund', 'denken sagen', '<path d="M12 4c4.8 0 8.5 2.9 8.5 6.6S16.8 17.2 12 17.2c-.8 0-1.6-.1-2.3-.3L5 20l1.2-3.7C4.6 15.1 3.5 13 3.5 10.6 3.5 6.9 7.2 4 12 4z"/>'],
    ['haus', 'Haus', 'praxis praxissituation zuhause', '<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>'],
    ['sanduhr', 'Sanduhr', 'zeit warten', '<path d="M7 3h10M7 21h10M8 3v4l4 5-4 5v4M16 3v4l-4 5 4 5v4"/>'],
    ['zurueck', 'Pfeil zurück', 'rückblick wiederholung', '<path d="M8 6l-4 4 4 4"/><path d="M4 10h9a5 5 0 010 10h-3"/>'],
    ['pfeil-rechts', 'Pfeil nach rechts', 'ausblick weiter heute', '<path d="M4 12h15M13 6l6 6-6 6"/>'],
    ['kette', 'Kettenglied', 'querverweis link verbindung', '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'],
    ['idee', 'Glühbirne', 'idee glühlampe einfall licht', '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'],
    ['buch', 'Buch geschlossen', 'wissen nachschlagen lehrmittel', '<path d="M6 3h12v18H6a2 2 0 01-2-2V5a2 2 0 012-2z"/><path d="M4 17h14M9 7h6"/>'],
    ['flagge', 'Flagge', 'fähnchen markierung ziel', '<path d="M5 21V4"/><path d="M5 4h13l-3 4.5 3 4.5H5"/>'],
    ['karte', 'Karte', 'start landkarte plan gefaltet', '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>'],
    ['stoppuhr', 'Stoppuhr', 'uhr zeit messen', '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5v3.5"/>'],
    ['flipchart', 'Flipchart', 'tafel staffelei plenum wandtafel', '<path d="M4 4h16v11H4z"/><path d="M12 15v6M8 21l4-6 4 6M12 2v2"/>'],
    ['ohr', 'Ohr', 'hören zuhören', '<path d="M6.5 11a5.5 5.5 0 0111 0c0 2.8-2.2 3.6-3 5.2-.7 1.4-.4 2.6-1.3 3.6a3 3 0 01-5.2-1.8"/><path d="M9.8 11.2a2.2 2.2 0 014.4 0c0 1.5-1.4 1.9-2.2 2.9"/>'],
    ['auge', 'Auge', 'sehen beobachten betrachten', '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
    ['hand', 'Hand', 'stopp handzeichen melden', '<path d="M8 12V5.5a1.5 1.5 0 013 0V11M11 10.5V4a1.5 1.5 0 013 0v7M14 6.5a1.5 1.5 0 013 0V14M17 10a1.5 1.5 0 013 0v4.5a7.5 7.5 0 01-7.5 7.5H12a6 6 0 01-4.7-2.3L4.5 16a1.6 1.6 0 012.4-2.1L8 15"/>'],
    ['herz', 'Herz', 'gefühl lieblings', '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>'],
    ['waage', 'Waage', 'abwägen recht gerechtigkeit vergleich', '<path d="M12 4v16M7 20h10M4 7h16"/><path d="M4 7l-2.5 7a2.5 2.5 0 005 0z"/><path d="M20 7l-2.5 7a2.5 2.5 0 005 0z"/>'],
    ['schloss', 'Schloss', 'sicherheit gesperrt abschliessen', '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'],
    ['schild-haken', 'Schild mit Haken', 'geprüft sicher bestätigt', '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
    ['dokument', 'Dokument', 'fall blatt datei text', '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'],
    ['gebaeude', 'Gebäude', 'betrieb firma haus hochhaus', '<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>'],
    ['tuer', 'Tür', 'eingang ausgang', '<path d="M6 21V3h12v18M4 21h16"/><circle cx="15" cy="12.5" r=".9" fill="__F__"/>'],
    ['tuer-offen', 'Tür offen', 'eintritt öffnen', '<path d="M5 21V4l9 2v15M14 6h4v15M3 21h18"/><circle cx="11" cy="13" r=".9" fill="__F__"/>'],
    ['treppe', 'Treppe', 'stufen schritte niveau', '<path d="M3 21h5v-5h5v-5h5V6h3"/>'],
    ['warndreieck', 'Warndreieck', 'achtung warnung vorsicht', '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><circle cx="12" cy="18" r=".9" fill="__F__"/>'],
    ['kreislauf', 'Kreislauf', 'kreispfeile wiederholung zyklus', '<path d="M20 12a8 8 0 00-14-5.3M4 12a8 8 0 0014 5.3"/><path d="M6 3v4h4M18 21v-4h-4"/>'],
    ['blitz', 'Blitz', 'energie schnell', '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'],
    ['sonne', 'Sonne', 'wetter licht energie', '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'],
    ['smiley', 'Smiley', 'gesicht freude hilfe lächeln', '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 008 0"/><circle cx="9" cy="9.5" r=".9" fill="__F__"/><circle cx="15" cy="9.5" r=".9" fill="__F__"/>'],
    ['karteikarten', 'Karteikarten', 'karten lernkarten', '<rect x="3" y="9" width="14" height="10" rx="1.5"/><path d="M7 9V6h14v9h-4M3 13h14"/>'],
    ['schichten', 'Schichten', 'layers ebenen aufbau', '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/>'],
    ['klemmbrett', 'Klemmbrett', 'checkliste protokoll', '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 11h6M9 15h6"/>'],
    ['spielfigur', 'Spielfigur', 'rolle figur pöppel', '<circle cx="12" cy="6.5" r="3.5"/><path d="M9.5 12L8 21h8l-1.5-9z"/><path d="M6.5 21h11"/>'],
    ['mikrofon', 'Mikrofon', 'sprechen vortrag aufnahme', '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6"/>'],
    ['beamer', 'Beamer', 'projektor folie präsentation', '<rect x="3" y="9" width="18" height="7" rx="2"/><circle cx="8" cy="12.5" r="2"/><path d="M6 16v2M18 16v2M13 11.5h5"/>'],
    ['puzzle', 'Puzzleteil', 'zusammenhang baustein', '<path d="M5 8h4a2.5 2.5 0 115 0h4v4a2.5 2.5 0 110 5v4H5v-4a2.5 2.5 0 100-5z"/>'],
    ['hammer', 'Hammer', 'bauen werkzeug richter', '<path d="M10 7l4-4 7 7-4 4z"/><path d="M12 11L4 19a1.5 1.5 0 003 3l8-8"/>'],
    ['wolke', 'Wolke', 'denken gedanken cloud', '<path d="M7 18a4 4 0 01-.5-8A5.5 5.5 0 0117 8.5 4.8 4.8 0 0117.5 18z"/>'],
    ['globus', 'Globus', 'welt erde international', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'],
    ['spross', 'Spross', 'wachstum pflanze anfang', '<path d="M12 21v-9"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-3 2-5 6-5 0 3-2 5-6 5z"/>'],
    ['figur-stock', 'Figur mit Stock', 'wanderer weg unterwegs', '<circle cx="10" cy="4.5" r="2.2"/><path d="M10 7.5v7M10 14.5l-3.5 6.5M10 14.5l3 6.5M10 9.5l4.5 2.5M17.5 7v14"/>'],
    ['aktenkoffer', 'Aktenkoffer', 'beruf praxisauftrag arbeit', '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>'],
    ['handzettel', 'Handzettel', 'merkblatt flyer blatt', '<path d="M5 3h14v14l-5 4H5z"/><path d="M14 21v-4h5M8 8h8M8 12h8"/>'],
    ['pinnwand', 'Pinnwand', 'sammlung aushang tafel', '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M12 17v4M8 21h8M7 9h4M7 12h6"/><circle cx="16" cy="9" r="1"/>'],
    ['oval', 'Oval', 'sprechstein ellipse', '<ellipse cx="12" cy="12" rx="9" ry="6"/>'],
    ['haken', 'Haken', 'erledigt richtig', '<path d="M5 12.5l4.5 4.5L19 7"/>'],
    ['plus', 'Plus', 'hinzufügen faktor', '<path d="M12 5v14M5 12h14"/>'],
    ['ungleich', 'Ungleich', 'gegensatz gegenüberstellung', '<path d="M5 9h14M5 15h14M15 5L9 19"/>']
  ];
  P.MOTIVE = IC.map(function (x) { return { id: x[0], name: 'd-' + x[0], wort: x[1] }; });
  P.ARBEITSAUFTRAG = ['lesen', 'schreiben', 'einzel', 'partner', 'gruppe', 'recherche', 'video', 'zuhoeren', 'diskutieren', 'zeit', 'lerncheck', 'loesung'];

  /* in den Vorrat der Symbole eintragen (einmal) */
  if (V && V.symbole && !V.symbol('d-lesen')) {
    IC.forEach(function (x) {
      V.symbole.push({ name: 'd-' + x[0], kategorie: KAT, woerter: [x[1]].concat(x[2].split(' ')), pfad: x[3] });
    });
  }
  /* symbolSvg: Füllteile (__F__) bekommen die Symbolfarbe */
  if (V && V.symbolSvg && !V.symbolSvg.dossier) {
    var vor = V.symbolSvg;
    V.symbolSvg = function (name, farbe, strich) {
      var s = vor(name, farbe, strich);
      if (!s) return s;
      var f = /^#[0-9a-fA-F]{6}$/.test(farbe || '') ? farbe : '#2C100E';
      return s.split('__F__').join(f);
    };
    V.symbolSvg.dossier = true;
  }
  P.istDossier = function (name) { var s = V && V.symbol ? V.symbol(name) : null; return !!s && s.kategorie === KAT; };

  P.DARSTELLUNGEN = [
    { id: 'a', name: 'Kreis gefüllt, weisses Icon' },
    { id: 'b', name: 'Pille mit Icon und Wort' },
    { id: 'c', name: 'Linienicon ohne Fläche' },
    { id: 'quadrat', name: 'Abgerundetes Quadrat' },
    { id: 'umriss', name: 'Kreis nur Umriss' },
    { id: 'dunkel', name: 'Dunkle Scheibe, Sandicon' },
    { id: 'eckig', name: 'Quadrat mit Rahmen, eckig' },
    { id: 'hell', name: 'Heller Kreis, farbiges Icon' }
  ];
  P.darstellungOk = function (d) { return P.DARSTELLUNGEN.some(function (x) { return x.id === d; }); };

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hex(f, rueck) { return /^#[0-9a-fA-F]{6}$/.test(f || '') ? f : rueck; }
  var FONT = '"Century Gothic","TeX Gyre Adventor",Arial,sans-serif';
  var messer = null;
  function textBreite(t, px) {
    try {
      if (!messer) messer = document.createElement('canvas').getContext('2d');
      messer.font = '700 ' + px + 'px ' + FONT;
      var w = messer.measureText(t).width;
      if (w > 0) return w;
    } catch (e) { /* ohne Leinwand schätzen */ }
    return String(t).length * px * 0.62;
  }
  function icon(name, farbe, x, y, s, strich) {
    var sv = V.symbol(name); if (!sv) return '';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="none" stroke="' + farbe + '" stroke-width="' + (strich || 1.8) + '" stroke-linecap="round" stroke-linejoin="round">' + sv.pfad.split('__F__').join(farbe) + '</g>';
  }
  function huelle(b, h, innen) {
    return { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + b + ' ' + h + '" width="' + b + '" height="' + h + '">' + innen + '</svg>', b: b, h: h };
  }
  /* name: Symbolname «d-…»; farbe: #RRGGBB; darstellung: siehe oben; wort: Text der Pille */
  P.baue = function (name, farbe, darstellung, wort) {
    var c = hex(farbe, '#8B4303'), d = P.darstellungOk(darstellung) ? darstellung : 'a';
    if (!V.symbol(name)) return null;
    if (d === 'a') return huelle(48, 48, '<circle cx="24" cy="24" r="24" fill="' + c + '"/>' + icon(name, '#FFFFFF', 10.8, 10.8, 1.1));
    if (d === 'c') return huelle(48, 48, icon(name, c, 2.4, 2.4, 1.8, 1.5));
    if (d === 'quadrat') return huelle(48, 48, '<rect width="48" height="48" rx="11" fill="' + c + '"/>' + icon(name, '#FFFFFF', 10.8, 10.8, 1.1));
    if (d === 'umriss') return huelle(48, 48, '<circle cx="24" cy="24" r="22.5" fill="#FFFFFF" stroke="' + c + '" stroke-width="3"/>' + icon(name, c, 10.8, 10.8, 1.1));
    if (d === 'dunkel') return huelle(48, 48, '<circle cx="24" cy="24" r="24" fill="' + c + '"/>' + icon(name, SAND, 10.8, 10.8, 1.1));
    if (d === 'eckig') return huelle(48, 48, '<rect x="1.25" y="1.25" width="45.5" height="45.5" fill="#FFFFFF" stroke="' + c + '" stroke-width="2.5"/>' + icon(name, c, 10.8, 10.8, 1.1));
    if (d === 'hell') return huelle(48, 48, '<circle cx="24" cy="24" r="24" fill="' + HELLKREIS + '"/>' + icon(name, c, 10.8, 10.8, 1.1));
    /* b: Pille */
    var sv = V.symbol(name), t = String(wort == null ? (sv ? sv.woerter[0] : '') : wort).replace(/\s+/g, ' ').trim();
    var fs = 17, tb = t ? textBreite(t, fs) : 0, b = Math.ceil(46 + tb + (t ? 18 : -8)), h = 40;
    var innen = '<rect width="' + b + '" height="' + h + '" rx="20" fill="' + c + '"/><circle cx="20" cy="20" r="15" fill="#FFFFFF" fill-opacity="0.18"/>' + icon(name, '#FFFFFF', 10, 10, 0.83);
    if (t) innen += '<text x="43" y="26" font-family=\'' + FONT.replace(/"/g, '&quot;') + '\' font-weight="700" font-size="' + fs + '" fill="#FFFFFF">' + esc(t) + '</text>';
    return huelle(b, h, innen);
  };
})();
