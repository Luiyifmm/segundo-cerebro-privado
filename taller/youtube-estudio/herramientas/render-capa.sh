#!/bin/zsh
# render-capa.sh <plan.json> <carpeta-salida>  — capa transparente como secuencia PNG (Premiere no lee bien el ProRes 4444).
# En Premiere: importar el primer PNG como "secuencia de imágenes", fijar los fps del plan y ponerla en una pista nueva.
set -e
export PATH="$HOME/.local/node/bin:$HOME/.local/bin:$PATH"
plan="${1:A}"; out="${2:A}"
[[ -f "$plan" ]] || { echo "uso: render-capa.sh <plan.json> <carpeta-salida>"; exit 2; }
[[ -e "$out" && -n "$(ls -A "$out" 2>/dev/null)" ]] && { echo "ERROR: $out ya tiene archivos; usa otra carpeta"; exit 2; }
cd "$HOME/Videos-Remotion/motion"
npx remotion render src/youtube/index.tsx YT-Capa "$out" --props="$plan" --sequence --image-format=png --log=error
echo "LISTO: $(ls "$out" | wc -l | tr -d ' ') fotogramas en $out"
