#!/bin/zsh
# lote.sh — analiza todos los vídeos de ../videos (reanudable). Fase 1: cortes (3 a la vez). Fase 2: resto (2 a la vez).
H="${0:A:h}"; B="${H:h}"; PY="$HOME/Videos-Remotion/herramientas/entornos/ecc-taste/bin/python"; mkdir -p "$B/analisis/registros"
export H B PY
print -l "$B"/videos/*/*.mp4 | tr '\n' '\0' | xargs -0 -P 3 -I{} zsh -c 'v="$1"; id="${v:t:r}"; o="$B/analisis/$id"; mkdir -p "$o"; [[ -s "$o/cortes.json" || "$id" == "$SALTAR" ]] || "$PY" "$H/cortes.py" "$v" "$o/cortes.json" > "$B/analisis/registros/$id.cortes.log" 2>&1' _ {}
echo "FASE 1 hecha"
print -l "$B"/videos/*/*.mp4 | tr '\n' '\0' | xargs -0 -P 2 -I{} zsh -c 'v="$1"; id="${v:t:r}"; "$H/analizar.sh" "$v" > "$B/analisis/registros/$id.log" 2>&1 && echo "ok $id" || echo "FALLO $id"' _ {}
echo "LOTE terminado: $(ls "$B"/analisis/*/sonido.json | wc -l) con sonido"
