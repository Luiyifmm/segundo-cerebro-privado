# XTrainer Effects (fork de EffectCraft) · leer esto y nada más al empezar

Programa de motion graphics propio de Luis (tipo After Effects), conectado a **XTrainer Editor** (`~/Videos-Remotion/editor-propio`).
Base: EffectCraft (github.com/storytold/effectcraft, Rust, MIT/Apache). Rama de trabajo: `propio`. `upstream` = EffectCraft (solo para traer mejoras; nunca push).
Reglas de upstream en `AGENTS.md` (sala limpia: los `.aep` de Luis se abren como datos; no copiar código ni recursos de otros productos; nada de operar AE y escribir código en la misma tarea).

## Compilar y probar
- `source ~/.cargo/env; export SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk; cargo build --release -p effectcraft-cli` (12 min la primera vez, 4-5 min incremental).
- `python3 propio/medir_aep.py informe <carpeta .aep> <salida.json>`: qué perdería cada MOGRT al importarlo (no importa nada).
- `python3 propio/medir_aep.py render <x.aep> <carpeta> --thumb thumb.mp4`: fotogramas + hoja junto a la miniatura de AE.
- `python3 propio/mogrt_a_mov.py "Texto Rebote Dinámico" --texto "Hola"`: **MOGRT → .mov con transparencia** (ProRes 4444) con los textos cambiados, para el editor.

## Fases (aprobadas por Luis el 01-12-2026)
- [x] **0 · Prueba medida** con los 71 `.aep` de los MOGRT favoritos (`editor-propio-pruebas/xfx/informe-69*.json`):
  - tal cual: 305 pérdidas, 10 limpios;
  - + opciones de menú en español (Glow, Ramp, Exposure, Turbulent…): 104 pérdidas, 23 limpios;
  - + selector de expresión importado y nombres de parámetro en español en expresiones (`Deslizador`…): **93 pérdidas, 27 limpios**.
  - Controles: «Texto Rebote Dinámico», «Texto Cinemático» y «Texto Elegante» se ven como en AE (rebote por palabra o letra, subrayado con trazado recortado, desenfoque de movimiento). «Texto Escrito»: animación bien; falta el «bloque» de luz (comparar con un render real de AE, no con la miniatura).
- [x] **1 · Render con alfa al editor**: `propio/mogrt_a_mov.py`; comprobado en XTrainer Editor sobre un mate de color (transparencia y sombras bien).
- [ ] **2 · Plantillas vivas en el editor**: el editor llama a `effectcraft-cli render --template` como proceso externo (o crates) y cambia textos/colores desde Gráficos esenciales.
- [ ] **3 · Scripts y plugins de AE de Luis rehechos como funciones propias** (comportamiento, nunca código): rebote/elástico (BOUNCr, Smart Bounce), copiar ease (EaseCopy), Motion Tools, trim-pack, textevo, parallax, rayo tipo Saber.

## Lo que falta en el importador (por frecuencia, de 71)
Vibrance 12 y Posterize Time 5 (se importan sin dibujar), «Más opciones» del texto 11, estrechamiento de trazo 6, fuentes que no están instaladas (Sequel Sans Black Disp, Alex Brush, Balboa ExtraCondensed, Inter 18pt Bold/SemiBold/ExtraBold: solo está la Medium), selectores de ondulación.

## Traspaso (≤ 10 líneas por sesión)
- 02-12: fork creado y compilado; 3 arreglos propios en el importador/expresiones (español) con tests; medidor y `mogrt_a_mov.py`. Siguiente: fase 2 (plantillas vivas) o tapar Vibrance/Posterize/«Más opciones». Sin probar: la app con interfaz.
