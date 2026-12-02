# Editor propio (fork de FilmCraft 0.21) · leer esto y nada más al empezar

Editor de vídeo propio de Luis, sin Adobe. Base: FilmCraft (Rust, egui, wgpu/Metal), MIT/Apache.
Rama de trabajo: `propio`. `upstream` = github.com/storytold/filmcraft (solo para traer mejoras; nunca push).
Nombre y logo: provisionales hasta que Luis elija; no usar «ArtCraft» en nada nuevo.

## Cómo se trabaja (ahorro de tokens)
- Leer **este archivo + `MAPA.md` + `FASES.md`**. El código solo del módulo que toque, con grep, nunca entero.
- Compilar: `./compilar.sh [app|cli|todo]` (fija el SDK 26.5; sin él falla el enlazado). Incremental = minutos.
- Probar sin GUI primero: `target/release/filmcraft-cli` (748 comandos, lista en `docs-propio/comandos.txt`).
- GUI controlable: `target/release/filmcraft --control 9886` (protocolo: `docs/control-protocol.md`).
- Una tarea = una sesión corta. Al cerrar: 10 líneas en `FASES.md › Traspaso`.
- Commit por cambio pequeño en la rama `propio`. Nada se publica sin el sí de Luis.

## Reglas que heredamos (de AGENTS.md, resumidas)
- Solo Rust en la app. Todo lo que hace un panel debe hacerse con un comando registrado (automatizable).
- Sala limpia: no leer código GPL/LGPL/AGPL; no copiar código ni recursos de otros productos. Premiere/AE solo sirven para escribir una especificación de comportamiento.
- Dependencias nuevas: licencia permisiva (MIT/Apache/BSD/ISC/Zlib). Herramientas externas (ffmpeg, WhisperX…) se llaman como proceso, no se enlazan.
- No presentar algo parcial como hecho. Comprobaciones por crate: `cargo fmt --check`, `cargo clippy -p <crate>`, `cargo test -p <crate>`.
- Reglas completas de upstream: `AGENTS.md` (solo si hace falta un detalle).

## Material de prueba
- Nunca brutos originales: copias en `~/Videos-Remotion/editor-propio-pruebas/` (fuera del repo).
