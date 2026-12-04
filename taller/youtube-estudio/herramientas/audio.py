#!/usr/bin/env python
"""audio.py <video> <voz.wav> <fondo.wav> <cortes.json> <salida sonido.json>
voz/fondo = pistas separadas con Demucs (fondo = música + efectos).
Mide sonoridad, pausas de la voz, presencia y nivel de música, silencios de música y efectos.
Los efectos se detectan por medida (subidas bruscas en la pista sin voz): la etiqueta de tipo es una estimación.
Entorno: herramientas/earshot/.venv (numpy + librosa).
"""
import sys, os, json, re, subprocess
import numpy as np, librosa

video, vozf, fondof, cortesf, salida = sys.argv[1:6]
FF = os.path.expanduser("~/.local/bin/ffmpeg")
SR, HOP = 22050, 512
dt = HOP/SR

r = subprocess.run([FF, "-hide_banner", "-nostats", "-i", video, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
res = r[r.rfind("Summary:"):]
def num(p):
    m = re.search(p, res); return float(m.group(1)) if m else None
loud = {"lufs": num(r"I:\s+(-?[\d.]+) LUFS"), "lra": num(r"LRA:\s+(-?[\d.]+) LU"), "pico_dbtp": num(r"Peak:\s+(-?[\d.]+) dBFS")}

voz, _ = librosa.load(vozf, sr=SR, mono=True)
fon, _ = librosa.load(fondof, sr=SR, mono=True)
n = min(len(voz), len(fon)); voz, fon = voz[:n], fon[:n]
def db(x):
    return 20*np.log10(librosa.feature.rms(y=x, frame_length=1024, hop_length=HOP)[0] + 1e-7)
V, F = db(voz), db(fon)
dur = n/SR

nivel_voz = float(np.percentile(V, 75))
habla = V > nivel_voz - 24
def tramos(mask, minimo):
    out = []; i = 0
    while i < len(mask):
        if mask[i]:
            j = i
            while j < len(mask) and mask[j]: j += 1
            if (j - i)*dt >= minimo: out.append((round(i*dt, 2), round((j - i)*dt, 2)))
            i = j
        else:
            i += 1
    return out
pausas = tramos(~habla, 0.18)

# música: segundo a segundo, nivel del fondo y si es continuo/tonal
S = np.abs(librosa.stft(fon, n_fft=2048, hop_length=HOP))
plan = librosa.feature.spectral_flatness(S=S)[0]
cent = librosa.feature.spectral_centroid(S=S, sr=SR)[0]
porseg = []
fps_a = int(round(1/dt))
for s in range(int(dur)):
    a, b = int(s/dt), int((s+1)/dt)
    f = F[a:b]; v = V[a:b]
    porseg.append({"fondo": round(float(np.percentile(f, 40)), 1), "voz": round(float(np.percentile(v, 75)), 1),
                   "plan": round(float(np.median(plan[a:b])), 4)})
fondo_s = np.array([p["fondo"] for p in porseg])
hay = fondo_s > -58
# suaviza: música = al menos 4 s seguidos de fondo sostenido
mus = np.zeros(len(hay), bool)
i = 0
while i < len(hay):
    if hay[i]:
        j = i
        while j < len(hay) and (hay[j] or (j+1 < len(hay) and hay[j+1])): j += 1
        if j - i >= 4: mus[i:j] = True
        i = j + 1
    else:
        i += 1
vm = [p["voz"] - p["fondo"] for p, m in zip(porseg, mus) if m and p["voz"] > nivel_voz - 12]
tramos_mus = []
i = 0
while i < len(mus):
    j = i
    while j < len(mus) and mus[j] == mus[i]: j += 1
    tramos_mus.append({"ini": i, "fin": j, "musica": bool(mus[i]),
                       "nivel": round(float(np.median(fondo_s[i:j])), 1)})
    i = j

secciones = []
for t in tramos_mus:
    if t["musica"] and t["fin"] - t["ini"] >= 20:
        seg = fon[t["ini"]*SR:min(t["fin"], t["ini"]+90)*SR]
        tempo = librosa.beat.beat_track(y=seg, sr=SR)[0]
        secciones.append({"ini": t["ini"], "fin": t["fin"], "bpm": round(float(np.atleast_1d(tempo)[0])), "nivel": t["nivel"]})

# efectos: subidas bruscas del fondo sobre su propia mediana local
med = np.array([np.median(F[max(0, i-fps_a):i+fps_a]) for i in range(0, len(F), 4)])
med = np.repeat(med, 4)[:len(F)]
sube = F - med
sfx = []
i = 0
while i < len(F):
    if sube[i] > 9 and F[i] > -48:
        a = i
        while a > 0 and sube[a-1] > 3: a -= 1
        b = i
        while b < len(F)-1 and sube[b+1] > 3 and (b-a)*dt < 3: b += 1
        pk = a + int(np.argmax(F[a:b+1]))
        largo = (b - a + 1)*dt; ataque = (pk - a)*dt
        c = float(np.median(cent[a:b+1])); p = float(np.median(plan[a:b+1]))
        if c < 350: tipo = "golpe_grave"
        elif largo < 0.14: tipo = "click_o_pop"
        elif ataque > 0.18 and p > 0.008: tipo = "whoosh_o_subida"
        elif p < 0.002 and largo > 0.25: tipo = "tono_ding"
        elif largo < 0.35: tipo = "pop_corto"
        else: tipo = "textura_ruido"
        sfx.append({"t": round(a*dt, 2), "pico": round(pk*dt, 2), "dur": round(largo, 2), "tipo": tipo,
                    "db": round(float(F[pk]), 1), "centro_hz": round(c)})
        i = b + int(0.12/dt)
    else:
        i += 1

cortes = json.load(open(cortesf))["eventos"]
fuertes = np.array([e["t"] for e in cortes if e["tipo"] != "salto_o_elemento" or e["area"] > 0.12])
todos = np.array([e["t"] for e in cortes])
def cerca(ts, t, tol):
    return bool(len(ts)) and bool(np.abs(ts - t).min() <= tol)
for s in sfx:
    s["con_corte"] = cerca(fuertes, s["t"], 0.25) or cerca(fuertes, s["pico"], 0.2)
    s["con_cambio_visual"] = cerca(todos, s["t"], 0.2) or cerca(todos, s["pico"], 0.2)
pico_t = np.array([s["pico"] for s in sfx])
cortes_con_sfx = float(np.mean([cerca(pico_t, t, 0.3) for t in fuertes])) if len(fuertes) else 0

json.dump({"duracion": dur, **loud, "nivel_voz_db": round(nivel_voz, 1),
           "pausas": pausas, "musica_pct": round(float(mus.mean())*100, 1),
           "voz_sobre_musica_db": round(float(np.median(vm)), 1) if vm else None,
           "tramos_musica": tramos_mus, "secciones_musica": secciones, "sfx": sfx,
           "cortes_fuertes_con_sfx_pct": round(cortes_con_sfx*100, 1), "por_segundo": porseg},
          open(salida, "w"))
print(os.path.basename(video), loud, "musica %.0f%%" % (mus.mean()*100), "sfx", len(sfx), "pausas", len(pausas))
