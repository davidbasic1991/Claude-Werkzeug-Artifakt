# Runde 6: Drei Vaults und Reiter «Vaults»

Stand: gebaut, ungeprüft (nicht gebaut mit bauen.py, nicht im Browser, nicht in der Mac-App). Geprüft ist nur die Logik per Node-Test.

## Änderungen
- src/js/31-vault-suche.js (neu geschrieben, 945 Zeilen): drei benannte Vaults BFS (~/Desktop/BFS/BFS, Schlüssel «vault-ordner» wie bisher), Didaktik (~/Desktop/BFS/Didaktik, «vault-ordner-didaktik»), Aufgaben (~/Desktop/BFS/BKU1, «vault-ordner-aufgaben»). Je Vault eigener Index im Speicher und eigene Index-Datei (vault-index.json, vault-index-didaktik.json, vault-index-aufgaben.json im Ordner «Daten»). Alle Funktionen nehmen eine Vault-Id (V.vaults, V.ordner(id), V.setzeOrdner(pfad, id), V.indexieren(fortschritt, {vault: id|'alle'}), V.suche(q, {vault}), V.stand(voll, id), V.ladeIndex(id), V.speichereIndex(id)). «Alle» liest nacheinander; fehlt ein Ordner, steht er in fehlerVaults und die anderen werden trotzdem gelesen.
- Neu in derselben Datei: V.mdZuHtml (Markdown zu Absätzen mit «• », fett, kursiv), V.inhalt (liest die Datei, sonst Index), V.notiz, V.einfuegen (normaler Text an der Schreibmarke über LW.einfuegenHtml, vorlage «standard»), LW.vaultPanel (Reiterinhalt), V.oeffne (öffnet den Reiter). Der alte Dialog ist entfernt. V.zitatEinfuegen, V.lese, V.imVault bleiben (jetzt über alle drei Ordner).
- Befehl «vault.suche» (ID gleich) öffnet den Reiter; er ist immer aktiv, im Browser steht der Grund (V.grund()) im Reiter. «vault.neu-einlesen» liest alle drei, «vault.ordner» ändert den im Reiter gewählten Vault.
- src/js/17-panel.js: Zeile 153 vierter Reiter ['vaults', 'Vaults', 'bibliothek'], Zeile 156 aria-label, Zeile 198 ruft LW.vaultPanel, Zeile 217 LW.zeigePanel kennt 'vaults'.
- src/css/31-vaults.css (neu), in src/REIHENFOLGE.json nach css/34-panel.css eingetragen.
- material-bau/werkzeug/test-vaults.js (neu; tests/test_vault.py gibt es in diesem Projekt nicht).

## Testergebnis (node material-bau/werkzeug/test-vaults.js)
Ergebnis: 70 bestanden, 0 fehlgeschlagen
Geprüft: Browser ohne Zugriff (Satz, kein Fehler), drei Vaults, Pfade gemerkt, Index je Vault, Suche einzeln/alle, Umlaute, Phrase, Lesen nur im Vault (kein «..», keine Verknüpfung, nichts Verstecktes), Markdown-Umsetzung, Einfügen und Zitat, Reiter gegen ein Attrappen-DOM, fehlender Ordner, Vault-Ordner byte-gleich nach dem Lauf, Schreiben nur in Daten/. Zusätzlich nur gelesen: echte Vaults BFS 368, Didaktik 916, Aufgaben 1473 Seiten in 340 ms, keine Schreibversuche. node --check auf 31-vault-suche.js, 17-panel.js, test-vaults.js ohne Fehler.

## Prüfanweisung Browser (ohne Dateizugriff)
Rechte Leiste zeigt vier Symbol-Reiter; der vierte (Bibliothek-Symbol, Tipp «Vaults») zeigt unter der Überschrift «Vaults» nur den Satz «Die Vault-Suche gibt es nur in der installierten App auf dem Mac. Im Browser darf das Werkzeug deine Ordner nicht lesen.» Kein Toast, keine Konsolenfehler. Leiste bleibt 190 px, Reiter nicht gequetscht. Befehl «Im Vault suchen» (Befehlsleiste, Band) öffnet diesen Reiter, kein Dialog. Pfeiltasten wechseln auch auf den vierten Reiter.

## Prüfanweisung Mac-App (David)
1. Reiter «Vaults» öffnen: Status «n Seiten · Stand hh:mm»; beim ersten Mal ohne gemerktes Recht steht «Die App darf deine Dateien noch nicht lesen», «Einlesen» fragt danach.
2. Pillen BFS, Didaktik, Aufgaben, Alle: Suchwort wie «Lernsituation» eingeben, Trefferliste ändert sich je Wahl (Titel, Vault · Ordner, Ausschnitt mit Markierung, «Fundstelle: …»).
3. Treffer wählen: Vorschau mit «Abschnitt | Ganze Notiz». Cursor in einen Text setzen, «An der Schreibmarke einfügen»: Absätze, «• » bei Listen, fett bleibt fett. «Als Zitat einfügen»: Zitat wie bisher.
4. «Ordner ändern» (nur bei einem einzelnen Vault) und «Neu einlesen».
5. Offen: Rückgängig nennt den Schritt wohl «Zitat einfügen» auch beim normalen Text (kommt aus 10b-zitat-anbindung.js, nicht angefasst). Speicher/Dauer des ersten Einlesens von BFS (1,6 GB Ordner, nur .md werden gelesen) nicht in der App gemessen. Die Breite von 190 px und das Aussehen der Pillen sind nicht gesehen.
