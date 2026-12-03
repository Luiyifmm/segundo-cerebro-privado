# FASES del editor propio

Luis (30-11): «todo propio, invertir tiempo, avanzar todo lo posible, empezar por lo grande y complejo».
**Objetivo (Luis, 30-11): preparar el PROGRAMA para que edite bien solo. Claude no edita vídeos aquí; los brutos son solo material de prueba.**
Cada fase termina en una prueba medida. Si una prueba falla, se arregla antes de pasar a la siguiente.

## Fase 0 · Base propia — HECHA (30-11)
- [x] Fork en `~/Videos-Remotion/editor-propio`, rama `propio`; `upstream` = storytold/filmcraft
- [x] `compilar.sh` con el SDK 26.5 fijado
- [x] `CLAUDE.md`, `MAPA.md`, `FASES.md`, `docs-propio/comandos.txt`
- [x] Recompilación en la nueva ruta (OK 30-11)
- [x] Nombre y logo (01-12): **XTrainer Editor**, X morada con glow (`assets/app-icon/xtrainer/`), acento morado #7b2fdf donde Premiere usa azul. Pendiente: .ico Windows, iconos nightly, filmcraft.svg, enlaces de Ayuda (ArtCraft) en `links.rs`; binario/crates/carpeta de datos siguen «filmcraft» a propósito

## Fase 1 · Prueba real (decide si la base sirve)
Con una COPIA de un bruto de Amin ya editado en Premiere:
- abrir/probe → fps y códec detectados, HDR/HLG del iPhone bien leído
- reproducir: fps sostenidos en el M5 (`perf.stats`), RAM
- transcribir con su Whisper vs WhisperX verificado (desfase en fotogramas)
- exportar 9:16 H.264: tiempo, tamaño, que se vea igual que el bruto (sin quemado HDR)
Criterio para seguir: decodifica, reproduce ≥ 30 fps en 1080p y exporta sin errores de color.

## Fase 2 · «Un clic» (lo grande)
Un comando del motor `propio.reel` y su botón: bruto → transcripción verificada (WhisperX externo) →
cortar silencios → subtítulos animados (estilo Amin) → zoom en el gancho (cara con MediaPipe/Vision) → MP4 9:16.
Prueba: comparar con la versión de Premiere fotograma a fotograma y con el reloj (tiempo de Luis).

### Hecho en Fase 2
- [x] Subtítulos con estilo propio en el motor (`captions.setStyle`): x/y libres, línea clave `<b>…</b>` (escala+color+peso), sombra difuminada, animación fadeUp/pop. 4 tests; los antiguos siguen idénticos al píxel.
- [x] Preset `propio/estilos/amin-v12.json`
### Siguiente (por orden)
3. Comando Rust `propio.reel` que sustituya a los scripts de `propio/`
4. Primer fotograma de la animación ya visible (hoy el 1.º sale vacío)
5. **Fallo del motor:** fuentes variables (SF-Pro.ttf) no aplican el eje de peso → negrita sintética → muescas en la base de los trazos. Arreglo: leer ejes `wght` (fvar) al resolver el estilo. Mientras, usar caras estáticas.

### Hecho (continuación 30-11)
- [x] `captions.setPlacement` (line/position % por subtítulo, como ajustes WebVTT) + test
- [x] `colocar_subs.py`: bloque sobre el pecho con Vision (`sujeto`), fuera de la cara, zona segura, sin bailes (< 4 %)
- [x] `subtitular.py`: frases de 1 línea + clave automática (tema repetido, cierre de frase, ≤ 2 por frase, ≥ 1,5 s)
- [x] Palabras de duración imposible (mal alineadas) recortadas antes del corte
- [x] `propio/reel.sh`: un clic de bruto a proyecto (11,7 s con transcripción hecha)
- [x] Exportación con GPU + VideoToolbox: reel de 39 s en 16,9 s (70 fps; antes 8 fps). Por defecto en `reel.sh --exportar`

## Fase 3 · Mejorar sus puntos débiles
- IA (25 %): quitar fondo, encuadre que sigue la cara, cortes de escena, SFX de la biblioteca real
- Estabilidad (45 %): pruebas con material real, autoguardado/recuperación
- Presets: estilos de la bóveda (podcast minimal, Amin) como archivos aplicables
- Color: HDR/HLG del iPhone a SDR correcto por defecto

### Importar lo de Adobe (01-12, Luis: «transfiérelos»)
- [x] `.prfpset`: 13 archivos copiados a `editor-propio-pruebas/presets-premiere/` → 103 presets importados, 1 saltado. Informe por archivo en `*.informe.json`.
- [x] Lector: efectos GPU de Premiere 27 (`AE.Impact_Blur_FX`, `Impact_Directional_Blur_FX`, `ADBE_Noise_FX`) → efectos propios; ids ≥ 8000 y «Muestreo» ignorados; controles extra solo avisan si no son neutros. Test `premiere_27_gpu_gaussian_blur…`
- [ ] Compresor de banda única de Premiere (uuid 2da3e2bc…): valores normalizados 0–1, falta saber los rangos → hoy se salta
- [x] `Subtitulo Amin v12.fcgt` (en `editor-propio-pruebas/mogrt/`), rehecho desde `ae/mogrt-amin-v12.jsx`: 2 capas, sombra, entrada, 11 controles. Sin glow (falta efecto por capa) ni recentrado automático (faltan expresiones)
- [x] Pestaña «Mis MOGRT» en Gráficos esenciales (01-12): lee los 404 MOGRT instalados para Premiere (solo `definition.json` + `thumb.png`, sin abrir el .aegraphic), favoritos de Premiere primero (69), miniatura, controles y fuentes. Comandos `graphics.mogrt.list` / `graphics.mogrt.thumbnail`. «Aplicar» solo si existe un .fcgt con el mismo nombre (convertido)
- [ ] Inventario MOGRT: 1090 únicos = 1030 de AE (.aegraphic) + 60 de Premiere (.prgraphic = zip con .prproj XML gzip → traducibles a texto/formas). 209 son de la biblioteca de Adobe (no convertir: licencia)
- [~] `.ffx` y MOGRT de AE → necesitan animadores de texto (Fase 4) + convertidor vía AE por script
  - [x] Motor: animadores de texto por carácter (`project::text_animator`: selector de rango con forma/ease/unidades y selector «rebote inercial»; render por glifo con posición, escala, giro, opacidad, desenfoque, tracking). Tests en project y render
  - [x] `.fcgt` admite `effects` (efectos de clip que se añaden al aplicar la plantilla)
  - [x] `propio/ae/mogrt_a_fcgt.py` (volcado → .fcgt + `.informe.json`) y `propio/ae/probar_fcgt.py` (fotogramas del motor + hoja de la miniatura)
  - [ ] Hornear en AE las expresiones sin textIndex (no hecho: de momento el convertidor solo reconoce rebote inercial y `time*N`)

## Fase 4 · Modo motion (tipo AE)
Composiciones con capas, keyframes con curvas, textos y trazos animados, importar Lottie.
Referencias de comportamiento (no de código): Friction, Glaxnimate.

## Traspaso (≤ 10 líneas, lo rellena cada sesión al cerrar)
- 30-11 (2): un clic funciona de bruto a MP4: corte, subtítulos 1 línea + clave automática, estilo Amin, colocación sobre el pecho, export 2,3× tiempo real.
- Siguiente: fuentes variables en el motor (muescas), animación sin 1.er fotograma vacío, pasar `propio/*.py` a un comando Rust `propio.reel`, opciones nuevas en los paneles de la UI.
- 01-12: presets de Premiere instalados en la app (34, en `~/Library/Application Support/FilmCraft/Effect Presets/Premiere (Luis)`) y plantilla `Subtitulo Amin v12.fcgt` en `Graphics Templates/`. Siguiente: convertidor .prgraphic (60 MOGRT de Premiere) → .fcgt; luego animadores de texto + .ffx + MOGRT de AE.
- Prueba: `cd ~/Videos-Remotion/editor-propio-pruebas && ../editor-propio/propio/reel.sh IMG_6131.MOV --exportar`
- 01-12 (2): rebranding XTrainer Editor hecho y comprobado en captura (`editor-propio-pruebas/xtrainer-app.png`). El azul de fábrica guardado en preferencias se migra solo al morado (test).
- 01-12 (3): «Mis MOGRT» funciona (captura `editor-propio-pruebas/xtrainer-mogrt.png`). Siguiente (aprobado por Luis): convertidor AE→.fcgt por script para los 69 favoritos (Creator Club Subtítulos V2/V3 + packs «Texto…», «Apple…»), luego glow/animadores/expresiones según lo que pidan.
- 01-12 (4): volcado AE de los 69 MOGRT favoritos hecho (`propio/ae/volcar_mogrt.jsx` → `editor-propio-pruebas/mogrt-ae/fav/*.json`, rasgos en `_rasgos.json`). Uso: 68 una capa de texto, 55 animador de texto con selector de rango, 55 keyframes, 43 CC Light Sweep, 40 expresiones, 39 motion blur, 37 Glow, 35 Fill, 26 Ramp.
  Expresiones = pocos patrones: rebote inercial (amp/freq/decay, ~30), enlaces a sliders/pseudo-efectos (~45), centrado con sourceRectAtTime (6), wiggle/time*N. Plan: hornear en el volcado (valueAtTime por fotograma) las que no dependen de textIndex; las de textIndex → animador por carácter con retardo.
  Siguiente: convertidor volcado→.fcgt (texto + transform + keys con ease + animador por rango + efectos de clip glow/ramp/drop shadow/blur); en el motor faltan Light Sweep como efecto, Fill, Exposure, Vibrance, Box Blur y motion blur. Cuidado AE: los .aep salen «(convertido)» → cerrar SIN guardar antes de abrir otro; nunca ae_status mientras corre un lote (aviso de «segundo script»).
- 01-12 (5): animadores de texto en el motor + convertidor MOGRT→.fcgt (3 commits). Medido contra thumb.mp4: «Texto Rebote Dinámico» y «Texto Cinemático» fieles (≈1 f de desfase, sin motion blur) → instalados en `Graphics Templates/`; «Texto Escrito» (falta Light Sweep y el modo del resplandor alfa) y «Texto Elegante» (falta el subrayado: forma con trazado recortado) solo en `editor-propio-pruebas/mogrt-ae/fcgt/`.
  Los 69 pasados por el convertidor (`mogrt-ae/fcgt-todos/`, sin instalar): 1 completo; huecos por frecuencia: motion blur 38, resplandor alfa 33, CC Light Sweep 26(+12), animador «Espaciado interlineal» 20, glow en plantillas de varias capas 15, Exposición/Brillo-contraste/«Intensidad»/«Shine» 12-13, formas 8.
  Siguiente: motion blur + Light Sweep + glow por capa (efectos de capa, no de clip) + interlineado del animador; luego hornear expresiones en AE. AE no se tocó esta sesión.
  Ojo: 4 MOGRT comparten nombre interno con otro (Metal Slide Subrayado=«Metal Slide», Text Highlight=«Drawn Revelation», Texto 3D vertical=«Texto 3D (avanzado)», Bounce Left=«Boince Left»): «Mis MOGRT» empareja por ese nombre → mejor emparejar por nombre de archivo.
  Sin comprobar en la app con interfaz: el estado «Lista» (sí cubierto por test del motor) ni el aspecto en el monitor.
- 02-12: **XTrainer Effects** (fork EffectCraft en `~/Videos-Remotion/x-effects`, rama `propio`; leer `propio/LEEME.md`). Importa los `.aep` de los MOGRT: con 3 arreglos propios (menús y expresiones en español, selector de expresión) 27/71 sin pérdidas y Rebote/Cinemático/Elegante como en AE. `propio/mogrt_a_mov.py` → .mov con alfa y textos cambiados, comprobado aquí sobre un mate. Siguiente: fase 2 (plantillas vivas: el editor llama a `effectcraft-cli render --template`). Corregido en `mogrt_a_fcgt.py`: resplandor 1 = alfa, 2 = color (el .fcgt de «Texto Escrito» en pruebas se hizo con el error; no está instalado).
- 03-12: **plantillas vivas** (fase 2 de XTrainer Effects). «Mis MOGRT» renderiza cualquier MOGRT de AE con XTrainer Effects como proceso (`effectcraft-cli`, o `$XTRAINER_EFFECTS_CLI`): `graphics.mogrt.check` (estado honesto, caché en `~/Library/Caches/XTrainer Editor/mogrt`), `graphics.mogrt.apply` (trabajo con progreso, `jobs.cancel`; ProRes 4444 con alfa en `MOGRT renderizados/` junto al proyecto; se coloca encima de los clips en el cabezal, en pista libre), `graphics.mogrt.regenerate` (reemplaza el metraje del clip) y `graphics.mogrt.link`. Medido: 69/69 favoritos aplicables (42 «Lista», 27 «Lista, con diferencias»: fuentes que faltan o pérdidas del importador).
  Límite: cada control se aplica a la propiedad que tiene su valor por defecto; si dos propiedades lo comparten (dos «Color» blancos) se avisa y no se cambia. Prueba: `editor-propio-pruebas/mogrt-vivas/demo-mogrt-vivas.fcproj`.
  Comprobado por el canal de control (03-12, app de ~/Applications): 4 favoritos renderizados y colocados (Texto Rebote Dinámico, Texto líquido, Texto Cinemático, Apple Texto Rebote Pro), cancelar borra el parcial, y en «Mis MOGRT» con el clip seleccionado: cambiar el texto → Regenerar → mismo clip con el .mov nuevo. Sin comprobar: textos de varias líneas (el campo es de una línea y el salto se pierde al editarlo).
- 03-12 (2), CIERRE. Hecho en `propio`: interfaz primera ronda (los dos), plantillas vivas, gris uniforme (Effects medido 5,22 → 0,89 % antes del último retoque de borde; Editor compila, sin medir). Resplandor de Effects ajustado a lo medido en AE.
  A MEDIAS en la rama `wip-segunda-ronda` (sin compilar ni probar): menús contextuales nativos, iconos, aspecto de clips. Sin empezar: máscara de objeto. Especificación: `docs-propio/interfaz-profesional.md` › Segunda ronda (A–E).
  Siguiente: que Luis pruebe sus MOGRT y diga cuáles se ven distintos; retomar la rama a medias; desfase de posición del texto importado (Pop Up, Texto Deslizante); fuentes que faltan (15 plantillas con diferencias).
  Sin comprobar: tema claro, textos de varias líneas en «Mis MOGRT», batería `it` completa en una pasada, pruebas de integración de la UI del editor.
