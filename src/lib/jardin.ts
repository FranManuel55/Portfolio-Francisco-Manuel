/* El jardín de «Herramientas»: dónde va cada piedra y los surcos de la arena.
   Corre en el build. Los surcos cerca de una piedra la rodean; el resto son
   rectos, como en un karesansui. */

export interface Piedra { x: number; y: number; r: number }
export interface Jardin { w: number; h: number; paso: number; piedras: Piedra[] }

const p = (x: number, y: number, r: number): Piedra => ({ x, y, r });

/* Ocho piedras en cada disposición: tantas como herramientas principales. */
export const ANCHO: Jardin = {
  w: 1200, h: 344, paso: 11,
  piedras: [p(108, 106, 65), p(280, 236, 60), p(438, 98, 58), p(596, 240, 63), p(752, 104, 68), p(888, 246, 57), p(1012, 100, 58), p(1112, 236, 59)],
};
export const ANGOSTO: Jardin = {
  w: 360, h: 392, paso: 8,
  piedras: [p(60, 70, 48), p(182, 58, 42), p(300, 84, 44), p(116, 194, 43), p(246, 206, 49), p(54, 316, 41), p(176, 326, 42), p(300, 328, 43)],
};

/* Ninguna piedra es un círculo: cada una tiene su contorno. */
const contorno = (i: number, t: number): number =>
  1 + 0.05 * Math.cos(2 * t + i * 0.35) + 0.028 * Math.sin(3 * t + i * 2.3) + 0.014 * Math.sin(5 * t + i * 1.1);

const n1 = (n: number) => Math.round(n * 10) / 10;
const VUELTA = Math.PI * 2;

/* El contorno en un dibujo de 200 × 200 con radio 100 (o el que se pida). */
export function silueta(i: number, radio = 100): string {
  const pts: string[] = [];
  for (let k = 0; k < 48; k++) {
    const t = (k / 48) * VUELTA;
    const r = radio * contorno(i, t);
    pts.push(`${n1(r * Math.cos(t))} ${n1(r * Math.sin(t))}`);
  }
  return 'M' + pts.join('L') + 'Z';
}

const vueltas = (i: number) => 3 + ((i * 5) % 3 === 0 ? 1 : 0);

/* `sobra` es cuánto siguen los surcos rectos a cada costado. */
export function surcos({ w, h, paso, piedras }: Jardin, sobra: number): string {
  /* distancia de un punto al borde de la piedra i */
  const lejos = (i: number, x: number, y: number) => {
    const dx = x - piedras[i].x;
    const dy = y - piedras[i].y;
    return Math.hypot(dx, dy) / contorno(i, Math.atan2(dy, dx)) - piedras[i].r;
  };
  const alcance = (i: number) => (vueltas(i) + 0.6) * paso;
  const partes: string[] = [];

  piedras.forEach((q, i) => {
    for (let v = 1; v <= vueltas(i); v++) {
      const N = 72;
      let trazo: string[] = [];
      const cerrar = () => { if (trazo.length > 1) partes.push('M' + trazo.join('L')); trazo = []; };
      for (let k = 0; k <= N; k++) {
        const t = (k / N) * VUELTA;
        const r = (q.r + v * paso) * contorno(i, t);
        const x = q.x + r * Math.cos(t);
        const y = q.y + r * Math.sin(t);
        const pisa = y < 0 || y > h || piedras.some((_, j) => j !== i && lejos(j, x, y) < Math.min(v * paso, alcance(j)));
        if (pisa) cerrar(); else trazo.push(`${n1(x)} ${n1(y)}`);
      }
      cerrar();
    }
  });

  for (let y = paso / 2; y < h; y += paso) {
    let ini: number | null = null;
    for (let x = -sobra; x <= w + sobra; x += 1) {
      const libre = piedras.every((_, i) => lejos(i, x, y) > alcance(i));
      if (libre && ini === null) ini = x;
      if (ini !== null && (!libre || x === w + sobra)) {
        if (x - ini > paso / 2) partes.push(`M${ini} ${y}H${x}`);
        ini = null;
      }
    }
  }
  return partes.join('');
}
