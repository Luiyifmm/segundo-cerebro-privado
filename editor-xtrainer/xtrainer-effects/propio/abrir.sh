#!/bin/zsh
# Abre XTrainer Effects. Usa «XTrainer Effects.app» (nombre e icono propios; editor-propio/propio/app_mac.sh) si existe.
B=~/Applications/"XTrainer Effects.app"/Contents/MacOS/"XTrainer Effects"
[[ -x "$B" ]] || B=${0:A:h}/../target/release/effectcraft
nohup "$B" "$@" > /tmp/x-effects.log 2>&1 &
