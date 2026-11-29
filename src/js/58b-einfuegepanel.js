/* == 58b-einfuegepanel.js: EIN Einfüge-Panel als Seitenspalte neben der Werkzeugleiste (Wunsch David 29.11.2026). ==
   Oben «Häufig genutzt» (lernt aus der Nutzung, sinnvolle Vorgaben), darunter alle einfügbaren Dinge nach Kategorien mit Vorschau,
   Suchfeld, Sprungmarken. Klick = an der Schreibmarke einfügen, Ziehen = an der Stelle einfügen, wo man loslässt.
   Das Band «Einfügen» und die Werkzeugleiste öffnen dasselbe Panel (LW.einfuegePanel.zeige(kategorie)); keine doppelten Listen.

   API (auch für Opus A):
     LW.einfuegePanel.KATEGORIEN                [{ id, name }] in Reihenfolge
     LW.einfuegePanel.registriere(kat, e)       e = { id (eindeutig), name, einfuegen: function (ort) -> bool|Promise, vorschau?: function () -> Element,
                                                  symbol?: Sprite-Name (ohne vorschau), suchwoerter?: 'text', gruppe?: Zwischenüberschrift in der Kategorie,
                                                  aktiv?: function () -> true|Grund }
     LW.einfuegePanel.zeige(kat?) / zu() / offen() / umschalten(kat?)
     Bausteine aus LW.varianten erscheinen automatisch (Gruppe → Kategorie über GRUPPE_KAT); dafür nichts registrieren.
   «Häufig genutzt»: Zähler je Eintrag im Browser-Speicher (nur Bequemlichkeit, fällt still weg, wenn der Speicher fehlt). == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var P = LW.einfuegePanel = {};
  P.KATEGORIEN = [
    { id: 'text', name: 'Text und Kästen' }, { id: 'lernpfad', name: 'Lernpfad und Wegweiser' }, { id: 'felder', name: 'Felder und Lerncheck' },
    { id: 'tabellen', name: 'Tabellen' }, { id: 'verzeichnisse', name: 'Verzeichnisse und Nachschlagen' }, { id: 'seiten', name: 'Titel- und Trennseiten' },
    { id: 'schaubilder', name: 'Schaubilder' }, { id: 'diagramme', name: 'Diagramme' }, { id: 'symbole', name: 'Piktogramme und Symbole' },
    { id: 'formen', name: 'Formen und Pfeile' }, { id: 'bilder', name: 'Bilder und Material' }, { id: 'eigene', name: 'Eigene Bausteine' }
  ];
  var KAT = {}; P.KATEGORIEN.forEach(function (k) { KAT[k.id] = k; });
  /* Galerie-Gruppen von LW.varianten → Kategorie */
  var GRUPPE_KAT = { 'Lernpfad': 'lernpfad', 'Felder und Lerncheck': 'felder', 'Tabellen': 'tabellen', 'Nachschlagen': 'verzeichnisse',
    'Titelseiten': 'seiten', 'Trennseiten': 'seiten', 'Schaubilder': 'schaubilder', 'Piktogramme': 'symbole', 'Diagramme': 'diagramme', 'Formen': 'formen' };
  P.GRUPPE_KAT = GRUPPE_KAT;
  function katVonGruppe(g) { g = String(g || ''); if (GRUPPE_KAT[g]) return GRUPPE_KAT[g]; if (g.indexOf('Kästen') === 0) return 'text'; return 'text'; }

  var eintraege = [], nachId = {};
  P.registriere = function (kat, e) {
    if (!KAT[kat] || !e || !e.id || typeof e.einfuegen !== 'function') { console.warn('LW.einfuegePanel.registriere: Kategorie, id und einfuegen nötig', kat, e && e.id); return null; }
    if (nachId[e.id]) eintraege = eintraege.filter(function (x) { return x.id !== e.id; });
    e.kat = kat; nachId[e.id] = e; eintraege.push(e);
    if (panel) zeichneSpaeter();
    return e;
  };
  /* Eintrag wieder entfernen (z. B. ein eigenes Bild gelöscht, 58d-meine-bilder.js) */
  P.entferne = function (id) {
    if (!nachId[id]) return false;
    eintraege = eintraege.filter(function (x) { return x.id !== id; }); delete nachId[id];
    if (panel) zeichneSpaeter();
    return true;
  };
  /* alle Einträge: eigene + aus LW.varianten (jede Variante eine Kachel) */
  function alle() {
    var aus = eintraege.slice();
    if (LW.varianten && LW.varianten.bauteile) LW.varianten.bauteile().forEach(function (a) {
      var kat = katVonGruppe(a.gruppe);
      (a.varianten && a.varianten.length ? a.varianten : [{ name: 'Standard', s: {} }]).forEach(function (v, i) {
        var id = 'var:' + a.id + ':' + i;
        aus.push(nachId[id] || (nachId[id] = { id: id, kat: kat, gruppe: a.name, name: a.name + ' · ' + v.name, kurz: v.name,
          suchwoerter: (a.gruppe || '') + ' ' + (a.beschreibung || ''),
          vorschau: function () { return LW.varianten.vorschau(a.id, v.s); },
          einfuegen: function () { return LW.varianten.einfuegen(a.id, v.s); } }));
      });
    });
    return aus;
  }
  P.eintraege = alle;

  /* ---------- Häufig genutzt ---------- */
  var SPEICHER = 'lw-einfuegen-haeufig';
  var VORGABEN = ['var:merken:0', 'var:kernfrage:0', 'var:fertig:0', 'var:lp-leiste:0', 'var:lp-kopf-auftrag:0', 'var:lp-kompetenz:0',
    'var:schritte:0', 'var:info:0', 'var:arbeitstabelle:0', 'var:notizlinien:0', 'tabelle:leer', 'bild:datei'];
  function zaehlerLesen() { try { return JSON.parse(localStorage.getItem(SPEICHER) || '{}') || {}; } catch (e) { return {}; } }
  function zaehlen(id) {
    var z = zaehlerLesen(), e = z[id] || { n: 0, t: 0 }; e.n++; e.t = Date.now(); z[id] = e;
    try { localStorage.setItem(SPEICHER, JSON.stringify(z)); } catch (er) { /* ohne Speicher kein Lernen */ }
  }
  P.haeufig = function (n) {
    n = n || 12;
    var z = zaehlerLesen(), liste = alle(), karte = {}; liste.forEach(function (e) { karte[e.id] = e; });
    var jetzt = Date.now(), wert = function (id) { var e = z[id]; if (!e) return 0; return e.n + Math.max(0, 5 - (jetzt - e.t) / 864e5); };   // Häufigkeit + Frische (5 Tage)
    var genutzt = Object.keys(z).filter(function (id) { return karte[id]; }).sort(function (a, b) { return wert(b) - wert(a); });
    var aus = genutzt.slice(0, n);
    VORGABEN.forEach(function (id) { if (aus.length < n && karte[id] && aus.indexOf(id) < 0) aus.push(id); });
    return aus.map(function (id) { return karte[id]; });
  };

  /* ---------- Einfügen (Klick oder Ziehen) ---------- */
  function ausfuehren(e) {
    var g = e.aktiv ? e.aktiv() : true;
    if (g !== true && g) { ui.toast(typeof g === 'string' ? g : 'Das geht gerade nicht.', 'hinweis'); return; }
    var gs = LW.gesperrt && LW.gesperrt(); if (gs && e.kat !== 'eigene') { ui.toast(gs, 'hinweis'); return; }
    var r; try { r = e.einfuegen(); } catch (er) { console.error('Einfüge-Panel', e.id, er); ui.toast('Das liess sich nicht einfügen.', 'fehler'); return; }
    zaehlen(e.id);
    if (panel && panel.haeufigEl) setTimeout(zeichneHaeufig, 50);
    return r;
  }
  /* Ziehen: Schreibmarke an die Stelle unter dem Mauszeiger setzen, dann einfügen */
  function markeAnPunkt(x, y) {
    var r = null;
    if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(x, y); if (p) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); } }
    if (!r) return false;
    var n = r.startContainer, elx = n.nodeType === 1 ? n : n.parentElement, rahmen = elx && elx.closest ? elx.closest('#lw-seiten .lw-rahmen[contenteditable="true"]') : null;
    if (!rahmen) return false;
    rahmen.focus({ preventScroll: true });
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    document.dispatchEvent(new Event('selectionchange'));
    return true;
  }

  /* ---------- Panel ---------- */
  var panel = null, uhr = null;
  /* Liste UND «Häufig genutzt» neu: Namen und Vorschau kommen immer aus dem aktuellen Eintrag, entfernte fallen weg */
  function zeichneSpaeter() { clearTimeout(uhr); uhr = setTimeout(function () { if (panel) { zeichneHaeufig(); zeichneListe(); } }, 120); }
  function vorschauVon(e) {
    if (typeof e.vorschau === 'function') {
      try { var v = e.vorschau(); if (v) return v; } catch (er) { console.error('Vorschau', e.id, er); }
    }
    var box = el('div', { class: 'lw-ep-symbol' }); box.appendChild(ui.sym(e.symbol || 'plus')); return box;
  }
  function kachel(e) {
    var k = el('button', { type: 'button', class: 'lw-ep-kachel', title: e.name + ' einfügen (klicken oder ziehen)', draggable: 'true', 'data-id': e.id });
    var bild = el('div', { class: 'lw-ep-bild' });
    k.appendChild(bild); k.appendChild(el('span', { class: 'lw-ep-name', text: e.name }));
    k.__eintrag = e;
    k.addEventListener('click', function () { ausfuehren(e); });
    k.addEventListener('dragstart', function (ev) { ev.dataTransfer.setData('text/x-lw-einfuegen', e.id); ev.dataTransfer.effectAllowed = 'copy'; });
    return k;
  }
  /* Vorschauen erst zeichnen, wenn die Kachel in Sichtweite kommt (über 500 Kacheln) */
  var fuellUhr = null;
  function fuelleSichtbare() {
    if (!panel) return;
    var box = panel.rolle.getBoundingClientRect(), oben = box.top - 300, unten = box.bottom + 600;
    Array.prototype.forEach.call(panel.el.querySelectorAll('.lw-ep-kachel'), function (k) {
      var b = k.firstChild; if (!b || b.firstChild || !k.__eintrag) return;
      var r = k.getBoundingClientRect(); if (r.bottom < oben || r.top > unten) return;
      b.appendChild(vorschauVon(k.__eintrag));
    });
  }
  function fuelleBald() { clearTimeout(fuellUhr); fuellUhr = setTimeout(fuelleSichtbare, 60); }

  function zeichneHaeufig() {
    if (!panel) return;
    var h = panel.haeufigEl; h.textContent = '';
    P.haeufig(12).forEach(function (e) { h.appendChild(kachel(e)); });
    fuelleBald();
  }
  function zeichneListe() {
    var q = (panel.suche.value || '').trim().toLowerCase(), liste = panel.liste;
    liste.textContent = '';
    var nachKat = {}; alle().forEach(function (e) {
      if (q && (e.name + ' ' + (e.suchwoerter || '') + ' ' + KAT[e.kat].name).toLowerCase().indexOf(q) < 0) return;
      (nachKat[e.kat] = nachKat[e.kat] || []).push(e);
    });
    panel.haeufigBox.hidden = !!q;
    var marken = panel.marken; marken.textContent = '';
    P.KATEGORIEN.forEach(function (k) {
      var es = nachKat[k.id]; if (!es || !es.length) return;
      var sek = el('section', { class: 'lw-ep-kat', 'data-kat': k.id }, [el('h3', { class: 'lw-ep-h', text: k.name + ' (' + es.length + ')' })]);
      var gr = null, raster = null;
      es.forEach(function (e) {
        if (e.gruppe !== gr || !raster) {
          gr = e.gruppe; if (gr) sek.appendChild(el('h4', { class: 'lw-ep-g', text: gr }));
          raster = el('div', { class: 'lw-ep-raster' }); sek.appendChild(raster);
        }
        raster.appendChild(kachel(e));
      });
      liste.appendChild(sek);
      var m = el('button', { type: 'button', class: 'lw-ep-marke', text: k.name });
      m.addEventListener('click', function () { zuSektion(sek); });
      marken.appendChild(m);
    });
    if (!liste.firstChild) liste.appendChild(el('p', { class: 'lw-ep-leer', text: 'Nichts gefunden. Versuch ein anderes Wort.' }));
    fuelleBald();
  }
  /* nur die Liste rollen, nie das Panel selbst (scrollIntoView verschob sonst Kopf und Sprungmarken) */
  function zuSektion(sek) { if (!panel || !sek) return; panel.rolle.scrollTop = sek.offsetTop; panel.el.scrollTop = 0; fuelleBald(); }
  function lage() {
    if (!panel) return;
    var wl = document.getElementById('lw-werkzeugleiste'), r = wl ? wl.getBoundingClientRect() : { right: 60, top: 120, bottom: window.innerHeight - 40 };
    var top = Math.max(8, r.top), h = Math.max(260, window.innerHeight - top - 48);
    panel.el.style.left = Math.round(r.right + 6) + 'px'; panel.el.style.top = Math.round(top) + 'px'; panel.el.style.height = Math.round(h) + 'px';
  }
  P.offen = function () { return !!panel; };
  P.zu = function () {
    if (!panel) return;
    window.removeEventListener('resize', panel.lage);
    document.removeEventListener('dragover', panel.ueber, true); document.removeEventListener('drop', panel.fallen, true);
    panel.el.remove(); panel = null;
    LW.melde && LW.melde('einfuegepanel', false);
  };
  P.zeige = function (kat) {
    if (!panel) baue();
    lage();
    if (kat && KAT[kat]) setTimeout(function () { var s = panel && panel.liste.querySelector('[data-kat="' + kat + '"]'); if (s) zuSektion(s); }, 30);
    return true;
  };
  P.umschalten = function (kat) { if (panel && !kat) { P.zu(); return; } P.zeige(kat); };
  function baue() {
    var suche = el('input', { type: 'search', class: 'lw-ep-suche', id: 'lw-ep-suche', placeholder: 'Suchen: Kasten, Tabelle, Pfeil …', 'aria-label': 'Einfügbares suchen' });
    var zu = ui.symbolknopf('schliessen', 'Panel schliessen', function () { P.zu(); });
    var haeufigEl = el('div', { class: 'lw-ep-raster lw-ep-haeufig' });
    var haeufigBox = el('section', { class: 'lw-ep-kat' }, [el('h3', { class: 'lw-ep-h', text: 'Häufig genutzt' }), haeufigEl]);
    var marken = el('div', { class: 'lw-ep-marken', role: 'navigation', 'aria-label': 'Kategorien' });
    var liste = el('div', { class: 'lw-ep-liste' });
    var rolle = el('div', { class: 'lw-ep-rolle' }, [haeufigBox, liste]);
    var d = el('aside', { class: 'lw-einfuegepanel lw-glas lw-glas--vorn', role: 'complementary', 'aria-label': 'Einfügen', id: 'lw-einfuegepanel' }, [
      el('div', { class: 'lw-ep-kopf' }, [el('h2', { text: 'Einfügen' }), zu]), suche, marken, rolle,
      el('p', { class: 'lw-ep-tipp', text: 'Klicken fügt an der Schreibmarke ein. Ziehen fügt dort ein, wo du loslässt.' })]);
    /* unter der Dialog-Ebene (#lw-dialoge z 50), über der Arbeitsfläche: offene Dialoge liegen damit über dem Panel */
    document.body.appendChild(d);
    panel = { el: d, suche: suche, liste: liste, marken: marken, haeufigEl: haeufigEl, haeufigBox: haeufigBox, lage: lage, rolle: rolle };
    rolle.addEventListener('scroll', fuelleBald, { passive: true });
    suche.addEventListener('input', zeichneSpaeter);
    d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); P.zu(); } });
    panel.ueber = function (ev) { if (ev.dataTransfer && Array.prototype.indexOf.call(ev.dataTransfer.types || [], 'text/x-lw-einfuegen') >= 0 && ev.target.closest && ev.target.closest('#lw-seiten')) { ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; } };
    panel.fallen = function (ev) {
      var id = ev.dataTransfer && ev.dataTransfer.getData('text/x-lw-einfuegen'); if (!id) return;
      ev.preventDefault(); ev.stopPropagation();
      var e = nachId[id] || alle().filter(function (x) { return x.id === id; })[0]; if (!e) return;
      if (!markeAnPunkt(ev.clientX, ev.clientY)) { ui.toast('Zum Einfügen auf eine Textstelle der Seite ziehen.', 'hinweis'); return; }
      setTimeout(function () { ausfuehren(e); }, 30);
    };
    document.addEventListener('dragover', panel.ueber, true); document.addEventListener('drop', panel.fallen, true);
    window.addEventListener('resize', lage);
    zeichneHaeufig(); zeichneListe();
    LW.melde && LW.melde('einfuegepanel', true);
  }
  if (LW.an) LW.an('varianten-neu', zeichneSpaeter);

  /* ---------- Eigene Einträge (Hälfte B) ---------- */
  function befehl(id, arg) { return function () { return LW.fuehreAus ? LW.fuehreAus(id, arg) : false; }; }
  function hat(id) { return function () { return LW.befehle && LW.befehle[id] ? true : 'Diese Funktion ist hier nicht verfügbar.'; }; }
  function mini(html, stil) { return function () { var d = el('div', { class: 'lw-var-vorschau lw-ep-mini' }); d.innerHTML = html; if (stil) d.setAttribute('style', stil); return d; }; }
  var LINIE = '<div style="border-bottom:1.2px solid #5B3726;height:14px;margin:4px 0"></div>';
  // Text und Kästen
  P.registriere('text', { id: 'text:rahmen', name: 'Textfeld', gruppe: 'Grundlagen', symbol: 'text', einfuegen: befehl('textrahmen.neu'), aktiv: hat('textrahmen.neu'), suchwoerter: 'Textrahmen' });
  P.registriere('text', { id: 'text:autotext', name: 'Textbaustein (AutoText, F3)', gruppe: 'Grundlagen', symbol: 'kopie', einfuegen: befehl('autotext.einfuegen'), aktiv: hat('autotext.einfuegen'), suchwoerter: 'AutoText Kürzel' });
  // Felder (echte Ausfüllfelder)
  [['linie', 'Schreiblinie', '<span style="font-size:9pt">Name</span>' + LINIE], ['kasten', 'Textfeld mehrzeilig', '<div style="border:1px solid #5B3726;border-radius:4px;height:34px;background:#FBF5E9"></div>'],
    ['check', 'Ankreuzfeld', '<span style="font-size:11pt">☐</span> <span style="font-size:9pt">Ja</span>'], ['radio', 'Auswahlkreis', '<span style="font-size:10pt">○ A &nbsp; ● B &nbsp; ○ C</span>'],
    ['auswahl', 'Auswahlliste', '<div style="border:1px solid #5B3726;border-radius:6px;padding:2px 6px;font-size:9pt;background:#FBF5E9">Bitte wählen ▾</div>'],
    ['zahl', 'Zahlenfeld', '<span style="font-size:9pt">Alter</span> <span style="display:inline-block;width:40px;border:1px solid #5B3726;border-radius:4px;height:14px;vertical-align:middle"></span> <span style="font-size:9pt">Jahre</span>'],
    ['datum', 'Datumsfeld', '<div style="border:1px solid #5B3726;border-radius:6px;padding:2px 6px;font-size:9pt;color:#8A7060">TT.MM.JJJJ</div>'],
    ['luecke', 'Lückentext-Feld', '<span style="font-size:9pt">Die Hauptstadt ist <span style="display:inline-block;width:46px;border-bottom:1px solid #5B3726"></span> .</span>']
  ].forEach(function (f) {
    var id = 'felder.einfuegen.' + f[0];
    P.registriere('felder', { id: 'feld:' + f[0], name: f[1], gruppe: 'Ausfüllfelder', vorschau: mini(f[2]), einfuegen: befehl(id), aktiv: hat(id), suchwoerter: 'Feld Formular ausfüllen' });
  });
  // Tabellen
  P.registriere('tabellen', { id: 'tabelle:leer', name: 'Leere Tabelle 3 × 3', gruppe: 'Grundlagen', einfuegen: befehl('tabelle.einfuegen', { zeilen: 3, spalten: 3, kopf: true }), aktiv: hat('tabelle.einfuegen'),
    vorschau: mini('<table style="width:100%;border-collapse:collapse;font-size:7pt">' + [0, 1, 2].map(function (r) { return '<tr>' + [0, 1, 2].map(function () { return '<td style="border:1px solid #C49A6C;height:10px;' + (r ? '' : 'background:#EADFD2') + '"></td>'; }).join('') + '</tr>'; }).join('') + '</table>') });
  P.registriere('tabellen', { id: 'tabelle:beschriftung', name: 'Tabellenbeschriftung', gruppe: 'Grundlagen', symbol: 'text', einfuegen: befehl('tabelle.beschriftung'), aktiv: hat('tabelle.beschriftung'), suchwoerter: 'Beschriftung Tabelle n' });
  // Bilder und Material
  P.registriere('bilder', { id: 'bild:datei', name: 'Eigenes Bild aus Datei', gruppe: 'Bilder', symbol: 'bild', einfuegen: befehl('bild.frei'), aktiv: hat('bild.frei'), suchwoerter: 'Foto hochladen' });
  [['fotos', 'Fotos', 'bild'], ['illustrationen', 'Illustrationen', 'pinsel'], ['icons', 'Icons', 'stern'], ['piktogramme', 'Piktogramme', 'sprechblase'], ['emojis', 'Emojis', 'mat-smiley'],
    ['figuren', 'Figuren', 'mat-figur'], ['muster', 'Muster', 'raster'], ['farben', 'Farben', 'palette']].forEach(function (m) {
    P.registriere('bilder', { id: 'material:' + m[0], name: m[1] + ' (Material)', kurz: m[1], gruppe: 'Material', symbol: m[2], suchwoerter: 'Material Bibliothek',
      einfuegen: function () { return LW.material && LW.material.zeige ? LW.material.zeige(m[0]) : false; } });
  });
  // Bibliothek (Davids OK 29.11.2026: «Im Vault suchen» gehört ins Panel unter «Bilder und Material»)
  P.registriere('bilder', { id: 'vault:suche', name: 'Im Vault suchen', gruppe: 'Bibliothek', symbol: 'suche', einfuegen: befehl('vault.suche'), aktiv: hat('vault.suche'), suchwoerter: 'Vault Bibliothek Notizen' });
  // Eigene Bausteine (57-bausteine.js)
  P.registriere('eigene', { id: 'eigene:sichern', name: 'Auswahl als Baustein sichern', gruppe: 'Meine Sammlung', symbol: 'plus', einfuegen: befehl('baustein.speichern'), aktiv: hat('baustein.speichern') });
  P.registriere('eigene', { id: 'eigene:verwalten', name: 'Meine Bausteine verwalten', gruppe: 'Meine Sammlung', symbol: 'bibliothek', einfuegen: befehl('bausteine.zeigen'), aktiv: hat('bausteine.zeigen') });
  function eigeneLaden() {
    if (!LW.bausteine || !LW.bausteine.laden || !LW.bausteine.einfuegen) return;
    LW.bausteine.laden().then(function (s) {
      ((s && s.liste) || []).forEach(function (bs) {
        P.registriere('eigene', { id: 'eigene:' + bs.id, name: bs.name, gruppe: 'Meine Sammlung', symbol: 'bibliothek', einfuegen: function () { return LW.bausteine.einfuegen(bs); } });
      });
    }).catch(function () { /* ohne Sammlung */ });
  }
  if (LW.an) LW.an('bausteine-geaendert', eigeneLaden);
  setTimeout(eigeneLaden, 1500);

  LW.befehl('einfuegen.panel', { titel: 'Einfügen-Panel öffnen', kuerzel: '', ausfuehren: function (arg) { P.umschalten(typeof arg === 'string' ? arg : null); } });
})();
