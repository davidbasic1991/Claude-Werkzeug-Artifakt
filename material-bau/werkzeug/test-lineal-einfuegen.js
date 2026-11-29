/* test-lineal-einfuegen.js: Lineal neben der Werkzeugleiste und ein einziger Einfügeknopf (Auftrag 29.11.2026), ohne Browser.
   Aufruf: node material-bau/werkzeug/test-lineal-einfuegen.js   (aus dem Ordner des Lernwerkzeugs)
   Geprüft (Quelltext und Daten):
   1. Lineal: Rückt die Werkzeugleiste beim eingeklappten Seitenbereich nach rechts (32-seitenleiste.css), rückt die Arbeitsfläche mit beiden Linealen
      gleich weit mit (Leiste links + Breite + Abstand), die Zoomleiste bleibt mittig; das senkrechte Lineal weicht der Werkzeugleiste aus.
   2. Werkzeugleiste: kein Knopf «Bilder» (id 'bild') und keine Klappliste mehr, ein Knopf «Einfügen» (vier Vierecke, Symbol 'bibliothek'), der das
      Einfüge-Panel ohne Kategorie öffnet; im Panel sind eigenes Bild aus Datei (bild.frei), alle elf Material-Arten, Meine Bilder, Formen, Schaubilder,
      Diagramme erreichbar; bild.frei bleibt ein Befehl.
   Gemessen im Browser (nicht hier): Überdeckung bei 1440/1100/900/760 px, offen/zu, Zoom 50/200 %, gescrollt. */
'use strict';
var fs = require('fs'), path = require('path');
var P = path.resolve(__dirname, '..', '..');
var fehler = 0, ok = 0;
function pruefe(name, bed) { if (bed) ok++; else { fehler++; console.log('FEHLER: ' + name); } }
function q(f) { return fs.readFileSync(path.join(P, 'src', f), 'utf8'); }

/* --- 1. Lineal und Werkzeugleiste --- */
var css58 = q('css/58-werkzeugleiste.css'), css32 = q('css/32-seitenleiste.css'), l79 = q('js/79-lineal.js');
var wl = /#lw-werkzeugleiste\{position:absolute;left:(\d+)px;[^}]*width:(\d+)px/.exec(css58);
var zu = /:has\(> #lw-zone-seiten\.lw-an\) #lw-werkzeugleiste\{left:(\d+)px\}/.exec(css32);
var grund = /\.lw-ed-mitte>#lw-arbeitsflaeche\{margin-left:(\d+)px\}/.exec(css58);
var neu = /:has\(> #lw-zone-seiten\.lw-an\) \.lw-ed-mitte>#lw-arbeitsflaeche\{margin-left:(\d+)px\}/.exec(css58);
pruefe('Werte gefunden (Leiste, eingeklappt, Arbeitsfläche)', !!(wl && zu && grund && neu));
if (wl && zu && grund && neu) {
  var abstand = +grund[1] - (+wl[1] + +wl[2]);   // offen: 56 - (10 + 40) = 6
  pruefe('offen: Arbeitsfläche rechts der Leiste (Abstand ' + abstand + ' px)', abstand > 0);
  pruefe('eingeklappt: Arbeitsfläche rückt gleich weit mit (' + neu[1] + ' = ' + zu[1] + ' + ' + wl[2] + ' + ' + abstand + ')', +neu[1] === +zu[1] + +wl[2] + abstand);
}
pruefe('Zoomleiste bleibt mittig über der Arbeitsfläche', /:has\(> #lw-zone-seiten\.lw-an\) \.lw-ed-mitte>#lw-zoomleiste\{left:calc\(50% \+ 41px\)\}/.test(css58));
pruefe('senkrechtes Lineal weicht der Werkzeugleiste aus', /getElementById\('lw-werkzeugleiste'\)/.test(l79) && /links = wr\.right \+ 4/.test(l79));
pruefe('waagrechtes Lineal liegt in der Arbeitsfläche (rückt mit)', /f\.insertBefore\(leiste, f\.firstChild\)/.test(l79));

/* --- 2. Ein Einfügeknopf --- */
var w58 = q('js/58-werkzeugleiste.js'), p58b = q('js/58b-einfuegepanel.js'), m58d = q('js/58d-meine-bilder.js');
var eintr = /var EINTRAEGE = \[([\s\S]*?)\n  \];/.exec(w58);
pruefe('EINTRAEGE gefunden', !!eintr);
var e = eintr ? eintr[1] : '';
pruefe('kein Knopf «Bilder» mehr', e.indexOf("id: 'bild'") < 0);
pruefe('ein Knopf «Einfügen» mit den vier Vierecken', /\{ id: 'bausteine', name: 'Einfügen',[^}]*sym: 'bibliothek'/.test(e));
pruefe('genau ein Einfüge-Knopf', (e.match(/einfuegePanel|name: 'Einfügen'/g) || []).length === 1);
pruefe('Klick öffnet das Panel auf der Ebene der Kategorien', /bausteine: function \(\) \{ return LW\.einfuegePanel \? LW\.einfuegePanel\.umschalten\(\)/.test(w58));
pruefe('Klappliste «Bilder» weg (bilderMenue, bilderOffen, bilderKnopf, art menu)', !/function bilderOffen|function bilderKnopf|var bilderMenue|art === 'menu'/.test(w58));
pruefe('CSS der Klappliste weg', css58.indexOf('.lw-wl-menue') < 0);
pruefe('Panel: Kategorie «Bilder und Material»', /\{ id: 'bilder', name: 'Bilder und Material' \}/.test(p58b));
pruefe('Panel: eigenes Bild aus Datei über bild.frei', /id: 'bild:datei'[^\n]*befehl\('bild\.frei'\)/.test(p58b));
['fotos', 'illustrationen', 'icons', 'piktogramme', 'emojis', 'figuren', 'formen', 'schaubilder', 'diagramme', 'muster', 'farben'].forEach(function (m) {
  pruefe('Panel: Material «' + m + '»', p58b.indexOf("['" + m + "', ") >= 0);
});
pruefe('Panel: Material öffnet LW.material.zeige', /LW\.material\.zeige\(m\[0\]\)/.test(p58b));
pruefe('Panel: Kategorien Formen, Schaubilder, Diagramme', /id: 'formen'/.test(p58b) && /id: 'schaubilder'/.test(p58b) && /id: 'diagramme'/.test(p58b));
pruefe('Meine Bilder im Panel (58d)', /Meine Bilder/.test(m58d));
pruefe('Befehl bild.frei besteht weiter', /LW\.befehl\('bild\.frei'/.test(q('js/60-bilder.js')));

console.log((fehler ? 'FEHLER: ' + fehler + ', ' : '') + ok + ' Prüfungen bestanden' + (fehler ? '' : ', 0 Fehler'));
process.exit(fehler ? 1 : 0);
