"""Piloto «11:47»: vídeo + sonidos reales (skill real-sfx) + máster -14 LUFS + hoja.  Uso: python3 src/sala/render.py"""
import json, subprocess
from pathlib import Path
M = Path(__file__).resolve().parents[2]; O = M / "out/sala"; SK = Path.home() / ".claude/skills/real-sfx"
d = json.loads((M / "src/sala/linea.json").read_text()); L = {l["id"]: l for l in d["lineas"]}
def ev(i, tipo, g=.6, mas=0.0, desde="inicio"): return {"t": round(max(0, L[i][desde] + mas - .1), 3), "type": tipo, "g": g}
e = [ev("l02","pop",.7,.3), ev("l03","tick",.7,1.0), ev("l04","hit",.7), ev("l05","whoosh",.5), ev("l07","pop",.6),
     ev("l08","key",.5,1.0), ev("l08","key",.5,1.6), ev("l08","key",.5,2.2), ev("l08","key",.5,2.8), ev("l09","key",.5,.5),
     ev("l10","whoosh",.5), ev("l11","pop",.6), ev("l13","tick",.6,.4), ev("l13","tick",.6,.8), ev("l13","tick",.6,1.2),
     ev("l14","hit",.6), ev("l15","pop",.6), ev("l16","click",.8,.25), ev("l17","whoosh",.5,1.2), ev("l17","success",.5,.15,"fin"),
     ev("l18","pop",.7,1.5), ev("l19","whoosh",.4), ev("l20","pop",.7), ev("l21","hit",.9), ev("l22","whoosh",.5)]
run = lambda a, cwd=M: subprocess.run([str(x) for x in a], cwd=cwd, check=True)
O.mkdir(parents=True, exist_ok=True)
run(["npx","remotion","render","src/sala/index.ts","Sala1147",O/"bruto.mp4","--public-dir=public/sala","--codec=h264","--crf=18","--pixel-format=yuv420p","--color-space=bt709","--log=error"])
(O/"eventos.json").write_text(json.dumps(sorted(e, key=lambda x: x["t"]), indent=1))
run(["python3","scripts/from_cues.py",O/"eventos.json","--video",O/"bruto.mp4","--out",O/"cues.json","--ui","library"], SK)
run(["python3","scripts/mix.py",O/"cues.json","--out",O/"con-sfx.mp4","--voice-safe"], SK)
final = O/"sala-1147-piloto.mp4"
run(["ffmpeg","-v","error","-y","-i",O/"con-sfx.mp4","-map","0:v","-map","0:a","-c:v","copy","-af","loudnorm=I=-14:TP=-1.5:LRA=11","-ar","48000","-c:a","aac","-b:a","256k","-movflags","+faststart",final])
run(["python3","src/sala/hoja.py",final])
print(final)
