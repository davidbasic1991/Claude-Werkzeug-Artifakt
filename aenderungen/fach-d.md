# Paket fach-d: Bericht

Alle Aufrufe der Kern-Bausteine (ui.fehler, ui.fortschritt, ui.geloescht, ui.leer, LW.einmal, LW.fehlerText, eingabe:true) sind mit Rückfall abgesichert. Alle geänderten JS-Dateien: node --check fehlerfrei. Nicht im Browser geprüft.

A1/A2 | umgesetzt | 71-referent.js, 74-medien.js, 77-aufnahme.js, 78-schwebe.js, 80-pruefregeln.js | «Artefakt» aus sichtbaren Texten entfernt («Fenster neben dem Chat», «hier gesperrt»); «Basic Skills Studio» und «wie im Studio» in den Prüfregeln-Texten (um Zeile 601) gestrichen; «BroadcastChannel» aus Meldung entfernt. «Sollzeit/Lernziele speichern» heissen «… übernehmen», «Speichern geht nicht» heisst «Übernehmen geht nicht» (Wörterliste: Speichern = Ablage). «PDF speichern» im Handzettel heisst «Als PDF speichern». Regeltexte der Prüfregeln unberührt.
B1 | umgesetzt | 74, 76, 77, 78, 82, 83, 84, 85, 89, 93, 95, 97, 98, 80-pruefregeln-lp.js | Rohtext (e.message) nirgends mehr in Toasts, Statuszeilen oder Befunden: ui.fehler bzw. LW.fehlerText, Rohtext nur in die Konsole. Bewusst gelassen: 85-formeln.js (Formelsatz-Fehler sind schon deutsche Sätze, werden angezeigt), 92-hilfe.js nochDa (eigene deutsche Gründe), Claude-Adapter (90) unberührt.
B2 | teilweise | 76, 89, 93 | ui.fortschritt: Handzettel-PDF, Rechtschreibprüfung (Laden, dazu LW.einmal), Vergleich. Nicht umgesetzt: Aufnahme/Video-Export (Video ist Live-Aufnahme, Ende ohne klaren Rechenschritt), Handzettel hatte schon einen Doppelstart-Merker.
B3 | teilweise | 73, 77, 83 (Diagramm/Formel löschen), 96 | ui.geloescht nach Löschen von Animation, Sprachaufnahme (einzeln und alle), Diagramm, Formel, Kommentar, Antwort (96 mit Rückfall auf den alten Toast). Nicht umgesetzt: Medien, Übergang, Textbaustein (kein LW.aendern oder Löschen über ui.frage).
B8 | umgesetzt | 73, 77, 80, 81, 82, 89, 93 | ui.leer({klein:true}) für Animationen, Aufnahmen, Lernziele, Stilsuche, AutoText, eigene Wörter, «Alles erledigt» der Rechtschreibung (data-Attribut bleibt); Vergleich ohne Material gross. Toast «Keine unbekannten Wörter» bleibt (kein Dialog offen).
B9 | umgesetzt | 72, 73, 74, 82, 84, 85, 89, 90, 92, 93, 94, 97 | «Fertig» und «Schliessen» als Hauptknopf zu «Schliessen» (ghost). eingabe:true bei Übergang, Medium bearbeiten, Diagramm, Formel, Vergleichswahl, Schutz (beide). Zeitbilanz und Lernziele bleiben offen nach «Übernehmen», darum links «Schliessen».
D3/D8 | teilweise | 72, 73, 76, 85, 92, 94 | Klasse lw-wahlkarte zusätzlich bei Übergangs-Knöpfen, Animationszeilen, Handzettel-Anordnung, Formelbausteinen, Sonderzeichen, Hilfe-Kacheln. Diagrammart ist ein select, keine Karte. Eigene hover/gewählt-Regeln in 96-bewegung.css und 82-hilfe.css nicht angeglichen, weil die Kern-Regel (20-teile.css) noch nicht vorlag.
C11/D5 | umgesetzt | 74-schreibhilfen.css, 70-notizen-plus.css, 86-vergleich.css, 88-schutz.css | Lineal-Zahlen 10 auf 12 px; «aus»-Deckkraft (.45/.55/.6) auf var(--aus,.5). Schrift 3,6 mm in 88-schutz.css ist Papier und bleibt.

## Verborgenes (nur gemeldet)
Ohne sichtbaren Zugang (nur ⌘K): aufnahme.video, schwebe.fenster, schwebe.laser, sprache.trennen, vorlesen.stopp (Esc), sprache.eigene-woerter, medium.eigenschaften (Doppelklick auf das Objekt), diagramm.bearbeiten und formel.bearbeiten (versteckt, Doppelklick).

## Offen
Keine neuen Dateien. Nicht geprüft: Aussehen von lw-wahlkarte auf kleinen Knöpfen (Formel, Sonderzeichen), Zusammenspiel mit dem fertigen Kern.
