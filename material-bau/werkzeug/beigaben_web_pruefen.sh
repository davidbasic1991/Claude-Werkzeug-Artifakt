#!/bin/sh
# Prüft Such- und Startadressen: Statuscode nach Weiterleitungen. Aufruf: sh beigaben_web_pruefen.sh datei.txt
while IFS='|' read -r id suche start; do
  u=$(printf '%s' "$suche" | sed 's/{q}/haus/')
  a=$(curl -sSL -m 25 -A "Mozilla/5.0 (Macintosh) Safari/605.1" -o /dev/null -w "%{http_code}" "$u" 2>&1 | tail -c 40)
  b=$(curl -sSL -m 25 -A "Mozilla/5.0 (Macintosh) Safari/605.1" -o /dev/null -w "%{http_code}" "$start" 2>&1 | tail -c 40)
  echo "$id suche=$a start=$b  $u"
done < "$1"
