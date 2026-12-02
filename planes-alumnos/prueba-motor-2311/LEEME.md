# Prueba del motor con el estilo aprobado (23-11-2026)

Luis: «Sí, prueba con uno». Es una copia, no toca el lote real (`lote-1711`), ni MEDIA, ni el panel, ni la base de datos.

- `motor_estilo.py <carpeta>`: un Claude sin pantalla (opus, con el token del motor) lee **Estilo de edición · reglas aprobadas.md** + el manual del spec (skill lote-alumnos) + 2 specs de ejemplo, mira las hojas y escribe `spec.json` y `direccion.json`. Después pasan `cortes.py` y `margenes.py`; si avisan, Claude corrige una vez. Luego vienen `render_v2.sh` (base → anim → hoja → sonido → caras) y `verificar.py`.
- Las copias de `sonido.py` y `verificar.py` escriben en `salida/`, no en MEDIA.
- Vídeo de prueba: Álvaro #3 «comer esto o esto» (`alvaro3-motor/`). Tu versión v3, sin correcciones, sirve de referencia: `../lote-1711/alvaro3/hoja.jpg`.

## Resultado
- Tiempo y coste: unos 7 minutos y 1,52 USD (dos llamadas a Claude).
- Controles: corte OK; márgenes OK tras la corrección; caras 0/123; verificar OK (33,1 s · −14 LUFS · TP −2,5).
- Lo que salió bien: la dirección creativa escrita; cada recurso con su función y su regla; el morado sacado de la nota del alumno; el rojo para lo malo; el gancho con zoom out y sonido; un motion graphic con la tesis, con decoración «objetos» en las esquinas; el CTA con foto.
- Defectos que vi en la hoja:
  1. A los 9 s y a los 14,5 s, las píldoras de arriba pisan la cabeza (frente y pelo). `caras` no lo detecta porque solo mira la cara.
  2. Las tarjetas A/B (20–24 s) salen diminutas y no se leen.
  3. Hay menos motion graphics que en tu v3, y el motor no puede generar imágenes nuevas (Flow necesita pantalla). Por eso usa emojis.
- NO VERIFICADO: el sonido no lo he escuchado ni he pasado `earshot critique`; el ritmo no lo he visto en movimiento.

## Segunda vuelta (23-11, Luis: «Sí, arregla y repite»)
- Control nuevo `legible.py` (sin tokens), que avisa de:
  - letra por debajo de 40 px (tarjeta normal con lado menor de 340);
  - texto «detras» tapado por la persona (mira el recorte fotograma a fotograma);
  - emojis dentro de un texto, que salen como cuadrados.
- El motor ahora:
  - da a Claude la posición de la cara y la cabeza (Vision, en 6 instantes);
  - pasa cortes, márgenes y legibilidad antes del render;
  - pasa caras y legibilidad después del render;
  - si algo avisa, Claude corrige (máximo 2 vueltas antes del render y 1 después).
- La 1.ª prueba de Álvaro está guardada en `alvaro3-motor/v1/` y en `salida/Álvaro Cabrera v1/`.
- **Álvaro #3 v2:** 1,28 USD; corte arreglado en una vuelta; caras 0/122; verificar OK. En la hoja se ven bien los dos fallos de la v1: las píldoras quedan encima de la cabeza y las tarjetas A/B se leen.
- **Carlos #10 (vídeo nuevo):** 1,32 USD; un margen arreglado en una vuelta; caras 0/225; verificar OK (56,2 s).
  - Fallo que vi en la hoja: un DM con 🤷‍♂️ dentro del texto sale como «████». No lo cazaba ningún control: ahora lo caza `legible.py` (añadido después del render, así que este vídeo sigue con el fallo).
- NO VERIFICADO: no he escuchado ninguno de los dos; el ritmo no lo he visto en movimiento.
