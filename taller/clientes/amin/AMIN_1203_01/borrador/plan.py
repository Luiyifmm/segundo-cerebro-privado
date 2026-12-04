#!/usr/bin/env python3
"""Gráficos del vídeo anclados a palabras (índices de la transcripción del bruto) -> plan.json en tiempos del corte."""
import json

D = json.load(open("tramos.json"))
P = {p["i"]: p for p in D["palabras"]}
FIN = D["frames"] / D["fps"]

def t(i):
    k = min((k for k in P if k >= i), default=max(P)); return P[k]["ini"]

def f(i, extra=0.4):
    k = max(k for k in P if k <= i); return P[k]["fin"] + extra

E = []
def ev(pieza, ini, fin, **datos):
    E.append({"pieza": pieza, "ini": round(ini, 3), "fin": round(min(fin, FIN), 3), **datos})

def panel(ini, fin, titulo, items, sub=""):
    ev("panel", ini, fin, titulo=titulo, sub=sub, items=[{"t": x, "en": round(max(0, t(i) - ini), 2)} for x, i in items])

# gancho (texto detrás de la cabeza)
ev("titular", 0, t(356), arriba="Llevas meses", grande="PUBLICANDO")
ev("titular", t(356), t(360), arriba="Has probado", grande="DE TODO")
ev("frase", t(360), t(373), texto="Has publicado a la *hora que te dicen*")
ev("titular", t(373), t(378), arriba="y no te ha funcionado", grande="NADA")
ev("titular", t(392), f(394, 0.6), arriba="Lo más importante: buenos", grande="GANCHOS")
# quién soy
ev("rotulo", t(231), t(231) + 3.6, titulo="Amin", sub="@aminbusinesss")
ev("cifra", t(247), t(262), grande="Cientos de millones", sub="de visitas en orgánico para mis clientes", tam=76)
panel(t(285), f(333, 0.3), "LO QUE VAS A VER", [("El delay", 288), ("La estética visual", 293), ("Comunicación clara", 298), ("La idea ganadora", 325)], "4 piezas de un vídeo que retiene")
# pieza 1
ev("seccion", t(420), t(427), n=1, titulo="EL DELAY")
ev("frase", t(440), t(455), texto="Tardan *segundos* en procesarse")
panel(t(455), t(476), "TUS GANCHOS", [("Cortos", 459), ("Directos", 460), ("Sencillos", 461), ("Entendibles", 463)], "lo que necesitan ser")
ev("delay", t(476), f(489, 0.5))
# pieza 2
ev("seccion", t(591), t(602), n=2, titulo="ESTÉTICA VISUAL")
ev("frase", t(605), t(627), texto="No hace falta *el sitio más bonito*")
ev("cifra", t(633), t(633) + 2.8, grande="4.500", sub="decoraciones que no necesitas")
ev("frase", t(645), f(662, 0.2), texto="Un zulo, una chabola… y *millones de personas*")
ev("frase", t(750), t(766), texto="Que *acompañe tu mensaje*")
ev("contraste", t(766), t(804), a={"tema": "CABALLOS", "mal": "y pones flores", "en": round(t(768) - t(766), 2)},
   b={"tema": "GIMNASIO", "mal": "y sales en una panadería", "en": round(t(790) - t(766), 2)})
panel(t(830), t(910), "GRABA DONDE TOCA", [("Fitness → gimnasio", 832), ("Cocina → una cocina", 844), ("Electricidad → de electricista", 852), ("Vacaciones → la playa", 886)], "la estética tiene que ver con lo que haces")
ev("palabra", t(920), t(939), arriba="Eso se llama", grande="COHERENCIA", sub="lo que grabas = lo que haces")
ev("frase", t(970), t(992), texto="En formato corto, *tu imagen pesa*")
ev("frase", t(1004), t(1023), texto="La *primera impresión* que das")
ev("frase", t(1057), f(1062, 0.3), texto="Ponte el móvil *y graba*")
ev("cifra", t(1087), t(1094), grande="+50%", sub="mejores vídeos")
ev("cifra", t(1094), f(1099, 0.2), grande="90%", sub="de tu competencia, por detrás")
# pieza 3
ev("seccion", t(1108), t(1108) + 3.2, n=3, titulo="COMUNICACIÓN CLARA")
panel(t(1163), t(1216), "2 RAZONES", [("Te asusta la cámara", 1173), ("No estás seguro de lo que vas a decir", 1185)], "por las que no sabes qué decir")
ev("reencuadre", t(1316), f(1331, 0.7), cambio=round(t(1327) - t(1316), 2))
ev("frase", t(1358), t(1370), texto="«Tengo miedo de grabar»")
ev("frase", t(1370), t(1386), texto="«Estoy *emocionado* de grabar»")
ev("frase", t(1416), t(1435), texto="Si te trabas: *pausa y repite*")
panel(t(1445), t(1476) + 1.4, "NO HACE FALTA SER EXPERTO", [("Honestidad", 1464), ("Claridad", 1466), ("Sin engañar", 1468)], "hace falta esto")
ev("frase", t(1573), f(1594, 0.2), texto="Háblale *a un amigo*")
# pieza 4
ev("seccion", t(1609), t(1609) + 3.4, n=4, titulo="LA IDEA GANADORA")
ev("comparar", t(1643), t(1673), cambio=round(t(1658) - t(1643), 2))
ev("cifra", t(1694), t(1713), grande="+150", sub="alumnos en la academia")
ev("cta", t(1747), f(1789, 0.2), titulo="Enlace en la descripción", sub="mira lo que hacemos")
panel(t(1846), t(1879), "TU IDEA GANADORA", [("Analiza tu nicho", 1848), ("Qué ofreces", 1855), ("A quién puedes ayudar", 1860), ("De qué trata tu vídeo", 1864), ("A quién va el mensaje", 1872)], "empieza por aquí")
ev("nichos", t(1954), t(2011), a=round(t(1959) - t(1954), 2), b=round(t(1970) - t(1954), 2), c=round(t(2000) - t(1954), 2))
panel(t(2015), f(2050, 0.3), "SE REPLICA EN", [("Salud", 2015), ("Dinero", 2022), ("Relaciones", 2028), ("Desarrollo personal", 2034)], "la misma idea ganadora")
# recapitulación y cierre
panel(t(2054), t(2117), "RECAPITULACIÓN", [("El delay", 2063), ("La estética visual", 2065), ("Comunicación clara", 2067), ("La idea ganadora", 2070)])
ev("palabra", t(2140), f(2149, 0.4), arriba="La información", grande="SIN APLICACIÓN", sub="no tiene ningún sentido")
ev("cifra", t(2165), t(2243), grande="2027", sub="grandes cambios si lo aplicas")
ev("frase", t(2251), t(2260), texto="Quien empiece ahora *lo agradecerá*")
ev("frase", t(2269), t(2281), texto="Quien no actúe *se arrepentirá*")
ev("titular", t(2365), f(2373, 0.1), arriba="El activo más valioso", grande="TU MARCA")
ev("titular", t(2406), f(2419, 0.15), arriba="Vamos a por", grande="TODO O NADA", tam=225)
ev("frase", t(2420), t(2440), texto="¿Te ayudo con tu *marca personal*?")
ev("cta", t(2460), FIN, titulo="Agenda una llamada", sub="enlace en la descripción")

E.sort(key=lambda e: e["ini"])
for a, b in zip(E, E[1:]):
    if a["fin"] > b["ini"]: a["fin"] = b["ini"]
E = [e for e in E if e["fin"] - e["ini"] > 0.5]
# capas de persona que necesitan los titulares
n = 0
for e in E:
    if e["pieza"] == "titular":
        n += 1; e["capa"] = f"capas/t{n:02d}"
json.dump({"fps": D["fps"], "frames": D["frames"], "eventos": E}, open("plan.json", "w"), ensure_ascii=False, indent=1)
json.dump({"plan": {"fps": D["fps"], "frames": D["frames"], "eventos": E}}, open("props.json", "w"), ensure_ascii=False)
cub = sum(e["fin"] - e["ini"] for e in E)
print(len(E), "eventos ·", round(cub), "s con gráfico de", round(FIN))
for e in E: print(f"{int(e['ini']//60)}:{e['ini']%60:04.1f} {e['fin']-e['ini']:4.1f}s {e['pieza']}")
