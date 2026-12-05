import json, subprocess, sys
from pathlib import Path
M = Path(__file__).resolve().parents[2]; d = json.loads((M / "src/sala/linea.json").read_text())
m = [int((l["inicio"] + (l["fin"] - l["inicio"]) * .85) * 30) for l in d["lineas"]]; m[-1] += 30
sel = "+".join(f"eq(n\\,{n})" for n in m)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[1], "-vf", f"select='{sel}',scale=300:533,tile=6x4:padding=6:color=0x777777", "-frames:v", "1", "-vsync", "vfr", str(M / "out/sala/hoja.png")], check=True)
