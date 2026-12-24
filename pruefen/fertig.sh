#!/bin/bash
# fertig.sh <Ordner> <Pages-Name> <Commit-Text>: prüft Syntax, committet mit Julius-Kennung, pusht, wartet auf Live-Stand
set -euo pipefail
cd "/Volumes/ORICO/Claude/Apps/$1"
for f in *.js; do node --check "$f"; done
for f in hilfe.js push.js kalender.js pdf.js sprache.js; do [ -f "$f" ] && cp "/Volumes/ORICO/Claude/Apps/_gemeinsam/$f" "$f"; done
git fetch -q; [ "$(git rev-list --count HEAD..origin/main)" = 0 ] || { echo "STOPP: online gibt es neuere Stände"; exit 1; }
if grep -rniE "gmail|service_role|BEGIN [A-Z ]*PRIVATE" $(git diff --name-only; git ls-files -o --exclude-standard) 2>/dev/null | grep -v "wildnervisuals@" ; then echo "STOPP: Geheimnis oder Mail im Änderungsstand"; exit 1; fi
git add -A
git -c user.name="Julius Wildner" -c user.email="juliuswildner@MacBook-Air-von-Julius-10.local" commit -q -m "$3" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin main
# Jarvis-Kopie: Abweichung am Ende als Fehler melden (Fable-Check 2.11)
kopie() { (cd /Volumes/ORICO/Claude/Apps/Jarvis && out=$(python3 tools/apps-holen.py --pruefen) && echo "$out" | grep -q "Alle Kopien passen") || { echo "STOPP: Jarvis-Kopie weicht ab, in Apps/Jarvis tools/apps-holen.py laufen lassen und pushen"; exit 1; }; }
ref=sw.js; [ -f sw.js ] || ref=index.html
for i in $(seq 1 30); do
  if curl -fsS "https://wildner-visuals.github.io/$2/$ref?x=$RANDOM" 2>/dev/null | cmp -s - "$ref"; then echo "LIVE $1 $(git log -1 --format='%h %an <%ae>') $(grep -oE "'[a-z-]+-?v[0-9]+'" $ref | head -1)"; kopie; exit 0; fi; sleep 8
done
echo "NICHT BESTÄTIGT: $1 gepusht, Live-Stand noch alt"
kopie
