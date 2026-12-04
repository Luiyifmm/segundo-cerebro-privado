#!/bin/zsh
# Borrador 720p: render de gráficos sobre base.mp4 + voz a -14 LUFS / -1 dBTP (sin música). Uso: render.sh <bundle>
set -e
set -o pipefail
export PATH="$HOME/.local/node/bin:$HOME/.local/bin:$PATH"
J=~/Videos-Remotion/clientes/amin/AMIN_1203_01/borrador
OUT=$J/../export/AMIN_1203_01_borrador-v1.mp4
cd ~/Videos-Remotion/motion
caffeinate -i npx remotion render "$1" K7-Video $J/video.mp4 --props=$J/props.json --scale=0.6666666666666666 --muted --concurrency=4 --timeout=180000 --offthreadvideo-cache-size-in-bytes=1073741824 --video-bitrate=5M --hardware-acceleration=if-possible > $J/render.log 2>&1
cd $J
PRE="highpass=f=70,acompressor=threshold=-30dB:ratio=3:attack=5:release=120:makeup=4"
M=$(ffmpeg -hide_banner -i voz-cortada.wav -af "$PRE,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
v(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i video.mp4 -i voz-cortada.wav -map 0:v -map 1:a -c:v copy -af "$PRE,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000" -c:a aac -b:a 192k -ac 2 -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | tail -14
ls -lh "$OUT"
