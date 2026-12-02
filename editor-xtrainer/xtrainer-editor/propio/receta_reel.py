#!/usr/bin/env python3
"""Receta «un clic» v0 (prototipo; pasará a comando Rust `propio.reel`).
Uso: receta_reel.py <bruto> <verificada.json> <salida.jsonl> [--pausa 0.35] [--margen 0.12]
Genera un JSONL para `filmcraft-cli run`: proyecto → importar → secuencia → transcripción
verificada (solo palabras fiables) → quitar pausas → subtítulos → guardar."""
import json, sys, argparse, os
TICKS = 254_016_000_000  # ticks por segundo
a = argparse.ArgumentParser()
a.add_argument("bruto"); a.add_argument("verificada"); a.add_argument("salida")
a.add_argument("--pausa", type=float, default=0.35); a.add_argument("--margen", type=float, default=0.12)
a.add_argument("--max-car", type=int, default=18)
o = a.parse_args()
pal = json.load(open(o.verificada))
# Palabras de duración imposible (mal alineadas: tapan silencios y evitan que se corten):
# se recortan a una duración plausible pegada a su FINAL, que es donde el alineado suele acertar.
recortadas = 0
for p in pal:
    if p.get("inicio") is None or p.get("fin") is None:
        continue
    plaus = min(1.0, max(0.25, 0.09 * len(p["texto"])))
    if p["fin"] - p["inicio"] > plaus * 2:
        p["inicio"] = p["fin"] - plaus
        recortadas += 1
words = [{"text": p["texto"], "start": round(p["inicio"] * TICKS), "end": round(p["fin"] * TICKS),
          "confidence": round(min(1.0, max(0.0, p.get("score", 1.0))) * (1 if p.get("fiable") else 0.5), 3)}
         for p in pal if p.get("inicio") is not None and p.get("fin") is not None]
# Todas las palabras con tiempo cuentan como voz para el corte (las «voz baja» también son habla);
# las no fiables llevan la confianza a la mitad.
bruto = os.path.abspath(o.bruto)
proy = os.path.splitext(os.path.abspath(o.salida))[0] + ".fcproj"
ini_voz = max(0.0, min(w["start"] for w in words) / TICKS - o.margen)
fin_voz = max(w["end"] for w in words) / TICKS + o.margen
L = [
  ("file.newProject", {"name": os.path.basename(bruto)}),
  ("file.import", {"paths": [bruto]}),
  ("file.newSequenceFromClip", {"items": [1]}),
  ("transcript.set", {"item": 1, "transcript": {"language": "es", "source": "imported", "words": words}}),
  # cola y cabeza fuera (removePauses solo corta ENTRE palabras); cola primero para no mover tiempos
  ("markers.markIn", {"seconds": fin_voz, "target": "program"}),
  ("markers.markOut", {"seconds": 1e6, "target": "program"}),
  ("sequence.extract", {}),
  ("markers.markIn", {"seconds": 0, "target": "program"}),
  ("markers.markOut", {"seconds": ini_voz, "target": "program"}),
  ("sequence.extract", {}),
  ("markers.clearInOut", {"target": "program"}),
  ("transcript.removePauses", {"minSeconds": o.pausa, "keepSeconds": o.margen}),
  ("captions.newTrack", {"format": "Subtitle", "name": "Subtítulos"}),
  ("file.save", {"path": proy}),
]
with open(o.salida, "w") as f:
    for i, p in L: f.write(json.dumps({"id": i, "params": p}, ensure_ascii=False) + "\n")
print(f"{recortadas} palabras de duración imposible recortadas")
print(f"{len(words)} palabras con tiempo de {len(pal)} → {o.salida} (proyecto: {proy})")
