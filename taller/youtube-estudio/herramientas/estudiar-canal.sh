#!/bin/zsh
# estudiar-canal.sh <url del canal> <alias> [cuántos=8] [--solo-lista]
# Baja los vídeos más vistos (sin los de más de 90 min), los analiza y rehace analisis/RESUMEN.md. Reanudable.
export PATH="$HOME/.local/node/bin:$HOME/.local/bin:$PATH"
H="${0:A:h}"; B="${H:h}"
url="${1%/}"; alias="$2"; n="${3:-8}"
[[ -n "$url" && -n "$alias" ]] || { echo "uso: estudiar-canal.sh <url> <alias> [n] [--solo-lista]"; exit 2; }
[[ "$alias" == [A-Za-z0-9_-]## ]] 2>/dev/null; setopt extendedglob; [[ "$alias" == [A-Za-z0-9_-]## ]] || { echo "alias: solo letras, números, - y _"; exit 2; }
lista=$(yt-dlp --flat-playlist -J "$url/videos" | /usr/bin/python3 -I -c '
import json,sys,re
e=json.load(sys.stdin).get("entries",[])
e=[v for v in e if re.fullmatch(r"[A-Za-z0-9_-]{11}",v.get("id","")) and (v.get("duration") or 0)<=5400]
for v in sorted(e,key=lambda v:-(v.get("view_count") or 0))[:int(sys.argv[1])]:
    print(v["id"], v.get("view_count"), round((v.get("duration") or 0)/60,1), (v.get("title") or "")[:80])
' "$n") || exit 1
echo "$lista"
[[ "$4" == "--solo-lista" ]] && exit 0
mkdir -p "$B/videos/$alias" "$B/analisis/registros"
ids=(${(f)"$(echo "$lista" | cut -d' ' -f1)"})
"$H/bajar.sh" "$B/videos/$alias" $ids > "$B/videos/$alias.log" 2>&1
grep FALLO "$B/videos/$alias.log"
for v in "$B/videos/$alias"/*.mp4; do caffeinate -i "$H/analizar.sh" "$v" > "$B/analisis/registros/${v:t:r}.log" 2>&1 && echo "ok ${v:t:r}" || echo "FALLO ${v:t:r}"; done
"$HOME/Videos-Remotion/herramientas/entornos/ecc-taste/bin/python" "$H/resumen.py" > /dev/null && echo "Resumen: $B/analisis/RESUMEN.md"
