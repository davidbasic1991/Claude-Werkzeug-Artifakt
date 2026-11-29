/* == 58d-meine-bilder.js: «Meine Bilder» im Einfüge-Panel (Wunsch David 29.11.2026). ==
   Eigene Illustrationen (z. B. Gouache-Bilder) einmal ablegen, danach wie jeden Baustein aus dem Panel einfügen.
   Ablage: Sammlung 'meinebilder' (LW.ablage.sammlungSpeichern) = { v:1, liste:[{ id, mid, name, thumb, bpx, hpx, typ }] }.
   Jedes Bild liegt als Medium mit eigenem Besitzer 'mb-<id>' (LW.medien.speichere): kein Dokument besitzt es, darum löscht
   medienFreigeben(Dokument-ID) es nie. Eingefügt wird eine Kopie als freies Bild (Befehl bild.frei), das dem Dokument gehört.
   Kacheln: Kategorien 'bilder' und 'eigene', Gruppe «Meine Bilder». Rechtsklick oder «Meine Bilder verwalten»: umbenennen, entfernen. == */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el, P = LW.einfuegePanel, M = LW.medien;
  if (!P || !M || !LW.ablage) return;
  var NAME = 'meinebilder', GRUPPE = 'Meine Bilder', MAX_BILDER = 300, MAX_BYTES = 25 * 1024 * 1024, THUMB = 200;
  var liste = [], geladen = false, registriert = {}, weg = {};

  /* ---------- Sammlung (alles nacheinander) ---------- */
  var reihe = Promise.resolve();
  function nacheinander(fn) { var p = reihe.then(fn); reihe = p.catch(function () {}); return p; }
  function sauber(roh) {
    var aus = [], ids = {};
    if (roh && typeof roh === 'object' && Array.isArray(roh.liste)) roh.liste.forEach(function (x) {
      if (!x || typeof x.id !== 'string' || typeof x.mid !== 'string' || ids[x.id]) return;
      ids[x.id] = 1;
      aus.push({ id: x.id, mid: x.mid, name: typeof x.name === 'string' && x.name.trim() ? x.name.trim().slice(0, 80) : 'Bild',
        thumb: typeof x.thumb === 'string' && /^data:image\//.test(x.thumb) ? x.thumb : '', bpx: +x.bpx || 0, hpx: +x.hpx || 0, typ: typeof x.typ === 'string' ? x.typ : '' });
    });
    return aus.slice(0, MAX_BILDER);
  }
  function lade() {
    return LW.ablage.sammlungLaden(NAME).then(sauber, function (e) {
      if (e instanceof SyntaxError) return [];
      throw e;
    });
  }
  /* aendere(fn(liste) -> neue Liste): lädt frisch, ändert, speichert, meldet. Bei Ladefehler wird nichts überschrieben. */
  function aendere(fn) {
    return nacheinander(function () {
      return lade().then(function (l) {
        var neu = fn(l.slice()); if (!neu) return l;
        return LW.ablage.sammlungSpeichern(NAME, { v: 1, liste: neu }).then(function () { liste = neu; geladen = true; synchron(); LW.melde('meine-bilder-geaendert'); return neu; });
      });
    });
  }
  function melde(was, e) { if (ui.fehler) ui.fehler(was, e); else ui.toast(was + '.', 'fehler'); }

  /* ---------- Bilder aufnehmen ---------- */
  function ladeBild(url) {
    return new Promise(function (ok, nein) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { nein(new Error('Das Bild lässt sich nicht lesen.')); }; i.src = url; });
  }
  function miniatur(m) {
    return ladeBild(m.dataUrl).then(function (img) {
      var b = img.naturalWidth || m.bpx || 1, h = img.naturalHeight || m.hpx || 1, f = Math.min(1, THUMB / Math.max(b, h));
      var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b * f)); c.height = Math.max(1, Math.round(h * f));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/png');
    });
  }
  function ohneEndung(n) { return String(n || 'Bild').replace(/\.[A-Za-z0-9]{1,5}$/, '').trim() || 'Bild'; }
  function ablegen(datei) {
    if (!/^image\//.test(datei.type || '') && !/\.(png|jpe?g|gif|webp|svg)$/i.test(datei.name || '')) return Promise.reject(new Error('«' + datei.name + '» ist kein Bild.'));
    if (datei.size > MAX_BYTES) return Promise.reject(new Error('«' + datei.name + '» ist zu gross (über 25 MB).'));
    var id = LW.neueId('mb');
    return M.ausBlob(datei, datei.name).then(function (m) { return M.speichere(m, 'mb-' + id); }).then(function (m) {
      return miniatur(m).then(function (thumb) {
        return aendere(function (l) {
          if (l.length >= MAX_BILDER) throw new Error('Meine Bilder ist voll (höchstens ' + MAX_BILDER + ' Bilder).');
          l.push({ id: id, mid: m.id, name: ohneEndung(datei.name), thumb: thumb, bpx: m.bpx, hpx: m.hpx, typ: m.typ }); return l;
        });
      });
    }).catch(function (e) { LW.ablage.medienFreigeben('mb-' + id).catch(function () {}); throw e; });
  }
  function aufnehmen(dateien) {
    dateien = Array.prototype.slice.call(dateien || []); if (!dateien.length) return Promise.resolve(0);
    var ok = 0, fehler = [], p = Promise.resolve();
    dateien.forEach(function (d) { p = p.then(function () { return ablegen(d).then(function () { ok++; }, function (e) { fehler.push(e); }); }); });
    return p.then(function () {
      if (ok) ui.toast(ok === 1 ? 'Das Bild ist in «Meine Bilder» abgelegt.' : ok + ' Bilder sind in «Meine Bilder» abgelegt.', 'ok');
      if (fehler.length) melde(ok ? 'Nicht alle Bilder liessen sich ablegen' : 'Das Bild liess sich nicht ablegen', fehler[0]);
      return ok;
    });
  }
  function dateiWahl() {
    var eingabe = document.createElement('input');
    eingabe.type = 'file'; eingabe.multiple = true; eingabe.accept = 'image/png,image/jpeg,image/gif,image/webp,image/svg+xml';
    eingabe.setAttribute('data-lw-bildwahl', '1'); eingabe.style.display = 'none';
    document.body.appendChild(eingabe);
    eingabe.addEventListener('change', function () { var fs = Array.prototype.slice.call(eingabe.files || []); eingabe.remove(); aufnehmen(fs); });
    eingabe.addEventListener('cancel', function () { eingabe.remove(); });
    eingabe.click();
    return true;
  }

  /* ---------- Einfügen ---------- */
  function einfuegen(b) {
    var g = LW.befehle && LW.befehle['bild.frei'] ? true : null; if (!g) { ui.toast('Diese Funktion ist hier nicht verfügbar.', 'hinweis'); return false; }
    M.hole(b.mid).then(function (m) {
      return LW.fuehreAus('bild.frei', { blob: new Blob([m.bytes()], { type: m.typ }), name: b.name });
    }).then(null, function (e) { melde('Das Bild liess sich nicht einfügen', e); });
    return true;
  }

  /* ---------- Umbenennen, Entfernen ---------- */
  function umbenennen(b) {
    return ui.eingabe('Bild umbenennen', 'Name', b.name, 'Umbenennen').then(function (n) {
      if (!n || n === b.name) return false;
      return aendere(function (l) { var x = l.filter(function (y) { return y.id === b.id; })[0]; if (!x) return null; x.name = n.slice(0, 80); return l; })
        .then(function () { return true; }, function (e) { melde('Das Bild liess sich nicht umbenennen', e); });
    });
  }
  function entfernen(b) {
    return ui.frage('Bild entfernen', 'Soll das Bild «' + b.name + '» aus «Meine Bilder» entfernt werden? Bilder, die du schon in Dokumente eingefügt hast, bleiben dort. Das lässt sich nicht rückgängig machen.', 'Entfernen', 'sperre').then(function (ja) {
      if (!ja) return false;
      return aendere(function (l) { var n = l.filter(function (y) { return y.id !== b.id; }); return n.length === l.length ? null : n; })
        .then(function () { return LW.ablage.medienFreigeben('mb-' + b.id).catch(function () { /* Reste stören nicht */ }); })
        .then(function () { return true; }, function (e) { melde('Das Bild liess sich nicht entfernen', e); });
    });
  }

  /* ---------- Kacheln im Panel ---------- */
  function vorschau(b) {
    return function () {
      var d = el('div', { class: 'lw-ep-mb' });
      d.appendChild(el('img', { src: b.thumb, alt: '', draggable: 'false' }));
      return d;
    };
  }
  function synchron() {
    var neu = {};
    liste.forEach(function (b) { neu[b.id] = 1; });
    Object.keys(registriert).forEach(function (id) {   // entfernte Bilder aus dem Panel nehmen
      if (neu[id]) return;
      ['mb:', 'mbe:'].forEach(function (p) { if (P.entferne) P.entferne(p + id); else verstecke(p + id); });
      delete registriert[id];
    });
    var aktivBild = function (id) {
      return function () {
        if (!liste.some(function (x) { return x.id === id; })) return 'Dieses Bild ist nicht mehr in «Meine Bilder».';   // veraltete Kachel unter «Häufig genutzt»
        return LW.befehle && LW.befehle['bild.frei'] ? true : 'Diese Funktion ist hier nicht verfügbar.';
      };
    };
    // feste Kacheln zuerst, dann die Bilder; alles neu eintragen, damit die Reihenfolge stimmt
    [['bilder', 'mb:'], ['eigene', 'mbe:']].forEach(function (k) {
      P.registriere(k[0], { id: k[1] + 'neu', name: 'Bild zu Meine Bilder hinzufügen', gruppe: GRUPPE, symbol: 'plus', suchwoerter: 'eigene Bilder Illustration Gouache hochladen ablegen Datei', einfuegen: dateiWahl });
      P.registriere(k[0], { id: k[1] + 'verwalten', name: 'Meine Bilder verwalten', gruppe: GRUPPE, symbol: 'bibliothek', suchwoerter: 'eigene Bilder umbenennen entfernen löschen', einfuegen: function () { verwalten(); return true; } });
      liste.forEach(function (b) {
        var e = P.registriere(k[0], { id: k[1] + b.id, name: b.name, gruppe: GRUPPE, suchwoerter: 'Meine Bilder eigenes Bild Illustration ' + b.name, vorschau: vorschau(b), aktiv: aktivBild(b.id), einfuegen: function () { return einfuegen(b); } });
        if (e) e.bildId = b.id;
        registriert[b.id] = 1;
      });
    });
  }
  /* Ersatz, falls das Panel noch keine Funktion zum Entfernen hat: Kachel per CSS ausblenden und nicht mehr einfügbar */
  var versteck = null;
  function verstecke(id) {
    weg[id] = 1;
    if (!versteck) { versteck = document.createElement('style'); versteck.setAttribute('data-lw-mb', '1'); document.head.appendChild(versteck); }
    versteck.textContent = Object.keys(weg).map(function (i) { return '.lw-ep-kachel[data-id="' + i + '"]{display:none}'; }).join('\n');
    var e = P.registriere(id.indexOf('mbe:') === 0 ? 'eigene' : 'bilder', { id: id, name: 'entfernt', gruppe: GRUPPE, symbol: 'plus', aktiv: function () { return 'Dieses Bild wurde entfernt.'; }, einfuegen: function () { return false; } });
    return e;
  }

  /* ---------- Verwalten (Dialog) ---------- */
  var dlg = null;
  function verwalten() {
    if (dlg) return;
    var inhalt = el('div', { class: 'lw-mb-verw' });
    function zeichne() {
      inhalt.textContent = '';
      inhalt.appendChild(el('div', { class: 'lw-mb-kopf' }, [
        el('p', { class: 'lw-text-leise', text: liste.length ? liste.length + (liste.length === 1 ? ' Bild' : ' Bilder') + ' in «Meine Bilder».' : 'Noch keine Bilder abgelegt.' }),
        ui.knopf('Bilder hinzufügen …', 'haupt', function () { dateiWahl(); })
      ]));
      var l = el('ul', { class: 'lw-mb-liste' });
      liste.forEach(function (b) {
        var u = ui.knopf('Umbenennen …', 'ghost', function () { umbenennen(b); });
        var x = ui.knopf('Entfernen …', 'ghost', function () { entfernen(b); });
        u.setAttribute('data-aktion', 'umbenennen'); x.setAttribute('data-aktion', 'entfernen');
        l.appendChild(el('li', { class: 'lw-mb-zeile', data: { id: b.id } }, [
          el('img', { class: 'lw-mb-mini', src: b.thumb, alt: '' }), el('span', { class: 'lw-mb-name', text: b.name }), u, x]));
      });
      inhalt.appendChild(l);
    }
    zeichne();
    var hoerer = function () { if (dlg) zeichne(); };
    LW.an('meine-bilder-geaendert', hoerer);
    dlg = ui.dialog({ titel: 'Meine Bilder verwalten', inhalt: inhalt, breite: 520, knoepfe: [{ text: 'Schliessen', art: 'ghost' }], beimSchliessen: function () { dlg = null; } });
  }

  /* ---------- Rechtsklick auf eine Bildkachel ---------- */
  document.addEventListener('contextmenu', function (ev) {
    var k = ev.target.closest && ev.target.closest('.lw-ep-kachel'); if (!k) return;
    var id = k.getAttribute('data-id') || '', m = /^mbe?:(.+)$/.exec(id); if (!m) return;
    var b = liste.filter(function (x) { return x.id === m[1]; })[0]; if (!b) return;
    ev.preventDefault();
    ui.menu(ev.clientX, ev.clientY, [
      { text: 'Umbenennen …', aktion: function () { umbenennen(b); } },
      { text: 'Entfernen …', aktion: function () { entfernen(b); } }
    ], { titel: 'Bild ' + b.name });
  });

  /* ---------- Bilddateien ins Panel ziehen ---------- */
  function hatDateien(ev) { return ev.dataTransfer && Array.prototype.indexOf.call(ev.dataTransfer.types || [], 'Files') >= 0; }
  function imPanel(ev) { return ev.target && ev.target.closest && ev.target.closest('#lw-einfuegepanel'); }
  document.addEventListener('dragover', function (ev) { if (hatDateien(ev) && imPanel(ev)) { ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; } }, true);
  document.addEventListener('drop', function (ev) {
    if (!hatDateien(ev) || !imPanel(ev)) return;
    ev.preventDefault(); ev.stopPropagation();
    aufnehmen(ev.dataTransfer.files);
  }, true);

  /* ---------- Start ---------- */
  synchron();   // feste Kacheln sofort, die Bilder nach dem Laden
  function start() {
    nacheinander(function () { return lade(); }).then(function (l) { liste = l; geladen = true; synchron(); LW.melde('meine-bilder-geaendert'); },
      function (e) { console.warn('Meine Bilder lassen sich gerade nicht lesen', e && e.message); });
  }
  if (LW.ablage.bereit && LW.ablage.bereit.then) LW.ablage.bereit.then(function () { setTimeout(start, 400); }, function () { /* ohne Ablage */ }); else setTimeout(start, 1500);
  P.meineBilder = { liste: function () { return liste.slice(); }, aufnehmen: aufnehmen, verwalten: verwalten, geladen: function () { return geladen; } };
  LW.befehl('meine-bilder.verwalten', { titel: 'Meine Bilder verwalten', ausfuehren: function () { verwalten(); return true; } });
})();
