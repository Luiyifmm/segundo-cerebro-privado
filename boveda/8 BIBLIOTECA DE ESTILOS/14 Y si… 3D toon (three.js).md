---
tipo: estilo
estado: 🟡 documentado (02-12-2026), sin construir ni aprobar
formato: 16:9 cine (2.39:1 con barras), vídeos largos en series
origen: kit gratuito Señal Verde «¿Y si…? animación 3D con Claude» (nov-2026), referencia de formato IFOLOGY
---
# 14 · «¿Y si…?» 3D toon (three.js)

> Historias en 2.ª persona a partir de una pregunta imposible, en un mundo 3D de caricatura **construido con código** (three.js), no con vídeo IA: el personaje sale idéntico en cada plano. Fuente: [[4 ENTRENAMIENTO/Vídeos animados con IA · RECURSOS (2026-12-02)]]. Distinto de la familia B del [[12 Explicativo de línea (pictogramas)]] (personajes 3D generados con Kling/Veo).

## Qué es
«¿Y si pudieras leer mentes?», «¿Y si vivieras un año sin internet?». Un personaje que eres «tú», escalada de consecuencias y giro. Formato de canales como IFOLOGY («millones de vistas en pocas semanas» [NO VERIFICADO]). Vídeos de 10–25 min en partes 1-2-3 (horas de reproducción para monetizar).

## Las 7 reglas (del kit)
1. **Personaje «tú»:** cabeza redonda de un color, cara mínima (ojos simples con párpados, boca pequeña), ropa con **un color fijo de marca**. Propio, nunca copiado.
2. **Mundo simple con sombreado toon:** formas simples, pocas texturas, luz suave, interiores cálidos.
3. **Encuadre de cine:** barras 2.39:1, cámara lenta, planos de detalle en lo importante.
4. **Placas de texto** claras con letra oscura arriba: «DÍA 3», «8 DE NOVIEMBRE» (paso del tiempo).
5. **2.ª persona:** «Te despiertas y…». Divertido → problema → pérdida de control → giro → pregunta para comentarios.
6. **Largos y en series.**
7. **Miniatura aparte** (no un fotograma): ilustración muy saturada, 2–3 palabras gruesas blancas con borde negro, una en amarillo, un número grande («100x», «DÍA 365»).

## Receta técnica del kit
- **Piezas:** Node.js + three.js + Playwright (navegador sin pantalla que saca cada cuadro) + ffmpeg. Modelos opcionales de Kenney (CC0).
- `kit.js`: personaje con formas redondeadas y `pose()` (brazos, piernas, cabeza, mirada, parpadeo, boca).
- **Toon:** `MeshToonMaterial` de **3 tonos** + contorno negro por **malla invertida**.
- **Luces:** ambiental + principal con sombras suaves + **luz de borde** para separar al personaje del fondo.
- **Post:** barras 2.39:1, corrección cálida, grano muy suave. `placa(texto)`.
- **Tomas:** cada una con su cámara y `update(t)`; `frameAt(t)` devuelve el cuadro exacto; `render.js` (Playwright + ffmpeg) a 30 fps. Cuadros de prueba (s 1, 5, 9, 11) antes del vídeo.
- **Revisión:** ¿la cámara ve la cara a la altura de los ojos (no la espalda)?, ¿placas sobre la cabeza?, ¿contorno parejo y 3 tonos?, ¿luces que queman?, ¿las barras cortan la cabeza?, ¿el personaje se separa del fondo?
- **Comparar con referencia:** capturas del estilo en `/referencia`, las nuestras en `/mios`; lista de diferencias (grosor del contorno, tonos, color de luz, proporción en cabezas, velocidad de cámara, encuadre) y corregir **una diferencia cada vez** con antes/después. Es nuestro método `criterio`.
- **Realismo:** 10–15 s de escena = una tarde; sin GPU, < 1 cuadro/s. Empezar por 1 minuto.

## Cómo encajaría aquí
- Alternativa a escribirlo a mano: **Remotion tiene `@remotion/three`** (three.js dentro de Remotion, render por cuadro sin Playwright aparte) [NO VERIFICADO en nuestro taller; no instalado]. Pedir permiso antes de añadir dependencias.
- El MacBook Air M5 (16 GB) renderizará lento; probar con escenas cortas.
- No es estilo de Amin ni de los alumnos (talking head). Sirve para un canal propio o un cliente nuevo de entretenimiento.

## Estado
02-12-2026: solo documentado. Prioridad baja (fase 4 de la nota de recursos).
