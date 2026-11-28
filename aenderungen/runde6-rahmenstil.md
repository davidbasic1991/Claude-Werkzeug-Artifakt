# Runde 6: Rahmen gestalten (Stand: gebaut, ungeprüft; kein Browser)
- src/js/10-editor.js:89-90, 97, 99-158: zeichneRahmen ruft E.stilAnwenden; neu E.stilCss / E.stilAnwenden (Füllung, Kontur pt->mm, Radius 1 oder 4 Werte, Deckkraft, Innenabstand, vertikal per Flex, Bild einpassen/füllen/bildlage). Fehlt stil: nichts gesetzt. Formen (typ form) ohne stil unverändert.
- src/js/13c-rahmenstil.js (neu): Befehle rahmen.gestalten, rahmen.stil-kopieren, rahmen.stil-einfuegen, rahmen.stil-entfernen; LW.rahmenStil.panelTeil(rahmen).
- src/css/13c-rahmenstil.css (neu); src/css/60-kern.css:109-110 (data-stil: border-box, Druckfarben).
- REIHENFOLGE: js/13c-rahmenstil.js nach js/13b-fuehrungslinien.js; css/13c-rahmenstil.css nach css/13b-fuehrungslinien.css (10-editor.js lädt vorher).
- Rechtsklick (13-objekte.js ~479, Leitung): out.push({ text: 'Rahmen gestalten …', aktion: function () { LW.fuehreAus('rahmen.gestalten'); } }); ebenso 'Gestaltung kopieren' / 'Gestaltung einfügen'.
- Test: node material-bau/werkzeug/export_test.js -> "Alles in Ordnung (72 Prüfungen bestanden)"
