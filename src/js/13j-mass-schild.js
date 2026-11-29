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

  LW.massSchild = { zeige: zeige, weg: weg, werte: werte, original: original, cm: cm };
})();
