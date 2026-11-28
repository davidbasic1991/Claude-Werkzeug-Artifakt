#!/bin/sh
# Baut, legt die Testkopie nach werkzeuge/site/ und startet die Testserver. Aufruf: sh werkzeuge/testserver.sh [Port ...]
W="$(cd "$(dirname "$0")/.." && pwd)"; cd "$W" || exit 1
sh pruefen.sh || exit 1
mkdir -p werkzeuge/site
rsync -a --delete --exclude einspielen.html --exclude profil.js --exclude lw-dump.json neu/ werkzeuge/site/neu/
cp werkzeuge/einspielen.html werkzeuge/profil.js werkzeuge/site/
exec /usr/bin/python3 -I werkzeuge/testserver.py "$@"
