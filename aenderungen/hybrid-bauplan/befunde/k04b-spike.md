# K-04b Probelauf: Absatz an der Zeilengrenze teilen (Leitung, 28.11. spät)

**Ergebnis: Die Technik trägt im Probelauf.** Entscheid David nötig: «weiter» (zeilenweise teilen bauen) oder «bei ganzen Absätzen bleiben».

## Wie es geht
Der Absatz bleibt im Modell **ein** Block. Gezeichnet wird er zweimal: in Rahmen 1 abgeschnitten nach n ganzen Zeilen (Höhe = n × Zeilenhöhe), in Rahmen 2 dieselbe Kopie um diese Höhe nach oben verschoben. Beide Teile sind bearbeitbar; nach jeder Eingabe wird neu verteilt und die Schreibmarke über den Zeichen-Offset in den Teil gesetzt, in dem die Stelle sichtbar ist.

## Gemessen (eingebauter Browser = Chromium, Testseite `befunde/k04b-spike/testseite.html`)
- Schnitt genau an der Zeilengrenze: Rahmen 1 endet «… Klick und Tippen im», Rahmen 2 beginnt «zweiten Teil müssen …»; keine halben Buchstaben in der Vergrösserung.
- Echter Klick in Teil 2 vor «Ziffern» → Offset 275, Text dort; Tippen «NEU » landet richtig im Modell, Schreibmarke bleibt in Teil 2.
- Tippen am Ende von Teil 1, bis die Zeile umbricht → Schreibmarke wandert mit in Teil 2, Text richtig im Modell.

## Nicht geprüft / Risiken
- **Safari nicht geprüft** (E4: nur aktuelles Safari). Der eingebaute Browser ist Chromium. Vor dem Bau in Safari wiederholen.
- Nur einfacher Text in einem Absatz; Formatierungen, Listen, Tabellen, Bilder im Absatz, IME, Zoom 40 %/200 %, Pfeiltasten über die Grenze, Markieren über beide Teile: offen.
- Tippen löste im Test einen einzigen Eingabe-Vorgang aus (Werkzeug tippt am Stück); Taste für Taste noch nicht gemessen.
- Aufwand Bau: gross (Bauplan L). Exporte (PDF/Word) bleiben unberührt, weil der Block ganz bleibt (vermutet).

## Empfehlung der Leitung
Weiter bauen, aber zuerst den Probelauf in Safari wiederholen (5 Minuten, braucht dich oder den Mitarbeiter mit Safari). K-04c (Witwen/Waisen) hängt daran.
