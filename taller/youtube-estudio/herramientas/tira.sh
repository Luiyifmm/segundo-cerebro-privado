#!/bin/zsh
# tira.sh <video> <segundo> <salida.jpg> [fotogramas=30] [salto=2]  — fotogramas seguidos para leer una animación
v="$1"; t="$2"; o="$3"; n="${4:-30}"; s="${5:-2}"; cols=5; filas=$(( (n+cols-1)/cols ))
"$HOME/.local/bin/ffmpeg" -v error -y -ss "$t" -i "$v" -vf "select='not(mod(n\,$s))',scale=384:216,drawtext=fontfile=/System/Library/Fonts/Menlo.ttc:text='%{n}':x=4:y=4:fontsize=16:fontcolor=yellow:box=1:boxcolor=black,tile=${cols}x${filas}:padding=3:color=red" -frames:v 1 -fps_mode vfr -q:v 3 "$o"
