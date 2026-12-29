#!/bin/bash
# Kopiert feinschliff.js in alle Apps, die es schon einbinden. Danach je App die Version in sw.js erhöhen, prüfen, pushen, Jarvis: tools/apps-holen.py
cd "$(dirname "$0")/.." || exit 1
for f in */feinschliff.js Finanzrechner/app/feinschliff.js ../Arbeitsbuch/feinschliff.js; do [ "$f" = _gemeinsam/feinschliff.js ] || [ ! -f "$f" ] || cp _gemeinsam/feinschliff.js "$f"; done
