/* == 13j-mass-schild.js: Masse beim Skalieren (Auftrag David 29.11.2026). ==
   - LW.massSchild.zeige(clientX, clientY, jetzt, original): kleines Schild neben dem Mauszeiger mit
       «Breite × Höhe cm» (eine Nachkommastelle), «Grösse in %» gegenüber dem Original und dem Seitenverhältnis
       («Original» bzw. «12 % breiter» / «8 % schmaler» als das Original). LW.massSchild.weg() blendet es aus (nach dem Loslassen).
   - Original eines Objekts: das Feld `orig` = { b, h } in mm am Rahmen bzw. am Bildblock. Es wird beim ersten Skalieren gesetzt
     (die Grösse davor = Einfügegrösse), damit «Auf Originalgrösse zurücksetzen» und die %-Angabe einen festen Bezug haben.
     LW.massSchild.original(obj) liefert { b, h } (ohne `orig`: die aktuelle Grösse).
   - Grösse in %: Wurzel aus dem Flächenverhältnis (bei gleichem Seitenverhältnis = Breite in %).
   - Nur Anzeige, keine Änderung am Dokument. */
(function () {
  'use strict';
  var LW = window.LW;
  var schild = null;

  function komma(z, st) { return (Math.round(z * Math.pow(10, st)) / Math.pow(10, st)).toFixed(st).replace('.', ','); }
  function cm(mm) { return komma(mm / 10, 1); }
  function hoeheVon(o) { return o.h != null ? +o.h : (o.v ? o.b * o.v : 0); }

  function original(o) {
    if (!o) return null;
    if (o.orig && o.orig.b > 0 && o.orig.h > 0) return { b: +o.orig.b, h: +o.orig.h };
    return { b: +o.b || 0, h: hoeheVon(o) };
  }
  /* -> { masse: '12,3 × 8,0 cm', prozent: 115, verhaeltnis: 'Original' | '12 % breiter' | '8 % schmaler' } */
  function werte(j, o) {
    var b = +j.b || 0, h = +j.h || 0;
    o = o && o.b > 0 && o.h > 0 ? o : { b: b, h: h };
    var proz = b > 0 && h > 0 ? Math.round(Math.sqrt((b * h) / (o.b * o.h)) * 100) : 100;
    var r = b > 0 && h > 0 ? (b / h) / (o.b / o.h) : 1, abw = Math.round(Math.abs(r - 1) * 100), text;
    if (abw === 0) text = 'Original';
    else if (r > 1) text = abw + ' % breiter';
    else text = Math.round((1 - r) * 100) + ' % schmaler';
    return { masse: cm(b) + ' × ' + cm(h) + ' cm', prozent: proz, verhaeltnis: text };
  }
  function zeige(x, y, j, o) {
    var w = werte(j, o);
    if (!schild) {
      schild = document.createElement('div');
      schild.id = 'lw-mass-schild';
      schild.className = 'lw-mass-schild';
      schild.setAttribute('aria-hidden', 'true');
      schild.setAttribute('contenteditable', 'false');
      document.body.appendChild(schild);
    }
    schild.textContent = '';
    [['lw-mass-schild-masse', w.masse], ['lw-mass-schild-rest', w.prozent + ' % · ' + (w.verhaeltnis === 'Original' ? 'Seitenverhältnis Original' : w.verhaeltnis)]].forEach(function (z) {
      var s = document.createElement('span'); s.className = z[0]; s.textContent = z[1]; schild.appendChild(s);
    });
    schild.hidden = false;
    var bw = schild.offsetWidth, bh = schild.offsetHeight, px = x + 16, py = y + 18;
    if (px + bw > window.innerWidth - 6) px = x - bw - 12;
    if (py + bh > window.innerHeight - 6) py = y - bh - 12;
    schild.style.left = Math.max(6, Math.round(px)) + 'px';
    schild.style.top = Math.max(6, Math.round(py)) + 'px';
  }
  function weg() { if (schild) schild.hidden = true; }

  /* ---------- Exakte Masse im rechten Bereich (Eigenschaften) ----------
     panelTeil(quelle): quelle = { id, b, h, orig?, sperreV?, immerFest?, gesperrt?, setze(b, h, titel, extra), sperre(an) }
     Felder: Breite und Höhe in cm (eintippbar), Grösse in %, «Seitenverhältnis sperren», «Auf Originalgrösse zurücksetzen».
     Beim Ziehen (Ereignis «objekt-masse») ändern die Felder mit. */
  var ui = LW.ui, el = ui && ui.el;
  function zahl(t) { var z = parseFloat(String(t).replace(',', '.')); return isFinite(z) ? z : NaN; }
  function panelTeil(q) {
    if (!el || !q || !(q.b > 0)) return null;
    var o = original(q), fest = !!(q.immerFest || q.sperreV);
    function feld(id, name, einheit, wert, schritt) {
      var i = el('input', { class: 'lw-eingabe lw-mass-feld', type: 'text', inputmode: 'decimal', id: id, value: wert, 'aria-label': name + ' in ' + einheit, 'data-schritt': String(schritt) });
      if (q.gesperrt) i.disabled = true;
      return { input: i, el: el('label', { class: 'lw-feld lw-mass-zeile' }, [el('span', { text: name }), el('span', { class: 'lw-mass-wert' }, [i, el('span', { class: 'lw-mass-einheit', text: einheit })])]) };
    }
    var fb = feld('lw-mass-breite', 'Breite', 'cm', cm(q.b), 0.1), fh = feld('lw-mass-hoehe', 'Höhe', 'cm', cm(q.h), 0.1),
      fp = feld('lw-mass-prozent', 'Grösse', '%', String(werte(q, o).prozent), 1);
    var sperr = el('input', { type: 'checkbox', id: 'lw-mass-sperre' }); sperr.checked = fest;
    if (q.gesperrt || q.immerFest) sperr.disabled = true;
    var sperrEl = el('label', { class: 'lw-mass-haken' }, [sperr, el('span', { text: 'Seitenverhältnis sperren' })]);
    if (q.immerFest) sperrEl.setAttribute('title', 'Bei Bildern bleibt das Seitenverhältnis an den Ecken immer gleich.');
    var gleich = Math.abs(o.b - q.b) < 0.05 && Math.abs(o.h - q.h) < 0.05;
    var zur = el('button', { type: 'button', class: 'lw-knopf lw-knopf--ghost lw-mass-zurueck', id: 'lw-mass-original', text: 'Auf Originalgrösse zurücksetzen' });
    if (q.gesperrt || gleich) zur.disabled = true;
    var jetzt = { b: q.b, h: q.h };
    function anwenden(b, h) {
      b = Math.max(2, Math.min(3000, Math.round(b * 10) / 10)); h = Math.max(2, Math.min(3000, Math.round(h * 10) / 10));
      if (Math.abs(b - jetzt.b) < 0.05 && Math.abs(h - jetzt.h) < 0.05) { zeigeWerte(jetzt); return; }
      q.setze(b, h, 'Grösse ändern');
    }
    function zeigeWerte(j) {
      if (document.activeElement !== fb.input) fb.input.value = cm(j.b);
      if (document.activeElement !== fh.input) fh.input.value = cm(j.h);
      if (document.activeElement !== fp.input) fp.input.value = String(werte(j, o).prozent);
    }
    function v() { return jetzt.b > 0 ? jetzt.h / jetzt.b : 1; }
    function aus(i, fn) {
      i.addEventListener('change', function () { var z = zahl(i.value); if (isNaN(z) || z <= 0) { zeigeWerte(jetzt); return; } fn(z); });
      i.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault(); var z = zahl(i.value); if (isNaN(z)) return;
        var s = +i.getAttribute('data-schritt') * (e.shiftKey ? 10 : 1) * (e.key === 'ArrowUp' ? 1 : -1);
        i.value = String(Math.round((z + s) * 10) / 10).replace('.', ','); fn(zahl(i.value));
      });
    }
    aus(fb.input, function (z) { var b = z * 10; anwenden(b, sperr.checked ? b * v() : jetzt.h); });
    aus(fh.input, function (z) { var h = z * 10; anwenden(sperr.checked ? h / v() : jetzt.b, h); });
    aus(fp.input, function (z) {   // % gegenüber dem Original; mit gesperrtem Verhältnis vom Original, sonst die aktuelle Form skaliert
      var f = z / 100;
      if (sperr.checked || gleich) anwenden(o.b * f, o.h * f);
      else { var aktuell = werte(jetzt, o).prozent / 100 || 1; anwenden(jetzt.b * f / aktuell, jetzt.h * f / aktuell); }
    });
    sperr.addEventListener('change', function () { if (q.sperre) q.sperre(sperr.checked); });
    zur.addEventListener('click', function () { q.setze(o.b, o.h, 'Auf Originalgrösse zurücksetzen'); });
    var teil = el('div', { class: 'lw-mass-teil', id: 'lw-mass-teil', data: { objekt: q.id } }, [fb.el, fh.el, fp.el, sperrEl, zur]);
    teil.lwMasse = function (d) {   // beim Ziehen mitführen (ein Hörer für alle, siehe unten)
      if (d.abbruch) { zeigeWerte(jetzt); return; }
      var passt = (d.ids && d.ids.indexOf(q.id) >= 0) || (d.blockId && d.blockId === q.id);
      if (passt && d.b > 0 && d.h > 0) zeigeWerte({ b: d.b, h: d.h });
    };
    return teil;
  }
  LW.an('objekt-masse', function (d) {
    var t = document.getElementById('lw-mass-teil');
    if (t && d && typeof t.lwMasse === 'function') t.lwMasse(d);
  });

  /* Quelle für einen freien Rahmen (13-objekte.js) */
  function rahmenQuelle(r) {
    var O = LW.objekte, def = LW.rahmentypen[r.typ] || {};
    return {
      id: r.id, b: r.b, h: r.h, orig: r.orig, sperreV: r.sperreV, immerFest: !!def.verhaeltnis,
      gesperrt: !!(O.logik && O.logik.gesperrt ? O.logik.gesperrt(r) : r.gesperrt),
      setze: function (b, h, titel) {
        if (O.sperreMeldet && O.sperreMeldet([r], 'geändert')) return false;
        var ok = O.aendere(titel || 'Grösse ändern', function (liste) {
          liste.forEach(function (x) { if (!x.orig) x.orig = { b: x.b, h: x.h }; x.b = Math.round(b * 10) / 10; x.h = Math.round(h * 10) / 10; });
        }, [r.id]);
        if (ok && O.waehle) O.waehle([r.id]);   // Griffe neu
        return ok;
      },
      sperre: function (an) { O.aendere(an ? 'Seitenverhältnis sperren' : 'Seitenverhältnis freigeben', function (liste) { liste.forEach(function (x) { if (an) x.sperreV = true; else delete x.sperreV; }); }, [r.id]); }
    };
  }
  /* Quelle für ein Bild im Text (60-bilder.js: LW.bilder.setzeBlockGroesse) */
  function blockQuelle(bl) {
    var B = LW.bilder, eigen = !(bl.diagramm || bl.formel || bl.mermaid || bl.schaubild);
    return {
      id: bl.id, b: bl.b, h: bl.b * (bl.v || 0.75), orig: bl.orig, sperreV: bl.sperreV, immerFest: eigen,
      setze: function (b, h, titel) { return B && B.setzeBlockGroesse ? B.setzeBlockGroesse(bl.id, b, h, titel) : false; },
      sperre: function (an) {
        var z = B && B.ziel ? B.ziel({ blockId: bl.id }) : null; if (!z || !B.aendere) return;
        B.aendere(z, an ? 'Seitenverhältnis sperren' : 'Seitenverhältnis freigeben', function (x) { if (an) x.sperreV = true; else delete x.sperreV; });
      }
    };
  }

  LW.massSchild = { zeige: zeige, weg: weg, werte: werte, original: original, cm: cm, panelTeil: panelTeil, rahmenQuelle: rahmenQuelle, blockQuelle: blockQuelle };
})();
