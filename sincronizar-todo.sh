#!/bin/bash
# Copia TODO el sistema de edición al segundo cerebro (este repo).
# Uso:  ./sincronizar-todo.sh            → copia y prepara el commit (no sube)
#       ./sincronizar-todo.sh --seco     → solo dice qué cambiaría
#       ./sincronizar-todo.sh --chats    → además regenera chats/ (lento)
#       ./sincronizar-todo.sh --subir    → copia, commit y push
# Reglas (README): sin vídeos/audios/proyectos, nada > 10 MB, sin entornos ni cachés, sin credenciales.
set -euo pipefail
R="$(cd "$(dirname "$0")" && pwd)"; cd "$R"
SECO=""; SUBIR=""; CHATS=""
for a in "$@"; do case "$a" in --seco) SECO="-n";; --subir) SUBIR=1;; --chats) CHATS=1;; esac; done

COMUN=(-a -m --max-size=10m
  --exclude='.DS_Store' --exclude='.git/' --exclude='node_modules/' --exclude='__pycache__/' --exclude='*.pyc'
  --exclude='.venv/' --exclude='venv/' --exclude='*-env/' --exclude='entornos/' --exclude='.cache/'
  --exclude='build/' --exclude='dist/' --exclude='*.egg-info/' --exclude='synced/' --exclude='.trash/'
  --exclude='*.mp4' --exclude='*.mov' --exclude='*.m4v' --exclude='*.mxf' --exclude='*.wav' --exclude='*.aif*' --exclude='*.mp3' --exclude='*.m4a'
  --exclude='*.aep' --exclude='*.prproj' --exclude='*.prfpset' --exclude='*.zip'
  --exclude='.env*' --exclude='*cookies*' --exclude='*credential*' --exclude='*secret*' --exclude='alumnos.json' --exclude='env.json'
  --exclude='.obsidian/workspace*')

paso() { echo "── $1"; }
sync() { rsync $SECO "${COMUN[@]}" "$@" | grep -v -E '/$' | sed 's/^/   /' | tail -n 40 || true; }
cuenta() { rsync -n "${COMUN[@]}" --out-format='%n' "$@" | grep -v -E '/$' | wc -l | tr -d ' '; }

V="$HOME/EDICION/0 CLAUDE EDITOR"
G="$HOME/.claude/projects/-Users-luiyi/memory"
E="$HOME/.claude/projects/-Users-luiyi-EDICION/memory"
T="$HOME/Videos-Remotion"
P="$HOME/EDICION/3 PROYECTOS/Alumnos Trainer10x/PLANES"

paso "bóveda ($(cuenta --delete "$V/" boveda/) cambios)";            sync --delete --out-format='%o %n' "$V/" boveda/
paso "skills ($(cuenta --delete "$HOME/.claude/skills/" skills/))";   sync --delete --out-format='%o %n' "$HOME/.claude/skills/" skills/
paso "herramientas (editor de YouTube)";                              sync --delete --out-format='%o %n' "$HOME/.claude/herramientas/" herramientas-claude/
paso "memoria general";                                              sync --delete --out-format='%o %n' "$G/" memoria/general/
paso "memoria de ~/EDICION";                                         sync --delete --out-format='%o %n' "$E/" memoria/edicion/
paso "CLAUDE.md global";                                             sync --out-format='%o %n' "$HOME/.claude/CLAUDE.md" claude/CLAUDE.md
# Taller: solo código y textos; sin renders, assets, clones externos ni el editor (tiene su propio script)
paso "taller (código)"
sync --out-format='%o %n' \
  --exclude='out/' --exclude='public/' --exclude='externos/' --exclude='editor-propio/' --exclude='x-effects/' \
  --exclude='referencias' --exclude='descargas-skills/' --exclude='render*/' \
  --include='*/' --include='*.js' --include='*.mjs' --include='*.cjs' --include='*.ts' --include='*.tsx' --include='*.jsx' \
  --include='*.py' --include='*.sh' --include='*.json' --include='*.md' --include='*.txt' --include='*.html' --include='*.css' \
  --exclude='package-lock.json' --exclude='*' "$T/" taller/
[ -d "$P" ] && { paso "planes de alumnos"; sync --out-format='%o %n' "$P/" planes-alumnos/; }

if [ -z "$SECO" ]; then
  [ -x editor-xtrainer/sincronizar.sh ] && { paso "editor propio"; editor-xtrainer/sincronizar.sh >/dev/null && echo "   ok"; }
  [ -n "$CHATS" ] && { paso "chats"; python3 taller/herramientas/chats_a_md.py chats | tail -1; }
  git add -A
  # Filtro de secretos sobre lo que se va a subir
  if git diff --cached -U0 | grep -E '^\+' | grep -q -E '(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_|AKIA[0-9A-Z]{16}|postgres(ql)?://[^ ]*:[^ ]*@|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-|AIza[0-9A-Za-z_-]{30,}|"(api_?key|token|password|secret)"\s*:\s*"[^"]{12,})'; then
    echo "⛔ Posible secreto en los cambios. No se hace commit. Revisa con: git diff --cached | grep -n -E 'sk-|ghp_|postgres|PRIVATE KEY|api_?key|token|password'"
    exit 2
  fi
  if git diff --cached --quiet; then echo "Sin cambios."; exit 0; fi
  git diff --cached --stat | tail -1
  git commit -q -m "Sincronización $(date +%F)" && echo "Commit hecho."
  [ -n "$SUBIR" ] && git push origin main
fi
