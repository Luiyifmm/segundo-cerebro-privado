#!/bin/zsh
# Abre el editor propio con canal de control (token fuera del código). Uso: propio/abrir.sh [proyecto.fcproj]
# Usa la app «XTrainer Editor.app» (nombre e icono propios; propio/app_mac.sh) si existe.
export FILMCRAFT_CONTROL_TOKEN="$(cat ~/.config/editor-propio/token)"
B=~/Applications/"XTrainer Editor.app"/Contents/MacOS/"XTrainer Editor"
[[ -x "$B" ]] || B=${0:A:h}/../target/release/filmcraft
nohup "$B" --control 9886 "$@" > /tmp/editor-propio.log 2>&1 &
