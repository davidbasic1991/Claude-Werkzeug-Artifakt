/* test-blattdesign-modell.js: Arbeitsblatt-Designs Etappe 2, Gerüst (Opus A). Vertrag 3, Fassung 3 (VORLAGEN-REGELN.md), ENTSCHEIDUNGEN.md.
   Aufruf: node material-bau/werkzeug/test-blattdesign-modell.js
   Teil A (vm): 68e-blattdesign.js mit einem einfachen VP.aufDoc (kopiert Vorlagen wie 68b): Anwenden, Marken, E2 b, E3 b, Schmuck (E9 M), beenden (E20 a), Musterblatt (E6 c).
   Teil B (Quelltext): Haken in 06-modell.js nur mit Blatt-Design (Ziel 6), E20 a in 68b/68-designs, Dialog «Neues Dokument», Galerie, Band, Reihenfolge.
   Das Verhalten im Editor prüft werkzeuge/q01/browser-blattdesign.js (braucht Testserver). */
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed, ist) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name + (ist !== undefined ? '  -> ' + JSON.stringify(ist) : '')); } }
function lies(f) { return fs.readFileSync(path.join(P, 'src', f), 'utf8'); }
function kopie(o) { return JSON.parse(JSON.stringify(o)); }

/* ---------- Teil A ---------- */
var nr = 0, befehle = {};
var STD = { titel: { id: 'titel', name: 'Titel', groesse: 26 }, standard: { id: 'standard', name: 'Standard', groesse: 11 }, hinweis: { id: 'hinweis', name: 'Hinweis', groesse: 10 } };
var k = { console: console, Math: Math, JSON: JSON, Object: Object, Array: Array, RegExp: RegExp, String: String, Promise: Promise };
k.window = k;
k.LW = {
  ui: { el: function () { return {}; } },
  befehl: function (n, d) { befehle[n] = d; },
  neueId: function (p) { nr++; return p + nr; },
  standardVorlagen: function () { return kopie(STD); },
  neuerBlock: function (v, h) { return { id: 'b' + (++nr), typ: 'absatz', vorlage: v || 'standard', html: h || '' }; },
  rahmenBloecke: function (r) { return r.bloecke; },
  feldName: function (doc, w) { return String(w || 'feld').toLowerCase(); },
  zustand: {},
  vorlagenpakete: { aufDoc: function (doc, p) {   /* wie 68b: Werte des Pakets kopieren (E1 K), Farben setzen */
    Object.keys(p.vorlagen || {}).forEach(function (id) { var v = doc.vorlagen[id] || { id: id }; Object.keys(p.vorlagen[id]).forEach(function (f) { v[f] = kopie(p.vorlagen[id][f]); }); doc.vorlagen[id] = v; });
    doc.farben = kopie(p.farben); doc.design = p.name; doc.vorlagenpaket = { id: p.id };
  } }
};
vm.createContext(k);
vm.runInContext(lies('js/68e-blattdesign.js'), k, { filename: '68e-blattdesign.js' });
var BD = k.LW.blattDesign;
function paket(id, extraV, schmuck) {
  return { id: id, name: 'Design ' + id, blatt: true, vertrag: 3, fassung: 2, fuer: 'dokument', farben: { text: '#111111' },
    vorlagen: Object.assign({ titel: { name: 'Titel', groesse: 30 }, hinweis: { name: 'Hinweis', groesse: 9 }, auftrag: { name: 'Auftrag', groesse: 13 } }, extraV || {}),
    objektformate: (function () { var o = {}; o['selbst-' + id] = { name: 'Selbst ' + id, art: 'tabelle', basis: null, werte: {} }; return o; })(),
    schmuck: schmuck || [{ typ: 'form', form: 'kreis', x: 6, y: 6, b: 8, h: 8, anker: 'ol' }],
    muster: { bloecke: [{ id: 'x', typ: 'absatz', vorlage: 'auftrag', html: 'Auftrag' }, { id: 'y', typ: 'feld', art: 'mehrzeilig', beschriftung: 'Antwort', name: 'antwort' }, { id: 'z', typ: 'feld', art: 'mehrzeilig', beschriftung: 'Antwort', name: 'antwort' }] } };
}
k.LW.blattDesignDaten = [paket('blatt-a', { 'nur-a': { name: 'Nur A', groesse: 11 }, 'nur-a-benutzt': { name: 'Nur A benutzt', groesse: 11 } }), paket('blatt-b'),
  { id: 'kaputt', name: 'ohne blatt', fuer: 'dokument' }, Object.assign(paket('blatt-folie'), { fuer: 'praesentation' })];
pruefe('liste: nur gültige Blatt-Designs für Dokumente', JSON.stringify(BD.liste().map(function (p) { return p.id; })) === '["blatt-a","blatt-b"]', BD.liste().map(function (p) { return p.id; }));
pruefe('passt: nur Dokument, kein Lernpfad', BD.passt({ art: 'dokument' }) && !BD.passt({ art: 'praesentation' }) && !BD.passt({ art: 'dokument', lernpfad: {} }));

function neuesDoc() {
  return { id: 'd1', art: 'dokument', vorlagen: kopie(STD), seiten: [{ id: 's1', rahmen: [{ id: 'r1', rolle: 'haupt', bloecke: [{ id: 'b1', typ: 'absatz', vorlage: 'standard', html: 'Mein Text' }, { id: 'b2', typ: 'feld', art: 'text', name: 'eingabe', wert: 'Antwort von Lernenden' }] }] }],
    master: { hintergrund: null, elemente: [{ id: 'eigen', typ: 'form', form: 'rechteck' }] } };
}
var doc = neuesDoc(), inhaltVorher = JSON.stringify(doc.seiten);
var e1 = BD.aufDoc(doc, 'blatt-a', { raender: false });
pruefe('aufDoc: Merker doc.blattDesign {id, name, fassung, stand}', doc.blattDesign && doc.blattDesign.id === 'blatt-a' && doc.blattDesign.fassung === 2 && Object.keys(doc.blattDesign.stand).length === 5, doc.blattDesign);
pruefe('aufDoc: Werte kopiert (E1 K)', doc.vorlagen.titel.groesse === 30 && doc.vorlagen.auftrag.groesse === 13);
pruefe('aufDoc: Marke ausDesign an den Vorlagen des Designs', ['titel', 'hinweis', 'auftrag', 'nur-a'].every(function (id) { return doc.vorlagen[id].ausDesign === 'blatt-a'; }) && !doc.vorlagen.standard.ausDesign);
pruefe('aufDoc: Objektformat kopiert und markiert', doc.objektformate['selbst-blatt-a'] && doc.objektformate['selbst-blatt-a'].ausDesign === 'blatt-a');
pruefe('aufDoc: Schmuck mit Marke vor den eigenen Musterobjekten (E9 M)', doc.master.elemente.length === 2 && doc.master.elemente[0].schmuck === 'blatt-a' && doc.master.elemente[0].anker === 'ol' && doc.master.elemente[1].id === 'eigen');
pruefe('aufDoc: Blöcke und Eingaben unverändert (Ziel 1)', JSON.stringify(doc.seiten) === inhaltVorher);
pruefe('aufDoc: Ergebnis ohne Behaltene beim ersten Mal', e1 && e1.behalten.length === 0 && e1.entfernt.length === 0, e1);
/* von Hand ändern (E2 b) und Vorlage «nur-a-benutzt» benutzen (E3 b) */
doc.vorlagen.hinweis.groesse = 14;
doc.seiten[0].rahmen[0].bloecke.push({ id: 'b3', typ: 'absatz', vorlage: 'nur-a-benutzt', html: 'x' });
inhaltVorher = JSON.stringify(doc.seiten);
var e2 = BD.aufDoc(doc, 'blatt-b', {});
pruefe('Wechsel: Merker neu', doc.blattDesign.id === 'blatt-b');
pruefe('Wechsel E2 b: von Hand geänderte Vorlage bleibt und wird genannt', doc.vorlagen.hinweis.groesse === 14 && e2.behalten.indexOf('Hinweis') >= 0, e2);
pruefe('Wechsel: nicht geänderte Vorlage bekommt den neuen Wert', doc.vorlagen.titel.groesse === 30 && doc.vorlagen.titel.ausDesign === 'blatt-b');
pruefe('Wechsel E3 b: unbenutzte Vorlage des alten Designs fällt weg', !doc.vorlagen['nur-a'] && e2.entfernt.indexOf('Nur A') >= 0, e2);
pruefe('Wechsel E3 b: benutzte Vorlage des alten Designs bleibt, ohne Marke', doc.vorlagen['nur-a-benutzt'] && !doc.vorlagen['nur-a-benutzt'].ausDesign);
pruefe('Wechsel E3 b: altes Objektformat unbenutzt weg, neues da', !doc.objektformate['selbst-blatt-a'] && doc.objektformate['selbst-blatt-b']);
pruefe('Wechsel: alter Schmuck weg, neuer da, eigenes Musterobjekt bleibt', doc.master.elemente.filter(function (r) { return r.schmuck; }).map(function (r) { return r.schmuck; }).join() === 'blatt-b' && doc.master.elemente.some(function (r) { return r.id === 'eigen'; }));
pruefe('Wechsel: Blöcke unverändert (E19 a)', JSON.stringify(doc.seiten) === inhaltVorher);
pruefe('Wechsel E2 b: Stand der behaltenen Vorlage bleibt «von Hand»', BD.aufDoc(doc, 'blatt-a', {}).behalten.indexOf('Hinweis') >= 0);
/* Prüfdurchgang: Kopie einer Design-Vorlage (trägt die Marke mit) bleibt; vom Design gesetzte Vorlage, die es vorher gab, geht auf den Stand davor */
var d5 = neuesDoc(); d5.vorlagen.zitat = { id: 'zitat', name: 'Zitat', groesse: 11, kursiv: true };
k.LW.blattDesignDaten.push(paket('blatt-z', { zitat: { name: 'Zitat', groesse: 15 }, 'nur-z': { name: 'Nur Z', groesse: 9 }, 'nur-z2': { name: 'Nur Z2', groesse: 9, folge: 'nur-z' } }));
BD.aufDoc(d5, 'blatt-z', {});
d5.vorlagen['auftrag-kopie'] = kopie(d5.vorlagen.auftrag); d5.vorlagen['auftrag-kopie'].name = 'Auftrag (Kopie)';
pruefe('Stand davor gemerkt (vorher.vorlagen, vorher.kopf)', d5.blattDesign.vorher && d5.blattDesign.vorher.vorlagen.zitat.groesse === 11 && 'farben' in d5.blattDesign.vorher.kopf);
var e5 = BD.aufDoc(d5, 'blatt-a', {});
pruefe('Kopie mit Marke bleibt beim Wechsel (E2 b), ohne Marke', d5.vorlagen['auftrag-kopie'] && !d5.vorlagen['auftrag-kopie'].ausDesign, e5);
pruefe('Vorlage, die es vorher gab und das neue Design nicht setzt: Stand davor', d5.vorlagen.zitat.groesse === 11 && !d5.vorlagen.zitat.ausDesign, d5.vorlagen.zitat);
pruefe('Vorlagen, die sich nur gegenseitig als folge nennen, fallen zusammen weg', !d5.vorlagen['nur-z'] && !d5.vorlagen['nur-z2'], e5);
pruefe('Stand davor wird beim Wechsel weitergereicht', d5.blattDesign.vorher.vorlagen.zitat.groesse === 11);
/* Schmuck in weiteren Mustern wird beim Wechsel auch entfernt */
doc.muster = { m1: { id: 'm1', elemente: [{ id: 'alt', schmuck: 'blatt-a' }, { id: 'eigen2' }] } };
BD.aufDoc(doc, 'blatt-b', {});
pruefe('Wechsel: Schmuck mit Marke auch aus weiteren Mustern entfernt', doc.muster.m1.elemente.length === 1 && doc.muster.m1.elemente[0].id === 'eigen2');
/* Bild-Schmuck nur mit Medium */
k.LW.blattDesignDaten.push(paket('blatt-bild', {}, [{ typ: 'bild', x: 6, y: 6, b: 20, h: 10, datenUrl: 'data:image/png;base64,AAAA' }]));
var d2 = neuesDoc(); BD.aufDoc(d2, 'blatt-bild', {});
pruefe('Bild-Schmuck ohne Medium fällt weg', d2.master.elemente.filter(function (r) { return r.schmuck; }).length === 0);
var d3 = neuesDoc(); BD.aufDoc(d3, 'blatt-bild', { medien: { 0: 'm-77' } });
var bild = d3.master.elemente.filter(function (r) { return r.schmuck; })[0];
pruefe('Bild-Schmuck mit Medium: medienId gesetzt, datenUrl nicht im Dokument', bild && bild.medienId === 'm-77' && !bild.datenUrl, bild);
/* beenden (E20 a) */
BD.beenden(doc);
pruefe('beenden: Merker, Schmuck und Marken weg', !doc.blattDesign && !doc.master.elemente.some(function (r) { return r.schmuck; }) && !Object.keys(doc.vorlagen).some(function (id) { return doc.vorlagen[id].ausDesign; }));
pruefe('beenden: Inhalt unverändert', JSON.stringify(doc.seiten) === inhaltVorher);
/* Musterblatt (E6 c) */
var d4 = neuesDoc(); d4.seiten[0].rahmen[0].bloecke = [{ id: 'leer', typ: 'absatz', vorlage: 'standard', html: '' }];
pruefe('musterblatt: setzt die Blöcke in den Hauptrahmen', BD.musterblatt(d4, 'blatt-a') === true);
var mb = d4.seiten[0].rahmen[0].bloecke;
pruefe('musterblatt: neue Ids, eindeutige Feldnamen, Absatz am Ende', mb.length === 4 && mb[0].id !== 'x' && mb[1].name === 'antwort' && mb[2].name === 'antwort_2' && mb[3].typ === 'absatz', mb);
pruefe('Befehle blattdesign.zeigen/anwenden/entfernen', !!(befehle['blattdesign.zeigen'] && befehle['blattdesign.anwenden'] && befehle['blattdesign.entfernen']));

/* ---------- Teil B ---------- */
var mod = lies('js/06-modell.js');
pruefe('06-modell: Haken LW.blattDesignCss nur mit doc.blattDesign (alte Dokumente gleich, Ziel 6)', /if \(doc\.blattDesign && typeof LW\.blattDesignCss === 'function'\)/.test(mod));
var vp = lies('js/68b-vorlagenpakete.js');
pruefe('68b E20 a: gewöhnliches Paket beendet das Blatt-Design', /if \(!p\.blatt && doc\.blattDesign && LW\.blattDesign && LW\.blattDesign\.beenden\) LW\.blattDesign\.beenden\(doc\)/.test(vp));
pruefe('68b E20 a: Rückfrage nennt das Blatt-Design', vp.indexOf('Damit endet das Blatt-Design') > 0);
pruefe('68b Miniatur: opt.doc und opt.mitSchmuck', vp.indexOf('opt.doc || probeDokument(p)') > 0 && vp.indexOf('ohneSchmuck: !opt.mitSchmuck') > 0);
var de = lies('js/68-designs.js');
pruefe('68-designs E20 a: Farbdesign und «Design entfernen» fragen und beenden', (de.match(/LW\.blattDesign\.beenden\(doc\)/g) || []).length === 2 && de.indexOf('function blattFrage') > 0);
var ra = lies('js/16-rahmen.js');
pruefe('16-rahmen: Kartenreihe nur bei Dokument, «Leeres Blatt / Mit Musterblatt» (E5 a, E6 c)', ra.indexOf("BD.karten({ breite: 96, beiWahl: blattWahl })") > 0 && ra.indexOf("'Mit Musterblatt'") > 0 && ra.indexOf("blattZeile.hidden = art !== 'dokument'") > 0);
pruefe('16-rahmen: LW.neu mit opt.blatt legt Bilder vorher ab', ra.indexOf('BD.vorbereiten(doc, blatt.id)') > 0 && ra.indexOf('BD.musterblatt(doc, blatt.id)') > 0);
var fv = lies('js/17c-bereich-formatvorlagen.js');
pruefe('17c: Empfohlen zeigt zuerst die Vorlagen des Designs (Ziel 4)', fv.indexOf("v.ausDesign === bd") > 0 && fv.indexOf("'Design: '") > 0);
pruefe('14f: Formatvorlagen im Band mit Vorlagen des Designs zuerst (Ziel 4)', (lies('js/14f-band-katalog.js').match(/LW\.blattDesign\.ordne\(vorlagen\)/g) || []).length === 2);
var o1 = BD.ordne([{ id: 'a' }, { id: 'b', ausDesign: 'x' }], { blattDesign: { id: 'x' } });
pruefe('ordne: Vorlagen des Designs zuerst, ohne Design unverändert', o1[0].id === 'b' && BD.ordne([{ id: 'a' }], {}).length === 1);
pruefe('14c: Knopf «Blatt-Design» im Band', lies('js/14c-band-daten.js').indexOf("b: 'blattdesign.zeigen'") > 0);
var rf = JSON.parse(lies('REIHENFOLGE.json'));
pruefe('REIHENFOLGE: 68e nach 68b, CSS da', rf.indexOf('js/68e-blattdesign.js') > rf.indexOf('js/68b-vorlagenpakete.js') && rf.indexOf('css/68e-blattdesign.css') > 0);
pruefe('68e: keine Lizenz- oder Quellenhinweise in der Oberfläche', !/Lizenz|Quelle:/i.test(lies('js/68e-blattdesign.js').replace(/\/\*[\s\S]*?\*\//g, '')));

console.log(ok + ' Prüfungen bestanden' + (fehler ? ', ' + fehler + ' FEHLER' : ''));
process.exit(fehler ? 1 : 0);
