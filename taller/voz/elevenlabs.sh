#!/bin/bash
# Voz con ElevenLabs (API, modelo eleven_v4). Clave: ELEVENLABS_API_KEY del entorno o del .env de la carpeta
# donde se ejecuta (lo crea `npx -y @elevenlabs/cli@latest onboard init`). Nunca se imprime.
# Uso: elevenlabs.sh voces                          → lista voces (nombre · id · idioma/acento)
#      elevenlabs.sh tts <voice_id> <texto.txt> <salida-sin-extensión> [estabilidad=0.5]
#      → <salida>.mp3 (original) + <salida>.wav (48 kHz mono, para WhisperX y Remotion)
set -euo pipefail
K="${ELEVENLABS_API_KEY:-}"
if [ -z "$K" ] && [ -f .env ]; then
  K="$(grep -E '^ELEVENLABS_API_KEY=' .env | head -1 | cut -d= -f2- | tr -d " \r\n\"'")"
fi
[ -n "$K" ] || { echo "Falta ELEVENLABS_API_KEY: ejecuta aquí npx -y @elevenlabs/cli@latest onboard init"; exit 1; }
api() { printf 'xi-api-key: %s\n' "$K" | curl -sS --fail-with-body -H @- "$@"; }
case "${1:-}" in
  voces)
    api "https://api.elevenlabs.io/v1/voices" | python3 -c '
import json,sys
for v in json.load(sys.stdin).get("voices",[]):
    l=v.get("labels") or {}
    print(" · ".join([v["name"], v["voice_id"], l.get("accent",""), l.get("gender",""), l.get("description",""), v.get("category","")]))'
    ;;
  tts)
    VID="$2"; TXT="$3"; OUT="$4"; EST="${5:-0.5}"
    BODY="$(python3 -c 'import json,sys; print(json.dumps({"text":open(sys.argv[1]).read().strip(),"model_id":"eleven_v4","language_code":"es","voice_settings":{"stability":float(sys.argv[2]),"similarity_boost":0.75}}))' "$TXT" "$EST")"
    api -X POST "https://api.elevenlabs.io/v1/text-to-speech/$VID?output_format=mp3_44100_128" \
      -H "Content-Type: application/json" -d "$BODY" -o "$OUT.mp3"
    ffmpeg -nostdin -loglevel error -y -i "$OUT.mp3" -ar 48000 -ac 1 "$OUT.wav"
    echo "ok → $OUT.wav ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT.wav") s)"
    ;;
  *) sed -n 4,6p "$0";;
esac
