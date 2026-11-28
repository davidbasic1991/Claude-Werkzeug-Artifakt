/* == 80-pruefregeln-daten.js: Regeltabelle der Prüfregeln (Daten, keine Logik) ==
   Herkunft: Basic Skills Studio, web/regeln/regeln.json (Format «basic-skills-regeln», Version 1), Davids eigener Code, unverändert übernommen
   (28 Regeln, Listen «operatoren» und «k_tabelle»). Die Datei wird als JS-Objekt ins Artefakt gelegt, nichts wird zur Laufzeit gelesen.
   Gelesen von 80-pruefregeln.js. Eintrag in docs/lizenz-paket-r.md. */
(function () {
  'use strict';
  window.LW.pruefregelnDaten = {
 "format": "basic-skills-regeln",
 "version": 1,
 "herkunft": {
  "vorlage": "/Users/davidbasic/Desktop/BFS/lernende-app/app/src/dossier_pruefen.js",
  "sha256": "0171294d6c893bfbeb5037f0ea7adfbed7f6f914b27252c22b5c54b15508b0cd",
  "gelesen_am": "2026-11-15",
  "entscheid": "VERTRAG.md 11 Punkt 5 [E P9]: es gilt dossier_pruefen.js mit pruefregeln 2 bis 4",
  "hinweis": "Zeilenangaben in «quelle» beziehen sich auf diese Fassung der Vorlage (L = Zeile). pruefregeln zählt nur als ganze Zahl, sonst 0 (L169)."
 },
 "listen": {
  "operatoren": {
   "werte": [
    "lesen",
    "notieren",
    "vergleichen",
    "ordnen",
    "sammeln",
    "beschreiben",
    "erklären",
    "erläutern",
    "begründen",
    "formulieren",
    "ergänzen",
    "wählen",
    "stellen",
    "spielen",
    "geben",
    "tauschen",
    "nennen",
    "unterscheiden",
    "markieren",
    "verteilen",
    "beurteilen",
    "beobachten",
    "bringen",
    "zuordnen",
    "analysieren",
    "entwickeln",
    "nummerieren",
    "schauen",
    "überprüfen",
    "zählen",
    "benennen",
    "definieren",
    "fassen",
    "umschreiben",
    "setzen",
    "wenden",
    "führen",
    "lösen",
    "demonstrieren",
    "gestalten",
    "untersuchen",
    "gliedern",
    "arbeiten",
    "leiten",
    "identifizieren",
    "korrigieren",
    "sagen",
    "schätzen",
    "gewichten",
    "konzipieren",
    "planen",
    "erschliessen",
    "erarbeiten"
   ],
   "text": "Erlaubte erste Wörter eines Schritts (Operatoren, klein geschrieben).",
   "quelle": "dossier_pruefen.js L46-52"
  },
  "k_tabelle": {
   "werte": [
    [
     "nennen",
     1,
     ""
    ],
    [
     "aufzählen",
     1,
     ""
    ],
    [
     "benennen",
     1,
     ""
    ],
    [
     "wiedergeben",
     1,
     ""
    ],
    [
     "zuordnen",
     1,
     ""
    ],
    [
     "definieren",
     1,
     ""
    ],
    [
     "einordnen",
     1,
     ""
    ],
    [
     "zählen",
     1,
     "auf"
    ],
    [
     "geben",
     1,
     "wieder"
    ],
    [
     "ordnen",
     1,
     "zu"
    ],
    [
     "ordnen",
     1,
     "ein"
    ],
    [
     "erklären",
     2,
     ""
    ],
    [
     "erläutern",
     2,
     ""
    ],
    [
     "zusammenfassen",
     2,
     ""
    ],
    [
     "beschreiben",
     2,
     ""
    ],
    [
     "umschreiben",
     2,
     ""
    ],
    [
     "ordnen",
     2,
     ""
    ],
    [
     "fassen",
     2,
     "zusammen"
    ],
    [
     "anwenden",
     3,
     ""
    ],
    [
     "durchführen",
     3,
     ""
    ],
    [
     "umsetzen",
     3,
     ""
    ],
    [
     "einsetzen",
     3,
     ""
    ],
    [
     "lösen",
     3,
     ""
    ],
    [
     "demonstrieren",
     3,
     ""
    ],
    [
     "gestalten",
     3,
     ""
    ],
    [
     "wenden",
     3,
     "an"
    ],
    [
     "führen",
     3,
     "durch"
    ],
    [
     "setzen",
     3,
     "um"
    ],
    [
     "setzen",
     3,
     "ein"
    ],
    [
     "analysieren",
     4,
     ""
    ],
    [
     "untersuchen",
     4,
     ""
    ],
    [
     "gliedern",
     4,
     ""
    ],
    [
     "herausarbeiten",
     4,
     ""
    ],
    [
     "ableiten",
     4,
     ""
    ],
    [
     "vergleichen",
     4,
     ""
    ],
    [
     "gegenüberstellen",
     4,
     ""
    ],
    [
     "identifizieren",
     4,
     ""
    ],
    [
     "korrigieren",
     4,
     ""
    ],
    [
     "voraussagen",
     4,
     ""
    ],
    [
     "einschätzen",
     4,
     ""
    ],
    [
     "begründen",
     4,
     ""
    ],
    [
     "gewichten",
     4,
     ""
    ],
    [
     "arbeiten",
     4,
     "heraus"
    ],
    [
     "leiten",
     4,
     "ab"
    ],
    [
     "stellen",
     4,
     "gegenüber"
    ],
    [
     "sagen",
     4,
     "voraus"
    ],
    [
     "schätzen",
     4,
     "ein"
    ],
    [
     "entwickeln",
     5,
     ""
    ],
    [
     "konzipieren",
     5,
     ""
    ],
    [
     "planen",
     5,
     ""
    ],
    [
     "ausarbeiten",
     5,
     ""
    ],
    [
     "erschliessen",
     5,
     ""
    ],
    [
     "erarbeiten",
     5,
     ""
    ],
    [
     "arbeiten",
     5,
     "aus"
    ]
   ],
   "text": "Operator → K-Stufe, Eintrag [erstes Wort, Stufe, Zusatz am Satzende; leer = keiner].",
   "quelle": "dossier_pruefen.js L89-99"
  }
 },
 "regeln": [
  {
   "id": "faelle-erst-ab-version",
   "buchstabe": "FALL",
   "geltung": "dossier",
   "schwellen": {},
   "ab_version": 0,
   "bis_version": 2,
   "text": "«ankerfall.faelle» oder «fall» an einem Teil sind vor pruefregeln 3 ein Befund.",
   "quelle": "dossier_pruefen.js L187-190"
  },
  {
   "id": "faelle-struktur",
   "buchstabe": "FALL",
   "geltung": "dossier",
   "schwellen": {},
   "ab_version": 3,
   "text": "«ankerfall.faelle» und «fall» je Teil nur zusammen; Index gültig; Form der Fälle; titel, text, person, fragen sind der Zusammenzug aller Fälle; jeder Fall gehört zu einem Teil.",
   "quelle": "dossier_pruefen.js L181-241"
  },
  {
   "id": "phasen-abfolge",
   "buchstabe": "A",
   "geltung": "teil",
   "schwellen": {
    "min_auftraege": 3
   },
   "ab_version": 0,
   "text": "Je Teil: Einstieg zuerst, Sicherung zuletzt, dazwischen nur Erarbeitung, mindestens 3 Aufträge.",
   "quelle": "dossier_pruefen.js L251-254"
  },
  {
   "id": "zeit-raster",
   "buchstabe": "Z",
   "geltung": "aufgabe",
   "schwellen": {
    "schritt_minuten": 5
   },
   "ab_version": 0,
   "text": "Zeit eines Auftrags in 5-Minuten-Schritten.",
   "quelle": "dossier_pruefen.js L259"
  },
  {
   "id": "sozialform",
   "buchstabe": "P",
   "geltung": "aufgabe",
   "schwellen": {
    "erlaubt": [
     "Einzel",
     "Tandem",
     "Gruppe",
     "Plenum"
    ]
   },
   "ab_version": 0,
   "text": "Sozialform nur Einzel, Tandem, Gruppe, Plenum (eine leere Liste ist erlaubt).",
   "quelle": "dossier_pruefen.js L53, L261-262"
  },
  {
   "id": "schritte-anzahl",
   "buchstabe": "S",
   "geltung": "aufgabe",
   "schwellen": {
    "max": 4
   },
   "ab_version": 0,
   "text": "Höchstens 4 Schritte je Auftrag.",
   "quelle": "dossier_pruefen.js L266"
  },
  {
   "id": "kein-beurteilen-bewerten",
   "buchstabe": "K6",
   "geltung": "aufgabe",
   "schwellen": {
    "woerter": [
     "beurteilen",
     "bewerten"
    ]
   },
   "ab_version": 3,
   "text": "«beurteilen» und «bewerten» sind kein Operator: als erstes Wort eines Schritts und als «… Sie» an jeder Stelle in Schritten und «Schneller fertig».",
   "quelle": "dossier_pruefen.js L55, L155-160, L270, L278, L285-287"
  },
  {
   "id": "operator-erstes-wort",
   "buchstabe": "O",
   "geltung": "aufgabe",
   "schwellen": {},
   "ab_version": 0,
   "text": "Jeder Schritt beginnt mit einem Operator aus der Liste «operatoren».",
   "quelle": "dossier_pruefen.js L269-271"
  },
  {
   "id": "operator-zweiter",
   "buchstabe": "O",
   "geltung": "aufgabe",
   "schwellen": {},
   "ab_version": 0,
   "text": "Kein zweiter Operator als «… und <Operator> Sie» im selben Schritt.",
   "quelle": "dossier_pruefen.js L77, L272-275"
  },
  {
   "id": "operator-zweiter-satz",
   "buchstabe": "O2",
   "geltung": "aufgabe",
   "schwellen": {},
   "ab_version": 3,
   "text": "Kein zweiter Operator «<Operator> Sie» an einer anderen Stelle als dem ersten Wort (ausser Zitat, Fragesatz, «stellen/setzen Sie sich», «und <Operator> Sie»).",
   "quelle": "dossier_pruefen.js L136-154, L279"
  },
  {
   "id": "schneller-sicherung-optional",
   "buchstabe": "D2",
   "geltung": "aufgabe",
   "schwellen": {},
   "ab_version": 3,
   "text": "In einer Sicherung darf «Schneller fertig» leer sein oder fehlen (erzeugt selbst keinen Befund).",
   "quelle": "dossier_pruefen.js L282-283, L529-530"
  },
  {
   "id": "satz-max-woerter",
   "buchstabe": "W",
   "geltung": "aufgabe",
   "schwellen": {
    "max_woerter": 20
   },
   "ab_version": 0,
   "text": "Höchstens 20 Wörter je Satz in Schritten, Fertig-wenn, Schneller fertig, Hilfe.",
   "quelle": "dossier_pruefen.js L131, L134, L288-293"
  },
  {
   "id": "fertig-anzahl",
   "buchstabe": "F",
   "geltung": "aufgabe",
   "schwellen": {
    "min": 1,
    "max": 3
   },
   "ab_version": 0,
   "text": "Mindestens 1, höchstens 3 «Fertig, wenn»-Kriterien.",
   "quelle": "dossier_pruefen.js L294"
  },
  {
   "id": "nutzt-ausgefuellt",
   "buchstabe": "A",
   "geltung": "aufgabe",
   "schwellen": {
    "ab_auftrag": 2
   },
   "ab_version": 0,
   "text": "Ab Auftrag 2 ist «nutzt» ausgefüllt.",
   "quelle": "dossier_pruefen.js L295"
  },
  {
   "id": "sicherung-zitiert-frage",
   "buchstabe": "A",
   "geltung": "aufgabe",
   "schwellen": {},
   "ab_version": 0,
   "text": "Jede Sicherung zitiert eine Frage des Ankerfalls (mit «faelle»: eine Frage ihres Falls).",
   "quelle": "dossier_pruefen.js L296-299"
  },
  {
   "id": "quelle-format",
   "buchstabe": "Q",
   "geltung": "aufgabe",
   "schwellen": {
    "muster": "^(?:neu|A-(?:GB|vG)[0-9]{3}-[0-9]{2,3})$",
    "trenner": ", "
   },
   "ab_version": 2,
   "text": "«quelle» ist «neu» oder «A-<GB oder vG><3 Ziffern>-<2 oder 3 Ziffern>», mehrere durch «, » getrennt.",
   "quelle": "dossier_pruefen.js L300-302"
  },
  {
   "id": "verweise-nur-zurueck",
   "buchstabe": "N",
   "geltung": "aufgabe",
   "schwellen": {},
   "ab_version": 3,
   "text": "«nutzt» und «hilfsmittel» verweisen nur zurück; Mengenangaben ausgenommen (als Hinweis gemeldet).",
   "quelle": "dossier_pruefen.js L57-74, L81-85, L303-350"
  },
  {
   "id": "zeitbudget-teil",
   "buchstabe": "T",
   "geltung": "teil",
   "schwellen": {
    "anteil": 0.8,
    "minuten_je_wechsel": 5
   },
   "ab_version": 0,
   "bis_version": 3,
   "text": "Verplante Zeit je Teil (Aufträge + Lerncheck + 5 Min. je Wechsel der Sozialform) höchstens 80 % der Minuten des Teils.",
   "quelle": "dossier_pruefen.js L352, L355-356"
  },
  {
   "id": "zeitbudget-teil-lernzeit",
   "buchstabe": "T",
   "geltung": "teil",
   "schwellen": {
    "organisation_vorgabe": 10,
    "pause_vorgabe": 15,
    "reserve_teiler": 5,
    "reserve_rundung": 2,
    "minuten_je_wechsel": 5
   },
   "ab_version": 4,
   "text": "Verplante Zeit je Teil höchstens Lernzeit − Reserve; Lernzeit = Minuten − Organisation (Vorgabe 10) − Pause (Vorgabe 15); Reserve = floor((Lernzeit + 2) / 5), also 20 % auf ganze Minuten; 180 Min.: 124.",
   "quelle": "dossier_pruefen.js L175-177, L352-356"
  },
  {
   "id": "auftragsdichte",
   "buchstabe": "E",
   "geltung": "teil",
   "schwellen": {
    "auftraege": 2,
    "je_minuten": 45
   },
   "ab_version": 0,
   "text": "Höchstens 2 Aufträge je 45 Minuten des Teils (180 Min.: 8).",
   "quelle": "dossier_pruefen.js L357-358"
  },
  {
   "id": "k-reihenfolge",
   "buchstabe": "R",
   "geltung": "teil",
   "schwellen": {},
   "ab_version": 0,
   "text": "Die K-Stufe des Lernziels fällt von Auftrag zu Auftrag nicht, ausser vor der Sicherung.",
   "quelle": "dossier_pruefen.js L359-365"
  },
  {
   "id": "k-lernziel-teil",
   "buchstabe": "K",
   "geltung": "teil",
   "schwellen": {},
   "ab_version": 2,
   "text": "Je Lernziel des Teils ein Auftrag mit einem Schritt-Operator der Stufe des Lernziels oder darüber (Tabelle «k_tabelle»).",
   "quelle": "dossier_pruefen.js L366-371"
  },
  {
   "id": "k-sicherung-teil",
   "buchstabe": "K",
   "geltung": "teil",
   "schwellen": {},
   "ab_version": 2,
   "text": "Die Sicherung greift jedes Lernziel des Teils mit einem Operator seiner Stufe oder darüber auf.",
   "quelle": "dossier_pruefen.js L367, L372"
  },
  {
   "id": "ankerfrage-in-sicherung",
   "buchstabe": "A",
   "geltung": "dossier",
   "schwellen": {},
   "ab_version": 0,
   "text": "Jede Frage des Ankerfalls steht zeichengleich in einer Sicherung (mit «faelle»: die Fragen des Falls in der Sicherung seines Teils).",
   "quelle": "dossier_pruefen.js L377-391"
  },
  {
   "id": "lernziel-abgedeckt",
   "buchstabe": "L",
   "geltung": "dossier",
   "schwellen": {},
   "ab_version": 0,
   "text": "Jedes Lernziel kommt in mindestens einem Auftrag vor.",
   "quelle": "dossier_pruefen.js L392-394"
  },
  {
   "id": "glossar-anzahl",
   "buchstabe": "G",
   "geltung": "dossier",
   "schwellen": {
    "min": 12
   },
   "ab_version": 3,
   "text": "Das Glossar hat mindestens 12 Einträge.",
   "quelle": "dossier_pruefen.js L56, L396-397"
  },
  {
   "id": "glossar-definition",
   "buchstabe": "G",
   "geltung": "dossier",
   "schwellen": {},
   "ab_version": 3,
   "text": "Kein Glossareintrag ist ohne Definition.",
   "quelle": "dossier_pruefen.js L398-402"
  },
  {
   "id": "fassungen-kind-mmb",
   "buchstabe": "",
   "geltung": "dossier",
   "schwellen": {
    "fachrichtungen": [
     "Kind",
     "MmB"
    ]
   },
   "ab_version": 0,
   "text": "Ausser dem Standard wird jede Fassung (Kind, MmB) geprüft; ihre Befunde tragen «[Fassung …] » und werden nicht doppelt gemeldet.",
   "quelle": "dossier_pruefen.js L407-434, L459-472"
  }
 ]
};
})();
