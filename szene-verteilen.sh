#!/bin/bash
# Kopiert szene.js in alle Apps, die es schon einbinden. Danach je App die Version in sw.js erhöhen, prüfen, pushen, Jarvis: tools/apps-holen.py
cd "$(dirname "$0")/.." || exit 1
for f in */szene.js Finanzrechner/app/szene.js ../Arbeitsbuch/szene.js; do [ "$f" = _gemeinsam/szene.js ] || cp _gemeinsam/szene.js "$f"; done
