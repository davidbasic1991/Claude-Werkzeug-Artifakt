# parse5 als eine Datei bündeln (`lib-neu/parse5.js`)

Gemessen am 03.12.2026 (Task 0.1, nach Entscheid D1). Einmalig in einem Scratchpad-Ordner, nicht im Projekt, kein `npx`.

## Versionen (aus `package.json` / `node_modules` gelesen)
- parse5 8.1.1 (MIT)
- entities 9.0.0 (BSD-2-Clause, Abhängigkeit von parse5, im Bündel enthalten)
- esbuild 0.28.2
- node v26.13.0, npm 11.20.0

## So wird es erzeugt
```sh
mkdir t01 && cd t01
npm init -y
npm i parse5@8.1.1 esbuild
echo "import * as p from 'parse5'; window.parse5 = p;" > e.js
node_modules/.bin/esbuild e.js --bundle --format=iife --minify --outfile=parse5.js
cp parse5.js <Arbeitsbaum>/lib-neu/parse5.js
```
Ergebnis: `window.parse5` mit `parse`, `parseFragment`, `serialize`, `serializeOuter`, `Parser`, `Tokenizer`, `defaultTreeAdapter`, `html`, `ErrorCodes`, `InsertionMode`, `Token`, `TokenizerMode`, `foreignContent`.

## Prüfsumme
- `lib-neu/parse5.js`: 176'924 Bytes, sha256 `b6524176e7f1cb9b78e90d44fda41bc298d1cb74d9bc6a71455a326351d00f3c`
- Hinweis: esbuild kann je Version andere Bytes liefern; bei neuer Version sha neu messen.

## Lizenzen
`lib-neu/parse5.LIZENZ.txt` enthält den Wortlaut von `node_modules/parse5/LICENSE` (MIT) und `node_modules/entities/LICENSE` (BSD-2-Clause). Die Lizenz kommt nicht in die Oberfläche.

## Belege
`aenderungen/html-original/belege/0.1-parse5.md`
