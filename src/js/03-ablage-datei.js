/* == 03-ablage-datei.js: Dateien statt Datenbank (Unterlage «datei» für LW.ablage in 04-ablage.js). Besitzer: Paket «Ablage Datei» ==
   Jeder Schlüssel der Schlüssel-Wert-Unterlage (kv) wird eine Datei im festen Ordner ~/Bau/Lernwerkzeug-Artefakt/Daten/.
   Nur wenn desktop.fs da ist UND das Recht «full-access» schon erteilt ist; sonst bereit() -> null (Browser oder Konto bleibt).
   Zugriff nur über die übergebene Desktop-Schnittstelle (AUFBAU §13); dieses Modul ruft selbst kein claude.use auf.
   Nichts hier ist auf einem echten Mac geprüft; getestet nur mit einem Nachbau von desktop.fs (tests/test_ablage_datei.js). */
(function () {
  'use strict';
  var LW = window.LW;
  var ORDNER = '~/Bau/Lernwerkzeug-Artefakt/Daten';
  var MARKE = '_uebernommen.json';
  var MAX_NAME = 200;                 // Dateinamen sind auf dem Mac bis 255 Bytes lang
  var F = null;                       // desktop.fs, erst nach bereit()

  /* ---------- Schlüssel <-> Dateiname ---------- */
  /* Erlaubt bleiben nur a-z 0-9 _ - ; alles andere (auch Grossbuchstaben wegen Gross/Klein-gleich-Dateisystem, «.», «/», «\», «:», Umlaute)
     wird %XX (UTF-8). Dadurch kann kein Name «..» oder einen Pfad ergeben, und '.' kommt nur in der Endung vor. */
  function hex2(n) { return (n < 16 ? '0' : '') + n.toString(16).toUpperCase(); }
  function dateiName(key) {
    if (typeof key !== 'string' || !key) throw new Error('Ungültiger Schlüssel der Ablage.');
    if (key === '_uebernommen') throw new Error('Dieser Schlüssel ist für die Ablage reserviert.');
    var out = '';
    Array.from(key).forEach(function (ch) {
      if (/^[a-z0-9_-]$/.test(ch)) { out += ch; return; }
      var p = encodeURIComponent(ch);                      // wirft bei halben Surrogaten
      if (p.charAt(0) !== '%') p = '%' + hex2(ch.charCodeAt(0));   // ! ' ( ) * ~ . A-Z 
      out += p;
    });
    if (out.length > MAX_NAME) throw new Error('Der Schlüssel ist für einen Dateinamen zu lang.');
    return out + '.json';
  }
  function schluesselAus(datei) {
    if (!/\.json$/.test(datei) || datei === MARKE) return null;
    try { return decodeURIComponent(datei.slice(0, -5)); } catch (e) { return null; }
  }
  function pfad(key) { return ORDNER + '/' + dateiName(key); }
  function code(e) { if (e && typeof e.code === 'string' && /^[A-Z]{3,}$/.test(e.code)) return e.code; var m = e && e.message ? String(e.message) : String(e || ''); var i = m.indexOf(':'); return i > 0 && /^[A-Z]{3,}/.test(m) ? m.slice(0, i) : ''; }
  function istFehlt(e) { return code(e) === 'ENOENT'; }
  function brauchtF() { return F ? null : Promise.reject(new Error('Die Datei-Ablage ist nicht bereit.')); }

  /* ---------- Schreiben nacheinander je Datei (gleiche tmp-Datei darf nie zweimal gleichzeitig benutzt werden) ---------- */
  var ketten = {};
  function seriell(name, fn) {
    var vorher = ketten[name] || Promise.resolve();
    var p = vorher.then(fn);
    var ende = p.then(function () {}, function () {});
    ketten[name] = ende;
    ende.then(function () { if (ketten[name] === ende) delete ketten[name]; });
    return p;
  }
  /* atomar: erst <name>.tmp, dann rename (ersetzt still). Bricht etwas ab, bleibt die alte Datei heil; ein liegengebliebenes .tmp stört nicht. */
  function schreibeAtomar(dateiname, text) {
    var ziel = ORDNER + '/' + dateiname, tmp = ziel + '.tmp';
    return seriell(dateiname, function () {
      return F.writeFile(tmp, text, 'utf8').then(function () { return F.rename(tmp, ziel); }).catch(function (e) {
        return F.rm(tmp, { force: true }).catch(function () {}).then(function () { throw e; });
      });
    });
  }

  /* ---------- die Unterlage: gleiche Semantik wie kontoKv ---------- */
  var kv = {
    get: function (k) {
      var n = brauchtF(); if (n) return n;
      var p; try { p = pfad(k); } catch (e) { return Promise.reject(e); }
      return F.readFile(p, 'utf8').then(function (t) {
        try { return JSON.parse(t); } catch (e) { throw new Error('Die Datei «' + dateiName(k) + '» in der Ablage ist beschädigt.'); }
      }, function (e) { if (istFehlt(e)) return null; throw e; });   // JSON.parse liefert immer eine frische, tiefe Kopie
    },
    set: function (k, v) {
      var n = brauchtF(); if (n) return n;
      var name, text;
      try { name = dateiName(k); text = JSON.stringify(v); if (text === undefined) throw new Error('Dieser Wert lässt sich nicht speichern.'); } catch (e) { return Promise.reject(e); }
      return schreibeAtomar(name, text);   // Text steht schon jetzt fest: spätere Änderungen am Objekt ändern die Datei nicht
    },
    del: function (k) {
      var n = brauchtF(); if (n) return n;
      var name; try { name = dateiName(k); } catch (e) { return Promise.reject(e); }
      return seriell(name, function () { return F.rm(ORDNER + '/' + name, { force: true }).catch(function (e) { if (!istFehlt(e)) throw e; }); });
    }
  };

  /* ---------- bereit: null = nicht verfügbar (kein Fragen beim Start) ---------- */
  function bereit(D) {
    if (!D || !D.fs) return Promise.resolve(null);
    var stand = D.permissions && D.permissions.state
      ? Promise.resolve().then(function () { return D.permissions.state('full-access'); }).then(function (s) { return s; }, function () { return 'unavailable'; })
      : Promise.resolve('granted');   // wie in 20-app.js: nicht abfragbar = einfach versuchen
    return stand.then(function (s) {
      if (s !== 'granted') return null;
      return Promise.resolve().then(function () { return D.fs.mkdir(ORDNER, { recursive: true }); }).then(function () { F = D.fs; return kv; }, function () { return null; });
    });
  }

  /* ---------- Schlüssel eines Dokuments oder Mediums (gemeinsam für schluesselListe und abgleich) ---------- */
  /* lies(k) -> Promise<Wert|null>; luecken (Array) bekommt Schlüssel, auf die verwiesen wird, die es aber nicht gibt. -> Promise<[Schlüssel]> */
  function dokSchluessel(id, lies, luecken) {
    var ks = [];
    function teileVon(praefix, n) { for (var i = 0; i < (n || 0); i++) ks.push(praefix + '-t' + i); }
    return lies('d-' + id).then(function (kopf) {
      if (!kopf) { luecken.push('d-' + id); return; }
      ks.push('d-' + id);
      for (var i = 0; i < (kopf.teile || 0); i++) ks.push('d-' + id + '-g' + (kopf.tg && kopf.tg[i] != null ? kopf.tg[i] : kopf.gen) + '-t' + i);   // 'tg': Teile aus älteren Generationen
    }).then(function () { return lies('fl-' + id); }).then(function (fl) {
      if (!fl) return;                                  // nicht jedes Dokument hat Fassungen
      ks.push('fl-' + id);
      (fl.fassungen || []).forEach(function (f) { teileVon('f-' + id + '-' + f.fid, f.teile); });
    }).then(function () { return ks; });
  }
  function medienSchluessel(mid, lies, luecken) {
    return lies('m-' + mid).then(function (kopf) {
      if (!kopf) { luecken.push('m-' + mid); return []; }
      var ks = ['m-' + mid];
      if (!kopf.ablage) for (var i = 0; i < (kopf.teile || 0); i++) ks.push('m-' + mid + '-t' + i);
      return ks;
    });
  }

  /* ---------- Liste der Schlüssel (nur Konto-Fall): aus dem Index abgeleitet, weil kv keine Liste kennt ---------- */
  /* Gefunden werden: index; je Dokument d-<id>, d-<id>-g<gen>-t<i>, fl-<id>, f-<id>-<fid>-t<i>; mi; je Medium m-<mid>, m-<mid>-t<i>.
     NICHT über den Index auffindbar (darum nur auf Wunsch, mit Namen):
       - Sammlungen 'sm-<name>' und 'sm-<name>-tN' (opt.sammlungen = ['name', …]; Namen sind [a-z]{1,24}, in der Datenbank nicht aufzählbar)
       - Einstellungen 'w-<schluessel>' (opt.werte = ['schluessel', …])
       - Videos in der Datei-Ablage des Artefakts (m-<mid> mit «ablage»): der Kopf wird kopiert, die Videodaten selbst nicht (liegen in 'assets').
       - alte Generationen eines Dokuments nach abgebrochenem Speichern und Fassungen, die in keiner Liste mehr stehen: Reste, gewollt nicht kopiert.
     opt.cache (Objekt) bekommt die dabei gelesenen Werte, damit die Übernahme nicht doppelt liest. Rückgabe: Promise<[Schlüssel]>. opt.luecken (Array) bekommt Schlüssel, auf die verwiesen wird, die es aber nicht gibt. */
  function schluesselListe(kontoKv, opt) {
    opt = opt || {};
    var cache = opt.cache || {}, luecken = opt.luecken || [], liste = [], gesehen = {};
    function fuege(k) { if (!gesehen[k]) { gesehen[k] = 1; liste.push(k); } }
    function lies(k) {
      if (Object.prototype.hasOwnProperty.call(cache, k)) return Promise.resolve(cache[k]);
      return kontoKv.get(k).then(function (v) { cache[k] = v; return v; });
    }
    function teileVon(praefix, n) { for (var i = 0; i < (n || 0); i++) fuege(praefix + '-t' + i); }
    function folge(arr, fn) { return arr.reduce(function (p, x) { return p.then(function () { return fn(x); }); }, Promise.resolve()); }
    var ids = [];
    return lies('index').then(function (ix) {
      if (!ix) { luecken.push('index'); return; }
      fuege('index');
      ids = Object.keys(ix.dokumente || {});
    }).then(function () {
      return folge(ids, function (id) {
        return dokSchluessel(id, lies, luecken).then(function (ks) { ks.forEach(fuege); });
      });
    }).then(function () { return lies('mi'); }).then(function (mi) {
      if (!mi) return;
      fuege('mi');
      return folge(Object.keys(mi.medien || {}), function (mid) {
        return medienSchluessel(mid, lies, luecken).then(function (ks) { ks.forEach(fuege); });
      });
    }).then(function () {
      return folge(opt.sammlungen || [], function (name) {
        if (!/^[a-z]{1,24}$/.test(String(name))) return;
        return lies('sm-' + name).then(function (kopf) { if (kopf) { fuege('sm-' + name); teileVon('sm-' + name, kopf.teile); } });
      });
    }).then(function () {
      return folge(opt.werte || [], function (w) {
        if (!/^[a-z0-9-]{1,40}$/.test(String(w))) return;
        return lies('w-' + w).then(function (v) { if (v) fuege('w-' + w); });
      });
    }).then(function () { return liste; });
  }

  /* ---------- einmalige Übernahme der Konto-Einträge in den Ordner ---------- */
  /* uebernahme(kontoKv, { fortschritt: fn({schritt, fertig, gesamt, schluessel}), sammlungen: [], werte: [] })
     -> Promise<{ schon: bool, anzahl, uebersprungen: [Schlüssel], luecken: [Schlüssel] }>.
     Gibt es _uebernommen.json, passiert nichts (schon: true). Vorhandene Dateien werden NIE überschrieben (landen in «uebersprungen»).
     Bei einem Fehler (Lesen oder Schreiben) wird abgebrochen und die Marke NICHT gesetzt; ein neuer Aufruf macht weiter (fertige Dateien werden übersprungen).
     Das Konto wird nur gelesen, nie verändert oder gelöscht. */
  var laeuft = null;
  function uebernahme(kontoKv, opt) {
    opt = opt || {};
    var n = brauchtF(); if (n) return n;
    if (laeuft) return laeuft;
    var meld = typeof opt.fortschritt === 'function' ? function (x) { try { opt.fortschritt(x); } catch (e) { /* Anzeige darf nichts brechen */ } } : function () {};
    laeuft = F.exists(ORDNER + '/' + MARKE).then(function (da) {
      if (da) return { schon: true, anzahl: 0, uebersprungen: [], luecken: [] };
      meld({ schritt: 'liste', fertig: 0, gesamt: 0 });
      var cache = {}, luecken = [];
      return schluesselListe(kontoKv, { cache: cache, luecken: luecken, sammlungen: opt.sammlungen, werte: opt.werte }).then(function (keys) {
        var anzahl = 0, uebersp = [], i = 0;
        function weiter() {
          if (i >= keys.length) return Promise.resolve();
          var k = keys[i];
          meld({ schritt: 'kopiere', fertig: i, gesamt: keys.length, schluessel: k });
          return F.exists(pfad(k)).then(function (gibt) {
            if (gibt) { uebersp.push(k); return; }
            var lesen = Object.prototype.hasOwnProperty.call(cache, k) ? Promise.resolve(cache[k]) : kontoKv.get(k);
            return lesen.then(function (v) {
              if (v == null) { luecken.push(k); return; }
              return kv.set(k, v).then(function () { anzahl++; });
            });
          }).then(function () { i++; return weiter(); });
        }
        return weiter().then(function () {
          var res = { schon: false, anzahl: anzahl, uebersprungen: uebersp, luecken: luecken };
          return schreibeAtomar(MARKE, JSON.stringify({ zeit: new Date().toISOString(), anzahl: anzahl, uebersprungen: uebersp.length, luecken: luecken.length })).then(function () {
            meld({ schritt: 'fertig', fertig: keys.length, gesamt: keys.length });
            return res;
          });
        });
      });
    });
    var frei = function () { laeuft = null; };
    laeuft.then(frei, frei);
    return laeuft;
  }

  /* Schlüssel aller Dateien im Ordner (für Prüfungen und «App und Dateien»); ohne Marke und ohne .tmp */
  function schluessel() {
    var n = brauchtF(); if (n) return n;
    return F.readdir(ORDNER).then(function (eintraege) {
      return eintraege.filter(function (e) { return e.isFile; }).map(function (e) { return schluesselAus(e.name); }).filter(function (k) { return k != null; });
    });
  }

  /* ---------- Beim ersten Start einmal nach dem Recht fragen (David 27.11.2026, «ja»). Nur in der App, nur wenn das Recht noch offen ist, nur einmal. ---------- */
  var GEFRAGT = 'lw-datei-recht-gefragt';
  function ersteFrage(D) {
    if (!D || !D.fs || !D.permissions || !D.permissions.state || !D.permissions.request || !LW.ui || !LW.ui.frage) return Promise.resolve(false);
    var schon; try { schon = window.localStorage.getItem(GEFRAGT); } catch (e) { schon = '1'; }
    if (schon) return Promise.resolve(false);
    return Promise.resolve().then(function () { return D.permissions.state('full-access'); }).then(function (s) {
      if (s !== 'prompt') return false;
      return LW.ui.frage('Dokumente auf deinem Mac speichern?',
        'Das Werkzeug kann deine Dokumente als Dateien auf deinem Mac ablegen, im Ordner «Bau/Lernwerkzeug-Artefakt/Daten». Dann geht es auch ohne Internet. ' +
        'Beim ersten Mal kopiert es deine Dokumente aus dem Claude-Konto dorthin, das Konto bleibt unverändert als Sicherung. ' +
        'Dafür braucht die App das Recht «Dateien und Programme»; danach fragt die App dich selbst nochmals. Sagst du nein, bleibt alles im Konto. Unter «App und Dateien» kannst du das später ändern.',
        'Weiter', 'haupt').then(function (ja) {
        try { window.localStorage.setItem(GEFRAGT, '1'); } catch (e) { /* ohne Merker fragt der nächste Start nochmals */ }   // erst nach der Antwort merken
        if (!ja) return false;
        return Promise.resolve().then(function () { return D.permissions.request(['full-access']); }).then(function (r) { return !!(r && r['full-access'] === 'granted'); }, function () { return false; });
      });
    }, function () { return false; });
  }


  /* ---------- Rückfall nach einem App-Update: Recht erneut erfragen, Band, Abgleich Konto -> Ordner ---------- */
  var AKTIV = 'lw-datei-aktiv';
  function merkeAktiv() { try { window.localStorage.setItem(AKTIV, '1'); } catch (e) { /* ohne Merker: nur kein Hinweis nach einem Update */ } }
  function warAktiv() { try { return !!(window.localStorage.getItem(AKTIV) || window.localStorage.getItem(GEFRAGT)); } catch (e) { return false; } }   // der alte Merker zählt für bestehende Installationen

  /* -> Promise<'granted'|'prompt'|'denied'|'unavailable'|'keinfs'> */
  function rechtStand(D) {
    if (!D || !D.fs) return Promise.resolve('keinfs');
    if (!D.permissions || !D.permissions.state) return Promise.resolve('granted');
    return Promise.resolve().then(function () { return D.permissions.state('full-access'); }).then(function (s) { return s; }, function () { return 'unavailable'; });
  }
  function erlauben(D) {
    if (!D || !D.permissions || !D.permissions.request) return Promise.resolve(false);
    return Promise.resolve().then(function () { return D.permissions.request(['full-access']); }).then(function (r) { return !!(r && r['full-access'] === 'granted'); }, function () { return false; });
  }
  /* -> Promise<'granted'|'spaeter'|'denied'> */
  function hinweisNachUpdate(D) {
    if (!LW.ui || !LW.ui.dialog) return Promise.resolve('spaeter');
    return new Promise(function (ok) {
      var entschieden = false;
      var text = document.createElement('p');
      text.textContent = 'Basic Skills Studio wurde aktualisiert. Bitte erlauben, damit deine Dokumente aus deinem Ordner «Bau/Lernwerkzeug-Artefakt/Daten» sichtbar sind. ' +
        'Danach fragt die App dich selbst nochmals. Mit «Später» siehst du vorerst nur die Dokumente im Claude-Konto.';
      LW.ui.dialog({
        titel: 'Neue Version: Zugriff auf deinen Ordner erlauben', breite: 440, inhalt: text,
        knoepfe: [
          { text: 'Später', art: 'ghost' },
          { text: 'Erlauben', art: 'haupt', aktion: function () {
            return erlauben(D).then(function (ja) {
              if (ja) return 'granted';
              return rechtStand(D).then(function (s) { return s === 'denied' ? 'denied' : 'spaeter'; });
            }).then(function (x) { entschieden = true; ok(x); });
          } }
        ],
        beimSchliessen: function () { if (!entschieden) ok('spaeter'); }
      });
    });
  }

  /* Ein Band ganz oben, solange nur das Konto sichtbar ist. beiErlaubt() -> Promise (Band bleibt, bis es fertig ist). */
  var BAND = 'lw-datei-band';
  function bandWeg() {
    try { var b = typeof document !== 'undefined' && document.getElementById(BAND); if (b && b.parentNode) b.parentNode.removeChild(b); } catch (e) { /* egal */ }
  }
  function zeigeBand(stand, D, beiErlaubt) {
    if (typeof document === 'undefined' || !document.body) return;
    bandWeg();
    var abgelehnt = stand === 'denied';
    var band = document.createElement('div');
    band.id = BAND; band.className = 'lw-datei-band'; band.setAttribute('role', 'status');
    band.style.cssText = 'position:sticky;top:0;z-index:40;background:#FFF4D6;border-bottom:1px solid #ECA204;color:#3a2a00;padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px';
    var t = document.createElement('span');
    t.style.cssText = 'flex:1 1 280px';
    t.textContent = abgelehnt
      ? 'Gerade siehst du nur die Dokumente im Claude-Konto. Der Zugriff auf deinen Ordner ist abgelehnt. Ändern kannst du das in der Claude-App unter den Rechten dieses Artefakts («Dateien und Programme» erlauben).'
      : 'Gerade siehst du nur die Dokumente im Claude-Konto. Deine Dokumente im Ordner «Bau/Lernwerkzeug-Artefakt/Daten» sind erst nach dem Erlauben sichtbar.';
    band.appendChild(t);
    function fertig() { return Promise.resolve().then(beiErlaubt).then(bandWeg); }
    function fehlerZeigen(e, knopf) {
      if (knopf) knopf.disabled = false;
      try { if (LW.ui && LW.ui.fehler) LW.ui.fehler('Der Ordner liess sich nicht aktivieren', e); } catch (x) { /* Meldung darf nichts verdecken */ }
    }
    var knopf = null;
    if (!abgelehnt) {
      if (LW.ui && LW.ui.knopf) {
        knopf = LW.ui.knopf('Erlauben', 'haupt', function () {
          knopf.disabled = true;
          erlauben(D).then(function (ja) {
            if (ja) return fertig();
            return rechtStand(D).then(function (s) { zeigeBand(s, D, beiErlaubt); });
          }).then(null, function (e) { fehlerZeigen(e, knopf); });
        });
        band.appendChild(knopf);
      }
    } else if (D && D.permissions && D.permissions.manage && LW.ui && LW.ui.knopf) {
      knopf = LW.ui.knopf('Rechte verwalten', 'haupt', function () {
        knopf.disabled = true;
        Promise.resolve().then(function () { return D.permissions.manage(); }).then(function () { return rechtStand(D); }).then(function (s) {
          if (s === 'granted') return fertig();
          knopf.disabled = false;
        }).then(null, function (e) { fehlerZeigen(e, knopf); });
      });
      band.appendChild(knopf);
    }
    document.body.insertBefore(band, document.body.firstChild);
  }

  /* ---------- Abgleich Konto -> Ordner: fehlendes und neueres aus dem Konto holen, nichts löschen, das Konto bleibt unverändert ---------- */
  /* -> Promise<{ neu, ersetzt, gleich, ordnerNeuer, geloescht: [id], medien: n, fehler: [{ id, text }] }>. Schlüssel zuerst, Eintrag im Index danach;
     Ordner-Index und -mi am Schluss einmal (nur bei Änderung). 'korb' im Index bleibt, wie er im Ordner ist. */
  var abgleichLaeuft = null;
  /* Endgültig im Ordner gelöschte Dokumente (id -> Zeit), damit der Abgleich sie nicht aus dem Konto zurückholt. Aufruf aus A.loeschen. */
  var WEG = 'abgleich-weg';
  function vermerkeGeloescht(id) {
    var n = brauchtF(); if (n) return n;
    return kv.get(WEG).then(function (x) {
      var ids = (x && x.ids) || {}; ids[id] = new Date().toISOString();
      return kv.set(WEG, { ids: ids });
    });
  }
  function abgleich(kontoKv, opt) {
    var n = brauchtF(); if (n) return n;
    if (abgleichLaeuft) return abgleichLaeuft;
    var res = { neu: [], ersetzt: [], gleich: [], ordnerNeuer: [], geloescht: [], medien: 0, fehler: [] };
    var ixO = null, miO = null, geaendert = false, miGeaendert = false;
    function lies(k) { return kontoKv.get(k); }
    function kopiere(ks) {
      return ks.reduce(function (p, k) {
        return p.then(function () {
          return lies(k).then(function (v) {
            if (v == null) throw new Error('«' + k + '» fehlt im Konto.');
            return kv.set(k, v);
          });
        });
      }, Promise.resolve());
    }
    function kopiereDok(id) {
      var luecken = [];
      return dokSchluessel(id, lies, luecken).then(function (ks) {
        if (luecken.length) throw new Error('«' + luecken[0] + '» fehlt im Konto.');
        return kopiere(ks);
      });
    }
    abgleichLaeuft = Promise.all([lies('index'), kv.get('index'), lies('mi'), kv.get('mi'), kv.get(WEG)]).then(function (r) {
      var ixK = r[0], dokK = (ixK && ixK.dokumente) || {}, weg = (r[4] && r[4].ids) || {};
      ixO = r[1]; miO = r[3];
      var dokO = (ixO && ixO.dokumente) || {}, miK = r[2], mapK = (miK && miK.medien) || {}, mapO = (miO && miO.medien) || {};
      var ids = Object.keys(dokK);
      var p = ids.reduce(function (p, id) {
        return p.then(function () {
          var ek = dokK[id], eo = dokO[id];
          /* Im Ordner endgültig gelöscht: nicht aus dem Konto zurückholen, ausser das Konto hat danach eine neuere Änderung */
          if (!eo && weg[id] && String(ek && ek.geaendert || '') <= String(weg[id])) { res.geloescht.push(id); return; }
          if (!eo) {
            return kopiereDok(id).then(function () { dokO[id] = ek; res.neu.push(id); geaendert = true; });
          }
          var gk = String(ek && ek.geaendert != null ? ek.geaendert : ''), go = String(eo.geaendert != null ? eo.geaendert : '');
          if (gk > go) {
            return kopiereDok(id).then(function () {
              var e = JSON.parse(JSON.stringify(ek));
              if (eo.korb) e.korb = eo.korb; else delete e.korb;
              dokO[id] = e; res.ersetzt.push(id); geaendert = true;
            });
          }
          (gk === go ? res.gleich : res.ordnerNeuer).push(id);
        }).then(null, function (e) { res.fehler.push({ id: id, text: e && e.message ? e.message : String(e) }); });
      }, Promise.resolve());
      return p.then(function () {
        return Object.keys(mapK).reduce(function (p, mid) {
          if (Object.prototype.hasOwnProperty.call(mapO, mid)) return p;
          return p.then(function () {
            var luecken = [];
            return medienSchluessel(mid, lies, luecken).then(function (ks) {
              if (luecken.length) throw new Error('«' + luecken[0] + '» fehlt im Konto.');
              return kopiere(ks);
            }).then(function () { mapO[mid] = mapK[mid]; res.medien++; miGeaendert = true; });
          }).then(null, function (e) { res.fehler.push({ id: mid, text: e && e.message ? e.message : String(e) }); });
        }, Promise.resolve());
      }).then(function () {
        var q = Promise.resolve();
        if (geaendert) { var neuIx = {}; Object.keys(ixO || {}).forEach(function (k) { neuIx[k] = ixO[k]; }); neuIx.dokumente = dokO; q = q.then(function () { return kv.set('index', neuIx); }); }
        if (miGeaendert) { var neuMi = {}; Object.keys(miO || {}).forEach(function (k) { neuMi[k] = miO[k]; }); neuMi.medien = mapO; q = q.then(function () { return kv.set('mi', neuMi); }); }
        return q;
      }).then(function () { return res; });
    });
    var frei = function () { abgleichLaeuft = null; };
    abgleichLaeuft.then(frei, frei);
    return abgleichLaeuft;
  }

  LW.ablageDatei = {
    ersteFrage: ersteFrage, gefragtSchluessel: GEFRAGT,
    art: 'datei', ordner: ORDNER, marke: MARKE,
    bereit: bereit, kv: kv, uebernahme: uebernahme, schluesselListe: schluesselListe, schluessel: schluessel,
    dateiName: dateiName, schluesselAus: schluesselAus,
    aktivSchluessel: AKTIV, merkeAktiv: merkeAktiv, warAktiv: warAktiv, rechtStand: rechtStand, erlauben: erlauben,
    hinweisNachUpdate: hinweisNachUpdate, zeigeBand: zeigeBand, bandWeg: bandWeg, abgleich: abgleich, vermerkeGeloescht: vermerkeGeloescht, wegSchluessel: WEG
  };
})();
