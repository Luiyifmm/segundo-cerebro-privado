#!/bin/zsh
# bajar.sh <carpeta-destino> <id> [<id>…]  — vídeo ≤1080p + audio original + subtítulos + miniatura + info
export PATH="$HOME/.local/node/bin:$HOME/.local/bin:$PATH"
dest="$1"; shift
for id in "$@"; do
  yt-dlp --no-progress --no-overwrites --js-runtimes node \
    -f "bv*[height<=1080][vcodec^=avc1]+ba[ext=m4a]/bv*[height<=1080]+ba/b[height<=1080]" \
    -S "lang,res:1080,vcodec:h264" --merge-output-format mp4 \
    --write-info-json --write-thumbnail --convert-thumbnails jpg \
    --write-auto-subs --write-subs --sub-langs ".*-orig" --convert-subs srt \
    -o "$dest/%(id)s.%(ext)s" -- "$id" || echo "FALLO $id"
done
