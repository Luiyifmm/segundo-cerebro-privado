# Traspaso para otra IA · 04-12-2026
Complementa `PARA OTRA IA · EMPIEZA AQUÍ.md` (17-11) con cómo actuar y lo aprendido desde entonces. Las reglas vigentes siguen en CLAUDE.md, las FICHAS y Lecciones generales.

## 1. Cómo se habla con Luis
- Español, directo, corto. Primero el resultado. Tres partes: **Comunicado / Qué necesito de ti / Pendiente · no comprobado**.
- Escribe rápido y con erratas: interpretar la intención. «Adelante», «me convence», «ok», «a» = aprobación de lo último propuesto.
- Preguntar poco: opciones A/B con consecuencia clara. Ante una frase ambigua que cuesta un render largo, preguntar o enseñar UN fotograma antes.
- Reconocer los fallos propios sin rodeos (qué pasó, qué se dio por bueno sin medir, cómo queda).
- Cuando hay poco presupuesto de tokens: decir qué NO cabe, hacer lo más barato que honra sus decisiones, renders en segundo plano, una sola hoja de revisión.
- No usar «hecho» sin haber mirado fotogramas. Lo no medido es NO VERIFICADO.

## 2. Cómo se actúa
1. `editor-maestro` primero; leer solo el ESTADO del trabajo.
2. Proponer (mensaje, gancho, qué quitar, estilo, 2-4 preguntas) → esperar sí → prueba corta de un bloque → resto.
3. Aplicar solo lo pedido. «Deja el fondo» significa no sustituirlo.
4. Nada de pago, instalar, subir cara o voz de Amin a servicios externos, ni música sin su elección.
5. Nunca inventar cifras, estudios ni capturas; en pantalla solo lo que dice la voz.

## 3. Amin: lo entrenado
- Reglas vigentes: `2 CLIENTES/AMIN/FICHA.md`. Sin estilo único: formato → referencias de `10 BIBLIOTECA DE FORMATOS/` → dirección acordada → prueba. Nada tapa la cara.
- Mapa brutos/exportaciones y sistema del panel: `4 ENTRENAMIENTO/` y `memoria/general/sistema-amin-trabajador.md`.

## 4. Vídeo YouTube AMIN_1203_01 (decisiones SOLO de este vídeo, no son regla)
- Quiere historia inmersiva «como una serie»: escenas por cada idea, estilo reel instagram.com/reel/Dgds2NZRzL9 (muñeco articulado, escenarios 3D sencillos, cámara siempre en movimiento, palabras arriba una a una, Amin en círculo tipo Loom). Aprobó la prueba de 20 s.
- Hecho por código sin créditos: `motion/src/youtube/historia-prueba.tsx`. Paleta 60 naranja #F2661A · 30 petróleo #0C2A33 · 10 crema #FFF1DC.
- Fondo final: su habitación REAL, solo desenfoque + viñeta (no sustituir). Piel sin etalonar. Script `clientes/amin/AMIN_1203_01/borrador/real.py`; gráficos `kallaway-naranja.tsx`.
- Entregado: borrador v3 (8:38, 720p). Falta: resto de escenas (semana en carrusel, reels tras «GANCHOS», florería con caballo, panadero con baguettes, granjero→trípode→dron, análisis hasta nº 1), música, SFX, arreglos de `AUDITORIA borrador-v1.md`, montaje máximo en Premiere.

## 5. Errores ya cometidos (no repetir)
- `ffmpeg select` saca fotogramas en orden del ORIGEN: si el montaje reordena tomas, agrupar y `concat`. Sincronía = medir vídeo contra audio, no solo audio (v1 salió desfasada 34 s y se dio por buena).
- En zsh `$F[a]` es índice de array: escribir `${F}[a]`.
- Un muñeco con «pulgar arriba» mal dibujado parece un gesto ofensivo: mirar siempre las poses ampliadas.
- Insertar un tramo: `trim`+`concat`; el `overlay` con `enable=between(n,…)` no aplicó. Verificar los empalmes.
- Remotion a 720p: `--scale=0.6666666666666666`.
- Bruto iPhone VFR: conformar a 30 fps antes de reconstruir en Premiere.
- Fondo real claro + texto blanco: velo oscuro solo mientras hay texto; fondo limpio = media de fotogramas sin la persona.
