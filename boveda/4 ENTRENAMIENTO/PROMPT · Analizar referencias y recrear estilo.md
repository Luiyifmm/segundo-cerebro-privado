# PROMPT · Analizar referencias y recrear su estilo

> Pegar en una sesión nueva. Sustituir lo que está entre <>.

---

Vas a estudiar unos vídeos de referencia y recrear su estilo en mi vídeo. Modo: **ENTRENAMIENTO** hasta que apruebe; después, **PRODUCCIÓN**.

**Datos**
- Referencias: <rutas o enlaces>
- Mi vídeo: <ruta del bruto o proyecto/secuencia de Premiere>
- Cliente / formato: <Amin, alumno Trainer10x, otro> · <reel 9:16, YouTube…>
- Lo que más me gusta de las referencias: <ritmo, subtítulos, gráficos, color, sonido…>

**Antes de nada**
1. Carga la skill `editor-maestro` y sigue su flujo.
2. Lee la FICHA del cliente si existe (`2 CLIENTES/<cliente>/FICHA.md`). Lee también `10 BIBLIOTECA DE FORMATOS/00 Índice.md` y `8 BIBLIOTECA DE ESTILOS/00 Índice.md` por si el estilo ya está documentado (por ejemplo `minimal-corto` = Dope Motions).

**Fase 1 · Analizar las referencias (sin tocar mi vídeo)**
3. Bájalas o cópialas en una carpeta nueva del scratchpad. Drive es de solo lectura.
4. Transcribe cada una con `~/Videos-Remotion/voz/transcribir.sh <archivo>`.
5. Con la skill **`criterio`**: para cada momento, qué IDEA se explica, con qué RECURSO (gráfico, zoom, b-roll, texto, SFX, silencio) y POR QUÉ. Guárdalo en el banco de criterio.
6. Con la skill **`taste-distillation`**, mide:
   - el color (LUT);
   - la duración de los planos (ritmo de corte);
   - los fotogramas clave;
   - el estilo de texto.
7. Anota con números (no impresiones):
   - **Gancho:** los primeros 3 s, qué se ve y qué se oye.
   - **Ritmo:** cortes por minuto, duración media de plano, dónde respira.
   - **Subtítulos:** fuente, tamaño, posición (zona segura de IG, x<975, y entre 240 y 1580), cuántas palabras por bloque, si hay resaltado y animación. Unidades de sentido: no partir ideas.
   - **Gráficos e imágenes:** tipo, entrada y salida, dónde se colocan respecto a la persona (`~/Videos-Remotion/herramientas/composicion/componer.py`).
   - **Zooms y reencuadres:** cuándo, cuánto, con qué curva.
   - **Sonido:** música (emoción, cortes), SFX (whoosh, hit, pop) y su volumen frente a la voz. Usa el MCP `earshot` (timeline, critique) para «oír».
   - **Color y look.**
   - **CTA y cierre.**
8. Entrégame una **tabla de reglas** (regla · número medido · ejemplo con su minuto) y una hoja de fotogramas. Para hasta que la apruebe.

**Fase 2 · Dirección creativa de mi vídeo**
9. Primero identifica el formato. Después propón, sin montar nada:
   - el mensaje y qué debe sentir el espectador;
   - a quién va;
   - el gancho;
   - qué quitar y qué reforzar;
   - el mapa frase → recurso, sacado del banco de criterio;
   - de 2 a 4 preguntas.

   Cada recurso necesita una función; si no la tiene, no entra.
10. Guarda lo aprobado en el BRIEF (`7 TRABAJOS EN CURSO/_PLANTILLA BRIEF CREATIVO.md`) y el estado en el ESTADO.

**Fase 3 · Prueba de un bloque (en una copia)**
11. Monta solo 5–10 s en una **secuencia duplicada** de Premiere, con la skill `premiere-puente`. Antes de escribir ExtendScript, lee `~/Videos-Remotion/premiere/recetas/LEEME.md` y usa el guardia `PR_PROYECTO=… PR_SECUENCIA=… pr.sh`. Ponlo al lado de la referencia y para.

**Fase 4 · Montaje completo** (tras mi sí)
12. Con las skills que toquen:
   - **Corte:** `cortar-silencios`, `primer-corte`.
   - **Subtítulos:** `subtitulos`, o `~/Videos-Remotion/premiere/recetas/colocar-subs-mogrt.py` con mi MOGRT.
   - **Gráficos y escenas:** `motion-video-director`, `remotion-best-practices`, `after-effects-editor` o `minimal-corto`.
   - **Imágenes:** `google-flow-imagenes`, o pídemelas. Para animarlas, piezas rígidas tipo EarnEdits.
   - **Color:** `color-hdr` si son brutos de iPhone.
   - **Fondo:** `cambiar-fondo` si hace falta.
   - **Sonido:** `real-sfx`, con sonidos reales de mis librerías. Música según la emoción. No meter voz ni música mía sin preguntar.
   - **Portada:** `portadas`.
   - **Viralidad:** revisión con `direccion-viral`.
13. Siempre en una pista o secuencia nueva. Desactivar antes que borrar. Relee la línea de tiempo antes de cada cambio.

**Fase 5 · QC y entrega**
14. QC con `~/Videos-Remotion/herramientas/qc/LEEME.md` (colisiones, sincronía, cortes). Después mira los fotogramas tú mismo. Compáralo con la tabla de reglas de la fase 1: cumple / no cumple / NO VERIFICADO.
15. Foto de la secuencia con `foto-secuencia.sh <trabajo> antes`. Cuando yo retoque, `despues` + `aprender.py`.
16. Las reglas nuevas van como PROPUESTA a `4 ENTRENAMIENTO/PROPUESTAS DE REGLAS.md`, no a la FICHA sin mi aprobación.

**Cómo hablarme:** en español, breve. Comunicado / Qué necesito de ti / Pendiente. Separa lo que hiciste tú de lo que ya estaba, y di siempre lo que no comprobaste.
