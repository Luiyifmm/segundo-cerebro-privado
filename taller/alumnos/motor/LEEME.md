# Motor de alumnos con el estilo aprobado (desde el 23-11-2026)

Luis (23-11): «Sí, prueba con uno» → «Sí, arregla y repite» → «Conéctalo ya».

**Quién lo usa:** `~/Proyectos/amin/edicion-motor/luis/trabajador.py`. En `editar()`, los vídeos de alumnos con voz van a `editar_estilo()`.
- Los vídeos sin voz y la Sala de Amin siguen como antes.
- Para volver al montador antiguo: `"MOTOR_ESTILO": false` en `~/.config/claude-editor/alumnos.json`.

**Qué hace con cada vídeo** (en una carpeta `job-<hash>/` aquí dentro):
1. `preparar_motor.sh`: transcripción verificada y hojas a 2 f/s. Si la voz es baja o la transcripción se repite, la repite con large-v3.
2. `motor_estilo.py`: Claude sin pantalla (opus, token `~/.config/claude-editor/claude-token`) escribe `spec.json` y `direccion.json`. Para eso lee:
   - el estilo aprobado (`0 CLAUDE EDITOR/4 ENTRENAMIENTO/Estilo de edición · reglas aprobadas.md`);
   - el manual del spec (skill lote-alumnos);
   - 2 specs v3 de ejemplo;
   - las hojas y la posición de la cara y la cabeza.
3. Controles antes del render: `cortes.py`, `margenes.py` y `legible.py estatico`. Si avisan, Claude corrige (2 vueltas como máximo).
4. `render_v2.sh`: base → sujeto → anim → hoja → sonido → caras.
5. Controles después del render: caras y `legible.py`. Si avisan, Claude corrige y se renderiza otra vez (1 vuelta).
6. `verificar.py . job-…` y `resultado.json`. El vídeo queda en `salida/<alumno>/`.
   - El trabajador lo sube a «Para revisar», nunca «Entregado».
   - Los avisos que queden y las imágenes que faltan van en las dudas.

**Coste medido:** 1,3–1,9 USD por vídeo (dos o tres llamadas a opus). Tarda entre 7 y 15 minutos.

**Pruebas:** `3 PROYECTOS/Alumnos Trainer10x/PLANES/prueba-motor-2311/` (Álvaro #3 y Carlos #10). Prueba en seco del trabajador real con María #4: `job-9518423b01` (1,91 USD; en el primer render la cara salía tapada en 14 fotogramas, corregido solo a 0).

**Límites conocidos:**
- Sin pantalla no hay Google Flow: si falta una imagen, usa emojis y la biblioteca `_flow`, y lo apunta en «Falta imagen».
- La foto de perfil para el CTA solo existe si está en `_perfiles/`.
- Las librerías (`_flow`, `_perfiles`, `_audio`…) son enlaces a `PLANES/lote-1711/`: no borrar esa carpeta.
