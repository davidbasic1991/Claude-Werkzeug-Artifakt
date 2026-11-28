/* kennzahlen.js: Kennzahlen eines Dokuments, in Node (auf einer .lernwerk.json) und im Browser (auf LW.zustand.doc): dieselbe Funktion.
   Node:     node werkzeuge/gold/kennzahlen.js [datei.lernwerk.json ...]   (ohne Argument: alle in dokumente/) -> <name>.kennzahlen.json und SHA256SUMS
             const K = require('./kennzahlen.js'); K.kennzahlen(JSON.parse(text))
   Browser:  GoldKennzahlen.kennzahlen(LW.zustand.doc)   (Datei nach werkzeuge/gold/kennzahlen.js einspielen, z. B. page.addScriptTag)
   Die Funktion liest nur das Modell (rahmen[].bloecke, bei verketteten Rahmen doc.stories[rahmen.story].bloecke) und ändert nichts.
   Rein rechnend, ohne Zufall und ohne Uhr: gleiche Eingabe, gleiche Ausgabe. Sortierte Listen sind sortiert, Listen in Dokumentreihenfolge sind es nicht. */
(function (wurzel, fabrik) {
  if (typeof module === 'object' && module.exports) module.exports = fabrik(); else wurzel.GoldKennzahlen = fabrik();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- SHA-256 (synchron, damit dieselbe Funktion in Node und im Browser läuft) ---------- */
  var K256 = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function utf8(s) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    return Uint8Array.from(Buffer.from(s, 'utf8'));
  }
  function sha256(text) {
    var m = utf8(String(text)), l = m.length, n = (((l + 9 + 63) >> 6) << 6), b = new Uint8Array(n);
    b.set(m); b[l] = 0x80;
    var bits = l * 8, dv = new DataView(b.buffer);
    dv.setUint32(n - 8, Math.floor(bits / 4294967296)); dv.setUint32(n - 4, bits >>> 0);
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], w = new Array(64);
    function rr(x, k) { return (x >>> k) | (x << (32 - k)); }
    for (var o = 0; o < n; o += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (i = 16; i < 64; i++) {
        var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = h[0], bb = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (i = 0; i < 64; i++) {
        var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25), ch = (e & f) ^ (~e & g), t1 = (hh + S1 + ch + K256[i] + w[i]) | 0;
        var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22), mj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (S0 + mj) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0; h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    return h.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }

  /* ---------- Hilfen ---------- */
  function sortiert(w) {   // kanonisch: Schlüssel sortiert, Listen behalten ihre Reihenfolge (wie sortiert() in 59-lernpfad.js)
    if (Array.isArray(w)) return w.map(sortiert);
    if (w && typeof w === 'object') { var o = {}; Object.keys(w).sort().forEach(function (k) { o[k] = sortiert(w[k]); }); return o; }
    return w;
  }
  function kanon(w) { return JSON.stringify(sortiert(w)); }
  function klon(x) { return JSON.parse(JSON.stringify(x)); }
  var ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  /* reiner Text eines HTML-Schnipsels (Tags weg, Entitäten aufgelöst); gleiche Regel in Node und Browser */
  function textAus(html) {
    return String(html == null ? '' : html).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function (m, e) {
      if (e[0] === '#') { var n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return isFinite(n) ? String.fromCodePoint(n) : m; }
      return ENT[e.toLowerCase()] != null ? ENT[e.toLowerCase()] : m;
    });
  }
  function laenge(html) { return Array.from(textAus(html)).length; }
  /* Verketteter Rahmen (K-01, rahmen.story): die ganze Story beim ersten Rahmen der Kette, die übrigen leer (jeder Block genau einmal,
     roh aus JSON wie mit Ansicht im Werkzeug) */
  function bloeckeVon(doc, r) {
    var st = r && r.story && doc.stories ? doc.stories[r.story] : null;
    if (st) return Array.isArray(st.rahmen) && st.rahmen[0] === r.id && Array.isArray(st.bloecke) ? st.bloecke : [];
    return r && Array.isArray(r.bloecke) ? r.bloecke : [];
  }
  function zaehle(m, k) { m[k] = (m[k] || 0) + 1; }
  function sortKeys(m) { var o = {}; Object.keys(m).sort().forEach(function (k) { o[k] = m[k]; }); return o; }
  /* Texte eines Blocks, in denen Marken (Fussnote, Kommentar) stehen können */
  function htmlStellen(b) {
    var l = [];
    if (b.typ === 'absatz' || !b.typ) l.push(b.html || '');
    if (b.typ === 'tabelle') (b.zeilen || []).forEach(function (z) { (z || []).forEach(function (c) { if (c && !c.weg) l.push(c.html || ''); }); });
    return l;
  }
  function marken(html, attr) {
    var re = new RegExp(attr + '="([^"]*)"', 'g'), m, out = [];
    while ((m = re.exec(html))) out.push(m[1]);
    return out;
  }

  /* ---------- Kopien der Kernfunktionen, falls LW fehlt (Node). Im Browser gelten die echten, und erzeuge/test vergleichen beides. ---------- */
  function medienIdsKopie(doc) {   // wie LW.medienIds (06-modell.js)
    var ids = {};
    function rahmen(r) {
      if (r.medienId) ids[r.medienId] = 1;
      if (r.posterId) ids[r.posterId] = 1;
      bloeckeVon(doc, r).forEach(function (b) { if (b && b.medienId) ids[b.medienId] = 1; });
    }
    (doc.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(rahmen); if (s.aufnahme && s.aufnahme.medienId) ids[s.aufnahme.medienId] = 1; });
    if (doc.master) (doc.master.elemente || []).forEach(rahmen);
    if (doc.lernpfad && doc.lernpfad.medien) Object.keys(doc.lernpfad.medien).forEach(function (n) { ids[doc.lernpfad.medien[n]] = 1; });
    return Object.keys(ids);
  }
  function zuStudioKopie(doc) {   // wie LW.lernpfad.zuStudio (59-lernpfad.js: seiteZuStudio, studioVon)
    var s = {}, st = doc.lernpfad.studio;
    Object.keys(st).forEach(function (k) { s[k] = klon(st[k]); });
    s.seiten = (doc.seiten || []).map(function (x) {
      var p = {}, lp = x.lp || {};
      Object.keys(lp).forEach(function (k) { p[k] = klon(lp[k]); });
      if (p.id === undefined) p.id = x.id;
      var bl = [];
      (x.rahmen || []).forEach(function (r) {
        if (r.typ !== 'text') return;
        (r.bloecke || []).forEach(function (b) { if (b && b.typ === 'lp') { var o = {}; Object.keys(b).forEach(function (k) { if (k !== 'typ' && k !== 'fassung') o[k] = klon(b[k]); }); bl.push(o); } });
      });
      p.bausteine = bl;
      return p;
    });
    return s;
  }
  function liesLW() { return typeof window !== 'undefined' && window.LW ? window.LW : null; }

  /* ---------- Die Funktion ---------- */
  /* x: das Dokument (doc) oder die ganze Projektdatei { format, v, doc, medien }. opt.zuStudio: Ersatzfunktion für LW.lernpfad.zuStudio.
     Rückgabe: einfaches Objekt, JSON-tauglich. */
  function kennzahlen(x, opt) {
    opt = opt || {};
    var LW = liesLW(), datei = x && x.format === 'lernwerkzeug' ? x : null, doc = datei ? datei.doc : x;
    if (!doc || !Array.isArray(doc.seiten)) throw new Error('kennzahlen: kein Dokument');
    var rahmenN = 0, bloeckeN = 0, jeTyp = {}, rahmenJeTyp = {}, laengen = [], tabellen = [], ids = { seiten: [], rahmen: [], bloecke: [] };
    var fn = [], kom = [], komMarken = [], ziele = [], gruppen = {}, felder = [], verz = [], notizen = 0, uebergaenge = [], seitenListe = [];
    var fnIds = (doc.fussnoten && Object.keys(doc.fussnoten).sort()) || [];
    doc.seiten.forEach(function (s, si) {
      ids.seiten.push(s.id);
      var sb = 0;
      (s.rahmen || []).forEach(function (r) {
        rahmenN++; ids.rahmen.push(r.id); zaehle(rahmenJeTyp, r.typ || 'text');
        if (r.gruppe) { (gruppen[r.gruppe] = gruppen[r.gruppe] || []).push(r.id); }
        bloeckeVon(doc, r).forEach(function (b) {
          bloeckeN++; sb++; ids.bloecke.push(b.id); zaehle(jeTyp, b.typ || 'absatz');
          if (b.typ === 'absatz' || !b.typ) laengen.push({ id: b.id, laenge: laenge(b.html) });
          if (b.typ === 'tabelle') tabellen.push({ id: b.id, zeilen: (b.zeilen || []).length, spalten: (b.spalten || []).length, textlaenge: htmlStellen(b).reduce(function (a, h) { return a + laenge(h); }, 0) });
          if (b.typ === 'feld') felder.push({ id: b.id, art: b.art, name: b.name });
          if (b.typ === 'verzeichnis') verz.push({ id: b.id, art: b.art });
          htmlStellen(b).forEach(function (h) {
            marken(h, 'data-lw-fn').forEach(function (id) { fn.push(id); });
            marken(h, 'data-lw-kommentar').forEach(function (id) { if (komMarken.indexOf(id) < 0) komMarken.push(id); });
          });
        });
      });
      if (s.notizen) notizen++;
      if (s.uebergang) uebergaenge.push({ seite: si + 1, art: s.uebergang.art || null, auto: s.uebergang.auto == null ? null : s.uebergang.auto });
      (s.animationen || []).forEach(function (a) {
        var rahmen = (s.rahmen || []).filter(function (r) { return r.id === a.ziel; })[0];
        var absatzDa = !a.absatz || (rahmen && bloeckeVon(doc, rahmen).some(function (b) { return b.id === a.absatz; }));
        ziele.push({ seite: si + 1, ziel: a.ziel, absatz: a.absatz || null, effekt: a.effekt, start: a.start, zielDa: !!rahmen, absatzDa: !!absatzDa });
      });
      seitenListe.push({ nr: si + 1, id: s.id, layout: s.layout || null, rahmen: (s.rahmen || []).length, bloecke: sb });
    });
    (doc.kommentare || []).forEach(function (k) {
      kom.push({ id: k.id, ankerTyp: k.anker && k.anker.typ || null, seite: k.anker && k.anker.seitenId || null, rahmen: k.anker && k.anker.rahmenId || null, block: k.anker && k.anker.blockId || null,
        antworten: (k.antworten || []).length, erledigt: !!k.erledigt, markeImText: komMarken.indexOf(k.id) >= 0 });
    });
    var medienIds = (LW && LW.medienIds ? LW.medienIds(doc) : medienIdsKopie(doc)).slice().sort();
    var master = doc.master ? { elemente: (doc.master.elemente || []).map(function (r) { return r.id; }), hintergrund: doc.master.hintergrund == null ? null : doc.master.hintergrund } : null;
    var z = {
      kennzahlenVersion: 1,
      titel: doc.titel, art: doc.art, modellVersion: doc.v, format: doc.format,
      seiten: doc.seiten.length, rahmen: rahmenN, rahmenJeTyp: sortKeys(rahmenJeTyp), bloecke: bloeckeN, bloeckeJeTyp: sortKeys(jeTyp),
      absatzLaengen: laengen, absatzLaengeSumme: laengen.reduce(function (a, b) { return a + b.laenge; }, 0),
      tabellen: tabellen,
      ids: ids,
      medienIds: medienIds, medienInDatei: datei && datei.medien ? Object.keys(datei.medien).sort() : null,
      kommentare: kom, kommentarMarkenImText: komMarken.slice().sort(),
      fussnoten: { ziffernFolge: fn.map(function (id, i) { return { nr: i + 1, id: id }; }), eintraege: fnIds, ohneZiffer: fnIds.filter(function (id) { return fn.indexOf(id) < 0; }) },
      animationsziele: ziele,
      weitere: {
        gruppen: sortKeys(gruppen), uebergaenge: uebergaenge, master: master, felder: felder, verzeichnisse: verz, seitenMitNotizen: notizen,
        foliennummer: doc.foliennummer || null, kopfzeile: doc.kopfzeile || null, fusszeile: doc.fusszeile || null,
        serie: doc.serie ? { spalten: doc.serie.spalten, zeilen: (doc.serie.zeilen || []).length } : null,
        schutz: doc.schutz ? { art: doc.schutz.art, kennwort: !!doc.schutz.kennwort } : null,
        seitenMitFassung: doc.seiten.filter(function (s) { return s.fassung; }).length,
        dokumentFelder: Object.keys(doc).sort()
      },
      seitenListe: seitenListe,
      lernpfad: null
    };
    if (doc.lernpfad && doc.lernpfad.studio) {
      var zs = opt.zuStudio || (LW && LW.lernpfad && LW.lernpfad.zuStudio) || zuStudioKopie, st = zs(doc);
      var arten = {}, nur = 0; doc.seiten.forEach(function (s) { (s.rahmen || []).forEach(function (r) { (r.bloecke || []).forEach(function (b) { if (b.typ === 'lp') { zaehle(arten, b.art); nur++; } }); }); });
      z.lernpfad = { zonen: (doc.lernpfad.studio.zonen || []).map(function (q) { return q.id; }), seitenMitLp: doc.seiten.filter(function (s) { return s.lp; }).length, lpBloecke: nur, lpBloeckeJeArt: sortKeys(arten),
        vorlagen: doc.seiten.map(function (s) { return s.lp && s.lp.vorlage || null; }), studioHash: sha256(kanon(st)) };
    }
    return z;
  }

  var api = { kennzahlen: kennzahlen, sha256: sha256, kanon: kanon, textAus: textAus, bloeckeVon: bloeckeVon, medienIdsKopie: medienIdsKopie, zuStudioKopie: zuStudioKopie, klon: klon };

  /* ---------- Node: Befehlszeile ---------- */
  if (typeof module === 'object' && module.exports && require.main === module) {
    var fs = require('fs'), path = require('path'), crypto = require('crypto');
    var dir = path.join(__dirname, 'dokumente'), args = process.argv.slice(2).filter(function (a) { return a[0] !== '-'; });
    var dateien = args.length ? args : fs.readdirSync(dir).filter(function (n) { return /\.lernwerk\.json$/.test(n); }).sort().map(function (n) { return path.join(dir, n); });
    if (!dateien.length) { console.log('Keine .lernwerk.json in ' + dir); process.exit(1); }
    var summen = [];
    dateien.forEach(function (f) {
      var roh = fs.readFileSync(f), name = path.basename(f).replace(/\.lernwerk\.json$/, '');
      var sha = crypto.createHash('sha256').update(roh).digest('hex');
      if (sha256(roh.toString('utf8')) !== sha) throw new Error('eigene SHA-256 weicht von crypto ab: ' + f);   // Selbstprüfung der JS-Fassung (UTF-8)
      var k = kennzahlen(JSON.parse(roh.toString('utf8')));
      fs.writeFileSync(path.join(path.dirname(f), name + '.kennzahlen.json'), JSON.stringify(k, null, 1) + '\n');
      summen.push(sha + '  dokumente/' + path.basename(f));
      console.log(name + ': ' + k.seiten + ' Seiten, ' + k.rahmen + ' Rahmen, ' + k.bloecke + ' Blöcke ' + JSON.stringify(k.bloeckeJeTyp) + (k.lernpfad ? ', Lernpfad-Hash ' + k.lernpfad.studioHash.slice(0, 12) : ''));
    });
    if (!args.length) { fs.writeFileSync(path.join(__dirname, 'SHA256SUMS'), summen.join('\n') + '\n'); console.log('SHA256SUMS geschrieben (' + summen.length + ' Dateien)'); }
  }
  return api;
});
