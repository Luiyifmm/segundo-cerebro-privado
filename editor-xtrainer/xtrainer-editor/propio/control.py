#!/usr/bin/env python3
"""Cliente del canal de control de la app (no imprime el token).
Uso: control.py <método> ['<params json>']   p. ej.  control.py engine.execute '{"command":"playhead.set","params":{"seconds":2}}'
Token: ~/.config/editor-propio/token (600). La app se lanza con propio/abrir.sh."""
import json, os, socket, sys
tok = open(os.path.expanduser("~/.config/editor-propio/token")).read().strip()
msg = {"id": 1, "token": tok, "method": sys.argv[1], "params": json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}}
s = socket.create_connection(("127.0.0.1", int(os.environ.get("PUERTO", "9886"))), timeout=30)
s.sendall((json.dumps(msg) + "\n").encode())
buf = b""
while not buf.endswith(b"\n"):
    c = s.recv(65536)
    if not c:
        break
    buf += c
print(buf.decode().strip() if "--todo" in sys.argv else buf.decode().strip()[:2000])
