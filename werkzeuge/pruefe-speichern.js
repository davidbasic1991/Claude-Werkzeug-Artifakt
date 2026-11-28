/* A-pruefskript.js: Speicher-Änderung (Teile an Seitengrenzen, Fingerabdruck, Kopf-Feld tg) prüfen.
   Läuft im Browser auf http://127.0.0.1:8802/neu/index.html (Tab nur dafür). Ändert nur eigene Test-Dokumente d_zzt*; d_mx01j3n21pd7u wird nur gelesen.
   Aufruf nach dem Einfügen:  await PR.alle()   oder einzeln  await PR.f1() ... PR.f6(), PR.f7konto()
   Jede Funktion gibt { fall, ok, erwartet, gemessen, ... } zurück. */
(function () {
  var A = LW.ablage, ORIG = 'd_mx01j3n21pd7u', P = 'lw1:';
  var PR = window.PR = { log: [] };

  /* ---------- Umgebung: Browser (localStorage) ---------- */
  var realSet = Storage.prototype.setItem, sperre = null;
  PR.browserEnv = {
    A: A, name: 'browser',
    keys: function () { return Object.keys(localStorage).filter(function (k) { return k.indexOf(P) === 0; }).map(function (k) { return k.slice(P.length); }); },
    read: function (k) { var t = localStorage.getItem(P + k); return t == null ? null : JSON.parse(t); },
    fail: function (re) { sperre = re; }
  };
  Storage.prototype.setItem = function (k, v) {
    if (sperre && k.indexOf(P) === 0 && sperre.test(k.slice(P.length))) throw new Error('TEST: simulierter Schreibfehler bei ' + k);
    return realSet.call(this, k, v);
  };

  /* ---------- Hilfen ---------- */
  function klon(x) { return JSON.parse(JSON.stringify(x)); }
  async function sha(s) { var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').slice(0, 16); }
  function erwartet(env, id) {   // Schlüssel, die der Kopf nennt
    var kopf = env.read('d-' + id); if (!kopf) return null;
    var l = [];
    for (var i = 0; i < kopf.teile; i++) l.push('d-' + id + '-g' + (kopf.tg && kopf.tg[i] != null ? kopf.tg[i] : kopf.gen) + '-t' + i);
    return { kopf: kopf, keys: l };
  }
  function eigene(env, id) { return env.keys().filter(function (k) { return k === 'd-' + id || k.indexOf('d-' + id + '-g') === 0; }); }
  function pruefeSchluessel(env, id) {   // fehlende (Kopf nennt, gibt es nicht) und überzählige (gibt es, Kopf nennt nicht)
    var e = erwartet(env, id), da = eigene(env, id);
    if (!e) return { kopf: false, fehlen: [], uebrig: da };
    var set = {}; e.keys.forEach(function (k) { set[k] = 1; }); set['d-' + id] = 1;
    var dset = {}; da.forEach(function (k) { dset[k] = 1; });
    return { kopf: true, teile: e.kopf.teile, tg: !!e.kopf.tg, gen: e.kopf.gen,
      fehlen: e.keys.filter(function (k) { return !dset[k]; }),
      uebrig: da.filter(function (k) { return !set[k]; }),
      generationen: Object.keys(e.keys.reduce(function (m, k) { m[k.split('-')[2]] = 1; return m; }, {})).length };
  }
  async function zusammen(env, id) {   // gespeicherter Text aller Teile, zusammengefügt
    var e = erwartet(env, id); return e.keys.map(function (k) { return env.read(k).text; }).join('');
  }
  var zaehler = 0;
  function aendereSeite(doc, i) { var s = doc.seiten[i]; s.zz = (s.zz || 0) + 1; s.zzText = 'x'.repeat(5 + (++zaehler % 7)); doc.geaendert = new Date(Date.now() + zaehler * 1000).toISOString(); }
  function stat() { return klon(A.stat.letzte); }
  async function neuAus(env, id, titel, nSeiten) {   // Kopie des Test-Dossiers als neues Dokument, gespeichert
    var o = await A.laden(ORIG), c = klon(o); c.id = id; c.titel = titel;
    if (nSeiten) c.seiten = c.seiten.slice(0, nSeiten);
    await A.speichern(c);
    return c;
  }
  async function aufraeumen(env, ids) {
    for (var i = 0; i < ids.length; i++) {
      try { await A.loeschen(ids[i]); } catch (e) { PR.log.push('loeschen ' + ids[i] + ': ' + e.message); }
      // Reste eigener Test-Schlüssel (Müll aus Fehlerfällen) entfernen: nur Schlüssel dieser Test-IDs
      env.keys().filter(function (k) { return k.indexOf('d-' + ids[i] + '-g') === 0; }).forEach(function (k) { localStorage.removeItem(P + k); });
    }
  }
  PR.hilfen = { sha: sha, klon: klon, pruefeSchluessel: pruefeSchluessel, eigene: eigene };

  /* ---------- Fall 1: Laden -> speichern -> neu laden, Inhalt identisch ---------- */
  PR.f1 = async function (env) {
    env = env || PR.browserEnv; var id = 'd_zzt1', r = { fall: 1, umgebung: env.name, erwartet: 'Hash vor und nach Speichern/Laden gleich; zusammengesetzter Teile-Text == JSON.stringify(doc); keine fehlenden/überzähligen Schlüssel' };
    try {
      var o = await A.laden(ORIG), hO = await sha(JSON.stringify(o));
      var c = klon(o); c.id = id; c.titel = 'ZZ Test 1';
      var hC = await sha(JSON.stringify(c));
      await A.speichern(c); r.statErstesSpeichern = stat();
      var text = await zusammen(env, id); r.textGleichStringify = text === JSON.stringify(c);
      var d1 = await A.laden(id), h1 = await sha(JSON.stringify(d1));
      r.hashKopie = hC; r.hashNachLaden = h1; r.gleich1 = hC === h1;
      await A.speichern(d1); r.statZweitesSpeichernUnveraendert = stat();
      var d2 = await A.laden(id), h2 = await sha(JSON.stringify(d2)); r.hashNach2 = h2; r.gleich2 = h2 === hC;
      r.schluessel = pruefeSchluessel(env, id);
      r.textGleichStringifyNach2 = (await zusammen(env, id)) === JSON.stringify(d2);
      var o2 = await A.laden(ORIG); r.originalUnveraendert = (await sha(JSON.stringify(o2))) === hO;
      r.ok = r.textGleichStringify && r.gleich1 && r.gleich2 && !r.schluessel.fehlen.length && !r.schluessel.uebrig.length && r.textGleichStringifyNach2 && r.originalUnveraendert;
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    await aufraeumen(env, [id]);
    return r;
  };

  /* ---------- Fall 2: kleine Änderungen, nur betroffene Teile, kein Müll ---------- */
  PR.f2 = async function (env) {
    env = env || PR.browserEnv; var id = 'd_zzt2', r = { fall: 2, umgebung: env.name, erwartet: 'je Änderung wenige Teile geschrieben; Schlüsselprüfung ohne fehlende/überzählige; Hash nach Neuladen == Hash des gespeicherten Standes', schritte: [] };
    try {
      var c = await neuAus(env, id, 'ZZ Test 2'); r.statAnfang = stat();
      var d = await A.laden(id);
      var plan = [['Seite 60', function (x) { aendereSeite(x, 60); }], ['Seite 0', function (x) { aendereSeite(x, 0); }], ['letzte Seite 114', function (x) { aendereSeite(x, 114); }],
        ['nur geaendert', function (x) { x.geaendert = new Date(Date.now() + 99999).toISOString(); }],
        ['Seite 60 nochmal (andere Grösse)', function (x) { aendereSeite(x, 60); }],
        ['Kopf-Feld titel', function (x) { x.titel = 'ZZ Test 2 b'; x.geaendert = new Date(Date.now() + 5000).toISOString(); }],
        ['Seite mitten löschen (60)', function (x) { x.seiten.splice(60, 1); x.geaendert = new Date(Date.now() + 6000).toISOString(); }],
        ['Seite vorn einfügen (Kopie von 3)', function (x) { var k = klon(x.seiten[3]); k.id = 's_zz_' + Math.random().toString(36).slice(2); x.seiten.splice(0, 0, k); x.geaendert = new Date(Date.now() + 7000).toISOString(); }],
        ['Seite 30 stark verlängert (+60 kB)', function (x) { x.seiten[30].zzText = 'y'.repeat(60000); x.geaendert = new Date(Date.now() + 8000).toISOString(); }],
        ['Seite 30 wieder kurz', function (x) { x.seiten[30].zzText = 'z'; x.geaendert = new Date(Date.now() + 9000).toISOString(); }]];
      var alleOk = true;
      for (var i = 0; i < plan.length; i++) {
        plan[i][1](d);
        var soll = await sha(JSON.stringify(d));
        await A.speichern(d);
        var st = stat(), sk = pruefeSchluessel(env, id);
        var neu = await A.laden(id), ist = await sha(JSON.stringify(neu));
        var ok = ist === soll && !sk.fehlen.length && !sk.uebrig.length && (await zusammen(env, id)) === JSON.stringify(neu);
        alleOk = alleOk && ok;
        r.schritte.push({ aenderung: plan[i][0], teile: st.teile, geschrieben: st.geschrieben, uebersprungen: st.uebersprungen, fehlen: sk.fehlen.length, uebrig: sk.uebrig.length, generationen: sk.generationen, hashGleich: ist === soll, ok: ok });
        d = neu;
      }
      // Wirkung auf den Speicher insgesamt: Zahl Schlüssel dieses Dokuments
      r.schluesselEnde = eigene(env, id).length;
      r.ok = alleOk;
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    await aufraeumen(env, [id]);
    return r;
  };

  /* ---------- Fall 3: altes Format (ohne tg) ---------- */
  function alteTeile(text) {   // genau wie früher: feste Stücke, Grenze in Bytes
    var out = [], pos = 0;
    while (pos < text.length) {
      var n = Math.min(150000, text.length - pos), st = text.substr(pos, n);
      while (new Blob([JSON.stringify({ i: 0, text: st })]).size > 190000) { n = Math.floor(n * 0.8); st = text.substr(pos, n); }
      out.push(st); pos += n;
    }
    return out;
  }
  function schreibeAlt(doc) {   // wie die Fassung VOR der Änderung: Teile 'd-<id>-g<gen>-t<i>', Kopf ohne tg, Verzeichnis-Eintrag
    var gen = 'alt' + Math.random().toString(36).slice(2, 6), ts = alteTeile(JSON.stringify(doc));
    ts.forEach(function (t, i) { localStorage.setItem(P + 'd-' + doc.id + '-g' + gen + '-t' + i, JSON.stringify({ i: i, text: t })); });
    localStorage.setItem(P + 'd-' + doc.id, JSON.stringify({ v: doc.v, gen: gen, teile: ts.length, titel: doc.titel, art: doc.art, geaendert: doc.geaendert, seiten: doc.seiten.length }));
    var ix = JSON.parse(localStorage.getItem(P + 'index')); ix.dokumente[doc.id] = { titel: doc.titel, art: doc.art, geaendert: doc.geaendert, seiten: doc.seiten.length };
    localStorage.setItem(P + 'index', JSON.stringify(ix));
    return { gen: gen, teile: ts.length };
  }
  PR.f3 = async function () {
    var env = PR.browserEnv, id = 'd_zzt3', id2 = 'd_zzt3k', r = { fall: 3, umgebung: 'browser (altes Format von Hand nachgebaut)', erwartet: 'lädt; nach Speichern neues Format; alle alten Schlüssel (alte Generation) weg; nichts fehlt', teile: [] };
    try {
      var o = await A.laden(ORIG), c = klon(o); c.id = id; c.titel = 'ZZ Test 3';
      var sollHash = await sha(JSON.stringify(c));
      var alt = schreibeAlt(c); r.alt = alt;
      var kopfAlt = env.read('d-' + id); r.kopfAltHatTg = 'tg' in kopfAlt;
      var d = await A.laden(id); r.laedt = (await sha(JSON.stringify(d))) === sollHash;
      var altKeys = eigene(env, id).filter(function (k) { return k !== 'd-' + id; });
      aendereSeite(d, 50); var soll2 = await sha(JSON.stringify(d));
      await A.speichern(d); r.statNachSpeichern = stat();
      var sk = pruefeSchluessel(env, id); r.nachSpeichern = sk;
      r.alteSchluesselNochDa = altKeys.filter(function (k) { return localStorage.getItem(P + k) != null; }).length;
      var n = await A.laden(id); r.hashNachSpeichern = (await sha(JSON.stringify(n))) === soll2;
      // zweites Speichern nach kleiner Änderung: Wiederverwendung greift jetzt
      aendereSeite(n, 80); var soll3 = await sha(JSON.stringify(n)); await A.speichern(n); r.statZweiteAenderung = stat();
      var sk3 = pruefeSchluessel(env, id); r.nachZweiter = sk3;
      var n3 = await A.laden(id); r.hashNachZweiter = (await sha(JSON.stringify(n3))) === soll3;
      // Sonderfall: kleines altes Dokument (1 Teil), unverändert gespeichert -> Teil wird mit alter Generation weiterverwendet (alt.tg fehlt)
      var k = klon(o); k.id = id2; k.titel = 'ZZ Test 3k'; k.seiten = k.seiten.slice(0, 2);
      var a2 = schreibeAlt(k); r.klein = { teileAlt: a2.teile };
      var kd = await A.laden(id2); await A.speichern(kd); r.klein.stat = stat();
      var sk2 = pruefeSchluessel(env, id2); r.klein.schluessel = sk2;
      var kn = await A.laden(id2); r.klein.hashGleich = (await sha(JSON.stringify(kn))) === (await sha(JSON.stringify(kd)));
      r.ok = r.laedt && !r.kopfAltHatTg && !sk.fehlen.length && !sk.uebrig.length && r.alteSchluesselNochDa === 0 && r.hashNachSpeichern && !sk3.fehlen.length && !sk3.uebrig.length && r.hashNachZweiter &&
        !sk2.fehlen.length && !sk2.uebrig.length && r.klein.hashGleich;
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    await aufraeumen(env, [id, id2]);
    return r;
  };

  /* ---------- Fall 4: Schreibfehler mitten im Speichern ---------- */
  PR.f4 = async function (env) {
    env = env || PR.browserEnv; var id = 'd_zzt4', r = { fall: 4, umgebung: env.name, erwartet: 'Speichern meldet Fehler; Kopf unverändert; voriges Dokument ladbar und gleich; (Müll = neue Teile ohne Kopf: zu melden)', szenarien: [] };
    try {
      await neuAus(env, id, 'ZZ Test 4');
      var d = await A.laden(id), vorHash = await sha(JSON.stringify(d)), vorKopf = JSON.stringify(env.read('d-' + id));
      async function szenario(name, re, aendere) {
        var s = { name: name }, d1 = await A.laden(id); aendere(d1);
        var h1 = await sha(JSON.stringify(d1));
        var vorKeys = env.keys().length;
        env.fail(re); var fehler = null;
        try { await A.speichern(d1); } catch (e) { fehler = String(e && e.message || e); }
        await new Promise(function (ok) { setTimeout(ok, 300); });   // übrige Schreiber auslaufen lassen
        env.fail(null);
        s.fehlerGemeldet = fehler; s.kopfUnveraendert = JSON.stringify(env.read('d-' + id)) === vorKopf;
        var l = await A.laden(id); s.vorigesLadbar = (await sha(JSON.stringify(l))) === vorHash;
        var sk = pruefeSchluessel(env, id); s.fehlen = sk.fehlen.length; s.neueSchluesselOhneKopf = sk.uebrig.length; s.uebrigBeispiel = sk.uebrig.slice(0, 3);
        s.ok = !!fehler && s.kopfUnveraendert && s.vorigesLadbar && !sk.fehlen.length;
        // Wiederholung ohne Fehler: gelingt, und bleibt der Müll?
        var l2 = await A.laden(id); aendere(l2); var h2 = await sha(JSON.stringify(l2));
        try { await A.speichern(l2); s.wiederholung = 'ok'; } catch (e) { s.wiederholung = 'Fehler: ' + e.message; }
        var l3 = await A.laden(id); s.wiederholungHashGleich = (await sha(JSON.stringify(l3))) === h2;
        var sk2 = pruefeSchluessel(env, id); s.nachWiederholungFehlen = sk2.fehlen.length; s.nachWiederholungMuell = sk2.uebrig.length;
        vorHash = h2; vorKopf = JSON.stringify(env.read('d-' + id));
        r.szenarien.push(s);
      }
      var alle = function (x) { for (var i = 0; i < x.seiten.length; i += 3) aendereSeite(x, i); };
      await szenario('Fehler bei Teil 3 (neue Generation, viele Teile geändert)', /^d-d_zzt4-g.*-t3$/, alle);
      await szenario('Fehler bei Teil 0', /^d-d_zzt4-g.*-t0$/, alle);
      await szenario('Fehler beim Kopf (alle Teile geschrieben)', /^d-d_zzt4$/, function (x) { aendereSeite(x, 40); });
      await szenario('Fehler beim Verzeichnis (index) nach Kopf', /^index$/, function (x) { aendereSeite(x, 41); });
      r.ok = r.szenarien.slice(0, 3).every(function (s) { return s.ok; });   // Verzeichnisfehler: Kopf ist dann schon neu, eigene Prüfung unten
      var s4 = r.szenarien[3]; s4.hinweis = 'Bei Fehler am Verzeichnis ist der Kopf bereits neu (Dokument gespeichert, Meldung trotzdem Fehler); kopfUnveraendert=false ist hier erwartbar, entscheidend: ladbar und fehlen=0';
      s4.ok = s4.fehlerGemeldet && s4.fehlen === 0; r.ok = r.ok && s4.ok;
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    env.fail(null);
    await aufraeumen(env, [id]);
    return r;
  };

  /* ---------- Fall 5: Fassungen ---------- */
  PR.f5 = async function (env) {
    env = env || PR.browserEnv; var id = 'd_zzt5', r = { fall: 5, umgebung: env.name, erwartet: 'Fassung ablegen, auflisten, laden = Stand zum Zeitpunkt; echte vorhandene Fassung des Test-Dossiers ladbar', schritte: [] };
    try {
      await neuAus(env, id, 'ZZ Test 5');
      var d = await A.laden(id); aendereSeite(d, 10); await A.speichern(d);   // Dokument liegt mit tg vor
      var d1 = await A.laden(id), h1 = await sha(JSON.stringify(d1)), tgDa = !!env.read('d-' + id).tg; r.kopfHatTg = tgDa;
      var fid = await A.fassungSpeichern(id, 'Test A', false, d1);
      aendereSeite(d1, 20); await A.speichern(d1);
      var d2 = await A.laden(id), h2 = await sha(JSON.stringify(d2));
      var fid2 = await A.fassungSpeichern(id, 'Test B', true, d2);
      var liste = await A.fassungen(id); r.listeLaenge = liste.length; r.listeNamen = liste.map(function (f) { return f.name; });
      var fa = await A.fassungLaden(id, fid), fb = await A.fassungLaden(id, fid2);
      r.fassungAGleichStandA = (await sha(JSON.stringify(fa))) === h1; r.fassungBGleichStandB = (await sha(JSON.stringify(fb))) === h2;
      r.aeltereFassungUnterschiedlich = h1 !== h2;
      // älteres Dokument wiederherstellen (wie «Fassung wiederherstellen»: Fassung als aktuelles Dokument speichern)
      var gel = await A.laden(id); var wieder = klon(fa); await A.speichern(wieder, { erzwingen: true });
      var nach = await A.laden(id); r.wiederhergestelltGleichA = (await sha(JSON.stringify(nach))) === h1;
      var sk = pruefeSchluessel(env, id); r.schluessel = { fehlen: sk.fehlen.length, uebrig: sk.uebrig.length };
      await A.fassungLoeschen(id, fid); r.nachLoeschenLaenge = (await A.fassungen(id)).length;
      // echte, schon vorhandene Fassung des Test-Dossiers (nur lesen)
      var echte = await A.fassungen(ORIG); r.echteFassungen = echte.length;
      if (echte.length) { var ef = await A.fassungLaden(ORIG, echte[0].fid); r.echteFassungLadbar = !!(ef && ef.seiten && ef.seiten.length === echte[0].seiten); r.echteFassungSeiten = ef.seiten.length; }
      r.ok = r.listeLaenge === 2 && r.fassungAGleichStandA && r.fassungBGleichStandB && r.wiederhergestelltGleichA && !sk.fehlen.length && !sk.uebrig.length && r.nachLoeschenLaenge === 1 && (!echte.length || r.echteFassungLadbar);
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    await aufraeumen(env, [id]);
    return r;
  };

  /* ---------- Fall 6: Löschen ---------- */
  PR.f6 = async function (env) {
    env = env || PR.browserEnv; var id = 'd_zzt6', r = { fall: 6, umgebung: env.name, erwartet: 'alle Schlüssel des Dokuments (Kopf, Teile aller Generationen im Kopf, Fassungen, fl-) weg; alle anderen Schlüssel unverändert (mi nur ohne d_zzt6)' };
    try {
      await neuAus(env, id, 'ZZ Test 6');
      var d = await A.laden(id); aendereSeite(d, 33); await A.speichern(d);
      d = await A.laden(id); aendereSeite(d, 70); await A.speichern(d);
      d = await A.laden(id); await A.fassungSpeichern(id, 'F', false, d);
      var mids = LW.medienIds(d); await A.medienVerknuepfen(id, mids); r.medienVerknuepft = mids.length;
      r.vorLoeschen = pruefeSchluessel(env, id);
      var meine = function (k) { return k === 'd-' + id || k.indexOf('d-' + id + '-g') === 0 || k === 'fl-' + id || k.indexOf('f-' + id + '-') === 0; };
      var vor = {}; env.keys().forEach(function (k) { if (!meine(k)) vor[k] = JSON.stringify(env.read(k)); });
      r.eigeneVorher = env.keys().filter(meine).length;
      await A.loeschen(id);
      var nach = {}; env.keys().forEach(function (k) { if (!meine(k)) nach[k] = JSON.stringify(env.read(k)); });
      r.eigeneNachher = env.keys().filter(meine).length;
      var verloren = Object.keys(vor).filter(function (k) { return !(k in nach); }), neu = Object.keys(nach).filter(function (k) { return !(k in vor); });
      var geaendert = Object.keys(vor).filter(function (k) { return k in nach && vor[k] !== nach[k]; });
      r.andereVerloren = verloren.length; r.andereNeu = neu.length; r.andereGeaendert = geaendert;
      // erlaubt: 'index' (ohne unseren Eintrag) und 'mi' (ohne unsere ID)
      var ixVor = JSON.parse(vor.index).dokumente, ixNach = JSON.parse(nach.index).dokumente;
      r.indexOhneUnseren = !(id in ixNach) && Object.keys(ixVor).filter(function (k) { return k !== id; }).every(function (k) { return JSON.stringify(ixVor[k]) === JSON.stringify(ixNach[k]); });
      var miVor = JSON.parse(vor.mi).medien, miNach = JSON.parse(nach.mi).medien;
      r.miRichtig = Object.keys(miVor).every(function (m) { var soll = miVor[m].filter(function (x) { return x !== id; }); return soll.length ? JSON.stringify(miNach[m]) === JSON.stringify(soll) : !(m in miNach); }) && Object.keys(miNach).every(function (m) { return m in miVor; });
      var erlaubt = geaendert.filter(function (k) { return k !== 'index' && k !== 'mi'; });
      r.ok = r.eigeneNachher === 0 && !verloren.filter(function (k) { return k !== 'index' && k !== 'mi'; }).length && !erlaubt.length && !neu.length && r.indexOhneUnseren && r.miRichtig;
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    await aufraeumen(env, [id]);
    return r;
  };

  /* ---------- Fall 7 (Zusatz): Konto-Weg mit nachgebauter Datenbank (256-KiB-Grenze je Eintrag) ----------
     Lädt den echten Quelltext von 04-ablage.js aus dieser Seite und lässt ihn gegen eine Fake-Datenbank laufen. */
  PR.f7konto = async function () {
    var r = { fall: 7, umgebung: 'Fake-Konto-DB im Speicher, echter Code aus der Seite', erwartet: 'Speichern, Ändern, Laden, Abbruch bei Teil 3, Fassung, Löschen auch über kontoKv fehlerfrei; kein Eintrag über 256 KiB' };
    try {
      var html = await (await fetch(location.pathname)).text();
      var s0 = html.indexOf('/* == 04-ablage.js'), s1 = html.indexOf('\n})();', s0) + 6, src = html.slice(s0, s1);
      var store = new Map(), maxEintrag = 0, failRe = null, schreibCount = 0;
      var db = { collection: function (pfad) { return { doc: function (k) { return {
        get: function () { return Promise.resolve({ exists: store.has(k), data: function () { return Object.freeze(JSON.parse(store.get(k))); } }); },
        set: function (v) { var t = JSON.stringify(v), b = new Blob([t]).size; if (failRe && failRe.test(k)) return Promise.reject(new Error('TEST: Fehler bei ' + k)); if (b > 262144) return Promise.reject(new Error('Eintrag zu gross: ' + b)); maxEintrag = Math.max(maxEintrag, b); schreibCount++; store.set(k, t); return Promise.resolve(); },
        delete: function () { store.delete(k); return Promise.resolve(); } }; } }; } };
      var fakeLW = { ablage: {}, faehigkeit: function (n) { return Promise.resolve(n === 'db' ? db : n === 'user' ? { id: function () { return 'u-test'; } } : null); },
        melde: function () {}, migriere: LW.migriere, jetzt: LW.jetzt, neueId: LW.neueId, zustand: {}, ablageDatei: null };
      new Function('window', src)({ LW: fakeLW });
      var FA = fakeLW.ablage; await FA.bereit;
      var o = klon(await A.laden(ORIG)), env = { name: 'konto-fake', A: FA,
        keys: function () { return Array.from(store.keys()); }, read: function (k) { return store.has(k) ? JSON.parse(store.get(k)) : null; }, fail: function (re) { failRe = re; } };
      r.art = FA.art;
      if (FA.art !== 'konto') throw new Error('Fake-Konto nicht aktiv: art=' + FA.art);
      // Index anlegen, damit loeschen/speichern arbeiten können
      // Die Fall-Funktionen benutzen das Modul-A; hier eine kleine eigene Reihe gegen FA
      var id = 'd_zzk', c = klon(o); c.id = id; c.titel = 'ZZ Konto';
      await FA.speichern(c); r.erstes = klon(FA.stat.letzte);
      var d = await FA.laden(id); var h0 = await sha(JSON.stringify(c)); r.laden1 = (await sha(JSON.stringify(d))) === h0;
      aendereSeite(d, 60); var h1 = await sha(JSON.stringify(d)); await FA.speichern(d); r.aenderung = klon(FA.stat.letzte);
      var d2 = await FA.laden(id); r.laden2 = (await sha(JSON.stringify(d2))) === h1;
      var sk = pruefeSchluessel(env, id); r.schluessel = { fehlen: sk.fehlen.length, uebrig: sk.uebrig.length, tg: sk.tg };
      // Abbruch bei Teil 3 und bei Kopf
      var d3 = await FA.laden(id); for (var i = 0; i < d3.seiten.length; i += 3) aendereSeite(d3, i);
      var vorKopf = JSON.stringify(env.read('d-' + id)); failRe = /^d-d_zzk-g.*-t3$/; var fe = null;
      try { await FA.speichern(d3); } catch (e) { fe = e.message; } failRe = null; await new Promise(function (ok) { setTimeout(ok, 200); });
      r.abbruch = { fehler: fe, kopfGleich: JSON.stringify(env.read('d-' + id)) === vorKopf, ladbar: (await sha(JSON.stringify(await FA.laden(id)))) === h1, muell: pruefeSchluessel(env, id).uebrig.length };
      // Löschen
      await FA.fassungSpeichern(id, 'F', false, d2);
      await FA.loeschen(id);
      r.nachLoeschen = env.keys().filter(function (k) { return k.indexOf(id) >= 0; });
      r.maxEintragBytes = maxEintrag;
      r.ok = r.laden1 && r.laden2 && !sk.fehlen.length && !sk.uebrig.length && r.abbruch.fehler && r.abbruch.kopfGleich && r.abbruch.ladbar && r.maxEintragBytes <= 262144;
    } catch (e) { r.ok = false; r.fehler = String(e && e.message || e); }
    return r;
  };

  /* ---------- Zusatz f8: Mehrbyte-Zeichen, übergrosse Seiten, Grenze je Eintrag; f9: erzwingen und echter Editorweg (am Ende offenes Test-Dokument selbst löschen) ---------- */
  PR.f8 = async function () {
    var id = 'd_zzt8', o = await A.laden(ORIG), c = klon(o), res = { fall: 8 }; c.id = id; c.titel = 'ZZ Test 8'; c.seiten = c.seiten.slice(0, 3);
    c.seiten[1].zzText = 'ä€😀"\\'.repeat(60000); c.seiten[2].zzText = '😀'.repeat(120000) + '"'.repeat(100000);
    var soll = await sha(JSON.stringify(c));
    try {
      await A.speichern(c); var n = await A.laden(id); res.hashGleich = (await sha(JSON.stringify(n))) === soll; res.stat = A.stat.letzte;
      var sk = pruefeSchluessel(PR.browserEnv, id); res.fehlen = sk.fehlen.length; res.uebrig = sk.uebrig.length;
      var kopf = PR.browserEnv.read('d-' + id), maxB = 0;
      for (var i = 0; i < kopf.teile; i++) { var k = 'd-' + id + '-g' + (kopf.tg && kopf.tg[i] != null ? kopf.tg[i] : kopf.gen) + '-t' + i; maxB = Math.max(maxB, new Blob([localStorage.getItem(P + k)]).size); }
      res.maxBytesEintrag = maxB;
    } catch (e) { res.fehler = e.message; }
    await aufraeumen(PR.browserEnv, [id]); return res;
  };
  PR.f9 = async function () {
    var E = PR.browserEnv, id = 'd_zzt9', o = await A.laden(ORIG), c = klon(o), res = { fall: 9 }; c.id = id; c.titel = 'ZZ Test 9'; await A.speichern(c);
    var x = await A.laden(id), stale = klon(x); x.seiten[10].zz = 7; x.geaendert = new Date(Date.now() + 1e4).toISOString(); await A.speichern(x);
    stale.seiten[20].zz = 9; stale.geaendert = new Date(Date.now() + 2e4).toISOString(); var sh = await sha(JSON.stringify(stale));
    await A.speichern(stale, { erzwingen: true }); res.erzwingenHash = (await sha(JSON.stringify(await A.laden(id)))) === sh;
    var sk = pruefeSchluessel(E, id); res.erzwingenSchluessel = { fehlen: sk.fehlen.length, uebrig: sk.uebrig.length };
    await LW.oeffne(id); var sid = LW.zustand.doc.seiten[40].id;
    res.aendernOk = LW.aendern('Prüftest', function (d) { d.seiten[40].zz = 123; }, { seiten: [sid] });
    await new Promise(function (r) { setTimeout(r, 2300); }); res.speicherStatus = LW.zustand.speicher; res.statEditor = A.stat.letzte;
    res.editorGespeichert = (await A.laden(id)).seiten[40].zz === 123; var sk2 = pruefeSchluessel(E, id); res.editorSchluessel = { fehlen: sk2.fehlen.length, uebrig: sk2.uebrig.length };
    LW.zeigeAnsicht('bibliothek'); await LW.jetztSpeichern(); await A.loeschen(id);
    localStorage.setItem('lw1-ui:zuletzt', JSON.stringify(ORIG));   // A.merke('zuletzt') zurücksetzen
    return res;
  };

  PR.alle = async function () {
    var snap = {}; PR.browserEnv.keys().forEach(function (k) { snap[k] = localStorage.getItem(P + k); });
    var out = [];
    for (var f of ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7konto']) out.push(await PR[f]());
    var nach = {}; PR.browserEnv.keys().forEach(function (k) { nach[k] = localStorage.getItem(P + k); });
    var diff = { weg: Object.keys(snap).filter(function (k) { return !(k in nach); }), neu: Object.keys(nach).filter(function (k) { return !(k in snap); }), anders: Object.keys(snap).filter(function (k) { return k in nach && snap[k] !== nach[k]; }) };
    return { ergebnisse: out, speicherVorherNachher: diff };
  };
})();
