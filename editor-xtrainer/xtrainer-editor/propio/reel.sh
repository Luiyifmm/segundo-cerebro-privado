#!/bin/zsh
# «Un clic» v1 (prototipo): bruto → proyecto editable con corte, subtítulos con clave, estilo y colocación.
# Uso: propio/reel.sh <bruto> [estilo.json] [--exportar]
# Necesita la transcripción verificada (voz/transcribir.sh); si no existe, la crea.
set -e
AQUI=${0:A:h}; B=$AQUI/../target/release/filmcraft-cli
BRUTO=${1:A}; ESTILO=${2:-$AQUI/estilos/amin-v12.json}; [[ "$2" == --exportar ]] && ESTILO=$AQUI/estilos/amin-v12.json
BASE=${BRUTO:r}; NOMBRE=${BRUTO:t:r}
VER=$HOME/Videos-Remotion/voz/salida-whisperx/$NOMBRE.verificada.json
[[ -f $VER ]] || $HOME/Videos-Remotion/voz/transcribir.sh $BRUTO
echo "1/5 corte";      python3 $AQUI/receta_reel.py $BRUTO $VER $BASE.receta.jsonl && $B --compact run $BASE.receta.jsonl >/dev/null
P=$BASE.receta.fcproj
echo "2/5 subtítulos"; python3 $AQUI/subtitular.py $P $BASE.subs.jsonl && $B --project $P --save --compact run $BASE.subs.jsonl >/dev/null
echo "3/5 estilo";     python3 -c "import json,sys;e=json.load(open('$ESTILO'));e.pop('_origen',None);e['track']='C1';print(json.dumps({'id':'captions.setStyle','params':e},ensure_ascii=False))" > $BASE.estilo.jsonl && $B --project $P --save --compact run $BASE.estilo.jsonl >/dev/null
echo "4/5 colocación"; python3 $AQUI/colocar_subs.py $P $BASE.colocar.jsonl | tail -1 && $B --project $P --save --compact run $BASE.colocar.jsonl >/dev/null
if [[ " $* " == *" --exportar "* ]]; then
  echo "5/5 exportar";  $B --project $P export $BASE.reel.mp4 --preset "Social Vertical 1080×1920" --gpu-rendering auto --settings '{"burnCaptions":true,"hardwareEncoding":"auto"}' | tail -3
else echo "5/5 (sin exportar; añade --exportar)"; fi
echo "Proyecto: $P"
