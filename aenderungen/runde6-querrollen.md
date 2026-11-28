# Runde 6: waagrechtes Rollen bei 800 px (Ursache nicht sicher gefunden, keine CSS-Änderung)

Stand: nicht gebaut. Ursache durch Lesen nicht eindeutig belegt. Keine Datei geändert.

## Rechnung bei 800 px (Innenbreite #lw-app = 800 − 2×10 = 780 px)

Gemessen von der Leitung: linke und rechte Seitenbereiche je 190 px. Das ist der Mindestwert aus src/js/03-glas.js:359–362 (Leiste 76, Seiten 190, Panel 190). CSS-Regel 10-rahmen.css:94 (min(--b,210px)) hat hier keine Wirkung, weil JS nicht darunter geht.

- Feste Mindestbreiten: 76 + 190 + 190 = 456 px
- Abstände: #lw-mitte 1×8, .lw-ed-koerper 2×8 = 24 px
- Summe fest: 480 px, Rest für Dokumentfläche (.lw-ed-mitte, min-width:0): 300 px. Ohne Überlauf.
- Kopfleiste (11-kopf.css:3, Spalten `minmax(0,1fr) auto minmax(max-content,1fr)`): Innen 765 − 2×10 Abstand = 745. Umschalter ca. 270 px (Schätzung), rechte Gruppe 72 px (Suche 32 + Hilfe 32 + Abstand 8). Rest 403 px: passt (Schätzung, nicht gemessen).
- Reiterzeile (31-band.css:6–10, nicht JS-geregelt, nowrap): Innen 696 − 16 = 680; Bedarf 7 Reiter ca. 590 px (Schätzung): passt.

Ergebnis: Keine der festen Summen überschreitet 800 px. Die 12 px Überlauf kommen von einem Element, das nicht in diesen Summen steckt. Durch Lesen nicht sicher zu finden. Ein blindes Beschneiden (overflow-x:hidden) würde Bedienbares abschneiden, deshalb keine Änderung.

## Prüfanweisung (Browser, Fenster 800 px, Editor offen)

Erst Element finden, dann Regel festlegen. Im Konsolenbefehl ausführen:

[...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 0.5 && e.offsetParent !== null).map(e => (e.id || e.className.toString().slice(0,40)) + ' ' + Math.round(e.getBoundingClientRect().right))

Die Elemente mit dem grössten rechten Rand sind die Ursache. Danach: document.body.scrollWidth muss 800 sein, bei 1440 px unverändert.
