#!/bin/zsh
# Prepara un trabajo del motor (sin panel: el trabajador ya bajó el bruto): prep/ con transcripción verificada y hojas a 2 f/s.
# Igual que lote-1711/preparar.sh: si la voz es muy baja o la transcripción se repite en bucle, repite con large-v3 (+ ganancia).
# Uso: preparar_motor.sh <carpeta del trabajo con bruto.*>
set -e; d="${1:A}"; cd "$d"
f=$(ls bruto.* | head -1)
[[ -f prep/palabras.json ]] || ~/Videos-Remotion/sistema/preparar-clip.sh "$d/$f" --salida "$d/prep" --idioma es --sin-corte 2>&1 | grep -E "Transcripción|ERROR" || true
[[ -f prep/palabras.json ]] || { echo "ERROR: sin transcripción"; exit 1; }
read nivel fiab rep <<< $(python3 -c "
import json,collections;ws=json.load(open('prep/palabras.json'));n=max(len(ws),1)
db=sorted(w['nivel_db'] for w in ws if w.get('nivel_db') is not None);t=[w['texto'].lower().strip('.,¿?¡!') for w in ws]
c=collections.Counter(tuple(t[i:i+5]) for i in range(len(t)-4))
print(int(db[len(db)//2]) if db else 0, int(100*sum(1 for w in ws if w.get('fiable'))/n), max(c.values()) if c else 0)")
echo "nivel mediano ${nivel} dB · fiables ${fiab} % · máx. repetición ${rep}"
if [[ $nivel -lt -30 || $fiab -lt 60 || $rep -ge 4 ]]; then
  g=0; [[ $nivel -lt -30 ]] && g=$(( -24 - nivel ))
  n="${d:t}"; u="$d/${n}_bruto.${f##*.}"; cp -n "$f" "$u"
  echo "  -> transcripción dudosa: repito con large-v3 (ganancia $g dB)"
  ~/Videos-Remotion/voz/transcribir.sh "$u" --modelo large-v3 --ganancia $g > trans2.log 2>&1 || true
  v=~/Videos-Remotion/voz/salida-whisperx/${n}_bruto.verificada.json
  if [[ -f $v ]]; then cp -n prep/palabras.json prep/palabras_whisper1.json; cp "$v" prep/palabras.json; echo "  -> prep/palabras.json sustituida"; fi
fi
