/* == 31-vault-suche.js: Vault-Suche. Volltextsuche in einem Obsidian-Ordner (Markdown) auf dem Mac, nur lesend. ==
   Zwei Teile in einer Datei:
   1. LW.vault   schmaler Datei-Adapter (nur lesen): Ordner merken, rekursiv einlesen, Index im Speicher, suche(), lese().
                 Einziger Ort dieses Moduls, der claude.use('desktop').fs anfasst (über LW.faehigkeit, wie 20-app.js). Begründung: EINBAU-vault.md.
   2. Oberfläche Befehl «Im Vault suchen» mit Dialog (Suchfeld, Trefferliste, Vorschau, «Als Zitat einfügen»).
   Nie schreiben im Vault. Geschrieben wird höchstens die eigene Index-Datei (speichereIndex) im Ordner «Daten» des Werkzeugs.
   Nichts hier ist in der echten App geprüft; getestet ist nur gegen einen Nachbau von desktop.fs (tests/test_vault.py). */
(function () {
  'use strict';
  var LW = window.LW, ui = LW.ui, el = ui.el;

  /* ---------- Einstellungen ---------- */
  var STANDARD_ORDNER = '~/Desktop/BFS/BFS';
  var MERKE_ORDNER = 'vault-ordner';
  var INDEX_DATEI = '~/Bau/Lernwerkzeug-Artefakt/Daten/vault-index.json';   // Zwischenspeicher, nur diese Datei wird je geschrieben
  var INDEX_VERSION = 1;
  var PARALLEL = 8;               // Dateien gleichzeitig lesen
  var MAX_BYTES = 2 * 1024 * 1024;  // grössere .md-Dateien werden nur mit Titel erfasst
  var MAX_TIEFE = 30, MAX_ORDNER = 20000, MAX_DATEIEN = 100000;

  var V = LW.vault = {};

  /* ---------- Zugang zum Mac ---------- */
  var D = null, geprueft = false;
  var pruefung = LW.faehigkeit('desktop').then(function (ns) { D = ns || null; geprueft = true; return !!(D && D.fs); }, function () { geprueft = true; return false; });
  V.bereit = function () { return pruefung; };   // Promise<bool>: gibt es Dateizugriff (nur in der installierten App)?
  V.grund = function () {                        // '' wenn alles geht, sonst ein Satz, warum nicht
    if (D && D.fs) return '';
    if (!geprueft) return 'Der Zugang zu deinem Mac wird noch geprüft. Versuch es in einem Augenblick nochmals.';
    return 'Die Vault-Suche gibt es nur in der installierten App auf dem Mac. Im Browser darf das Werkzeug deine Ordner nicht lesen.';
  };
  V.aktiv = function () { return V.grund() || true; };
  function code(e) { var m = e && e.message ? String(e.message) : String(e || ''); var i = m.indexOf(':'); return e && e.code ? e.code : (i > 0 && /^[A-Z]{3,}/.test(m) ? m.slice(0, i) : ''); }
  function msg(e) { return e && e.message ? e.message : String(e); }
  function warte(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  /* Ein Aufruf an fs, bei vorübergehender Belegung (EAGAIN, EBUSY) bis zu dreimal wiederholt */
  function fs(name, a, b) {
    var versuch = 0;
    function los() {
      return Promise.resolve().then(function () { return D.fs[name](a, b); }).catch(function (e) {
        var c = code(e);
        if ((c === 'EAGAIN' || c === 'EBUSY') && versuch < 3) { versuch++; return warte(40 * versuch).then(los); }
        throw e;
      });
    }
    return los();
  }
  function brauchtZugang() {
    return pruefung.then(function (ok) { if (!ok) throw fehler('KEIN_ZUGANG', V.grund()); });
  }
  function fehler(c, text) { var e = new Error(text); e.code = c; return e; }
  /* Recht «Dateien» (full-access): erst im Klick fragen, so wie 20-app.js es tut (LW.app.recht). Ohne LW.app wird es einfach versucht. */
  function rechtFrage(mitFrage) {
    if (LW.app && typeof LW.app.recht === 'function') return LW.app.recht('full-access', !!mitFrage);
    return Promise.resolve(true);
  }

  /* ---------- Pfade: der Vault-Ordner ist die einzige Wurzel ---------- */
  function normiere(p, alsOrdner) {
    p = String(p == null ? '' : p).trim();
    if (!p) throw fehler('PFAD', 'Es ist kein Pfad angegeben.');
    if (/[\u0000-\u001f\\]/.test(p)) throw fehler('PFAD', 'Der Pfad enthält ein nicht erlaubtes Zeichen.');
    if (p.charAt(0) !== '/' && p.slice(0, 2) !== '~/') p = '~/' + p;
    var kopf = p.charAt(0) === '/' ? '/' : '~/';
    var teile = p.slice(kopf.length).split('/'), aus = [];
    for (var i = 0; i < teile.length; i++) {
      if (teile[i] === '..') throw fehler('PFAD', '«..» ist in Pfaden nicht erlaubt.');
      if (teile[i] === '' || teile[i] === '.') continue;
      aus.push(teile[i]);
    }
    if (!aus.length) throw fehler('PFAD', alsOrdner ? 'Bitte einen Unterordner angeben, nicht den ganzen Home-Ordner.' : 'Der Pfad ist leer.');
    return kopf + aus.join('/');
  }
  V.ordner = function () {
    var w = LW.ablage && LW.ablage.gemerkt ? LW.ablage.gemerkt(MERKE_ORDNER, STANDARD_ORDNER) : STANDARD_ORDNER;
    try { return normiere(w || STANDARD_ORDNER, true); } catch (e) { return STANDARD_ORDNER; }
  };
  /* Setzt den Vault-Ordner (wird in der Ablage gemerkt). Wirft bei «..» oder zu weitem Ordner. Leert den Index, wenn der Ordner wechselt. */
  V.setzeOrdner = function (pfad) {
    var n = normiere(pfad, true);
    if (LW.ablage && LW.ablage.merke) LW.ablage.merke(MERKE_ORDNER, n);
    if (ix.wurzel && ix.wurzel !== n) V.leeren();
    return n;
  };
  /* Prüft, ob der Ordner da ist. -> Promise<true>, sonst Fehler mit Satz */
  V.ordnerPruefen = function () {
    return brauchtZugang().then(function () { return fs('stat', V.ordner()); }).then(function (st) {
      if (!st.isDirectory) throw fehler('KEIN_ORDNER', 'Das ist kein Ordner: ' + V.ordner());
      return true;
    }, function (e) {
      if (e.code === 'KEIN_ZUGANG' || e.code === 'KEIN_ORDNER') throw e;
      if (code(e) === 'ENOENT') throw fehler('ENOENT', 'Den Ordner ' + V.ordner() + ' gibt es nicht. Ändere ihn mit «Ordner ändern».');
      if (code(e) === 'EPERM') throw fehler('EPERM', 'Die App darf den Ordner ' + V.ordner() + ' nicht lesen. Unter «App und Dateien» kannst du das Recht erteilen.');
      throw e;
    });
  };
  /* Liegt der Pfad im Vault-Ordner, ist eine .md-Datei und hat keinen versteckten Teil? -> normierter Pfad oder null */
  function imVault(pfad) {
    var wurzel = V.ordner(), n;
    try { n = normiere(pfad, false); } catch (e) { return null; }
    if (n.indexOf(wurzel + '/') !== 0) return null;
    var rel = n.slice(wurzel.length + 1).split('/');
    for (var i = 0; i < rel.length; i++) if (rel[i].charAt(0) === '.') return null;
    return /\.md$/i.test(n) ? n : null;
  }
  V.imVault = function (pfad) { return !!imVault(pfad); };

  /* ---------- Text vorbereiten ---------- */
  var FALT = { 'ä': 'a', 'ö': 'o', 'ü': 'u', 'ß': 's', 'à': 'a', 'á': 'a', 'â': 'a', 'ã': 'a', 'å': 'a', 'æ': 'a', 'ç': 'c', 'è': 'e', 'é': 'e', 'ê': 'e', 'ë': 'e',
    'ì': 'i', 'í': 'i', 'î': 'i', 'ï': 'i', 'ñ': 'n', 'ò': 'o', 'ó': 'o', 'ô': 'o', 'õ': 'o', 'ø': 'o', 'œ': 'o', 'ù': 'u', 'ú': 'u', 'û': 'u', 'ý': 'y', 'ÿ': 'y' };
  /* Kleinschreibung ohne Akzente, Umlaute auf den Grundbuchstaben, Zeilenwechsel zu Leerzeichen. Genau gleich lang wie der Eingang
     (so passen Fundstellen auf den Originaltext). */
  function falte(s) {
    s = String(s == null ? '' : s);
    var k = s.toLowerCase();
    if (k.length !== s.length) k = s.replace(/[^]/g, function (c) { var l = c.toLowerCase(); return l.length === c.length ? l : c; });
    return k.replace(/[^\u0000-\u007f]/g, function (c) { return FALT[c] || c; }).replace(/[\r\n\t ]/g, ' ');
  }
  V.falte = falte;

  function putze(s) {   // Markdown-Zeichen, die beim Lesen stören
    return s.replace(/!\[\[[^\]]*\]\]/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/%%[\s\S]*?%%/g, '')
      .replace(/\[\[([^\]|\n]*)\|([^\]\n]*)\]\]/g, '$2').replace(/\[\[([^\]|\n]*)\]\]/g, function (m, t) { return t.replace(/#.*/, '') || t; })
      .replace(/\[([^\]\n]*)\]\((?:[^)\n]*)\)/g, '$1').replace(/(\*\*|__)(.+?)\1/g, '$2').replace(/==(.+?)==/g, '$1');
  }
  function entferneAnfuehrung(w) { w = w.trim(); var a = w.charAt(0); if ((a === '"' || a === "'") && w.charAt(w.length - 1) === a) w = w.slice(1, -1); return w; }

  /* Eine Datei zerlegen. text = Inhalt, name = Dateiname ohne Ordner. -> Eintrag ohne pfad/mtime */
  function parse(text, name) {
    text = String(text == null ? '' : text).replace(/^﻿/, '').replace(/\r\n?/g, '\n').normalize('NFC');
    var zeilen = text.split('\n'), fm = {}, tags = [], links = [], i = 0;
    if (zeilen[0] && zeilen[0].trim() === '---') {
      var ende = -1;
      for (var j = 1; j < zeilen.length && j < 400; j++) if (/^(---|\.\.\.)\s*$/.test(zeilen[j])) { ende = j; break; }
      if (ende > 0) {
        var schluessel = null;
        for (var k = 1; k < ende; k++) {
          var z = zeilen[k], m = /^([^\s:#-][^:]*?):\s*(.*)$/.exec(z), l = /^\s+-\s+(.*)$/.exec(z) || (schluessel && /^-\s+(.*)$/.exec(z));
          if (m) {
            schluessel = m[1].trim().toLowerCase();
            var w = m[2].trim();
            if (/^\[.*\]$/.test(w)) fm[schluessel] = w.slice(1, -1).split(',').map(entferneAnfuehrung).filter(Boolean).join(', ');
            else fm[schluessel] = entferneAnfuehrung(w);
          } else if (l && schluessel) {
            var alt = fm[schluessel] ? fm[schluessel] + ', ' : '';
            fm[schluessel] = alt + entferneAnfuehrung(l[1]);
          }
        }
        ['tags', 'tag'].forEach(function (s) {
          if (fm[s]) fm[s].split(/[,\s]+/).forEach(function (t) { t = t.replace(/^#/, ''); if (t && tags.indexOf(t) < 0) tags.push(t); });
        });
        i = ende + 1;
      }
    }
    var ab = [], akt = { h: '', l: 0, z: [] }, zaun = null;
    function zu() { var t = putze(akt.z.join('\n')).replace(/\n{3,}/g, '\n\n').trim(); if (akt.h || t) ab.push({ h: akt.h, l: akt.l, t: t }); }
    var tagRe = /(?:^|[\s(,;])#([\p{L}\p{N}_\/-]+)/gu, linkRe = /(?<!!)\[\[([^\]|#\n]+?)(?:#[^\]|\n]*)?(?:\|[^\]\n]*)?\]\]/g;
    for (; i < zeilen.length; i++) {
      var s = zeilen[i], f = /^\s*(```|~~~)/.exec(s);
      if (f) { if (!zaun) zaun = f[1]; else if (zaun === f[1]) zaun = null; akt.z.push(s); continue; }
      if (zaun) { akt.z.push(s); continue; }
      var h = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(s);
      if (h) { zu(); akt = { h: putze(h[2]).trim(), l: h[1].length, z: [] }; (function (roh) { var lm; linkRe.lastIndex = 0; while ((lm = linkRe.exec(roh))) addLink(lm[1]); })(h[2]); continue; }
      var tm; tagRe.lastIndex = 0;
      while ((tm = tagRe.exec(s))) if (/\p{L}/u.test(tm[1]) && tags.indexOf(tm[1]) < 0) tags.push(tm[1]);
      var lk; linkRe.lastIndex = 0;
      while ((lk = linkRe.exec(s))) addLink(lk[1]);
      akt.z.push(s);
    }
    zu();
    function addLink(t) { t = t.trim().replace(/^.*\//, ''); if (t && links.indexOf(t) < 0) links.push(t); }
    var titel = String(name || '').replace(/\.md$/i, '').normalize('NFC');
    var e = { titel: titel, tags: tags, links: links, fm: fm, ab: ab, voll: true };
    return faltEintrag(e);
  }
  V.parse = parse;
  /* gefaltete Felder (Suchtexte) neu rechnen; nach dem Laden aus der Datei nötig */
  function faltEintrag(e) {
    e.tn = falte(e.titel);
    e.tgN = falte(e.tags.join('\n'));
    e.lkN = falte(e.links.join('\n'));
    var fw = []; Object.keys(e.fm).forEach(function (k) { if (k !== 'tags' && k !== 'tag') fw.push(k + ' ' + e.fm[k]); });
    e.fmN = falte(fw.join('\n'));
    e.ab.forEach(function (a) { a.hn = falte(a.h); a.n = falte(a.t); });
    return e;
  }

  /* ---------- Index ---------- */
  var ix = { wurzel: '', d: new Map(), stand: 0 };
  var letzter = null;   // Ergebnis des letzten Laufs (für die Statuszeile)
  var lauf = null;   // laufende Einlesung: { abbruch: bool, versprechen }
  V.leeren = function () { ix = { wurzel: '', d: new Map(), stand: 0 }; };
  V.stand = function (voll) {   // voll: auch Abschnitte und Zeichen zählen (kostet etwas)
    var ab = 0, z = 0;
    if (voll) ix.d.forEach(function (e) { ab += e.ab.length; e.ab.forEach(function (a) { z += a.t.length; }); });
    return { dateien: ix.d.size, abschnitte: ab, zeichen: z, stand: ix.stand, wurzel: ix.wurzel, laeuft: !!lauf };
  };
  V.letzter = function () { return letzter; };
  V.abbrechen = function () { if (lauf) lauf.abbruch = true; return !!lauf; };

  function relVon(wurzel, pfad) { return pfad.slice(wurzel.length + 1).normalize('NFC'); }

  /* Ordner durchlaufen: nur .md, keine Namen mit «.», keine Verknüpfungen. -> { dateien: [{pfad, rel}], ... } */
  function durchlaufe(wurzel, l, bericht) {
    var warteschlange = [{ pfad: wurzel, tiefe: 0 }], aktiv = 0, dateien = [], ordnerZahl = 0;
    return new Promise(function (fertig) {
      function weiter() {
        while (aktiv < PARALLEL && warteschlange.length && !l.abbruch) {
          if (ordnerZahl >= MAX_ORDNER || dateien.length >= MAX_DATEIEN) { bericht.gekappt = true; warteschlange.length = 0; break; }
          ordnerZahl++; aktiv++;
          (function (o) {
            fs('readdir', o.pfad).then(function (eintraege) {
              eintraege.forEach(function (e) {
                var n = e.name;
                if (n.charAt(0) === '.') { bericht.versteckt++; return; }
                if (e.isSymbolicLink) { bericht.verknuepfung++; return; }
                if (e.isDirectory) {
                  if (o.tiefe + 1 > MAX_TIEFE) { bericht.gekappt = true; return; }
                  warteschlange.push({ pfad: o.pfad + '/' + n, tiefe: o.tiefe + 1 });
                } else if (e.isFile) {
                  if (/\.md$/i.test(n)) dateien.push({ pfad: o.pfad + '/' + n });
                  else bericht.andere++;
                }
              });
            }, function (err) {
              bericht.fehlerOrdner.push({ pfad: o.pfad, code: code(err) || 'FEHLER', text: msg(err) });
            }).then(function () { aktiv--; weiter(); });
          })(warteschlange.shift());
        }
        if (!aktiv && (!warteschlange.length || l.abbruch)) fertig(dateien);
      }
      weiter();
    });
  }

  /* Liest die Dateien in kleinen Gruppen. Ruft fortschritt({phase, ordner, md, gelesen, geprueft, gesamt, fehler}) auf (höchstens alle 100 ms).
     opt: { signal (AbortSignal), speichern: true (Index danach in Daten/vault-index.json), parallel }
     -> Promise<{ dateien, neu, geaendert, unveraendert, entfernt, uebersprungen:{versteckt,verknuepfung,andere}, fehler:[{pfad,code}], fehlerOrdner, abgebrochen, gekappt, ms }> */
  V.indexieren = function (fortschritt, opt) {
    if (lauf) return lauf.versprechen;
    opt = opt || {};
    var l = lauf = { abbruch: false };
    var t0 = Date.now(), parallel = opt.parallel || PARALLEL;
    var bericht = { versteckt: 0, verknuepfung: 0, andere: 0, fehlerOrdner: [], gekappt: false };
    var ergebnis = { dateien: 0, neu: 0, geaendert: 0, unveraendert: 0, entfernt: 0, uebersprungen: bericht, fehler: [], fehlerOrdner: bericht.fehlerOrdner, abgebrochen: false, gekappt: false, ms: 0 };
    var letzterRuf = 0, gelesen = 0, geprueft = 0, gesamt = 0;
    function melde(phase, erzwingen) {
      if (!fortschritt) return;
      var jetzt = Date.now();
      if (!erzwingen && jetzt - letzterRuf < 100) return;
      letzterRuf = jetzt;
      try { fortschritt({ phase: phase, gesamt: gesamt, geprueft: geprueft, gelesen: gelesen, fehler: ergebnis.fehler.length, abgebrochen: l.abbruch }); } catch (e) { console.warn('Vault-Fortschritt:', msg(e)); }
    }
    if (opt.signal) { if (opt.signal.aborted) l.abbruch = true; else if (opt.signal.addEventListener) opt.signal.addEventListener('abort', function () { l.abbruch = true; }); }
    l.versprechen = brauchtZugang().then(function () { return V.ordnerPruefen(); }).then(function () {
      var wurzel = V.ordner();
      if (ix.wurzel !== wurzel) { ix = { wurzel: wurzel, d: new Map(), stand: 0 }; }
      melde('ordner', true);
      return durchlaufe(wurzel, l, bericht).then(function (dateien) {
        gesamt = dateien.length;
        melde('dateien', true);
        var gesehen = new Set(), naechste = 0, aktiv = 0;
        return new Promise(function (fertig) {
          function los() {
            while (aktiv < parallel && naechste < dateien.length && !l.abbruch) {
              aktiv++;
              (function (d) {
                einlesen(d).catch(function (e) {
                  ergebnis.fehler.push({ pfad: d.pfad, code: code(e) || 'FEHLER', text: msg(e) });
                  ix.d.delete(d.pfad);
                }).then(function () { aktiv--; geprueft++; melde('dateien'); los(); });
              })(dateien[naechste++]);
            }
            if (!aktiv && (naechste >= dateien.length || l.abbruch)) fertig();
          }
          function einlesen(d) {
            gesehen.add(d.pfad);
            return fs('stat', d.pfad).then(function (st) {
              if (!st.isFile) return;   // Verknüpfung oder etwas anderes: nicht lesen
              var alt = ix.d.get(d.pfad);
              if (alt && alt.mtime === st.mtimeMs && alt.size === st.size) { ergebnis.unveraendert++; return; }
              var name = d.pfad.slice(d.pfad.lastIndexOf('/') + 1);
              var neu;
              if (st.size > MAX_BYTES) { neu = parse('', name); neu.voll = false; return fertigEintrag(neu); }
              return fs('readFile', d.pfad, 'utf8').then(function (text) { gelesen++; return fertigEintrag(parse(text, name)); });
              function fertigEintrag(e) {
                e.pfad = d.pfad; e.rel = relVon(wurzel, d.pfad); e.mtime = st.mtimeMs; e.size = st.size;
                if (alt) ergebnis.geaendert++; else ergebnis.neu++;
                ix.d.set(d.pfad, e);
              }
            });
          }
          los();
        }).then(function () {
          ergebnis.abgebrochen = l.abbruch;
          if (!l.abbruch) {   // Gelöschtes entfernen, ausser unter Ordnern, die sich nicht lesen liessen
            var gesperrt = bericht.fehlerOrdner.map(function (f) { return f.pfad + '/'; });
            Array.from(ix.d.keys()).forEach(function (p) {
              if (gesehen.has(p)) return;
              for (var i = 0; i < gesperrt.length; i++) if (p.indexOf(gesperrt[i]) === 0) return;
              ix.d.delete(p); ergebnis.entfernt++;
            });
          }
          ix.stand = Date.now();
          ergebnis.dateien = ix.d.size; ergebnis.gekappt = bericht.gekappt;
          melde('fertig', true);
          if (opt.speichern && (ergebnis.neu || ergebnis.geaendert || ergebnis.entfernt) && !ergebnis.abgebrochen) {
            return V.speichereIndex().then(function () { ergebnis.gespeichert = true; }, function (e) { ergebnis.speicherfehler = msg(e); });
          }
        });
      });
    }).then(function () { ergebnis.ms = Date.now() - t0; letzter = ergebnis; lauf = null; return ergebnis; }, function (e) { lauf = null; throw e; });
    return l.versprechen;
  };

  /* ---------- Index in einer Datei zwischenspeichern (abgetrennt, darf fehlen) ---------- */
  function indexPfad() { var b = LW.app && LW.app.ordner && LW.app.ordner.basis; return b ? b + '/Daten/vault-index.json' : INDEX_DATEI; }
  V.indexPfad = indexPfad;
  V.speichereIndex = function () {
    var pfad = indexPfad(), dir = pfad.slice(0, pfad.lastIndexOf('/'));
    return brauchtZugang().then(function () {
      var liste = [];
      ix.d.forEach(function (e) {
        liste.push({ pfad: e.pfad, rel: e.rel, titel: e.titel, mtime: e.mtime, size: e.size, voll: e.voll, tags: e.tags, links: e.links, fm: e.fm,
          ab: e.ab.map(function (a) { return { h: a.h, l: a.l, t: a.t }; }) });
      });
      var text = JSON.stringify({ v: INDEX_VERSION, wurzel: ix.wurzel, stand: ix.stand, dateien: liste });
      return fs('mkdir', dir, { recursive: true }).then(function () { return D.fs.writeFile(pfad + '.tmp', text, 'utf8'); }).then(function () { return D.fs.rename(pfad + '.tmp', pfad); }).then(function () { return text.length; });
    });
  };
  /* -> Promise<bool>: true, wenn ein passender Index geladen wurde (gleicher Ordner, gleiche Version) */
  V.ladeIndex = function () {
    return brauchtZugang().then(function () { return fs('readFile', indexPfad(), 'utf8'); }).then(function (text) {
      var d = JSON.parse(text);
      if (!d || d.v !== INDEX_VERSION || d.wurzel !== V.ordner() || !Array.isArray(d.dateien)) return false;
      var neu = new Map();
      d.dateien.forEach(function (e) { e.ab = e.ab || []; e.tags = e.tags || []; e.links = e.links || []; e.fm = e.fm || {}; neu.set(e.pfad, faltEintrag(e)); });
      ix = { wurzel: d.wurzel, d: neu, stand: d.stand || 0 };
      return true;
    }).catch(function () { return false; });
  };

  /* ---------- Suche ---------- */
  function maskiere(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function varianten(w) {
    var s = falte(w).replace(/\s+/g, ' ').trim(), aus = [s];
    if (s.length >= 4) {   // «ue» = «ü», «ss» = «ß»: die Kurzformen finden auch die Umlaut-Schreibweise im Text
      var a = s.replace(/ae|oe|ue/g, function (m) { return m.charAt(0); }), b = s.replace(/ss/g, 's'), c = a.replace(/ss/g, 's');
      [a, b, c].forEach(function (x) { if (x.length >= 2 && aus.indexOf(x) < 0) aus.push(x); });
    }
    return aus;
  }
  /* Anfrage in Wörter und Phrasen zerlegen. Phrase: «…», "…", „…“. */
  function zerlege(q) {
    var re = /«([^»]*)»|"([^"]*)"|„([^“”"]*)[“”"]|“([^”]*)”|(\S+)/g, m, aus = [];
    q = String(q == null ? '' : q).normalize('NFC');
    while ((m = re.exec(q))) {
      var phrase = m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] != null ? m[3] : m[4];
      var wort = phrase != null ? phrase : m[5].replace(/["«»„“”]/g, '');
      var v = varianten(wort);
      if (!v[0]) continue;
      var tok = { roh: wort.trim(), phrase: phrase != null && /\s/.test(phrase.trim()), v: v, v0: v[0] };
      if (tok.phrase) tok.re = new RegExp(v.map(function (x) { return x.split(' ').map(maskiere).join('\\s+'); }).join('|'), 'g');
      aus.push(tok);
    }
    return aus;
  }
  function finde(n, tok, von) {
    if (tok.re) { tok.re.lastIndex = von; var m = tok.re.exec(n); return m ? { i: m.index, len: m[0].length } : null; }
    var best = null;
    for (var k = 0; k < tok.v.length; k++) {
      var i = n.indexOf(tok.v[k], von);
      if (i >= 0 && (!best || i < best.i)) best = { i: i, len: tok.v[k].length };
    }
    return best;
  }
  function hat(n, tok) { return !!n && !!finde(n, tok, 0); }
  function zaehle(n, tok, deckel) {
    var c = 0, p = 0, m;
    while (c < deckel && (m = finde(n, tok, p))) { c++; p = m.i + Math.max(1, m.len); }
    return c;
  }
  /* Bereiche [von, bis) aller Fundstellen im Text (für die Hervorhebung) */
  function bereiche(text, toks, max) {
    var n = falte(text);
    if (n.length !== text.length) return [];
    var r = [];
    toks.forEach(function (tok) {
      var p = 0, m, z = 0;
      while (z < (max || 40) && (m = finde(n, tok, p))) { r.push([m.i, m.i + Math.max(1, m.len)]); p = m.i + Math.max(1, m.len); z++; }
    });
    r.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var aus = [];
    r.forEach(function (x) { var l = aus[aus.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else aus.push([x[0], x[1]]); });
    return aus;
  }
  V.bereiche = function (text, q) { return bereiche(text, zerlege(q)); };

  function ausschnittAus(a, toks, laenge) {
    var best = -1;
    toks.forEach(function (tok) { var m = finde(a.n, tok, 0); if (m && (best < 0 || m.i < best)) best = m.i; });
    var t = a.t, von = best < 0 ? 0 : Math.max(0, best - 60);
    if (von > 0) { var sp = t.indexOf(' ', von); if (sp >= 0 && sp - von < 20) von = sp + 1; }
    var bis = Math.min(t.length, von + laenge);
    var s = t.slice(von, bis).replace(/\s+/g, ' ').trim();
    var vor = von > 0 ? '… ' : '', nach = bis < t.length ? ' …' : '';
    var text = vor + s + nach;
    return { ausschnitt: text, markiert: bereiche(text, toks, 10) };
  }

  /* Eine Datei bewerten. -> Treffer oder null (nicht alle Wörter vorhanden) */
  function bewerte(e, toks) {
    var datei = 0, sec = e.ab.map(function () { return { s: 0, alle: 0, kopf: false, text: false }; }), fundort = {};
    for (var t = 0; t < toks.length; t++) {
      var tok = toks[t], da = false;
      if (hat(e.tn, tok)) {
        datei += 40; da = true; fundort.titel = true;
        if (e.tn === tok.v0) datei += 40; else if (e.tn.indexOf(tok.v0) === 0) datei += 10;
      }
      if (hat(e.tgN, tok)) { datei += 12; da = true; fundort.tag = true; }
      if (hat(e.fmN, tok)) { datei += 8; da = true; fundort.feld = true; }
      if (hat(e.lkN, tok)) { datei += 6; da = true; fundort.link = true; }
      for (var i = 0; i < e.ab.length; i++) {
        var a = e.ab[i], s = 0, treffer = false;
        if (a.hn && hat(a.hn, tok)) { s += 20; treffer = true; sec[i].kopf = true; }
        var c = zaehle(a.n, tok, 5);
        if (c) { s += 2 * c; treffer = true; sec[i].text = true; }
        if (treffer) { sec[i].s += s; sec[i].alle++; da = true; }
      }
      if (!da) return null;
    }
    if (toks.length > 1 && e.tn === toks.map(function (x) { return x.v0; }).join(' ')) datei += 40;
    var beste = 0, bestPunkte = -1, andere = 0;
    for (var j = 0; j < sec.length; j++) {
      var p = sec[j].s + (sec[j].alle === toks.length ? 10 : 0);
      if (sec[j].alle) andere++;
      if (p > bestPunkte) { bestPunkte = p; beste = j; }
    }
    if (!sec.length) return { pfad: e.pfad, rel: e.rel, titel: e.titel, abschnitt: '', abschnittMarkiert: [], abschnittNr: -1, ausschnitt: '', markiert: [], punkte: datei, fundort: Object.keys(fundort), tags: e.tags };
    var ab = e.ab[beste], aus = ausschnittAus(ab, toks, 170);
    var ort = sec[beste].text ? 'text' : sec[beste].kopf ? 'ueberschrift' : fundort.titel ? 'titel' : fundort.tag ? 'tag' : fundort.feld ? 'feld' : 'link';
    return { pfad: e.pfad, rel: e.rel, titel: e.titel, abschnitt: ab.h, abschnittMarkiert: ab.h ? bereiche(ab.h, toks, 10) : [], abschnittNr: beste, ausschnitt: aus.ausschnitt, markiert: aus.markiert,
      punkte: datei + Math.max(0, bestPunkte) + Math.min(5, Math.max(0, andere - 1)), fundort: ort, tags: e.tags };
  }
  /* suche(q, opt) -> Treffer-Liste (nach Punkten, höchste zuerst), mit Eigenschaft .gesamt (alle Treffer, auch wenn nur opt.max gezeigt werden)
     Wörter UND, Teilwörter, Gross/klein und Umlaute egal, «Phrase» in Anführungszeichen. opt.max (50). */
  V.suche = function (q, opt) {
    opt = opt || {};
    var toks = zerlege(q), out = [];
    if (!toks.length) { out.gesamt = 0; return out; }
    ix.d.forEach(function (e) { var r = bewerte(e, toks); if (r) out.push(r); });
    out.sort(function (a, b) { return b.punkte - a.punkte || (a.titel < b.titel ? -1 : a.titel > b.titel ? 1 : 0); });
    var gesamt = out.length;
    out = out.slice(0, opt.max || 50);
    out.gesamt = gesamt;
    return out;
  };
  /* Abschnitt aus dem Index (ohne Dateizugriff): -> { pfad, rel, titel, abschnitt, text, tags } oder null */
  V.abschnitt = function (pfad, nr) {
    var e = ix.d.get(pfad);
    if (!e || !e.ab.length) return e ? { pfad: e.pfad, rel: e.rel, titel: e.titel, abschnitt: '', text: '', tags: e.tags } : null;
    var a = e.ab[Math.max(0, Math.min(nr | 0, e.ab.length - 1))];
    return { pfad: e.pfad, rel: e.rel, titel: e.titel, abschnitt: a.h, text: a.t, tags: e.tags };
  };

  /* ---------- Datei lesen, nur im Vault ---------- */
  /* lese(pfad) -> Promise<{ pfad, rel, titel, text }>. Lehnt ab, was ausserhalb des Vault-Ordners liegt («..», fremder Ordner, versteckte Teile,
     keine .md-Datei) oder eine Verknüpfung ist. */
  V.lese = function (pfad) {
    var p = imVault(pfad);
    if (!p) return Promise.reject(fehler('AUSSERHALB', 'Diese Datei liegt nicht im Vault-Ordner oder ist keine Markdown-Datei und wird nicht gelesen.'));
    return brauchtZugang().then(function () { return fs('lstat', p); }).then(function (st) {
      if (st.isSymbolicLink) throw fehler('AUSSERHALB', 'Verknüpfungen werden nicht gelesen.');
      if (!st.isFile) throw fehler('KEINE_DATEI', 'Das ist keine Datei.');
      if (typeof D.fs.realpath !== 'function') return null;
      return Promise.all([fs('realpath', p), fs('realpath', V.ordner())]).then(function (r) {
        if (r[0].indexOf(r[1] + '/') !== 0) throw fehler('AUSSERHALB', 'Diese Datei liegt nicht im Vault-Ordner.');
      });
    }).then(function () { return fs('readFile', p, 'utf8'); }).then(function (text) {
      return { pfad: p, rel: relVon(V.ordner(), p), titel: p.slice(p.lastIndexOf('/') + 1).replace(/\.md$/i, '').normalize('NFC'), text: String(text).replace(/^﻿/, '').replace(/\r\n?/g, '\n') };
    });
  };

  /* ---------- Zitat ---------- */
  /* zitat(treffer) -> { html, text, quelle }. Der Text kommt aus dem Index; HTML ist maskiert (LW.esc). */
  V.zitat = function (t) {
    var a = V.abschnitt(t.pfad, t.abschnittNr);
    if (!a) return null;
    var quelle = 'Vault: ' + a.titel + (a.abschnitt ? ' › ' + a.abschnitt : '') + ' (' + a.rel + ')';
    var absaetze = (a.text || a.abschnitt || a.titel).split(/\n{2,}/).map(function (s) { return s.replace(/\n/g, ' ').trim(); }).filter(Boolean);
    var html = '<blockquote>' + absaetze.map(function (s) { return '<p>' + LW.esc(s) + '</p>'; }).join('') + '</blockquote><p><em>' + LW.esc(quelle) + '</em></p>';
    return { html: html, text: absaetze.join('\n\n') + '\n\n' + quelle, quelle: quelle };
  };
  function inZwischenablage(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return kopierAlt(text); });
    return Promise.resolve(kopierAlt(text));
  }
  function kopierAlt(text) {
    try {
      var ta = el('textarea', { style: { position: 'fixed', left: '-9999px' } }); ta.value = text; document.body.appendChild(ta); ta.select();
      var ok = document.execCommand && document.execCommand('copy'); ta.remove(); return !!ok;
    } catch (e) { return false; }
  }
  /* Fügt das Zitat ein. Schnittstelle zum Kern: LW.einfuegenHtml(html, { vorlage:'zitat', text, quelle }) -> true/false, falls es sie gibt (siehe EINBAU-vault.md).
     Gibt es sie nicht, geht der Text in die Zwischenablage. -> Promise<'eingefuegt'|'kopiert'|'nichts'> */
  V.zitatEinfuegen = function (t) {
    var z = V.zitat(t);
    if (!z) return Promise.resolve('nichts');
    if (typeof LW.einfuegenHtml === 'function') {
      var r;
      try { r = LW.einfuegenHtml(z.html, { vorlage: 'zitat', text: z.text, quelle: z.quelle }); }
      catch (e) { ui.toast('Das Zitat liess sich nicht einfügen: ' + msg(e), 'fehler'); return Promise.resolve('nichts'); }
      return Promise.resolve(r).then(function (ok) {
        if (ok === false) { ui.toast('Das Zitat liess sich nicht einfügen. Setz den Cursor in einen Text und versuch es nochmals.', 'hinweis'); return 'nichts'; }
        return 'eingefuegt';
      });
    }
    return inZwischenablage(z.text).then(function (ok) {
      if (ok) { ui.toast('Zitat in die Zwischenablage kopiert (Einfügen mit ⌘V). Direktes Einfügen gibt es in dieser Version noch nicht.', 'hinweis'); return 'kopiert'; }
      ui.toast('Das Zitat liess sich weder einfügen noch kopieren.', 'fehler'); return 'nichts';
    });
  };

  /* ================= Oberfläche ================= */
  function stil() {
    if (document.getElementById('lw-vault-stil')) return;
    var s = el('style', { id: 'lw-vault-stil' });
    s.textContent =
      '.lw-vs{display:flex;flex-direction:column;gap:8px;min-width:0}' +
      '.lw-vs-kopf{display:flex;gap:8px;align-items:center}.lw-vs-kopf .lw-eingabe{flex:1;min-width:0}' +
      '.lw-vs-stand{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--text-3,inherit)}' +
      '.lw-vs-stand .lw-knopf{flex:none}' +
      '.lw-vs-spalten{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:12px;height:min(58vh,520px)}' +
      '.lw-vs-liste{overflow:auto;display:flex;flex-direction:column;gap:2px;border-radius:8px}' +
      '.lw-vs-eintrag{all:unset;box-sizing:border-box;display:block;cursor:pointer;padding:8px 10px;border-radius:8px;border:1px solid transparent;color:var(--text,inherit)}' +
      '.lw-vs-eintrag:hover,.lw-vs-eintrag:focus-visible{background:rgba(127,127,127,.14)}' +
      '.lw-vs-eintrag[aria-selected="true"]{border-color:var(--a3,currentColor);background:rgba(127,127,127,.18)}' +
      '.lw-vs-titel{font-weight:600;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.lw-vs-abschn{font-size:12px;color:var(--text-3,inherit);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.lw-vs-aus{font-size:13px;display:block;margin-top:2px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}' +
      '.lw-vs-vorschau{overflow:auto;padding:4px 8px;border-radius:8px;border:1px solid rgba(127,127,127,.3);min-width:0}' +
      '.lw-vs-vorschau h3{margin:4px 0 2px;font-size:15px}.lw-vs-pfad{font-size:12px;color:var(--text-3,inherit);word-break:break-all}' +
      '.lw-vs-text{white-space:pre-wrap;margin:8px 0;font-size:14px;line-height:1.5}' +
      '.lw-vs mark{background:color-mix(in srgb,var(--a3,gold) 40%,transparent);color:inherit;border-radius:2px;padding:0 1px}' +
      '.lw-vs-leer{padding:12px;color:var(--text-3,inherit)}';
    document.head.appendChild(s);
  }
  /* Text mit hervorgehobenen Bereichen als DOM (nie als HTML) */
  function markiertAls(huelle, text, bereich) {
    var p = 0;
    bereich.forEach(function (b) {
      if (b[0] > p) huelle.appendChild(document.createTextNode(text.slice(p, b[0])));
      huelle.appendChild(el('mark', { text: text.slice(b[0], b[1]) }));
      p = b[1];
    });
    if (p < text.length) huelle.appendChild(document.createTextNode(text.slice(p)));
    return huelle;
  }
  function zeit(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function zahl(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '’'); }

  V.oeffne = function (anfrage) {
    stil();
    var g = V.grund();
    var feld = el('input', { class: 'lw-eingabe', type: 'search', placeholder: 'Im Vault suchen, «Phrase» in Anführungszeichen', 'aria-label': 'Im Vault suchen', autocomplete: 'off', spellcheck: 'false', value: anfrage || '' });
    var zaehler = el('span', { class: 'lw-vs-zaehler', role: 'status' });
    var status = el('span', { class: 'lw-vs-status' });
    var liste = el('div', { class: 'lw-vs-liste', role: 'listbox', 'aria-label': 'Treffer' });
    var vorschau = el('div', { class: 'lw-vs-vorschau', 'aria-live': 'polite' });
    var knEinlesen = ui.knopf('Neu einlesen', 'ghost', function () { einlesen(true); }); knEinlesen.classList.add('lw-knopf--klein');
    var knOrdner = ui.knopf('Ordner ändern', 'ghost', function () { ordnerAendern(); }); knOrdner.classList.add('lw-knopf--klein');
    var knStopp = ui.knopf('Abbrechen', 'ghost', function () { V.abbrechen(); }); knStopp.classList.add('lw-knopf--klein'); knStopp.hidden = true;
    var inhalt = el('div', { class: 'lw-vs' }, [
      el('div', { class: 'lw-vs-kopf' }, [feld, zaehler]),
      el('div', { class: 'lw-vs-stand' }, [status, knEinlesen, knOrdner, knStopp]),
      el('div', { class: 'lw-vs-spalten' }, [liste, vorschau])
    ]);
    var treffer = [], gewaehlt = -1, timer = null, dlgOffen = true, fortschrittText = '';

    function zeigeStatus() {
      var s = V.stand();
      if (s.laeuft) { status.textContent = fortschrittText || 'Liest den Vault …'; return; }
      var l = V.letzter(), nl = l ? l.fehler.length + l.fehlerOrdner.length : 0;
      status.textContent = s.dateien ? zahl(s.dateien) + ' Seiten im Index' + (s.stand ? ' · Stand ' + zeit(s.stand) : '') + (nl ? ' · ' + nl + ' nicht lesbar' : '') + ' · ' + V.ordner() : 'Noch nichts eingelesen · ' + V.ordner();
    }
    function zeigeVorschau() {
      vorschau.textContent = '';
      var t = treffer[gewaehlt];
      if (!t) { vorschau.appendChild(el('p', { class: 'lw-vs-leer', text: treffer.length ? 'Wähle links einen Treffer.' : 'Die Vorschau erscheint hier.' })); return; }
      var a = V.abschnitt(t.pfad, t.abschnittNr);
      if (!a) { vorschau.appendChild(el('p', { class: 'lw-vs-leer', text: 'Diese Seite ist nicht mehr im Index. Lies den Vault neu ein.' })); return; }
      vorschau.appendChild(el('h3', { text: a.titel + (a.abschnitt ? ' › ' + a.abschnitt : '') }));
      vorschau.appendChild(el('div', { class: 'lw-vs-pfad', text: a.rel + (a.tags.length ? '  ·  ' + a.tags.map(function (x) { return '#' + x; }).join(' ') : '') }));
      var tx = a.text || '(Dieser Abschnitt hat keinen Text.)';
      vorschau.appendChild(markiertAls(el('div', { class: 'lw-vs-text' }), tx, a.text ? bereiche(tx, zerlege(feld.value)) : []));
    }
    function waehle(i, fokus) {
      gewaehlt = i;
      Array.prototype.forEach.call(liste.children, function (k, n) { k.setAttribute('aria-selected', n === i ? 'true' : 'false'); if (n === i) { k.scrollIntoView && k.scrollIntoView({ block: 'nearest' }); if (fokus) k.focus(); } });
      zeigeVorschau();
    }
    function zeichne() {
      liste.textContent = '';
      var q = feld.value.trim();
      treffer = q ? V.suche(q, { max: 50 }) : [];
      zaehler.textContent = q ? (treffer.gesamt > treffer.length ? treffer.length + ' von ' + treffer.gesamt + ' Treffern' : treffer.gesamt + (treffer.gesamt === 1 ? ' Treffer' : ' Treffer')) : '';
      if (!treffer.length) {
        var s = V.stand();
        liste.appendChild(el('div', { class: 'lw-vs-leer', text: !q ? (s.dateien ? 'Gib ein Wort ein.' : s.laeuft ? 'Der Vault wird gerade eingelesen …' : 'Noch nichts eingelesen.') : (s.laeuft ? 'Noch keine Treffer, der Vault wird noch eingelesen …' : 'Nichts gefunden.') }));
        gewaehlt = -1; zeigeVorschau(); return;
      }
      treffer.forEach(function (t, i) {
        var b = el('button', { type: 'button', class: 'lw-vs-eintrag', role: 'option', 'aria-selected': 'false', 'data-pfad': t.pfad, on: { click: function () { waehle(i); } } }, [
          el('span', { class: 'lw-vs-titel', text: t.titel }),
          t.abschnitt ? markiertAls(el('span', { class: 'lw-vs-abschn' }), '› ' + t.abschnitt, (t.abschnittMarkiert || []).map(function (b) { return [b[0] + 2, b[1] + 2]; })) : null,
          markiertAls(el('span', { class: 'lw-vs-aus' }), t.ausschnitt, t.markiert)
        ]);
        b.addEventListener('keydown', function (ev) {
          if (ev.key === 'ArrowDown' && i < treffer.length - 1) { ev.preventDefault(); waehle(i + 1, true); }
          else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (i > 0) waehle(i - 1, true); else feld.focus(); }
        });
        liste.appendChild(b);
      });
      waehle(0);
    }
    function geplant() { clearTimeout(timer); timer = setTimeout(zeichne, 120); }
    feld.addEventListener('input', geplant);
    feld.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' && treffer.length) { ev.preventDefault(); waehle(Math.max(0, Math.min(treffer.length - 1, gewaehlt + 1)), true); }
      else if (ev.key === 'Enter') { ev.preventDefault(); clearTimeout(timer); zeichne(); }
    });

    function einlesen(neu) {
      if (V.stand().laeuft) return Promise.resolve();
      knStopp.hidden = false; knEinlesen.disabled = true; fortschrittText = 'Liest den Vault …'; zeigeStatus();
      return rechtFrage(true).then(function (darf) {
        if (!darf) throw fehler('EPERM', 'Die App darf deine Dateien nicht lesen. Unter «App und Dateien» kannst du das Recht erteilen.');
        return V.indexieren(function (f) {
          if (!dlgOffen) return;
          fortschrittText = f.phase === 'ordner' ? 'Sucht Ordner …' : 'Liest ' + zahl(f.geprueft) + ' von ' + zahl(f.gesamt) + ' Dateien' + (f.fehler ? ' · ' + f.fehler + ' nicht lesbar' : '');
          zeigeStatus();
        }, { speichern: true });
      }).then(function (r) {
        if (r.abgebrochen) ui.toast('Das Einlesen wurde abgebrochen. Der bisherige Stand bleibt durchsuchbar.', 'hinweis');
        else if (neu && (r.fehler.length || r.fehlerOrdner.length)) ui.toast((r.fehler.length + r.fehlerOrdner.length) + ' Datei(en) oder Ordner im Vault liessen sich nicht lesen. Der Rest ist durchsuchbar.', 'hinweis');
        else if (neu) ui.toast('Vault eingelesen: ' + zahl(r.dateien) + ' Seiten (' + r.neu + ' neu, ' + r.geaendert + ' geändert, ' + r.entfernt + ' entfernt).', 'ok');
      }, function (e) {
        ui.toast(msg(e), 'fehler');
      }).then(function () {
        knStopp.hidden = true; knEinlesen.disabled = false;
        if (dlgOffen) { zeigeStatus(); zeichne(); }
      });
    }
    function ordnerAendern() {
      return ui.eingabe('Vault-Ordner', 'Ordner auf deinem Mac (zum Beispiel ~/Desktop/BFS/BFS)', V.ordner(), 'Übernehmen').then(function (p) {
        if (!p) return;
        var n;
        try { n = V.setzeOrdner(p); } catch (e) { ui.toast(msg(e), 'fehler'); return; }
        return V.ordnerPruefen().then(function () { ui.toast('Vault-Ordner ist jetzt ' + n + '.', 'ok'); }, function (e) { ui.toast(msg(e), 'hinweis'); })
          .then(function () { zeigeStatus(); zeichne(); return einlesen(true); });
      });
    }

    if (g) {
      inhalt = el('div', { class: 'lw-vs' }, [el('p', { text: g })]);
      ui.dialog({ titel: 'Im Vault suchen', breite: 520, inhalt: inhalt, knoepfe: [{ text: 'Schliessen', art: 'haupt' }] });
      return;
    }
    var dlg = ui.dialog({
      titel: 'Im Vault suchen', breite: 940, klasse: 'lw-vault-dialog', ohneEnter: true, inhalt: inhalt,
      knoepfe: [
        { text: 'Schliessen', art: 'ghost' },
        { text: 'Als Zitat einfügen', art: 'haupt', id: 'vault-zitat', aktion: function () {
          var t = treffer[gewaehlt];
          if (!t) { ui.toast('Wähle zuerst einen Treffer.', 'hinweis'); return false; }
          if (typeof LW.einfuegenHtml === 'function' && LW.zustand.doc && LW.gesperrt && LW.gesperrt()) { ui.toast(LW.gesperrt(), 'hinweis'); return false; }   // Dialog bleibt offen, Treffer bleibt gewählt
          if (typeof LW.einfuegenHtml === 'function') dlg.schliessen();   // erst den Dialog zu, dann einfügen (die Schreibmarke gehört wieder dem Text)
          return V.zitatEinfuegen(t).then(function (r) { return r === 'nichts' ? false : undefined; });
        } }
      ],
      beimSchliessen: function () { dlgOffen = false; clearTimeout(timer); }
    });
    zeigeStatus(); zeichne();
    /* Index vorbereiten: erst die Datei (schnell), dann nur Geändertes nachladen */
    var vorbereitung = V.stand().dateien ? Promise.resolve() : V.ladeIndex().then(function () { if (dlgOffen) { zeigeStatus(); zeichne(); } });
    vorbereitung.then(function () { return einlesen(false); });
    return dlg;
  };

  LW.befehl('vault.suche', {
    titel: 'Im Vault suchen', auchGeschuetzt: true,
    aktiv: function () { return V.aktiv(); },
    ausfuehren: function () { return V.oeffne(); }
  });
  LW.befehl('vault.neu-einlesen', {
    titel: 'Vault neu einlesen', auchGeschuetzt: true,
    aktiv: function () { return V.aktiv(); },
    ausfuehren: function () {
      return rechtFrage(true).then(function (darf) {
        if (!darf) { ui.toast('Die App darf deine Dateien nicht lesen. Unter «App und Dateien» kannst du das Recht erteilen.', 'hinweis'); return; }
        ui.toast('Liest den Vault ein …', 'hinweis');
        return V.indexieren(null, { speichern: true }).then(function (r) { ui.toast('Vault eingelesen: ' + zahl(r.dateien) + ' Seiten.', 'ok'); }, function (e) { ui.toast(msg(e), 'fehler'); });
      });
    }
  });
  LW.befehl('vault.ordner', {
    titel: 'Vault-Ordner ändern', auchGeschuetzt: true,
    aktiv: function () { return V.aktiv(); },
    ausfuehren: function () {
      return ui.eingabe('Vault-Ordner', 'Ordner auf deinem Mac (zum Beispiel ~/Desktop/BFS/BFS)', V.ordner(), 'Übernehmen').then(function (p) {
        if (!p) return;
        try { ui.toast('Vault-Ordner ist jetzt ' + V.setzeOrdner(p) + '.', 'ok'); } catch (e) { ui.toast(msg(e), 'fehler'); }
      });
    }
  });
})();
