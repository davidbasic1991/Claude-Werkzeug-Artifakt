/* == 03b-farben.js: Farbe der Oberfläche (Wunsch David 29.11.2026). Besitzer: Opus A ==
   Zehn Farben auf der Grundlage der Stimmung «Warmgrau» (96a/96b). Jede Farbe ist eine CSS-Datei src/css/97-farbe-<id>.css,
   die nur wirkt, wenn body[data-farbe="<id>"] gesetzt ist. Vorgabe beim ersten Start: Espresso.
   Das Logo färbt sich mit: im Kopf (#bs-hg, per CSS), als Favicon (link[rel=icon]) und als App-Symbol (20-app.js fragt LW.farben.logo()).
   Schnittstelle:
     LW.farben.liste()        -> [{ id, name, logo, muster: [Grund, Fläche, Akzent], hell }]
     LW.farben.aktuell()      -> id
     LW.farben.setze(id)      -> true/false; merkt die Wahl, meldet 'farbe'
     LW.farben.logo()         -> Hex der Logofläche der aktuellen Farbe
     LW.farben.auswahl(ziel)  -> zeichnet die Musterkacheln (für die Einstellungen, Opus B)
     LW.farben.menu(anker)    -> Menü am Knopf ◐ unten rechts */
(function () {
  'use strict';
  var LW = window.LW, doc = document;
  var MERKE = 'lw1-farbe', VORGABE = 'espresso', BASIS_LOGO = '#321E06';
  var FARBEN = [
    { id: 'espresso', name: 'Espresso', logo: '#4F3118', muster: ['#140D07', '#22160D', '#6A4423'] },
    { id: 'graphit', name: 'Graphit und Kupfer', logo: '#2E2F33', muster: ['#121315', '#1A1B1D', '#B87333'] },
    { id: 'papier', name: 'Papier hell', logo: '#321E06', muster: ['#E9E1D6', '#F6F1EA', '#321E06'], hell: true },
    { id: 'sandstein', name: 'Sandstein', logo: '#321E06', muster: ['#A89C8C', '#BFB3A3', '#321E06'], hell: true },
    { id: 'gruen', name: 'Tannengrün', logo: '#2C4838', muster: ['#0C130F', '#15201A', '#436550'] },
    { id: 'blau', name: 'Nachtblau', logo: '#26446A', muster: ['#0B1018', '#141C28', '#386292'] },
    { id: 'bordeaux', name: 'Bordeaux', logo: '#5A1E2D', muster: ['#160A0D', '#231116', '#7E2C3D'] },
    { id: 'rosa', name: 'Rosé', logo: '#8E4A5A', muster: ['#F7EFEE', '#F1E3E1', '#8E4A5A'], hell: true },
    { id: 'senf', name: 'Senf', logo: '#3A2E0B', muster: ['#CDB979', '#D8C68E', '#3A2E0B'], hell: true },
    { id: 'violett', name: 'Aubergine', logo: '#46285A', muster: ['#120C16', '#1D1424', '#653A7E'] }
  ];
  function finde(id) { for (var i = 0; i < FARBEN.length; i++) if (FARBEN[i].id === id) return FARBEN[i]; return null; }
  function lies() { try { return localStorage.getItem(MERKE); } catch (e) { return null; } }
  function merke(id) { try { localStorage.setItem(MERKE, id); } catch (e) { /* ohne Speicher: gilt nur bis zum Neuladen */ } }

  var F = LW.farben = {};
  F.liste = function () { return FARBEN.map(function (f) { return { id: f.id, name: f.name, logo: f.logo, muster: f.muster.slice(), hell: !!f.hell }; }); };
  F.aktuell = function () { var id = doc.body && doc.body.getAttribute('data-farbe'); return finde(id) ? id : VORGABE; };
  F.logo = function () { var f = finde(F.aktuell()); return f ? f.logo : BASIS_LOGO; };

  /* Logo: im Kopf per CSS (schlägt auch die P3-Regel in 96b), Favicon aus dem Favicon-SVG neu gefärbt */
  var faviconRoh = null;
  function faerbeLogo(hex) {
    var st = doc.getElementById('lw-logo-farbe');
    if (!st) { st = doc.createElement('style'); st.id = 'lw-logo-farbe'; doc.head.appendChild(st); }
    /* Kopf-Zeichen ohne Kachel (Entscheid David 30.11.2026): auf hellen Oberflächen ganz in der dunklen Logofarbe, sonst wäre es unsichtbar */
    st.textContent = '#bs-hg stop{stop-color:' + hex + ' !important}' +
      'body.lw-farbe-hell #bs-z-w stop,body.lw-farbe-hell #bs-z-g stop{stop-color:' + hex + ' !important}';
    var link = doc.querySelector('link[rel="icon"]');
    if (!link) return;
    try {
      if (faviconRoh === null) {
        var m = /^data:image\/svg\+xml;base64,(.+)$/.exec(link.getAttribute('href') || '');
        faviconRoh = m ? decodeURIComponent(escape(atob(m[1]))) : '';
      }
      if (!faviconRoh) return;
      var svg = faviconRoh.replace(/(<linearGradient id="bs-hg"[^>]*>)[\s\S]*?(<\/linearGradient>)/,
        '$1<stop offset="0" stop-color="' + hex + '"/><stop offset="1" stop-color="' + hex + '"/>$2');
      link.setAttribute('href', 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))));
    } catch (e) { /* Favicon bleibt wie es war */ }
  }

  F.setze = function (id, opt) {
    var f = finde(id); if (!f || !doc.body) return false;
    doc.body.setAttribute('data-farbe', f.id);
    doc.body.classList.toggle('lw-farbe-hell', !!f.hell);
    faerbeLogo(f.logo);
    if (!(opt && opt.ohneMerken)) merke(f.id);
    if (LW.melde) LW.melde('farbe', f.id);
    return true;
  };

  function kachel(f, gewaehlt, beiWahl) {
    var el = LW.ui && LW.ui.el;
    var muster = el('span', { class: 'lw-farbe-muster', 'aria-hidden': 'true' }, f.muster.map(function (h) { var s = el('i'); s.style.background = h; return s; }));
    var k = el('button', { type: 'button', class: 'lw-farbe-kachel lw-w', role: 'radio', 'aria-checked': gewaehlt ? 'true' : 'false', data: { farbe: f.id } },
      [muster, el('span', { class: 'lw-farbe-name', text: f.name })]);
    k.addEventListener('click', function () { F.setze(f.id); if (beiWahl) beiWahl(f.id); });
    return k;
  }
  F.auswahl = function (ziel) {
    if (!ziel || !LW.ui) return null;
    var el = LW.ui.el, akt = F.aktuell();
    var gruppe = el('div', { class: 'lw-farbe-auswahl', role: 'radiogroup', 'aria-label': 'Farbe der Oberfläche' });
    function zeichne() {
      var a = F.aktuell(); gruppe.textContent = '';
      FARBEN.forEach(function (f) { gruppe.appendChild(kachel(f, f.id === a, zeichne)); });
    }
    zeichne(); ziel.appendChild(gruppe); void akt;
    return gruppe;
  };
  F.menu = function (anker) {
    if (!LW.ui || !LW.ui.menu || !anker) return;
    var r = anker.getBoundingClientRect(), akt = F.aktuell();
    var eintraege = FARBEN.map(function (f) {
      return { text: (f.id === akt ? '✓ ' : '\u2003') + f.name, aktion: function () { F.setze(f.id); } };
    });
    LW.ui.menu(Math.max(8, r.right - 220), Math.max(8, r.top - 8 - FARBEN.length * 34), eintraege, { titel: 'Farbe der Oberfläche' });
  };
  F.naechste = function () { var i = 0; for (; i < FARBEN.length; i++) if (FARBEN[i].id === F.aktuell()) break; var n = FARBEN[(i + 1) % FARBEN.length].id; F.setze(n); return n; };

  /* Start: gemerkte Wahl, sonst Espresso (so früh wie möglich, damit nichts aufblitzt) */
  function start() { var g = lies(); F.setze(finde(g) ? g : VORGABE, { ohneMerken: true }); }
  if (doc.body) start(); else doc.addEventListener('DOMContentLoaded', start);
})();
