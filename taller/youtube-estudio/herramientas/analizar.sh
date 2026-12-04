#!/bin/zsh
# analizar.sh <video.mp4> [<carpeta-salida>]  — análisis completo de un vídeo de referencia (16:9).
# Salida: cortes.json · ocr.jsonl · planos.json · sonido.json · hojas/  (reanudable: no repite lo ya hecho)
set -e
H="${0:A:h}"; R="$HOME/Videos-Remotion/herramientas"; FF="$HOME/.local/bin/ffmpeg"
v="${1:A}"; id="${v:t:r}"; out="${2:-$H/../analisis/$id}"; mkdir -p "$out/hojas"
tmp=$(mktemp -d "${TMPDIR:-/tmp}/yt-$id.XXXXXX"); trap 'rm -rf "$tmp"' EXIT
[[ -x "$H/ocr" ]] || swiftc -O -sdk /Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk "$H/ocr.swift" -o "$H/ocr"
[[ -s "$out/cortes.json" ]] || "$R/entornos/ecc-taste/bin/python" "$H/cortes.py" "$v" "$out/cortes.json"
if [[ ! -s "$out/planos.json" ]]; then
  mkdir "$tmp/fr"
  "$FF" -v error -hwaccel videotoolbox -i "$v" -vf "fps=2,scale=960:-2" -q:v 4 "$tmp/fr/%05d.jpg"
  "$H/ocr" "$tmp/fr" > "$out/ocr.jsonl"
  "$R/entornos/ecc-taste/bin/python" "$H/planos.py" "$tmp/fr" "$out/ocr.jsonl" "$out/planos.json" "$out/hojas"
fi
if [[ ! -s "$out/sonido.json" ]]; then
  "$FF" -v error -i "$v" -vn -ac 2 -ar 44100 "$tmp/$id.wav"
  "$R/separar-env/bin/demucs" -n htdemucs --two-stems=vocals -d mps -o "$tmp/sep" "$tmp/$id.wav" > "$tmp/demucs.log" 2>&1 || { tail -20 "$tmp/demucs.log"; exit 1; }
  "$R/earshot/.venv/bin/python" "$H/audio.py" "$v" "$tmp/sep/htdemucs/$id/vocals.wav" "$tmp/sep/htdemucs/$id/no_vocals.wav" "$out/cortes.json" "$out/sonido.json"
fi
echo "LISTO $id"
