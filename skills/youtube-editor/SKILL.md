---
name: youtube-editor
description: Editor de vídeos largos de YouTube (16:9) - antes de cada encargo lee las correcciones y canales de referencia de Luis en ~/.claude/herramientas/editor-youtube/, y replica los estilos estudiados de Alex DiLorenzo (noche dorada, clase con documento, vlog) y Guillermo Hernández Business (plano luminoso, documento partido, tablero), con piezas Remotion, plan de subtítulos y estudio de canales nuevos. Usar cuando el usuario pida editar o proponer un vídeo de YouTube, «estilo DiLorenzo», «estilo Guillermo», «como estos canales», «estudia este canal», o apunte una corrección o referencia del editor de YouTube.
---

# Editor de YouTube

## 0. Antes de CUALQUIER encargo (obligatorio)
Leer enteros, en este orden, en `~/.claude/herramientas/editor-youtube/`:
1. `correcciones.md` → cada entrada «¿Vale para todos? Sí» se aplica siempre; «solo para este tipo», cuando coincida.
2. `referencias.md` → qué canal aplica según el objetivo del vídeo.
3. `LUIS-LEE-ESTO.md` solo si hay dudas sobre el sistema.
Decir en una línea qué correcciones se aplican. Esos archivos los edita Luis: no reescribir sus entradas; añadir solo si lo pide.
Sus reglas: no tocar archivos de Trainer10x ni de alumnos; no publicar nada.

Orden si algo choca: seguridad › BRIEF aprobado de ese vídeo › FICHA del cliente › `correcciones.md` › ficha del estilo › esta skill.

## 1. Flujo
Es el de `editor-maestro` (preparar → formato → plan → aprobación → construir → sonido → QC). Particular de YouTube:
- **Formato y estilo:** elegir UNO y decir por qué.

| El vídeo es… | Estilo | Ficha en `~/EDICION/0 CLAUDE EDITOR/8 BIBLIOTECA DE ESTILOS/` |
|---|---|---|
| Ticket alto, autoridad, explicar con documento o tablero | Guillermo G1/G2/G3 | `16 YouTube · Guillermo Hernández.md` |
| Educativo de ritmo alto con cifras y pruebas | Alex A1 noche dorada | `15 YouTube · Alex DiLorenzo.md` |
| Clase larga sobre un guion escrito | Alex A2 documento | ídem |
| Awareness / viral | Mirar `referencias.md` (Checo Pérez Cuadra: **aún sin estudiar**) | — |

Los estilos son **PROPUESTA** hasta que Luis apruebe un vídeo hecho con ellos. Para Amin: dirección creativa y su sí antes de montar.

## 2. Construir
Piezas: `~/Videos-Remotion/motion/src/youtube/` (`alex.tsx`, `guillermo.tsx`; lista de nombres y ejemplo de datos en `demo-alex.json` / `demo-guillermo.json`).

```
# 1) subtítulos desde la transcripción del audio YA CORTADO (voz/transcribir.sh)
~/Videos-Remotion/youtube-estudio/herramientas/plan-youtube.py <x.verificada.json> --estilo alex --desde 0 --hasta 60 --salida plan.json
#    guillermo: --estilo guillermo --claves "mucho dinero;oferta"
# 2) añadir a mano en plan.json los gráficos aprobados: {"pieza":"g.pauta","ini":12.4,"dur":3,"datos":{…}}
# 3) capa transparente para Premiere (secuencia PNG, carpeta nueva)
~/Videos-Remotion/youtube-estudio/herramientas/render-capa.sh plan.json <carpeta-nueva>
```
- En Premiere (skill `premiere-puente`): importar la secuencia de PNG, mismos fps, **pista nueva** sobre una copia de la secuencia. Una operación por script.
- Las posiciones de `plan-youtube.py` son fijas: revisar contra la cara y las manos con fotogramas de Premiere (`herramientas/composicion/componer.py` ayuda).
- Documento partido: la persona se mueve en Premiere al lado libre; la pieza solo pinta la mitad del documento.
- Zooms de golpe, pantalla de tablero y grabaciones: en Premiere, con las cifras de la ficha.
- Avisos, capturas y cifras: **solo datos reales aportados por el cliente**. Nunca inventar pagos, reseñas ni resultados.

## 3. Sonido
Skills `real-sfx` y `earshot`, efectos de la biblioteca del usuario. La música la elige el usuario (3–5 muestras). No usar música ni audio de los canales estudiados.
| Momento | Efecto |
|---|---|
| Entrada a gráfico a pantalla completa | whoosh + golpe grave |
| Letras o tarjetas en serie | clics o golpes secos cortos |
| Texto que se teclea | teclado suave |
| Cabecera de pauta / paso (Guillermo) | pop o nota tipo glockenspiel, bajo |
| Antes de la frase fuerte | cortar la música 0,3–0,9 s |
Música bajo la voz: Alex ≈ 10 dB · Guillermo ≈ 25–29 dB. Entrega: −14 LUFS, −1 dBTP.

## 4. Estudiar un canal nuevo (modo entrenamiento)
```
~/Videos-Remotion/youtube-estudio/herramientas/estudiar-canal.sh <url> <alias> 8 --solo-lista   # enseñar la lista
~/Videos-Remotion/youtube-estudio/herramientas/estudiar-canal.sh <url> <alias> 8                # bajar y analizar (horas; en segundo plano)
```
Salida por vídeo en `youtube-estudio/analisis/<id>/`: `cortes.json`, `planos.json`, `ocr.jsonl`, `sonido.json`, `hojas/`; comparativa en `analisis/RESUMEN.md`.
**Los números no bastan:** mirar `hojas/intro_*` y `entero_*`, leer las animaciones con `herramientas/tira.sh <vídeo> <seg> out.jpg 30 3`, escuchar muestras con earshot (separar antes la voz con `herramientas/separar-env/bin/demucs --two-stems=vocals`). Después escribir ficha de estilo como PROPUESTA y añadir la fila aquí. Método y límites: `youtube-estudio/LEEME.md`.
Los vídeos bajados son solo para estudiar: no se republican ni se reutiliza su material.

## 5. Cuando Luis corrige
Entrada nueva en `correcciones.md` con su formato (si lo pide o lo dicta), aplicar, y si vale para todos proponer pasarla a la ficha del estilo (con su sí).
