"""Voz de PRUEBA con las voces del Mac (solo para marcar tiempos; no es la voz final).
Genera public/sala/voz.wav y src/sala/linea.json (inicio y fin medidos de cada línea)."""
import json, subprocess, tempfile, wave, array
from pathlib import Path
AQUI = Path(__file__).resolve().parent; PUB = AQUI.parents[1] / "public/sala"; SR = 48000
VOCES = {  # voz, palabras/min, tono (1 = natural)
 "narrador": ("Reed (Español (México))", 188, 0.96), "ansiedad": ("Flo (Español (México))", 225, 1.18),
 "ego": ("Rocko (Español (México))", 170, 0.90), "memoria": ("Grandma (Español (México))", 175, 1.0),
 "curiosidad": ("Paulina", 178, 1.06)}
PAUSA = {"l03": .55, "l09": .45, "l12": .9, "l14": .55, "l15": .7, "l16": .45, "l19": .6, "l20": .1, "l21": .35, "l22": .1}
tmp = Path(tempfile.mkdtemp())
def toma(quien, texto, nombre):
    voz, vel, tono = VOCES[quien]; a = tmp / f"{nombre}.aiff"; w = tmp / f"{nombre}.wav"
    subprocess.run(["say", "-v", voz, "-r", str(vel), "-o", a, texto], check=True)
    rec = "silenceremove=start_periods=1:start_threshold=-45dB"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a, "-af",
      f"aresample={SR},asetrate={int(SR*tono)},aresample={SR},atempo={1/tono:.4f},{rec},areverse,{rec},areverse,loudnorm=I=-17:TP=-2,aresample={SR}",
      "-ac", "1", "-c:a", "pcm_s16le", w], check=True)
    with wave.open(str(w)) as f: return array.array("h", f.readframes(f.getnframes()))
g = json.loads((AQUI / "guion.json").read_text())
pista = array.array("h", [0] * int(.35 * SR)); linea = []
for l in g["lineas"]:
    if l["quien"] == "todos":
        partes = [toma(q, l["texto"], f'{l["id"]}_{q}') for q in ("narrador", "ego", "curiosidad")]
        n = max(map(len, partes)); s = array.array("h", [0] * n)
        for p in partes:
            for i, v in enumerate(p): s[i] = max(-32768, min(32767, s[i] + int(v * .55)))
    else: s = toma(l["quien"], l["texto"], l["id"])
    ini = len(pista) / SR; pista.extend(s); fin = len(pista) / SR
    linea.append({**l, "inicio": round(ini, 3), "fin": round(fin, 3)})
    pista.extend([0] * int(PAUSA.get(l["id"], .22) * SR))
pista.extend([0] * int(1.6 * SR))
with wave.open(str(PUB / "voz.wav"), "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(pista.tobytes())
(AQUI / "linea.json").write_text(json.dumps({"duracion": round(len(pista) / SR, 3), "lineas": linea}, ensure_ascii=False, indent=1))
print(f"duración {len(pista)/SR:.1f} s")
