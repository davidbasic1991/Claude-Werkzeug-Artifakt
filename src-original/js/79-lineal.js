/* == 79-lineal.js: Lineal über der Seite. Zeigt Seitenbreite in cm, Seitenränder (Textbereich) und Spaltenbreiten der Tabelle an der Schreibmarke. ==
   Herkunft: Basic Skills Studio, web/ui/lineal.js (Idee und Masse: Skala in cm über der Arbeitsfläche, Null der Skala folgt der Seite unter der Schreibmarke,
   Skala folgt Zoom und Bildlauf, Zahlenformat «2,50»), Davids eigener Code. Angepasst: neu geschrieben, nur Anzeige. Das Lernwerkzeug kennt keinen
   Absatzeinzug, keine Erstzeile und keine Tabstopps (Modell AUFBAU §3); darum zeigt das Lineal sie nicht und lässt sich nichts ziehen. Offener Entscheid
   an die Leitung (siehe Bericht): Einzüge und Tabstopps brauchen neue Felder an Block oder Vorlage.
   Nichts im Dokument ändert sich. Gemerkt wird nur, ob das Lineal an ist (LW.ablage.merke('lineal')).
   Schnittstelle: LW.lineal.an(), setze(bool), messung() -> { seiteMm, randLinksMm, randRechtsMm, spaltenMm[] | null, pxProMm }. Befehl: lineal.zeigen (schaltet um). */
(function () {
  'use strict';
  var LW = window.LW, E = LW.editor, el = LW.ui.el;
  var L = LW.lineal = {};
  var an = LW.ablage.gemerkt('lineal', false) === true, leiste = null, geplant = false;

  function cm(mm) { return (Math.round(mm / 10 * 100) / 100).toFixed(2).replace('.', ','); }
  function fl() { return document.getElementById('lw-arbeitsflaeche'); }
  function sichtbar() { return an && LW.zustand.ansicht === 'editor' && LW.zustand.modus === 'bearbeiten' && !!LW.zustand.doc; }

  /* Messung an der Seite unter der Schreibmarke. Werte kommen aus dem Modell (Ränder, Spalten), die Skala aus der gezeichneten Seite. */
  L.messung = function () {
    var doc = LW.zustand.doc; if (!doc) return null;
    var sEl = E.seiteEl(LW.zustand.seitenId) || document.querySelector('#lw-seiten .lw-seite');
    if (!sEl) return null;
    var r = sEl.getBoundingClientRect(), px = r.width / doc.format.b;
    if (!(px > 0)) return null;
    var m = { seiteMm: doc.format.b, links: r.left, pxProMm: px, randLinksMm: null, randRechtsMm: null, rahmenLinksMm: null, rahmenRechtsMm: null, spaltenMm: null, art: doc.art };
    if (doc.art === 'dokument' && doc.raender) { m.randLinksMm = doc.raender.l; m.randRechtsMm = doc.raender.r; }
    var a = E.auswahl(), seite = LW.seite(sEl.getAttribute('data-seite')), rahmen = null;
    if (seite) (seite.rahmen || []).forEach(function (rh) { if (a && rh.id === a.rahmenId) rahmen = rh; });
    if (!rahmen && seite && doc.art === 'dokument') (seite.rahmen || []).forEach(function (rh) { if (!rahmen && rh.rolle === 'haupt') rahmen = rh; });
    if (rahmen) { m.rahmenLinksMm = rahmen.x; m.rahmenRechtsMm = doc.format.b - (rahmen.x + rahmen.b); }
    if (a && a.inTabelle && a.inTabelle.zelle) {
      var tEl = a.inTabelle.zelle.closest('table'), f = LW.block(a.inTabelle.blockId);
      if (tEl && f && f.block.spalten && f.block.spalten.length) {
        var tr = tEl.getBoundingClientRect(), sum = f.block.spalten.reduce(function (x, y) { return x + (+y || 0); }, 0) || 1, tb = tr.width / px;
        m.tabelleLinksMm = (tr.left - r.left) / px;
        m.spaltenMm = f.block.spalten.map(function (x) { return (+x || 0) / sum * tb; });
      }
    }
    return m;
  };

  function zeichne() {
    geplant = false;
    var f = fl();
    if (!f) return;
    if (!sichtbar()) { if (leiste) { leiste.remove(); leiste = null; } return; }
    var m = L.messung();
    if (!m) { if (leiste) leiste.hidden = true; return; }
    if (!leiste) {
      leiste = el('div', { id: 'lw-lineal', role: 'group', 'data-lineal': 'leiste' });
      f.insertBefore(leiste, f.firstChild);
    }
    leiste.hidden = false;
    leiste.textContent = '';
    var px = m.pxProMm, x0 = m.links - leiste.getBoundingClientRect().left;   // Seite links, gemessen von der Leiste aus
    function stelle(klasse, mm, art, text) {
      var e = el('span', { class: klasse, 'data-lineal': art }, text ? [text] : null);
      e.style.left = (x0 + mm * px) + 'px'; if (mm !== null) e.setAttribute('data-mm', String(Math.round(mm * 100) / 100));
      leiste.appendChild(e); return e;
    }
    var seite = el('span', { class: 'lw-lineal-seite', 'data-lineal': 'seite', 'data-mm': String(m.seiteMm) });
    seite.style.left = x0 + 'px'; seite.style.width = (m.seiteMm * px) + 'px'; leiste.appendChild(seite);
    var randL = m.randLinksMm !== null ? m.randLinksMm : m.rahmenLinksMm, randR = m.randRechtsMm !== null ? m.randRechtsMm : m.rahmenRechtsMm;
    var randName = m.randLinksMm !== null ? 'rand' : 'rahmen';
    if (randL !== null && randR !== null) {
      var text = el('span', { class: 'lw-lineal-text', 'data-lineal': 'textbereich' });
      text.style.left = (x0 + randL * px) + 'px'; text.style.width = Math.max(0, (m.seiteMm - randL - randR) * px) + 'px'; leiste.appendChild(text);
    }
    for (var c = 0; c * 10 <= m.seiteMm; c++) {
      var t = stelle('lw-lineal-strich' + (c % 5 === 0 ? ' lw-lineal-strich--gross' : ''), c * 10, 'strich');
      t.removeAttribute('data-mm'); t.setAttribute('aria-hidden', 'true');
      if (c % 2 === 0 || m.seiteMm < 260) { var z = el('span', { class: 'lw-lineal-zahl', 'aria-hidden': 'true', text: String(c) }); z.style.left = (x0 + c * 10 * px) + 'px'; leiste.appendChild(z); }
    }
    if (randL !== null) stelle('lw-lineal-marke', randL, randName + '-links');
    if (randR !== null) stelle('lw-lineal-marke', m.seiteMm - randR, randName + '-rechts').setAttribute('data-mm', String(Math.round(randR * 100) / 100));
    if (m.spaltenMm) {
      var pos = m.tabelleLinksMm;
      m.spaltenMm.forEach(function (b, i) {
        var s = stelle('lw-lineal-spalte', pos + b, 'spalte'); s.setAttribute('data-spalte', String(i + 1)); s.setAttribute('data-breite-cm', cm(b)); pos += b;
      });
    }
    var teile = [(m.art === 'dokument' ? 'Seite ' : 'Folie ') + cm(m.seiteMm) + ' cm breit'];
    if (m.randLinksMm !== null) teile.push('Rand links ' + cm(m.randLinksMm) + ' cm, rechts ' + cm(m.randRechtsMm) + ' cm');
    else if (m.rahmenLinksMm !== null) teile.push('Rahmen: ' + cm(m.rahmenLinksMm) + ' cm vom linken, ' + cm(m.rahmenRechtsMm) + ' cm vom rechten Rand');
    if (m.spaltenMm) teile.push('Spalten: ' + m.spaltenMm.map(cm).join(' | ') + ' cm');
    var zusammen = teile.join('. ');
    leiste.setAttribute('aria-label', 'Lineal. ' + zusammen);
    leiste.appendChild(el('span', { class: 'lw-lineal-info', 'data-lineal': 'info', text: zusammen + '. Null ist der linke Seitenrand.' }));
  }
  function plane() { if (geplant) return; geplant = true; requestAnimationFrame(zeichne); }

  L.an = function () { return an; };
  L.setze = function (b) {
    an = !!b; LW.ablage.merke('lineal', an);
    plane(); LW.melde('lineal');
    return an;
  };

  ['doc-geladen', 'doc-geaendert', 'auswahl', 'ansicht', 'modus'].forEach(function (e) { LW.an(e, plane); });
  window.addEventListener('resize', plane);
  var f0 = fl(); if (f0) f0.addEventListener('scroll', plane, { passive: true });
  if (window.ResizeObserver) { var sp = document.getElementById('lw-seiten'); if (sp) new ResizeObserver(plane).observe(sp); }
  if (an) plane();

  LW.befehl('lineal.zeigen', {
    titel: 'Lineal ein- oder ausblenden', auchGeschuetzt: true,
    gedrueckt: function () { return an; },
    aktiv: function () { return LW.zustand.doc ? (LW.zustand.modus === 'bearbeiten' ? true : 'Das Lineal gibt es nur im Modus «Bearbeiten».') : 'Öffne zuerst ein Dokument.'; },
    ausfuehren: function () {
      var jetzt = L.setze(!an);
      LW.ui.toast(jetzt ? 'Lineal eingeblendet. Es zeigt Seitenränder und Spaltenbreiten (nur ansehen).' : 'Lineal ausgeblendet.', 'ok');
      return true;
    }
  });
})();
