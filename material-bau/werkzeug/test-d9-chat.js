/* test-d9-chat.js: Test «Claude-Chat» (D9) mit einer Attrappe für die Laufzeit-Fähigkeit «sample».
   Aufruf: node material-bau/werkzeug/test-d9-chat.js
   Prüft: model/effort/modelTier kommen bei sample an, Verlauf und Kontext werden mitgeschickt, Strom (onText), Fehler (Modell abgelehnt,
   rate_limited) ohne Wiederholung, Übernehmen = ein Rückgängig-Schritt, Persistenz der Wahl. Oberfläche (DOM) ist hier NICHT geprüft (nur im Browser). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function gleich(name, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(name + (x === y ? '' : '\n   ist:  ' + x + '\n   soll: ' + y), x === y); }

var anrufe = [], antwort = null;   // antwort: function (prompt, opt) -> Promise oder Wert
function sample(prompt, opt) { anrufe.push({ prompt: prompt, opt: opt }); return Promise.resolve(antwort(prompt, opt)); }
var speicher = {};
var kontext = { console: { log: console.log, warn: function () {}, error: function () {} }, Date: Date, Math: Math, JSON: JSON, Object: Object, Array: Array, Promise: Promise,
  document: { createElement: function () { return { content: { textContent: '' } }; }, head: { appendChild: function () {} } }, navigator: { onLine: true }, setTimeout: setTimeout, clearTimeout: clearTimeout,
  localStorage: { getItem: function (k) { return Object.prototype.hasOwnProperty.call(speicher, k) ? speicher[k] : null; }, setItem: function (k, v) { speicher[k] = String(v); }, removeItem: function (k) { delete speicher[k]; } },
  claude: { use: function (n) { return Promise.resolve(n === 'sample' ? sample : null); } } };
kontext.window = kontext;
vm.createContext(kontext);
['00-kern.js', '06-modell.js', '06b-story.js', '90-hilfe-adapter.js', '93-claude-chat.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', f), 'utf8'), kontext, { filename: f }); });
var LW = kontext.LW, H = LW.hilfe, C = LW.claudeChat, K = H && H.kontext;
pruefe('LW.claudeChat und H.fragen sind da', !!C && !!H && typeof H.fragen === 'function');
if (!C || !K) { console.log(ok + ' Prüfungen bestanden, ' + fehler + ' fehlgeschlagen.'); process.exit(1); }
var toasts = [];
LW.ui.toast = function (t) { toasts.push(t); };
LW.textAus = function (h) { return String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, ''); };
LW.editor.syncAusDom = null;
K.ersetzer = function (html, s, e, neu) { return html.slice(0, s) + neu + html.slice(e); };   // Attrappe: nur Text ohne Auszeichnung

function abs(id, t) { return { id: id, typ: 'absatz', vorlage: 'standard', html: t }; }
function frisch() {
  var d = LW.migriere({ v: 2, id: 'd1', titel: 'Mein Dossier', art: 'dokument', format: { b: 210, h: 297 }, raender: { o: 20, r: 20, u: 20, l: 25 }, vorlagen: LW.standardVorlagen(),
    stories: { st_1: { id: 'st_1', art: 'text', rahmen: ['ra'], bloecke: [abs('b_1', 'Wasser kommt aus dem Hahn und wird gebraucht.'), abs('b_2', 'Zweiter Absatz.')] } },
    seiten: [{ id: 's1', notizen: '', rahmen: [{ id: 'ra', typ: 'text', story: 'st_1', x: 0, y: 0, b: 50, h: 50 }] }] });
  LW.zustand.doc = d; LW.zustand.modus = 'bearbeiten'; LW.zustand.seitenId = 's1'; LW.verlaufLeeren();
  C.zustand.verlauf = []; C.zustand.fehler = ''; C.zustand.laeuft = null; C.zustand.bestaetigt = false; C.letzte = null;
  C.bestaetige = function () { return Promise.resolve(true); };   // Dialog gibt es nur im Browser
  anrufe = [];
  return d;
}
function stelle(o) { C.merkeStelle = function () { return o; }; }
function text(d, id) { return LW.textAus(K.suche(d, id).block.html); }

H.bereit.then(function () {
  pruefe('Claude gilt mit der Attrappe als verfügbar', H.da());
  var d = frisch();
  stelle(null);
  /* 1. Standard: Automatisch, Effort mittel -> nur modelTier plus effort */
  antwort = function () { return { text: 'Hallo, ich helfe gern.' }; };
  return C.sende('Hallo').then(function (r) {
    gleich('sende: ok', r, 'ok');
    gleich('ein Aufruf', anrufe.length, 1);
    var o = anrufe[0].opt;
    pruefe('Automatisch: kein model, modelTier gesetzt', o.model === undefined && o.modelTier === 'default');
    gleich('effort medium kommt an', o.effort, 'medium');
    pruefe('Prompt enthält Titel, Anweisung (ss) und Nachricht', /Mein Dossier/.test(anrufe[0].prompt) && /immer «ss»/.test(anrufe[0].prompt) && /Hallo/.test(anrufe[0].prompt));
    pruefe('ohne Markierung: Text der Seite im Prompt', /Wasser kommt aus dem Hahn/.test(anrufe[0].prompt) && /SEITE \(Text/.test(anrufe[0].prompt));
    gleich('Verlauf hat 2 Nachrichten', C.zustand.verlauf.map(function (m) { return m.rolle; }), ['ich', 'claude']);
    /* 2. Modell und Effort gewählt; Verlauf wird mitgeschickt */
    C.setzeModell('claude-opus-5-5'); C.setzeEffort('high');
    gleich('Wahl gemerkt (Modell)', speicher['lw-chat-modell'], 'claude-opus-5-5');
    gleich('Wahl gemerkt (Effort)', speicher['lw-chat-effort'], 'high');
    antwort = function () { return { text: 'Zweite Antwort.' }; };
    return C.sende('Und jetzt kürzer');
  }).then(function () {
    var a = anrufe[1], o = a.opt;
    gleich('model kommt an', o.model, 'claude-opus-5-5');
    gleich('effort kommt an', o.effort, 'high');
    gleich('modelTier bleibt gesetzt', o.modelTier, 'default');
    pruefe('Verlauf im Prompt: erste Frage und erste Antwort', /Lehrperson: Hallo/.test(a.prompt) && /Claude: Hallo, ich helfe gern\./.test(a.prompt));
    pruefe('neue Nachricht steht zuletzt', a.prompt.lastIndexOf('Und jetzt kürzer') > a.prompt.indexOf('Claude: Hallo'));
    pruefe('Prompt bleibt unter der Grenze der Anfrage', a.prompt.length < H.MAX_ZEICHEN);
    /* 3. Markierung ersetzt Kontext der Seite */
    d = frisch();
    stelle({ seite: 's1', ids: ['b_1'], block: 'b_1', s: 0, e: 6, text: 'Wasser', mehrere: false });
    antwort = function () { return { text: 'Vorschlag: «Trinkwasser»' }; };
    return C.sende('Genauer').then(function () {
      var p = anrufe[0].prompt;
      pruefe('Markierung im Prompt, Seite nicht', /MARKIERUNG \(markierter/.test(p) && !/SEITE \(Text/.test(p));
      /* 4. Übernehmen = ein Schritt, ersetzt die Markierung */
      var msg = C.zustand.verlauf[1], n0 = LW.verlaufStand().rueck;
      var r = C.uebernehmen(msg);
      pruefe('Übernehmen ok', r.ok === true);
      gleich('Markierung ersetzt', text(d, 'b_1'), 'Trinkwasser kommt aus dem Hahn und wird gebraucht.');
      gleich('genau ein Rückgängig-Schritt', LW.verlaufStand().rueck - n0, 1);
      pruefe('Schrittname nennt Claude', LW.verlaufStand().letzter.indexOf('Claude') === 0);
      LW.rueckgaengig();
      gleich('Rückgängig stellt her', text(d, 'b_1'), 'Wasser kommt aus dem Hahn und wird gebraucht.');
      /* Text hat sich geändert: nichts passiert */
      d.stories.st_1.bloecke[0].html = 'Etwas ganz anderes.';
      var v0 = JSON.stringify(d), n1 = LW.verlaufStand().rueck, r2 = C.uebernehmen(msg);
      pruefe('Stelle passt nicht mehr: Meldung, nichts geändert', r2.ok === false && r2.meldung.length > 10 && JSON.stringify(d) === v0 && LW.verlaufStand().rueck === n1);
      /* Schreibmarke: einfügen an der Stelle */
      d.stories.st_1.bloecke[0].html = 'Wasser ist wichtig.';
      var r3 = C.uebernehmen({ text: '«sauberes »', stelle: { seite: 's1', ids: ['b_1'], block: 'b_1', s: 7, e: 7, text: '', mehrere: false } });
      pruefe('Schreibmarke: einfügen ok', r3.ok === true && text(d, 'b_1') === 'Wasser sauberes ist wichtig.');
      /* Ohne Stelle: neuer Absatz am Seitenende, ein Schritt */
      var n2 = LW.verlaufStand().rueck, anz = d.stories.st_1.bloecke.length;
      var r4 = C.uebernehmen({ text: 'Neuer Absatz von Claude.', stelle: null });
      pruefe('ohne Stelle: neuer Absatz', r4.ok === true && d.stories.st_1.bloecke.length === anz + 1 && /Neuer Absatz/.test(d.stories.st_1.bloecke[anz].html));
      gleich('ein Schritt für den neuen Absatz', LW.verlaufStand().rueck - n2, 1);
      /* Modus Lernende: gesperrt */
      LW.zustand.modus = 'lernende';
      pruefe('Modus Lernende: Übernehmen gesperrt', C.uebernehmen(msg).ok === false);
      LW.zustand.modus = 'bearbeiten';
    });
  }).then(function () {
    /* 5. Fehler: Modell abgelehnt -> Meldung, Automatisch, keine Wiederholung */
    frisch(); stelle(null);
    C.setzeModell('claude-opus-5-5');
    antwort = function () { return Promise.reject({ code: 'model_not_allowed' }); };
    return C.sende('Test').then(function (r) {
      gleich('Modell abgelehnt: fehler', r, 'fehler');
      gleich('kein zweiter Versuch', anrufe.length, 1);
      pruefe('Meldung «nicht verfügbar»', /Dieses Modell ist hier nicht verfügbar/.test(C.zustand.fehler));
      gleich('zurück auf Automatisch', C.zustand.modell, '');
      gleich('Automatisch gemerkt', speicher['lw-chat-modell'], '');
      gleich('Nachricht zurück ins Feld', C.zustand.entwurf, 'Test');
      gleich('Verlauf leer', C.zustand.verlauf.length, 0);
      pruefe('Claude bleibt verfügbar (kein Dauer-Sperren)', H.da());
      antwort = function () { return Promise.reject({ code: 'rate_limited' }); };
      return C.sende('Nochmal');
    }).then(function (r) {
      gleich('rate_limited: fehler', r, 'fehler');
      pruefe('freundliche Meldung', /Zu viele Anfragen|Kontingent/.test(C.zustand.fehler));
      gleich('immer noch nur ein weiterer Aufruf', anrufe.length, 2);
      pruefe('Claude bleibt verfügbar', H.da());
    });
  }).then(function () {
    /* 6. Strom: onText wird bis zur Anzeige durchgereicht, ohne «ß» */
    frisch(); stelle(null);
    var gesehen = [];
    antwort = function (p, o) { if (typeof o.onText === 'function') { o.onText('Grü'); o.onText('ße aus der Straße'); } return { text: 'Grüsse aus der Straße' }; };
    var alt = C.zustand;
    return H.fragen({ auftrag: 'Hallo', onText: function (t) { gesehen.push(t); } }).then(function (r) {
      gleich('Strom: ganzer bisheriger Text, ss', gesehen, ['Grü', 'Grüsse aus der Strasse']);
      gleich('Endtext mit ss', r.text, 'Grüsse aus der Strasse');
      /* bestehende Aufrufer: ohne neue Optionen keine neuen Felder */
      anrufe = [];
      antwort = function () { return { text: 'x' }; };
      return H.fragen({ auftrag: 'Hallo' });
    }).then(function () {
      var o = anrufe[0].opt;
      pruefe('ohne Wahl: kein model, kein effort, kein onText', o.model === undefined && o.effort === undefined && o.onText === undefined);
      /* alter Weg H.senden bleibt: Anfrage ohne Dialog nicht prüfbar, aber Signatur da */
      pruefe('H.senden bleibt', typeof H.senden === 'function');
    });
  }).then(function () {
    /* 7. Kontext: Kürzung, Verlauf-Grenze */
    var lang = new Array(9000).join('a');
    var k = C.baueKontext({ titel: 'T', seiten: [] }, { text: lang }, 's1');
    pruefe('Markierung gekürzt', k.length < C.GRENZE.markierung + 200 && /gekürzt/.test(k));
    var v = []; for (var i = 0; i < 40; i++) v.push({ rolle: i % 2 ? 'claude' : 'ich', text: 'Nachricht ' + i + ' ' + new Array(500).join('b') });
    pruefe('Verlauf begrenzt', C.baueVerlauf(v).length <= C.GRENZE.verlauf + C.GRENZE.einzeln + 100);
    pruefe('Verlauf enthält die jüngste Nachricht', /Nachricht 39/.test(C.baueVerlauf(v)));
    gleich('Vorschlag aus «…»', C.vorschlagText('Hier: «Ein Satz.» Gern geschehen.'), 'Ein Satz.');
    gleich('Vorschlag aus Block', C.vorschlagText('Bitte:\n```\nText\n```'), 'Text');
    gleich('Vorschlag ohne Zeichen = ganze Antwort', C.vorschlagText('Nur Text'), 'Nur Text');
    /* 8. Gesperrt: ohne Claude keine Anfrage */
    frisch(); stelle(null);
    H.abschalten();
    antwort = function () { return { text: 'x' }; };
    return C.sende('Darf nicht').then(function (r) {
      gleich('ausgeschaltet: fehler, keine Anfrage', [r, anrufe.length], ['fehler', 0]);
      pruefe('Grund steht im Fehlerfeld', C.zustand.fehler === H.grund());
      H.einschalten();
    });
  }).then(function () {
    console.log(ok + ' Prüfungen bestanden, ' + fehler + ' fehlgeschlagen.');
    process.exit(fehler ? 1 : 0);
  }, function (e) { console.log('FEHLER: Test abgebrochen: ' + (e && e.stack || e)); process.exit(1); });
});
