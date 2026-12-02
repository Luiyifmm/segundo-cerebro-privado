# MAPA del código (leer en vez del código)

Capas: L0 base/códecs → L1 datos → L2 edición/IA → L3 render/export → L4 motor → L5 UI/automatización → L6 apps.
Nada por debajo de L5 depende de la UI. Detalle: `docs/architecture.md` (solo la sección que toque).

| Crate | Capa | Líneas | Qué hace | Toca en fase |
|---|---|---|---|---|
| ui-egui | L5 | 110k | Interfaz: paneles, línea de tiempo, monitores, canal de control | 2, 4 |
| engine | L4 | 75k | Sesión, **registro de comandos** (`src/commands.rs`), deshacer, media pool, trabajos | 2, 3 |
| render | L3 | 27k | Evaluar secuencia, compositor CPU, efectos, transiciones, mezcla audio | 3, 4 |
| codecs | L2 | 18k | Contenedores y decodificadores, búsqueda por GOP | 1 |
| platform | L5 | 18k | VideoToolbox (decodificar/codificar por hardware). Único con `unsafe` | 1 |
| interchange | L2 | 16k | EDL, FCP XML, FCPXML, OTIO, AAF | (puente con Premiere) |
| audio-dsp | L1 | 15k | LUFS, efectos de audio, remix de música | 3 |
| project | L1 | 13k | Modelo de documento: clips, pistas, efectos, keyframes, marcadores | 2, 4 |
| export | L3 | 12k | Render → codificar → mux, presets | 1, 2 |
| media | L1 | 8k | Abrir fuentes, caché de fotogramas, imágenes fijas | 1 |
| gpu | L3 | 7k | Compositor wgpu (WGSL) | 4 |
| dng | L0 | 6k | RAW de cámara | — |
| edit | L2 | 5k | Álgebra de edición (ripple, roll, slip…) y edición por texto (`edit::transcript`) | 2 |
| text | L1 | 4k | Motor de texto: fuentes, maquetación, rasterizado | 3 (subtítulos), 4 |
| tts-text / tts | L2 | 3k+3k | Voz sintética (Kokoro) | — |
| color | L0 | 3k | Espacios de color, LUT | 3 (HDR iPhone) |
| speech | L2 | 3k | Whisper en Rust (candle) con tiempos por palabra, hablantes | 2 (comparar con WhisperX) |
| automation | L5 | 2k | Servidor MCP | 2 |
| format | L1 | 2k | Archivo .fcproj, autoguardado, migraciones | 3 (estabilidad) |
| captions | L2 | 0.8k | SRT/VTT… y quemado de subtítulos | 2, 3 |
| apps/filmcraft | L6 | 8k | App de escritorio, servidor de control TCP | 0 (marca) |
| apps/filmcraft-cli | L6 | 2.5k | CLI: exec, run (JSONL), import, export, render, probe, mcp | 1, 2 |

## Comandos (748, `docs-propio/comandos.txt`)
Por familia: graphics 83 · timeline 58 · file 57 · clip 57 · sequence 51 · project 40 · edit 39 · multicam 35 · markers 33 · script 29 · trim 24 · captions 23 · mixer 20 · export 19 · media 17 · effects 16 · transcript 14 · masks 12 · presets 8 · lumetri 8 · tts 7.
Formato de línea: `id  etiqueta  atajo  {parámetros}`. Buscar con `grep '^captions\.' docs-propio/comandos.txt`.

## Cómo añadir algo nuestro
- Un comando nuevo: `cmd!`/`query!` en `crates/engine/src/commands.rs` → sale solo en CLI, MCP, menú y canal de control.
- Una receta «un clic»: archivo JSONL de comandos (`filmcraft-cli run receta.jsonl`); si necesita lógica, comando nuevo en el motor.
- Herramientas del taller (WhisperX, cortar fondo…): proceso externo llamado desde un comando del motor, nunca enlazado.
