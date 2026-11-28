#!/bin/sh
# Prüft alle JS-Module auf Syntax, baut neu/index.html und legt die Testkopie ab. Aufruf: sh pruefen.sh [Zielordner der Testkopie]
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W" || exit 1
f=0
for j in src/js/*.js; do node --check "$j" >/dev/null 2>/tmp/lw-check.txt || { echo "SYNTAX: $j"; head -5 /tmp/lw-check.txt; f=1; }; done
/usr/bin/python3 -I - <<'PY'
import re,glob,sys
bad=0
for p in sorted(glob.glob("src/css/*.css")):
    t=re.sub(r'/\*.*?\*/','',open(p,encoding='utf-8').read(),flags=re.S)
    if t.count("{")!=t.count("}"): print("KLAMMERN:",p,t.count("{"),t.count("}")); bad=1
sys.exit(bad)
PY
[ $? -ne 0 ] && f=1
/usr/bin/python3 -I bauen.py || f=1
if [ -n "$1" ]; then mkdir -p "$1/neu" && cp neu/index.html "$1/neu/index.html" && [ -d "$1/neu/lib" ] || cp -R original/lib original/schriften "$1/neu/" 2>/dev/null; fi
echo "geänderte Dateien: $(diff -rq src-original src | wc -l | tr -d ' ')"
exit $f
