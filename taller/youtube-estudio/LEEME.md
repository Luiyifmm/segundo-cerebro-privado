# Estudio de canales de YouTube (iniciado 2026-12-03)

Canales: @alexdilorenzoo y @GuillermoBusiness, 8 vídeos más vistos de cada uno (sin el curso de 10 h).
Fichas: bóveda `8 BIBLIOTECA DE ESTILOS/15` y `16`. Skill: `~/.claude/skills/youtube-editor`.

| Carpeta | Contenido |
|---|---|
| `videos/<canal>/` | 1080p, audio original, subtítulos automáticos, miniatura (3,5 GB; solo estudio, se pueden borrar y volver a bajar) |
| `analisis/<id>/` | medidas y hojas de contacto de cada vídeo · `analisis/RESUMEN.md` |
| `herramientas/` | `estudiar-canal.sh` · `bajar.sh` · `analizar.sh` · `lote.sh` · `cortes.py` · `planos.py` · `audio.py` · `ocr.swift` · `resumen.py` · `tira.sh` · `plan-youtube.py` · `render-capa.sh` |
| `fuentes/` | tipografías libres (OFL, de github.com/google/fonts) usadas para identificar |

Entornos ya instalados que usa: `herramientas/entornos/ecc-taste` (OpenCV), `separar-env` (Demucs), `earshot/.venv`, yt-dlp, ffmpeg. No se instaló ningún paquete.
El OCR se compila con el SDK de macOS 26.5 (el 27 no casa con el compilador instalado).

## Qué se midió y qué se miró
- Por programa, en **todos los fotogramas** de los 16 vídeos: cambios bruscos, zooms de golpe, tramos en movimiento.
- Cada medio segundo: tipo de plano, textos y caras (OCR), paleta.
- Audio completo: voz separada del resto, sonoridad, pausas, música, subidas bruscas.
- **A ojo:** hojas de contacto de parte de los vídeos y tiras de fotogramas seguidos en una decena de momentos. No se han mirado uno a uno los fotogramas de 4,4 horas.
- De oído (earshot): 4 muestras de 1 minuto.

## Límites
- «Plano» = tiempo entre cambios visuales fuertes (incluye entradas grandes de gráficos), no solo cortes de cámara.
- La pantalla partida con la cara cuenta en parte como «persona»; algún decorado se clasifica como «otro metraje».
- Efectos: el conteo incluye golpes de la música; el tipo es estimación.
- Pausas de voz: la separación deja restos; la medida sale casi a cero y no es fiable en detalle.
- Zoom lento y tempo musical: estimaciones.
- Tipografías identificadas por parecido.
