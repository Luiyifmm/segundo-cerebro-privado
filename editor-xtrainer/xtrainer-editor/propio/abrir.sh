#!/bin/zsh
# Abre el editor propio con canal de control (token fuera del código). Uso: propio/abrir.sh [proyecto.fcproj]
export FILMCRAFT_CONTROL_TOKEN="$(cat ~/.config/editor-propio/token)"
nohup ${0:A:h}/../target/release/filmcraft --control 9886 "$@" > /tmp/editor-propio.log 2>&1 &
