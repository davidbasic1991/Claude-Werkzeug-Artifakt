/* == 17e-bereich-verlauf.js: NK-03 Bereich «Verlauf» (registriert in O-07 LW.bereiche, wie 17d).
   Liste der Schritte wie der Verlauf in Photoshop/Affinity: oben «Ursprung», darunter jeder Schritt (ältester zuerst).
   Der aktuelle Stand ist hervorgehoben, rückgängig gemachte Schritte («vor») sind blass. Klick springt (LW.verlaufSpringe).
   Tastatur: Einträge sind Knöpfe, Pfeil hoch/runter, Pos1/Ende wechseln, Enter/Leertaste springt. == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;
  var fokusNr = null;   // Nummer des Eintrags, der nach dem Neuzeichnen den Fokus bekommen soll

  function zeitText(ms) {
    if (!ms) return '';
    try { return LW.uhr(new Date(ms).toISOString()); } catch (e) { return ''; }
  }

  function zeichne(ziel) {
    var doc = LW.zustand.doc;
    if (!doc) {
      ziel.appendChild(el('p', { class: 'lw-kachel lw-text-leise', text: 'Öffne zuerst ein Dokument.' }));
      return;
    }
    var v = LW.verlaufListe();
    var eintraege = [{ nr: 0, titel: 'Ursprung', zeit: null, art: 'rueck' }].concat(v.schritte);
    var knoepfe = [];
    var liste = el('ul', { class: 'lw-verlauf-liste', 'aria-label': 'Verlauf der Änderungen' });
    eintraege.forEach(function (e) {
      var aktuell = e.nr === v.stand;
      var blass = e.art === 'vor';
      var zeit = zeitText(e.zeit);
      var knopf = el('button', {
        type: 'button',
        class: 'lw-verlauf-wahl',
        'aria-current': aktuell ? 'step' : null,
        'aria-label': e.titel + (aktuell ? ', aktueller Stand' : blass ? ', rückgängig gemacht' : '') + (zeit ? ', ' + zeit : ''),
        data: { nr: String(e.nr) },
        on: {
          click: function () {
            fokusNr = e.nr;
            LW.verlaufSpringe(e.nr);
            if (LW.bereiche && LW.bereiche.zeichneUnten) LW.bereiche.zeichneUnten();
          },
          keydown: function (ev) {
            var i = knoepfe.indexOf(knopf), j = i;
            if (ev.key === 'ArrowDown') j = Math.min(knoepfe.length - 1, i + 1);
            else if (ev.key === 'ArrowUp') j = Math.max(0, i - 1);
            else if (ev.key === 'Home') j = 0;
            else if (ev.key === 'End') j = knoepfe.length - 1;
            else return;
            ev.preventDefault();
            knoepfe[j].focus();
          }
        }
      }, [
        el('span', { class: 'lw-verlauf-name', text: e.titel }),
        el('span', { class: 'lw-verlauf-zeit', text: zeit })
      ]);
      knoepfe.push(knopf);
      liste.appendChild(el('li', { class: 'lw-verlauf-zeile' + (aktuell ? ' ist-aktiv' : '') + (blass ? ' ist-vor' : '') }, [knopf]));
    });
    ziel.appendChild(el('div', { class: 'lw-verlauf-kopf' }, [
      el('span', { class: 'lw-text-leise', text: v.schritte.length ? (v.stand + ' von ' + v.schritte.length + ' Schritten') : 'Noch keine Änderungen.' })
    ]));
    ziel.appendChild(liste);
    if (fokusNr != null) {
      var f = knoepfe[fokusNr];
      fokusNr = null;
      if (f) setTimeout(function () { try { f.focus(); } catch (e) { /* egal */ } }, 0);
    }
  }

  /* Bereich neu zeichnen, wenn sich der Verlauf ändert (nur wenn er sichtbar ist; das Panel prüft das selbst) */
  LW.an('verlauf', function () {
    if (LW.panelNeu) LW.panelNeu();
    if (LW.bereiche && LW.bereiche.zeichneUnten) LW.bereiche.zeichneUnten();
  });

  if (LW.bereiche && LW.bereiche.registriere) {
    LW.bereiche.registriere({
      id: 'verlauf',
      name: 'Verlauf',
      symbol: 'verlauf',
      prio: 35,
      sig: true,
      /* D3 (Entscheid David 29.11.): kein Reiter mehr rechts; der Verlauf ist ein Knopf im Kopf neben der Suche (LW.verlaufKnopf).
         Angemeldet bleibt der Bereich für das Andocken unten und die Tests. */
      sichtbarWenn: function () { return !!(LW.bereiche && LW.bereiche.gestapelt && LW.bereiche.gestapelt() === 'verlauf'); },
      zeichne: zeichne
    });
  }

  /* ---------- D3: Klappliste am Knopf im Kopf ----------
     Nicht modal: Klick auf einen Schritt springt und lässt die Liste offen (man sieht den neuen Stand); Esc, Klick daneben
     oder nochmals der Knopf schliessen. Fokus beim Öffnen auf dem aktuellen Stand, beim Schliessen zurück auf den Knopf. */
  var klapp = null, klappAnker = null;
  function klappZeichne() {
    if (!klapp) return;
    var innen = klapp.querySelector('.lw-verlauf-klapp-innen');
    innen.textContent = '';
    zeichne(innen);
  }
  function klappZu(fokusZurueck) {
    if (!klapp) return;
    klapp.remove(); klapp = null;
    document.removeEventListener('mousedown', aussen, true);
    document.removeEventListener('keydown', escUeberall, true);
    if (klappAnker) {
      klappAnker.setAttribute('aria-expanded', 'false');
      if (fokusZurueck && document.contains(klappAnker)) klappAnker.focus();
    }
  }
  /* Esc schliesst die Liste, auch wenn nach einem Sprung der Fokus im Dokument liegt (Befund Opus A) */
  function escUeberall(ev) {
    if (!klapp || ev.key !== 'Escape') return;
    ev.preventDefault(); ev.stopPropagation(); klappZu(true);
  }
  function aussen(ev) {
    if (!klapp) return;
    if (klapp.contains(ev.target) || (klappAnker && klappAnker.contains(ev.target))) return;
    klappZu(false);
  }
  function klappAuf(anker) {
    klappZu(false);
    klappAnker = anker || null;
    var lage = document.getElementById('lw-menues') || document.body;
    klapp = el('div', { class: 'lw-menu lw-glas lw-glas--vorn lw-verlauf-klapp', role: 'dialog', 'aria-label': 'Verlauf' }, [
      el('div', { class: 'lw-verlauf-klapp-titel', text: 'Verlauf: Klick springt zu diesem Stand' }),
      el('div', { class: 'lw-verlauf-klapp-innen' })
    ]);
    klapp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); klappZu(true); }
      else if (ev.key === 'Tab') klappZu(false);
    });
    lage.appendChild(klapp);
    fokusNr = LW.zustand.doc ? LW.verlaufListe().stand : null;
    klappZeichne();
    var r = anker ? anker.getBoundingClientRect() : { right: window.innerWidth - 16, bottom: 56 };
    var k = klapp.getBoundingClientRect();
    klapp.style.left = Math.max(8, Math.min(r.right - k.width, window.innerWidth - k.width - 8)) + 'px';
    klapp.style.top = Math.max(8, Math.min(r.bottom + 8, window.innerHeight - k.height - 8)) + 'px';
    if (anker) anker.setAttribute('aria-expanded', 'true');
    document.addEventListener('mousedown', aussen, true);
    document.addEventListener('keydown', escUeberall, true);
  }
  /* Nach einem Sprung neu zeichnen; der Fokus bleibt auf dem gewählten Schritt (zeichne setzt ihn über fokusNr) */
  LW.an('verlauf', function () {
    if (!klapp) return;
    var a = document.activeElement;
    if (fokusNr == null && a && klapp.contains(a) && a.getAttribute('data-nr')) fokusNr = +a.getAttribute('data-nr');
    if (fokusNr == null) fokusNr = LW.verlaufListe().stand;
    klappZeichne();
  });

  /* Fertiger Knopf für den Kopf (Opus A setzt ihn links neben die Suche) */
  LW.verlaufKnopf = function () {
    var k = el('button', { type: 'button', id: document.getElementById('lw-kopf-verlauf') ? null : 'lw-kopf-verlauf', class: 'lw-symbolknopf lw-w lw-verlauf-knopf', 'aria-label': 'Verlauf', 'aria-haspopup': 'dialog', 'aria-expanded': 'false',
      data: { tipp: 'Verlauf: alle Schritte, Klick springt zurück', 'verlauf-knopf': '1' } }, [ui.sym('verlauf')]);
    k.addEventListener('click', function () { if (klapp && klappAnker === k) klappZu(true); else klappAuf(k); });
    return k;
  };
  function anker() {
    return document.querySelector('[data-verlauf-knopf]') || document.querySelector('#lw-kopf [aria-label="Rückgängig"]') || document.getElementById('lw-kopf-suche');
  }

  /* Befehl «Verlauf» (Befehlsfeld, Band Ansicht): öffnet die Klappliste am Knopf im Kopf */
  LW.befehl('verlauf.zeigen', {
    titel: 'Verlauf',
    aktiv: function () { return LW.zustand.doc ? true : 'Öffne zuerst ein Dokument.'; },
    gedrueckt: function () { return !!klapp; },
    ausfuehren: function () {
      if (klapp) { klappZu(true); return true; }
      klappAuf(anker());
      return true;
    }
  });
})();
