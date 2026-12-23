/* El camino de «Experiencia»: una pincelada larga que sube y baja entre
   etapas. Corre en el build, como pincel.ts. El dibujo mide 100 unidades por
   etapa de ancho y 100 de alto. */

/* Altura del suelo en cada etapa (0 arriba, 100 abajo). */
export const SUELO = [82, 52, 70, 36, 56, 14];

const r1 = (n: number) => Math.round(n * 10) / 10;

/* Llano debajo de cada dibujo y una cuesta suave hasta el próximo. */
export function suelo(x: number): number {
  const i = Math.max(0, Math.min(SUELO.length - 1, Math.floor(x / 100)));
  const sig = SUELO[Math.min(SUELO.length - 1, i + 1)];
  const t = Math.max(0, Math.min(1, (x - i * 100 - 76) / 24));
  return SUELO[i] + (sig - SUELO[i]) * t * t * (3 - 2 * t);
}

export function camino(hasta: number): string {
  const CERDAS = 11;
  const ALTO = 17;
  let azar = 7;
  const rnd = () => ((azar = (azar * 16807) % 2147483647) - 1) / 2147483646;
  const partes: string[] = [];
  for (let j = 0; j < CERDAS; j++) {
    const v = j / (CERDAS - 1);
    const borde = Math.abs(v - 0.5) * 2;
    const f = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
    const banda = (ALTO / CERDAS) * 2;
    let ini = -1 + borde * 4 + rnd() * 3;
    const fin = hasta - borde * 9 - rnd() * 5;
    /* huecos de pincel seco, cada vez más seguidos */
    const cortes: [number, number][] = [];
    for (let x = ini; borde > 0.35 && x < fin; ) {
      x += 70 + rnd() * 160;
      if (x > fin - 10) break;
      cortes.push([ini, x]);
      ini = x + 1.5 + rnd() * 5;
    }
    cortes.push([ini, fin]);
    for (const [a, b] of cortes) {
      const n = Math.max(4, Math.round((b - a) / 5));
      const arriba: string[] = [];
      const abajo: string[] = [];
      for (let k = 0; k <= n; k++) {
        const x = a + ((b - a) * k) / n;
        const punta = Math.min(1, (x - a) / 5, (b - x) / 9);
        const y = suelo(x) + v * ALTO + Math.sin(x * 0.09 + f[0]) * 1.1 + Math.sin(x * 0.23 + f[1]) * 0.7;
        const g = banda * punta * (1 + Math.sin(x * 0.17 + f[2]) * 0.25);
        arriba.push(`${r1(x)} ${r1(y - g / 2)}`);
        abajo.push(`${r1(x)} ${r1(y + g / 2)}`);
      }
      partes.push('M' + arriba.join('L') + 'L' + abajo.reverse().join('L') + 'Z');
    }
  }
  return partes.join('');
}
