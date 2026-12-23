/* La cordillera en tinta. Corre en TIEMPO DE BUILD, como pincel.ts: el
   navegador recibe paths ya calculados, y con semilla fija cada build da el
   mismo perfil.

   Cada cadena parte de unas pocas cumbres puestas a mano (la composición) y
   se quiebra por desplazamiento de punto medio (la textura de roca). Las
   pinceladas de sombra caen siempre sobre la ladera derecha: con una sola
   luz el perfil deja de ser un recorte y se lee como volumen. */

function azar(semilla: number) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Punto = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;

export interface Cadena {
  perfil: string; // área cerrada hasta la base
  sombra: string; // pinceladas de ladera
}

export function cadena(
  cumbres: Punto[],
  { semilla = 1, rugosidad = 0.2, pasos = 5, base = 600, sombras = 0 } = {}
): Cadena {
  const rnd = azar(semilla);
  let pts = cumbres;
  let amp = rugosidad;
  for (let s = 0; s < pasos; s++) {
    const sig: Punto[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      const largo = Math.hypot(x1 - x0, y1 - y0);
      sig.push(pts[i], [
        (x0 + x1) / 2 + (rnd() - 0.5) * largo * 0.12,
        (y0 + y1) / 2 + (rnd() - 0.5) * largo * amp,
      ]);
    }
    sig.push(pts[pts.length - 1]);
    pts = sig;
    amp *= 0.92;
  }
  const linea = pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
  const perfil = `M${linea}L${r1(pts[pts.length - 1][0])} ${base}L${r1(pts[0][0])} ${base}Z`;

  let sombra = '';
  for (let k = 0; k < sombras; k++) {
    const i = 2 + Math.floor(rnd() * (pts.length - 6));
    /* algunas nacen más abajo que la cresta: cubren toda la ladera */
    const x = pts[i][0];
    const y0 = pts[i][1];
    const y = y0 + rnd() ** 2 * 46;
    const baja = pts[i + 3][1] - y0; // > 0: la ladera cae hacia la derecha
    if (baja < 1) continue;
    /* cortas y finas, siguiendo la pendiente: textura de roca, no rayones */
    const largo = 10 + rnd() ** 2 * 78;
    const dx = largo * (0.55 + rnd() * 0.5);
    const g = 0.6 + rnd() * 2;
    const cx = x + dx * 0.4;
    const cy = y + largo * 0.6;
    sombra += `M${r1(x)} ${r1(y + 1)}Q${r1(cx + g)} ${r1(cy)} ${r1(x + dx)} ${r1(y + largo)}Q${r1(cx - g)} ${r1(cy + g)} ${r1(x)} ${r1(y + 1)}Z`;
  }
  return { perfil, sombra };
}
