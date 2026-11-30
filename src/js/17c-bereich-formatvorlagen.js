/* == 17c-bereich-formatvorlagen.js: Formatvorlagen-Bereich rechts (aus O-04, registriert in O-07 LW.bereiche).
   Zeigt aktuelle Formatvorlage, Verwalten-Knopf, Formatierung löschen, Filter (Empfohlen / Alle) und die Liste aller
   Formatvorlagen in ihrer eigenen Darstellung. Klick weist per vorlage.setzen zu (ohne Auswahlverlust).
   K-05d: Weicht der Absatz von seiner Formatvorlage ab, steht «+» hinter dem Namen («Standard+»), dazu «Abweichungen löschen» und «Neu definieren».
   Führungslinien für Formatvorlagen warten noch. == */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, ui = LW.ui, el = ui.el;
  var filterArt = 'empfohlen';   // 'empfohlen' | 'alle'

  function vorlageFarbe(doc, v) {
    if (!v || !v.farbe) return '#2C100E';
    return LW.farbe ? LW.farbe(doc, v.farbe, '#2C100E') : v.farbe;
  }

  /* Prüft, ob mehrere Absätze mit unterschiedlichen Formatvorlagen markiert sind. */
  function aktuelleLage() {
    var doc = LW.zustand.doc;
    if (!doc) return { status: 'kein-doc', id: null, vorlage: null };
    var a = E && E.auswahl ? E.auswahl() : null;
    if (!a || !a.blockIds || !a.blockIds.length) return { status: 'kein-text', id: null, vorlage: null };
    var ids = {}, absaetze = 0, abweichung = false;
    a.blockIds.forEach(function (bid) {
      var f = LW.block ? LW.block(bid) : null;
      if (f && f.block && f.block.typ === 'absatz') {
        absaetze += 1;
        if (LW.abweichung && LW.abweichung(f.block)) abweichung = true;
        ids[f.block.vorlage || 'standard'] = 1;
      }
    });
    if (!absaetze) return { status: 'kein-text', id: null, vorlage: null };
    var k = Object.keys(ids);
    if (k.length > 1) return { status: 'gemischt', id: null, vorlage: null, abweichung: abweichung };
    var id = k[0];
    return { status: 'eindeutig', id: id, vorlage: (doc.vorlagen && doc.vorlagen[id]) || null, abweichung: abweichung };
  }

  function benutzteVorlagen(doc) {
    var da = {};
    if (!doc || !Array.isArray(doc.seiten)) return da;
    doc.seiten.forEach(function (s) {
      (s.rahmen || []).forEach(function (r) {
        ((LW.rahmenBloecke ? LW.rahmenBloecke(r, doc) : r['bloecke']) || []).forEach(function (b) { if (b && b.vorlage) da[b.vorlage] = 1; });   /* auch Blöcke im Textfluss (doc.stories) */
      });
    });
    return da;
  }

  function gefilterteListe(doc) {
    var alle = LW.vorlagenListe ? LW.vorlagenListe() : [];
    if (filterArt === 'alle' || !doc) return alle;
    var genutzt = benutzteVorlagen(doc);
    var praes = doc.art === 'praesentation';
    /* Arbeitsblatt-Designs (Ziel 4): mit Blatt-Design zuerst die Vorlagen des Designs (Marke ausDesign), danach genutzte andere */
    var bd = doc.blattDesign && doc.blattDesign.id;
    if (bd) {
      var vomDesign = alle.filter(function (v) { return v && v.ausDesign === bd; });
      return vomDesign.concat(alle.filter(function (v) { return v && v.ausDesign !== bd && genutzt[v.id]; }));
    }
    return alle.filter(function (v) {
      if (genutzt[v.id]) return true;
      if (!praes && (v.id === 'folientitel' || v.id === 'folientext')) return false;
      return true;
    });
  }

  /* Wunsch Mitarbeiter 1: abgeleitete Vorlagen (Feld basis, NX-02) tragen Grösse/Schrift oft nicht selbst: aufgelöste Werte zeigen */
  function werte(doc, v) { return (v && LW.vorlageWerte && LW.vorlageWerte(doc || LW.zustand.doc, v.id)) || v || {}; }
  function basisText(doc, v) { var b = v && v.basis, vs = (doc || LW.zustand.doc || {}).vorlagen || {}; return b && vs[b] ? ' · Basiert auf ' + (vs[b].name || b) : ''; }
  function zeigeVorschauStil(doc, v) {
    v = werte(doc, v);
    var px = Math.min(18, Math.max(12, Math.round((+v.groesse || 12) * 1.1)));
    return {
      fontFamily: v.schrift || 'Century Gothic',
      fontWeight: v.fett ? '700' : '400',
      fontStyle: v.kursiv ? 'italic' : 'normal',
      color: vorlageFarbe(doc, v),
      fontSize: px + 'px'
    };
  }

  function zeichne(ziel) {
    var doc = LW.zustand.doc;
    if (!doc) {
      ziel.appendChild(el('p', { class: 'lw-kachel lw-text-leise', text: 'Öffne zuerst ein Dokument.' }));
      return;
    }
    var lage = aktuelleLage();
    var gesperrt = !!LW.gesperrt();

    /* 1. Aktuelle Formatvorlage */
    var aktKachel = el('div', { class: 'lw-kachel lw-feldgruppe lw-fv-aktuell' }, [
      el('h3', { text: 'Aktuelle Formatvorlage' })
    ]);
    if (lage.status === 'eindeutig' && lage.vorlage) {
      aktKachel.appendChild(el('div', { class: 'lw-fv-vorschau lw-hell' }, [
        el('span', { class: 'lw-fv-vorschau-name', style: zeigeVorschauStil(doc, lage.vorlage), text: lage.vorlage.name + (lage.abweichung ? '+' : '') }),
        el('span', { class: 'lw-fv-vorschau-meta', text: (werte(doc, lage.vorlage).schrift || 'Inter') + ' · ' + werte(doc, lage.vorlage).groesse + ' pt' + basisText(doc, lage.vorlage) })
      ]));
    } else if (lage.status === 'gemischt') {
      aktKachel.appendChild(el('p', { class: 'lw-text-leise', text: 'Mehrere Formatvorlagen sind gewählt.' }));
    } else {
      aktKachel.appendChild(el('p', { class: 'lw-text-leise', text: 'Setze die Schreibmarke in einen Absatz.' }));
    }
    var aktionZeile = el('div', { class: 'lw-fv-aktionen' });
    var knVerwalten = el('button', {
      type: 'button',
      class: 'lw-knopf lw-knopf--ghost lw-fv-knopf',
      text: 'Formatvorlagen verwalten …',
      on: { click: function () { LW.fuehreAus('vorlagen.verwalten'); } }
    });
    if (LW.befehlAktiv && LW.befehlAktiv('vorlagen.verwalten') !== true) {
      knVerwalten.setAttribute('aria-disabled', 'true');
    }
    var wegAktiv = LW.befehlAktiv ? LW.befehlAktiv('text.format-weg') : true;
    var knWeg = el('button', {
      type: 'button',
      class: 'lw-knopf lw-knopf--ghost lw-fv-knopf',
      text: 'Formatierung löschen',
      on: {
        mousedown: function (e) { e.preventDefault(); },
        click: function () { LW.fuehreAus('text.format-weg'); }
      }
    });
    if (wegAktiv !== true) {
      knWeg.setAttribute('aria-disabled', 'true');
      knWeg.title = typeof wegAktiv === 'string' ? wegAktiv : 'Setze zuerst die Schreibmarke in einen Text.';
    }
    aktionZeile.appendChild(knVerwalten);
    aktionZeile.appendChild(knWeg);
    if (lage.abweichung && !gesperrt) {   /* K-05d: nur, wenn es etwas zu löschen oder zu übernehmen gibt */
      [['Abweichungen löschen', 'vorlage.abweichungen-loeschen'], ['Neu definieren', 'vorlage.neu-definieren']].forEach(function (x) {
        aktionZeile.appendChild(el('button', {
          type: 'button', class: 'lw-knopf lw-knopf--ghost lw-fv-knopf', text: x[0],
          on: { mousedown: function (e) { e.preventDefault(); }, click: function () { LW.fuehreAus(x[1]); if (LW.panelSofort) LW.panelSofort(); if (LW.bereiche && LW.bereiche.zeichneUnten) LW.bereiche.zeichneUnten(); } }
        }));
      });
    }
    aktKachel.appendChild(aktionZeile);
    if (lage.status === 'eindeutig' && lage.vorlage && !gesperrt && LW.vorlageBasisMoeglich) aktKachel.appendChild(basisFeld(doc, lage.id));
    ziel.appendChild(aktKachel);

    /* Arbeitsblatt-Designs: welches Blatt-Design gilt */
    if (doc.blattDesign && doc.blattDesign.id) ziel.appendChild(el('p', { class: 'lw-fv-design lw-text-leise', data: { blattdesign: doc.blattDesign.id }, text: 'Design: ' + (doc.blattDesign.name || doc.blattDesign.id) }));
    /* 2. Filter Empfohlen / Alle */
    var filterWahl = el('select', { class: 'lw-auswahl lw-fv-filter', 'aria-label': 'Angezeigte Formatvorlagen' }, [
      el('option', { value: 'empfohlen', text: 'Liste: Empfohlen' }),
      el('option', { value: 'alle', text: 'Liste: Alle' })
    ]);
    filterWahl.value = filterArt;
    filterWahl.addEventListener('change', function () {
      filterArt = filterWahl.value;
      if (LW.panelNeu) LW.panelNeu();
      if (LW.bereiche && LW.bereiche.zeichneUnten) LW.bereiche.zeichneUnten();
    });
    ziel.appendChild(el('div', { class: 'lw-fv-filter-zeile' }, [filterWahl]));

    /* 3. Liste aller Formatvorlagen in ihrer eigenen Darstellung */
    var vorlagen = gefilterteListe(doc);
    var listeEl = el('div', { class: 'lw-fv-liste', role: 'listbox', 'aria-label': 'Formatvorlagen anwenden' });
    var kannSetzen = !gesperrt && lage.status !== 'kein-text';
    vorlagen.forEach(function (v) {
      var gew = lage.status === 'eindeutig' && lage.id === v.id;
      var k = el('button', {
        type: 'button',
        role: 'option',
        class: 'lw-fv-eintrag lw-hell' + (gew ? ' ist-aktiv' : ''),
        'aria-selected': gew ? 'true' : 'false',
        'aria-disabled': kannSetzen ? null : 'true',
        title: kannSetzen ? v.name + ' (' + (werte(doc, v).schrift || 'Inter') + ', ' + werte(doc, v).groesse + ' pt' + basisText(doc, v) + ') zuweisen' : 'Setze zuerst die Schreibmarke in einen Absatz.',
        data: { vorlage: v.id }
      }, [
        el('span', { class: 'lw-fv-probe', style: zeigeVorschauStil(doc, v), text: v.name }),
        el('span', { class: 'lw-fv-groesse', text: werte(doc, v).groesse + ' pt' })
      ]);
      k.addEventListener('mousedown', function (e) { e.preventDefault(); });
      k.addEventListener('click', function () {
        if (!kannSetzen) {
          ui.toast(gesperrt ? (typeof LW.gesperrt() === 'string' ? LW.gesperrt() : 'Das geht gerade nicht.') : 'Setze zuerst die Schreibmarke in einen Absatz.', 'hinweis');
          return;
        }
        LW.fuehreAus('vorlage.setzen', v.id);
        if (LW.panelSofort) LW.panelSofort();
        if (LW.bereiche && LW.bereiche.zeichneUnten) LW.bereiche.zeichneUnten();
      });
      listeEl.appendChild(k);
    });
    listeEl.addEventListener('keydown', function (e) {
      var alle = Array.prototype.slice.call(listeEl.querySelectorAll('.lw-fv-eintrag'));
      var i = alle.indexOf(document.activeElement);
      if (i < 0) return;
      var zielIdx = e.key === 'ArrowDown' ? Math.min(alle.length - 1, i + 1)
        : e.key === 'ArrowUp' ? Math.max(0, i - 1)
        : e.key === 'Home' ? 0
        : e.key === 'End' ? alle.length - 1 : -1;
      if (zielIdx < 0) return;
      e.preventDefault();
      alle[zielIdx].focus();
    });
    ziel.appendChild(listeEl);
    ziel.appendChild(zeichenAbschnitt(doc, !!gesperrt, kannSetzen));   /* Bau A-fv: Zeichenvorlagen anwenden und verwalten */
    if (LW.nummerierungAbschnitt) ziel.appendChild(LW.nummerierungAbschnitt(doc, !!gesperrt));   /* Runde 7, M2-B (NF-01): Abschnitt «Listen» (12c-nummerierung.js) */
    if (LW.objektformate && LW.objektformate.abschnitte) { try { ziel.appendChild(LW.objektformate.abschnitte(doc, !!gesperrt)); } catch (err) { console.error('LW Objektformate', err); } }   /* Runde 7, M2-B (NF-03): «Objektformate», «Tabellenformate», «Zellenformate» (13i-objektformate.js) */
  }


  /* ---------- Bau A-fv: «Basiert auf» der aktuellen Formatvorlage wählbar ---------- */
  function basisFeld(doc, id) {
    var vs = doc.vorlagen || {}, v = vs[id];
    var opt = [el('option', { value: '', text: 'Keine (eigenständig)' })];
    Object.keys(vs).forEach(function (k) {
      if (k === id || !LW.vorlageBasisMoeglich(doc, id, k)) return;
      opt.push(el('option', { value: k, text: vs[k].name || k }));
    });
    var sel = el('select', { class: 'lw-auswahl', 'aria-label': 'Basiert auf', data: { feld: 'basis' } }, opt);
    sel.value = v && v.basis && vs[v.basis] ? v.basis : '';
    sel.addEventListener('change', function () {
      var w = sel.value || null;
      if (w && !LW.vorlageBasisMoeglich(LW.zustand.doc, id, w)) return;
      LW.aendern('Basis der Formatvorlage', function (d) { if (d.vorlagen[id]) d.vorlagen[id].basis = w; }, { seiten: [] });
      if (LW.panelSofort) LW.panelSofort();
      if (LW.bereiche && LW.bereiche.zeichneUnten) LW.bereiche.zeichneUnten();
    });
    return el('label', { class: 'lw-feld lw-fv-basis' }, [el('span', { class: 'lw-text-leise', text: 'Basiert auf' }), sel]);
  }

  /* ---------- Bau A-fv: Zeichenvorlagen (für einzelne Wörter) ---------- */
  function zeichenVorschau(doc, v) {
    var w = (LW.vorlageWerte && LW.vorlageWerte({ vorlagen: LW.zeichenvorlagen(doc) }, v.id)) || v;
    var st = { fontFamily: w.schrift || '', fontWeight: w.fett ? '700' : '400', fontStyle: w.kursiv ? 'italic' : 'normal', color: w.farbe ? vorlageFarbe(doc, w) : '', fontSize: '14px' };
    if (w.unterstrichen === 'gepunktet') st.textDecoration = 'underline dotted'; else if (w.unterstrichen === true || w.unterstrichen === 'einfach') st.textDecoration = 'underline';
    return st;
  }
  function zeichenAbschnitt(doc, gesperrt, kannSetzen) {
    var box = el('div', { class: 'lw-kachel lw-feldgruppe lw-fv-zeichen' }, [el('h3', { text: 'Zeichenvorlagen' })]);
    var liste = el('div', { class: 'lw-fv-liste', role: 'listbox', 'aria-label': 'Zeichenvorlagen anwenden' });
    var zl = LW.zeichenvorlagenListe ? LW.zeichenvorlagenListe() : [], bdz = doc.blattDesign && doc.blattDesign.id;
    if (bdz) zl = zl.filter(function (v) { return v.ausDesign === bdz; }).concat(zl.filter(function (v) { return v.ausDesign !== bdz; }));   /* Zeichenvorlagen des Blatt-Designs zuerst */
    zl.forEach(function (v) {
      var k = el('button', { type: 'button', role: 'option', class: 'lw-fv-eintrag lw-hell', data: { zeichenvorlage: v.id }, title: v.name + ' auf den markierten Text anwenden' }, [
        el('span', { class: 'lw-fv-probe', style: zeichenVorschau(doc, v), text: v.name })]);
      k.addEventListener('mousedown', function (e) { e.preventDefault(); });
      k.addEventListener('click', function () {
        if (gesperrt) { ui.toast('Das geht gerade nicht.', 'hinweis'); return; }
        LW.fuehreAus('zeichenvorlage.setzen', v.id);
        if (LW.panelSofort) LW.panelSofort();
      });
      liste.appendChild(k);
    });
    box.appendChild(liste);
    box.appendChild(el('div', { class: 'lw-fv-aktionen' }, [
      el('button', { type: 'button', class: 'lw-knopf lw-knopf--ghost lw-fv-knopf', text: 'Zeichenvorlagen verwalten …', data: { knopf: 'zeichenvorlagen-verwalten' }, on: { click: function () { LW.fuehreAus('zeichenvorlagen.verwalten'); } } })]));
    return box;
  }
  LW.befehl('zeichenvorlagen.verwalten', {
    titel: 'Zeichenvorlagen verwalten', versteckt: false,
    aktiv: function () { return LW.zustand.doc ? (LW.zustand.modus === 'bearbeiten' ? true : 'Nur im Modus «Bearbeiten» möglich.') : 'Öffne zuerst ein Dokument.'; },
    ausfuehren: function () {
      var gewaehlt = null, liste = el('div', { class: 'lw-vorlagen-liste', role: 'listbox', 'aria-label': 'Zeichenvorlagen' }), form = el('div', { class: 'lw-vorlagen-form' });
      function alle() { return LW.zeichenvorlagen(LW.zustand.doc); }
      function setze(id, feld, wert, titel) {
        LW.aendern(titel || 'Zeichenvorlage ändern', function (d) {
          if (!d.vorlagen[id] && LW.zeichenvorlageSicherstellen) LW.zeichenvorlageSicherstellen(d, id);
          var v = d.vorlagen[id]; if (!v) return;
          if (wert === undefined || wert === null || wert === '') delete v[feld]; else v[feld] = wert;
        }, { seiten: [] });
        zeichneListe();
      }
      function dreiwahl(label, feld, v) {
        var sel = el('select', { class: 'lw-auswahl', data: { feld: feld } }, [['', 'Wie der Absatz'], ['ja', 'Ja'], ['nein', 'Nein']].map(function (o) { return el('option', { value: o[0], text: o[1] }); }));
        sel.value = v[feld] === true ? 'ja' : v[feld] === false ? 'nein' : '';
        sel.addEventListener('change', function () { setze(gewaehlt, feld, sel.value === '' ? undefined : sel.value === 'ja', 'Zeichenvorlage ändern'); });
        return el('label', { class: 'lw-feld' }, [el('span', { text: label }), sel]);
      }
      function zeichneListe() {
        liste.textContent = '';
        var z = alle(); if (!gewaehlt || !z[gewaehlt]) gewaehlt = Object.keys(z)[0] || null;
        Object.keys(z).forEach(function (id) {
          var b = el('button', { type: 'button', role: 'option', class: 'lw-vorlagen-eintrag' + (id === gewaehlt ? ' ist-aktiv' : ''), 'aria-selected': id === gewaehlt ? 'true' : 'false', data: { zeichenvorlage: id } }, [el('span', { style: zeichenVorschau(LW.zustand.doc, z[id]), text: z[id].name || id })]);
          b.addEventListener('click', function () { gewaehlt = id; zeichneListe(); zeichneForm(); });
          liste.appendChild(b);
        });
      }
      function zeichneForm() {
        form.textContent = '';
        var doc = LW.zustand.doc, z = alle(), v = gewaehlt ? z[gewaehlt] : null;
        if (!v) { form.appendChild(el('p', { class: 'lw-text-leise', text: 'Lege mit «Neue Zeichenvorlage» eine an.' })); return; }
        var name = el('input', { class: 'lw-eingabe', type: 'text', value: v.name || '', data: { feld: 'name' } });
        name.addEventListener('change', function () { if (name.value.trim()) setze(gewaehlt, 'name', name.value.trim(), 'Zeichenvorlage umbenennen'); });
        form.appendChild(el('label', { class: 'lw-feld' }, [el('span', { text: 'Name' }), name]));
        var sch = el('select', { class: 'lw-auswahl', data: { feld: 'schrift' } }, [el('option', { value: '', text: 'Wie der Absatz' })].concat((LW.SCHRIFTEN || []).map(function (n) { return el('option', { value: n, text: n }); })));
        sch.value = v.schrift || '';
        sch.addEventListener('change', function () { setze(gewaehlt, 'schrift', sch.value || undefined); });
        form.appendChild(el('label', { class: 'lw-feld' }, [el('span', { text: 'Schrift' }), sch]));
        var gr = el('input', { class: 'lw-eingabe', type: 'number', min: 4, max: 96, step: 0.5, value: v.groesse ? String(v.groesse) : '', placeholder: 'wie der Absatz', data: { feld: 'groesse' } });
        gr.addEventListener('change', function () { var n = parseFloat(gr.value); setze(gewaehlt, 'groesse', isNaN(n) || gr.value === '' ? undefined : Math.max(4, Math.min(96, n))); });
        form.appendChild(el('label', { class: 'lw-feld' }, [el('span', { text: 'Grösse (pt)' }), gr]));
        var fa = el('input', { type: 'color', class: 'lw-eingabe', value: /^#[0-9a-fA-F]{6}$/.test(v.farbe || '') ? v.farbe : '#2C100E', data: { feld: 'farbe' } });
        var fan = el('input', { type: 'checkbox', data: { feld: 'farbe-an' } }); fan.checked = !!v.farbe;
        fa.addEventListener('change', function () { fan.checked = true; setze(gewaehlt, 'farbe', fa.value.toUpperCase()); });
        fan.addEventListener('change', function () { setze(gewaehlt, 'farbe', fan.checked ? fa.value.toUpperCase() : undefined); });
        form.appendChild(el('label', { class: 'lw-feld lw-feld--zeile' }, [fan, el('span', { text: 'Eigene Farbe' }), fa]));
        form.appendChild(dreiwahl('Fett', 'fett', v));
        form.appendChild(dreiwahl('Kursiv', 'kursiv', v));
        var un = el('select', { class: 'lw-auswahl', data: { feld: 'unterstrichen' } }, [['', 'Nein'], ['einfach', 'Einfach'], ['gepunktet', 'Gepunktet']].map(function (o) { return el('option', { value: o[0], text: o[1] }); }));
        un.value = v.unterstrichen === 'gepunktet' ? 'gepunktet' : (v.unterstrichen === true || v.unterstrichen === 'einfach') ? 'einfach' : '';
        un.addEventListener('change', function () { setze(gewaehlt, 'unterstrichen', un.value || undefined); });
        form.appendChild(el('label', { class: 'lw-feld' }, [el('span', { text: 'Unterstrichen' }), un]));
        /* Basiert auf (nur andere Zeichenvorlagen; die Vorlage muss dafür im Dokument stehen) */
        if (doc.vorlagen[gewaehlt] && LW.vorlageBasisMoeglich) {
          var ba = el('select', { class: 'lw-auswahl', data: { feld: 'basis' } }, [el('option', { value: '', text: 'Keine (eigenständig)' })]);
          Object.keys(z).forEach(function (k) { if (k !== gewaehlt && doc.vorlagen[k] && LW.vorlageBasisMoeglich(doc, gewaehlt, k)) ba.appendChild(el('option', { value: k, text: z[k].name || k })); });
          ba.value = v.basis && doc.vorlagen[v.basis] ? v.basis : '';
          ba.addEventListener('change', function () { setze(gewaehlt, 'basis', ba.value || null, 'Basis der Zeichenvorlage'); zeichneForm(); });
          form.appendChild(el('label', { class: 'lw-feld' }, [el('span', { text: 'Basiert auf' }), ba]));
        }
        var weg = ui.knopf('Zeichenvorlage löschen', 'ghost', function () {
          if (v.fest === true) { ui.toast('Diese Zeichenvorlage ist eingebaut und bleibt.', 'hinweis'); return; }
          var id = gewaehlt;
          LW.aendern('Zeichenvorlage löschen', function (d) {
            Object.keys(d.vorlagen).forEach(function (k) { if (d.vorlagen[k] && d.vorlagen[k].basis === id) d.vorlagen[k].basis = null; });
            delete d.vorlagen[id];
          }, { seiten: [] });
          gewaehlt = null; zeichneListe(); zeichneForm();
        });
        form.appendChild(weg);
      }
      var neu = ui.knopf('Neue Zeichenvorlage', 'ghost', function () {
        var id = LW.neueId('z');
        LW.aendern('Neue Zeichenvorlage', function (d) { d.vorlagen[id] = { id: id, name: 'Neue Zeichenvorlage', art: 'zeichen', fett: true, fest: false }; }, { seiten: [] });
        gewaehlt = id; zeichneListe(); zeichneForm();
        var n = form.querySelector('[data-feld="name"]'); if (n) { n.focus(); n.select(); }
      }, 'plus');
      zeichneListe(); zeichneForm();
      ui.dialog({ titel: 'Zeichenvorlagen', breite: 640, klasse: 'lw-dialog--vorlagen', ohneEnter: true,
        inhalt: el('div', { class: 'lw-vorlagen' }, [el('div', { class: 'lw-vorlagen-spalte' }, [liste, neu]), form]),
        knoepfe: [{ text: 'Schliessen', art: 'ghost' }] });
      return true;
    }
  });

  /* Bereich in O-07 registrieren */
  if (LW.bereiche && LW.bereiche.registriere) {
    LW.bereiche.registriere({
      id: 'formatvorlagen',
      name: 'Formatvorlagen',
      symbol: 'vorlagen',
      prio: 25,
      sig: true,
      /* D1 (Entscheid David 29.11.): kein Reiter mehr in der rechten Leiste, die Formatvorlagen stehen oben im Band.
         Der Bereich bleibt angemeldet (Andocken unten und Tests), erscheint aber nicht als Reiter. */
      sichtbarWenn: function () { return false; },
      zeichne: zeichne
    });
  }

  /* D1: Der Befehl bleibt für Band (14c, 14f) und alte Aufrufe, öffnet aber das Fenster «Formatvorlagen» (vorlagen.verwalten, 12-text.js).
     In ⌘K nicht doppelt (versteckt), dort steht «Formatvorlagen» schon. */
  LW.befehl('formatvorlagen.bereich', {
    titel: 'Formatvorlagen', versteckt: true,
    aktiv: function () { return LW.befehle['vorlagen.verwalten'] ? LW.befehlAktiv('vorlagen.verwalten') : 'Öffne zuerst ein Dokument.'; },
    ausfuehren: function () { return LW.fuehreAus('vorlagen.verwalten'); }
  });
})();
