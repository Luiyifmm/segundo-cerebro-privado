# Logo de XTrainer Editor

X morada con glow sobre una baldosa casi negra (degradado radial morado al centro).
- Morado de la app: `#7b2fdf` (el mismo papel que el azul `#2f6bdf` en Premiere). Glow `#9b5cff`; núcleo `#e2ccff` → `#a66bff` → `#7b2fdf`.
- Fuente: `logo.swift` (CoreGraphics, sin dependencias). Regenerar:
  `SDKROOT=…/MacOSX26.5.sdk swiftc -sdk …/MacOSX26.5.sdk -O logo.swift -o logo && ./logo salida.png 1024 1` (1 = rejilla de macOS, 824/1024 con margen transparente).
- Sustituye a `../filmcraft-1024.png`, `../filmcraft-macos-512.png` y `../filmcraft.icns` (los nombres de archivo se mantienen para no tocar el código de compilación).
- Marca: `marca.swift` → `marca-clara.png` (tinta blanca, temas oscuros) y `marca-oscura.png`. Los iconos hicolor (Linux) también son la X.
