# Alumnos Trainer10x · lote 01-12 · ESTADO (01-12-2026, 21:50)
**Paso:** ENTREGADO 02-12 (orden de Luis «entrega los vídeos») en la base NUEVA (`ep-soft-unit…`, la del panel): 17 del lote (v2 donde la hubo) + Biel ×2, Verónica, Paula. 21/21 con final y portada comprobados en R2 (`trainer10x-videos`). Script: `PLANES/lote-0112/entrega.py`, log `entrega.log`.
**OJO:** el panel firma en el bucket `trainer10x` → TODOS sus enlaces dan 404 (también los antiguos) hasta que Amin ponga `S3_BUCKET=trainer10x-videos` en Vercel. Trabajador `com.luis.alumnos` PAUSADO (token revocado; reactivar con `launchctl load`).
**Sin entregar:** Pedro (sin vídeo) · Jonatan toma 2 `mx3cghao` (repuesto) · duplicados Lorena `mwv1dnw7`, Jonatan `mx3cb5xp`, Alba `mwuyltm6` · Alejandro.
**Carpeta:** `3 PROYECTOS/Alumnos Trainer10x/PLANES/lote-0112/` (`_panel.json`, `cola.py` → `cola.log`, `auditoria.json/.html`, `videos/` = enlaces duros). Trabajos: `~/Videos-Remotion/alumnos/motor/t10x-<video_id>/`; MP4 en `motor/salida/<alumno>/`.
**Auditoría:** `python3 servir.py . 8765 --abrir` en la carpeta del lote → http://localhost:8765/auditoria.html

## Qué pasa con el panel (descubierto 01-12)
- El panel lee OTRA base de datos desde ~23-11. La mía (`alumnos.json`) es la vieja: lo subido/entregado 30-11 y 01-12 (Biel ×2, Paula, Verónica) NO se ve en el panel.
- Los brutos SÍ están en el almacén viejo. «Descargar bruto» del panel da 404 (firma en el bucket `trainer10x`, vacío; mi clave da 403 ahí).
- Pedido a Amin (mensaje redactado 01-12): DATABASE_URL nueva, bucket correcto + clave, quién tiene a Verónica «editando», avisar a Alejandro.

## Resultado
- 16 por el motor sin avisos (verificar OK). Coste IA ≈ 21 $.
- Alba #4 y Jonatan (2 tomas): spec roto → arreglado a mano y re-renderizado (OK, 0 caras tapadas). `reel_alumno.py` del motor: `foco` acepta ahora `forma: "circulo"` y `bn: false` (compatible).
- Jonatan `mx3cghao` = toma 2 sola, editada de más: queda como REPUESTO.
- **Pedro (ranking) SIN VÍDEO:** el motor inventó el elemento «escala» (no existe). Luis elige: A) construirlo en el generador (~1 h) o B) píldoras.
- Vistos en hoja: Jorge piernas (subs sobre píldoras 13 / 18,7 s), Lorena (rojo serif ilegible), Álvaro #8 (bikini de otra persona en 39 s; cursiva morada en 5 s), Jonatan (emoji 📧 roto en 14 s).

## Correcciones de Luis (02-12) → v2 hecha en 9 vídeos (verificar OK; hojas miradas)
Jorge piernas, Alba sketch, Álvaro #5/#6/#8, Alba #2, José, Carlos, Laura. Detalle en la auditoría (estado «v2»). Specs anteriores en `spec.v1.json`.
**Pendiente de decisión de Luis:** Jorge (animación 3D calendario; liquid glass más realista) · Jorge frutos secos (vídeo de frutos arriba con difuminado: ¿tomas de su bruto?) · Álvaro #6 (imágenes Flow: Higgsfield o sesión con navegador) · José (solo 0,8 s de la repetición: ¿cámara lenta?) · Pedro (A escala / B píldoras). Token del trabajador revocado: Luis tiene que hacer `claude setup-token`.

## Fuera
Biel ×2 y Verónica (hechos 30-11) · Lorena `mwv1dnw7` y Jonatan `mx3cb5xp` (duplicados) · Alba `mwuyltm6` (1.ª subida) · Alejandro #2 (falta material).

## No comprobado
Nada escuchado ni visto en movimiento: solo hojas. Sin guion del panel (motor usa título + nota). Transcripciones no contrastadas a oído.

## Traspaso
Esperar correcciones de Luis (Copiar correcciones) + decisión de Pedro. Subir (`panel.py subir_lote`) solo con DATABASE_URL nueva y su orden; luego re-subir Biel ×2 y Verónica a la base nueva.
