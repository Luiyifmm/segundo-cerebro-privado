import type { PalabraF } from "./tiempo.ts";

export function agrupar(p: PalabraF[], maxLetras = 30): PalabraF[][] {
  // 1) frases por puntuación  2) las largas se reparten en trozos parejos
  const frases: PalabraF[][] = [[]];
  p.forEach((w, i) => {
    frases[frases.length - 1].push(w);
    if (/[.,:;?!]$/.test(w.texto) && i < p.length - 1) frases.push([]);
  });
  const largo = (g: PalabraF[]) => g.map((w) => w.texto).join(" ").length;
  const nexo = /^(a|al|con|de|del|el|en|la|las|lo|los|o|que|se|su|te|un|una|y|sin|por|para|más)$/i;
  const partir = (g: PalabraF[]): PalabraF[][] => {
    if (largo(g) <= maxLetras || g.length < 4) return [g];
    let mejor = 2, coste = Infinity;
    for (let c = 2; c <= g.length - 2; c++) {
      const k = Math.abs(largo(g.slice(0, c)) - largo(g.slice(c))) + (nexo.test(g[c - 1].texto) ? 100 : 0);
      if (k < coste) { coste = k; mejor = c; }
    }
    return [...partir(g.slice(0, mejor)), ...partir(g.slice(mejor))];
  };
  // los fragmentos cortos ("cinco,") se juntan con el vecino si siguen cabiendo
  const unidas: PalabraF[][] = [];
  for (const g of frases.filter((x) => x.length)) {
    const a = unidas[unidas.length - 1];
    if (a && !/[.?!]$/.test(a[a.length - 1].texto) && (largo(g) < 10 || largo(a) < 10) && largo([...a, ...g]) <= maxLetras) a.push(...g);
    else unidas.push([...g]);
  }
  return unidas.flatMap(partir);
}
