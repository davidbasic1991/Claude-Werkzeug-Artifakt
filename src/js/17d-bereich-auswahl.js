/* == 17d-bereich-auswahl.js: O-08 Auswahlbereich (registriert in O-07 LW.bereiche).
   Liste aller Objekte der aktuellen Seite (oberstes zuerst), Mehrfachauswahl (Klick, Umschalt, ⌘/Strg),
   Reihenfolge ziehen (über O.aendere, mit ⌘Z rückgängig), Sperren/Entsperren, Nach vorne/Nach hinten.
   Auge (ein/aus) und Umbenennen sind vorbereitet und warten auf den Kern (Ebenen K-08). == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var ankerId = null;

  function objekteApi() { return LW.objekte || null; }
  function istBeweglich(r) {
    var O = objekteApi();
    if (!r) return false;
    if (O && typeof O.beweglich === 'function') return O.beweglich(r);
    return r.rolle !== 'haupt';
  }
  function symbolFuer(r) {
    if (!r) return 'bausteine';
    if (r.typ === 'bild') return 'bild';
    if (r.typ === 'form') return 'formen';
    if (r.typ === 'text') return r.rolle === 'haupt' ? 'seite' : 'textbaustein';
    if (r.typ === 'schaubild') return 'organigramm';
    if (r.typ === 'diagramm') return 'diagramm-balken';
    if (r.typ === 'medium') return 'video';
    if (r.typ === 'formel') return 'formel';
    return 'bausteine';
  }
  function grundName(r) {
    if (r.rolle === 'haupt') return 'Haupttext';
    if (r.typ === 'form' && LW.formen && LW.formen.def) {
      var d = LW.formen.def(r.form);
      if (d && d.name) return d.name;
    }
    if (r.typ === 'text') return 'Textrahmen';
    if (r.typ === 'bild') return 'Bild';
    var def = LW.rahmentypen && LW.rahmentypen[r.typ];
    return (def && def.name) || 'Objekt';
  }
  function namenMap(rahmen) {
    var zaehl = {}, map = {};
    rahmen.forEach(function (r) {
      if (r.name && String(r.name).trim()) { map[r.id] = String(r.name).trim(); return; }
      if (r.rolle === 'haupt') { map[r.id] = 'Haupttext'; return; }
      var basis = grundName(r);
      zaehl[basis] = (zaehl[basis] || 0) + 1;
      map[r.id] = basis + ' ' + zaehl[basis];
    });
    return map;
  }

  /* Verschiebt einen Rahmen in seite.rahmen (oberstes = letztes Element in seite.rahmen).
     vorZiel = true bedeutet in der umgekehrten Anzeige ÜBER dem Ziel (also höherer Index in seite.rahmen). */
  function verschiebeRahmen(quelleId, zielId, vorZiel) {
    var O = objekteApi();
    if (!O || !O.aendere || !quelleId || !zielId || quelleId === zielId) return false;
    var ok = O.aendere('Reihenfolge ändern', function (liste, doc, seite) {
      var a = seite.rahmen, von = -1, zu = -1;
      for (var i = 0; i < a.length; i++) {
        if (a[i].id === quelleId) von = i;
        if (a[i].id === zielId) zu = i;
      }
      if (von < 0 || zu < 0 || von === zu) return;
      if (!istBeweglich(a[von]) || !istBeweglich(a[zu])) return;
      var bewegt = a.splice(von, 1)[0];
      var zielNeu = -1;
      for (var j = 0; j < a.length; j++) if (a[j].id === zielId) { zielNeu = j; break; }
      if (zielNeu < 0) { a.splice(von, 0, bewegt); return; }
      var einfuege = vorZiel ? zielNeu + 1 : zielNeu;
      a.splice(Math.max(0, Math.min(a.length, einfuege)), 0, bewegt);
    }, [quelleId]);
    if (ok && O.gewaehlt && O.gewaehlt().indexOf(quelleId) >= 0) {
      O.waehle(O.gewaehlt(), { fokus: false });
    }
    return !!ok;
  }

  function waehleEintrag(r, reihenIds, e) {
    var O = objekteApi();
    if (!O) return;
    if (!istBeweglich(r)) {
      if (O.abwaehlen) O.abwaehlen();
      var rEl = document.querySelector('#lw-seiten .lw-rahmen[data-rahmen="' + r.id + '"]');
      if (rEl && rEl.focus) { try { rEl.focus({ preventScroll: false }); } catch (err) { /* egal */ } }
      return;
    }
    var gew = O.gewaehlt ? O.gewaehlt() : [];
    if (e.shiftKey && ankerId && reihenIds.indexOf(ankerId) >= 0) {
      var a = reihenIds.indexOf(ankerId), b = reihenIds.indexOf(r.id);
      if (a >= 0 && b >= 0) {
        var von = Math.min(a, b), bis = Math.max(a, b);
        var bereich = reihenIds.slice(von, bis + 1);
        O.waehle(bereich, { fokus: false });
        return;
      }
    }
    if (e.metaKey || e.ctrlKey) {
      var neu = gew.indexOf(r.id) >= 0 ? gew.filter(function (id) { return id !== r.id; }) : gew.concat([r.id]);
      ankerId = r.id;
      if (neu.length) O.waehle(neu, { fokus: false });
      else if (O.abwaehlen) O.abwaehlen();
      return;
    }
    ankerId = r.id;
    O.waehle([r.id], { fokus: false });
  }

  function fussKnopf(titel, symbol, befehlId, istAktiv) {
    var grund = LW.befehlAktiv ? LW.befehlAktiv(befehlId) : false;
    var ok = istAktiv !== undefined ? istAktiv : (grund === true);
    var b = el('button', {
      type: 'button',
      class: 'lw-knopf lw-knopf--ghost lw-auswahl-fussknopf',
      'aria-label': titel,
      'data-tipp': ok ? titel : (typeof grund === 'string' ? grund : titel),
      'data-tipp-lage': 'oben',
      'aria-disabled': ok ? null : 'true',
      data: { befehl: befehlId },
      on: {
        click: function () {
          if (!ok) {
            ui.toast(typeof grund === 'string' ? grund : 'Wähle zuerst ein Objekt.', 'hinweis');
            return;
          }
          LW.fuehreAus(befehlId);
        }
      }
    }, [ui.sym(symbol)]);
    return b;
  }

  function zeichne(ziel) {
    var doc = LW.zustand.doc;
    if (!doc) {
      ziel.appendChild(el('p', { class: 'lw-kachel lw-text-leise', text: 'Öffne zuerst ein Dokument.' }));
      return;
    }
    var seite = LW.seite ? LW.seite(LW.zustand.seitenId) : null;
    if (!seite) seite = doc.seiten[0];
    if (!seite) return;

    var praes = doc.art === 'praesentation';
    var wort = praes ? 'Folie' : 'Seite';
    var rahmen = Array.isArray(seite.rahmen) ? seite.rahmen : [];
    var oben = rahmen.slice().reverse();   // oberstes Objekt zuerst
    var namen = namenMap(rahmen);
    var O = objekteApi();
    var gew = O && O.gewaehlt ? O.gewaehlt() : [];
    var gesperrtDoc = !!LW.gesperrt();

    var beweglichIds = oben.filter(istBeweglich).map(function (r) { return r.id; });
    var anzahl = oben.length;

    /* Kopfinfo */
    ziel.appendChild(el('div', { class: 'lw-auswahl-kopf' }, [
      el('span', { class: 'lw-text-leise', text: wort + ' ' + (LW.seitenNr(seite.id) + 1) + ' · ' + anzahl + (anzahl === 1 ? ' Objekt' : ' Objekte') }),
      el('button', {
        type: 'button',
        class: 'lw-auswahl-auge-alle lw-w',
        'aria-label': 'Alle ein- oder ausblenden',
        'aria-disabled': 'true',
        'data-tipp': 'Ein- und Ausblenden ist noch nicht verfügbar.',
        'data-tipp-lage': 'links',
        on: { click: function () { ui.toast('Ein- und Ausblenden ist noch nicht verfügbar.', 'hinweis'); } }
      }, [ui.sym('auge')])
    ]));

    /* Liste der Objekte */
    if (!oben.length) {
      ziel.appendChild(el('p', { class: 'lw-kachel lw-text-leise', text: 'Auf dieser ' + wort + ' liegen noch keine Objekte.' }));
    } else {
      var listeEl = el('ul', { class: 'lw-auswahl-liste', role: 'listbox', 'aria-label': 'Objekte der ' + wort, 'aria-multiselectable': 'true' });
      var gezogenId = null;

      oben.forEach(function (r) {
        var bew = istBeweglich(r);
        var aktiv = gew.indexOf(r.id) >= 0;
        var zu = !!r.gesperrt;
        var name = namen[r.id];

        var nameBtn = el('button', {
          type: 'button',
          class: 'lw-auswahl-wahl',
          'aria-label': name + (r.gruppe ? ', in einer Gruppe' : '') + (zu ? ', gesperrt' : '') + (!bew ? ', fest' : ''),
          on: {
            click: function (e) { waehleEintrag(r, beweglichIds, e); },
            dblclick: function (e) {
              e.preventDefault();
              e.stopPropagation();
              ui.toast('Umbenennen ist noch nicht verfügbar.', 'hinweis');
            }
          }
        }, [
          ui.sym(symbolFuer(r)),
          el('span', { class: 'lw-auswahl-name', text: name }),
          !bew ? el('span', { class: 'lw-auswahl-marke', text: 'Fest' }) : null
        ]);

        var schlossBtn = bew ? el('button', {
          type: 'button',
          class: 'lw-auswahl-aktion' + (zu ? ' ist-an' : ''),
          'aria-label': zu ? name + ' entsperren' : name + ' sperren',
          'aria-pressed': zu ? 'true' : 'false',
          'data-tipp': zu ? 'Entsperren' : 'Sperren',
          'data-tipp-lage': 'links',
          'aria-disabled': gesperrtDoc ? 'true' : null,
          on: {
            click: function (e) {
              e.stopPropagation();
              if (gesperrtDoc || !O) return;
              O.waehle([r.id], { fokus: false });
              O.sperren(!zu);
            }
          }
        }, [ui.sym('schloss')]) : null;

        var augeBtn = el('button', {
          type: 'button',
          class: 'lw-auswahl-aktion lw-auswahl-auge',
          'aria-label': name + ' ausblenden (noch nicht verfügbar)',
          'aria-disabled': 'true',
          'data-tipp': 'Ein- und Ausblenden ist noch nicht verfügbar.',
          'data-tipp-lage': 'links',
          on: {
            click: function (e) {
              e.stopPropagation();
              ui.toast('Ein- und Ausblenden ist noch nicht verfügbar.', 'hinweis');
            }
          }
        }, [ui.sym('auge')]);

        var zeile = el('li', {
          class: 'lw-auswahl-zeile' + (aktiv ? ' ist-aktiv' : '') + (r.gruppe ? ' ist-gruppe' : '') + (!bew ? ' ist-fest' : '') + (zu ? ' ist-gesperrt' : ''),
          role: 'option',
          'aria-selected': aktiv ? 'true' : 'false',
          draggable: bew && !gesperrtDoc ? 'true' : 'false',
          data: { rahmen: r.id }
        }, [nameBtn, schlossBtn, augeBtn]);

        if (bew && !gesperrtDoc) {
          zeile.addEventListener('dragstart', function (e) {
            gezogenId = r.id;
            zeile.classList.add('ist-gezogen');
            e.dataTransfer.effectAllowed = 'move';
            try { e.dataTransfer.setData('text/plain', r.id); } catch (err) { /* egal */ }
          });
          zeile.addEventListener('dragover', function (e) {
            if (!gezogenId || gezogenId === r.id) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            var rect = zeile.getBoundingClientRect();
            var obenHaelfte = e.clientY < rect.top + rect.height / 2;
            Array.prototype.forEach.call(listeEl.querySelectorAll('.ist-ziel-oben, .ist-ziel-unten'), function (x) {
              x.classList.remove('ist-ziel-oben', 'ist-ziel-unten');
            });
            zeile.classList.add(obenHaelfte ? 'ist-ziel-oben' : 'ist-ziel-unten');
          });
          zeile.addEventListener('drop', function (e) {
            if (!gezogenId || gezogenId === r.id) return;
            e.preventDefault();
            var rect = zeile.getBoundingClientRect();
            var vorZiel = e.clientY < rect.top + rect.height / 2;
            var quelle = gezogenId;
            gezogenId = null;
            Array.prototype.forEach.call(listeEl.querySelectorAll('.ist-ziel-oben, .ist-ziel-unten, .ist-gezogen'), function (x) {
              x.classList.remove('ist-ziel-oben', 'ist-ziel-unten', 'ist-gezogen');
            });
            verschiebeRahmen(quelle, r.id, vorZiel);
          });
          zeile.addEventListener('dragend', function () {
            gezogenId = null;
            Array.prototype.forEach.call(listeEl.querySelectorAll('.ist-ziel-oben, .ist-ziel-unten, .ist-gezogen'), function (x) {
              x.classList.remove('ist-ziel-oben', 'ist-ziel-unten', 'ist-gezogen');
            });
          });
        }
        listeEl.appendChild(zeile);
      });
      ziel.appendChild(listeEl);
    }

    /* Fussleiste: Nach vorne, Nach hinten, Sperren / Entsperren */
    var gewRahmen = O && O.gewaehlteRahmen ? O.gewaehlteRahmen() : [];
    var alleGesperrt = gewRahmen.length > 0 && gewRahmen.every(function (r) { return !!r.gesperrt; });
    var fuss = el('div', { class: 'lw-auswahl-fuss', role: 'toolbar', 'aria-label': 'Reihenfolge und Sperren' }, [
      fussKnopf('Eine Ebene nach vorn', 'hoch', 'objekt.vor'),
      fussKnopf('Eine Ebene nach hinten', 'runter', 'objekt.zurueck'),
      fussKnopf(alleGesperrt ? 'Entsperren' : 'Sperren', 'schloss', alleGesperrt ? 'objekt.entsperren' : 'objekt.sperren')
    ]);
    ziel.appendChild(fuss);
  }

  /* Bereich in O-07 registrieren (Symbol «master» aus 05-symbole.js: gestapelte Ebenen) */
  if (LW.bereiche && LW.bereiche.registriere) {
    LW.bereiche.registriere({
      id: 'auswahl',
      name: 'Auswahl',
      symbol: 'master',
      prio: 30,
      sig: true,
      zeichne: zeichne
    });
  }

  /* Befehl «Auswahlbereich» (für Layout/Anordnen, Kontextreiter und Befehlsfeld) */
  LW.befehl('auswahlbereich.zeigen', {
    titel: 'Auswahlbereich',
    aktiv: function () { return LW.zustand.doc ? true : 'Öffne zuerst ein Dokument.'; },
    gedrueckt: function () {
      var b = LW.glas && LW.glas.bereiche && LW.glas.bereiche.rechts;
      var offen = !b || b.istOffen();
      var akt = LW.bereiche && (LW.bereiche.aktuell() === 'auswahl' || LW.bereiche.gestapelt() === 'auswahl');
      return !!(offen && akt);
    },
    ausfuehren: function () {
      if (LW.bereiche) LW.bereiche.zeige('auswahl');
      else if (LW.zeigePanel) LW.zeigePanel('auswahl');
      return true;
    }
  });
})();
