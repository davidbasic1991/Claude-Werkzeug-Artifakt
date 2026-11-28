# Runde 4 Folien (gebaut, ungeprüft)
Ursache 1: Hinweis hing am Rahmen (src/css/40-seite.css:16, Farbe #8A6F63, Schrift des Rahmens statt des Absatzes; src/css/94-master.css:56 setzte --lw-d-leise).
Änderung 1: src/js/10-editor.js:98-111 (setzeLeer setzt data-leer/data-platzhalter auch am leeren ersten Absatz); src/css/40-seite.css:16-19 (::before am Absatz erbt Grösse/Schrift/Farbe/Ausrichtung, opacity .55, kursiv; Rahmen-::before aus per :has); 94-master.css:56 und :73 angepasst; Export: src/js/40-export-pdf.js:422 (::before aus). PPTX/DOCX lesen nur das Modell (42-export-pptx.js, 45-export-word.js), keine Hinweise.
Ursache 2: Streifen «+4 mm» = Überlaufanzeige «Seite/Folie zu voll», src/js/10-editor.js:~455-476 (Streifen), Stil src/css/40-seite.css:7. Misst scrollHeight - clientHeight je Rahmen. Auf Folien griff sie fälschlich bei leeren Feldern: der absolute Hinweis (jetzt in Foliengrösse) zählt als überlaufender Inhalt.
Änderung 2: 10-editor.js:~461 leere Rahmen (data-leer=true) werden nicht gemessen. Anzeige bleibt für echten Überlauf (Zweck: Inhalt ohne Platz, Klick zeigt Hinweise).
Prüfen im Browser: Folie mit leerem Titel in ls101-praesentation (dunkle Abschnittsfolie) und heller Folie: Hinweis in Titelgrösse, gedämpft, lesbar; kein «+x mm»-Streifen bei leeren Folien; Tippen löscht Hinweis; Liste (Aufzählung) leer; PDF-Export ohne Hinweistext; echt überlange Folie zeigt Streifen weiter.
Prüfung: node --check 10-editor.js, 40-export-pdf.js ok; export_test.js: «Alles in Ordnung (72 Prüfungen bestanden)».
Nicht geändert: gesperrte Dateien. Stand: gebaut, ungeprüft.
