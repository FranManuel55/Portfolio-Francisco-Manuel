/* Generador de formas de tinta: pinceladas, manchas y ensō.

   Corre en TIEMPO DE BUILD (frontmatter de Astro): el navegador recibe un
   <path> ya calculado, no este código. Con semilla fija, así cada build da
   exactamente la misma forma y no hay saltos entre deploys.

   La pincelada no es un rectángulo con bordes rotos: son varias «cerdas»
   paralelas, cada una con su propio borde irregular, que se cortan antes o
   tienen huecos hacia la cola. Eso es lo que da el pincel seco (kasure, 掠れ)
   típico de la caligrafía japonesa. */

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

const r1 = (n: number) => Math.round(n * 10) / 10;

export interface OpcionesPincelada {
  semilla?: number;
  ancho?: number;   // viewBox
  alto?: number;
  cerdas?: number;
  puntos?: number;  // muestras por cerda
  seco?: number;    // 0..1, cuánto se rompe la cola
  filo?: number;    // largo de la punta de cada cerda; subir en trazos grandes
}

/* Una pincelada horizontal: entra cargada a la izquierda, se afina y se
   seca hacia la derecha. */
export function pincelada(o: OpcionesPincelada = {}): string {
  const {
    semilla = 7, ancho = 1000, alto = 80, cerdas = 14, puntos = 22, seco = 0.6, filo = 1,
  } = o;
  const rnd = azar(semilla);
  const curva = (rnd() - 0.5) * alto * 0.12;
  const centro = (x: number) => alto / 2 + Math.sin(x * Math.PI) * curva;
  /* presión: sube rápido al apoyar el pincel y cae despacio al levantarlo */
  const grosor = (x: number) => {
    const apoyo = Math.min(1, x / 0.06);
    const caida = 1 - 0.45 * Math.pow(x, 1.6);
    return alto * 0.78 * Math.sqrt(apoyo) * caida;
  };

  const tramos: string[] = [];
  for (let j = 0; j < cerdas; j++) {
    const v = j / (cerdas - 1);
    const borde = Math.abs(v - 0.5) * 2; // 0 al centro, 1 en los bordes
    const desde = 0.005 + rnd() * 0.03 + borde * 0.03;
    const hasta = 1 - rnd() * 0.06 - borde * borde * rnd() * 0.3 * (0.5 + seco);

    /* huecos de pincel seco en la mitad final */
    const cortes: [number, number][] = [];
    let ini = desde;
    const nHuecos = Math.floor(rnd() * (1 + seco * 3) * (0.4 + borde));
    for (let h = 0; h < nHuecos; h++) {
      const at = 0.5 + rnd() * 0.45;
      if (at <= ini + 0.05 || at >= hasta - 0.02) continue;
      cortes.push([ini, at]);
      ini = at + 0.01 + rnd() * 0.05;
    }
    if (hasta > ini + 0.02) cortes.push([ini, hasta]);

    /* ruido suave por cerda (suma de senos) en vez de un azar por punto:
       el borde ondula como fibra, no tiembla como serrucho */
    const fA = [rnd(), rnd(), rnd()].map((f) => f * Math.PI * 2);
    const fB = [rnd(), rnd(), rnd()].map((f) => f * Math.PI * 2);
    const ondaA = (x: number) => Math.sin(x * 9 + fA[0]) * 0.5 + Math.sin(x * 23 + fA[1]) * 0.3 + Math.sin(x * 57 + fA[2]) * 0.2;
    const ondaB = (x: number) => Math.sin(x * 11 + fB[0]) * 0.5 + Math.sin(x * 27 + fB[1]) * 0.3 + Math.sin(x * 61 + fB[2]) * 0.2;

    for (const [a, b] of cortes) {
      const arriba: string[] = [];
      const abajo: string[] = [];
      for (let k = 0; k <= puntos; k++) {
        const x = a + ((b - a) * k) / puntos;
        const g = grosor(x);
        const y0 = centro(x) - g / 2 + v * g * (1 - 1 / cerdas);
        const banda = (g / cerdas) * (1.7 + rnd() * 0.5);
        /* las puntas de cada cerda se afinan */
        /* sólo se afinan la entrada y la salida reales del trazo; en los
           huecos el corte es seco, que es como se ve el kasure */
        const punta = Math.min(
          1,
          a === desde || filo > 1 ? (x - a) / (0.015 * filo) : 1,
          b === hasta || filo > 1 ? (b - x) / (0.05 * filo) : 1
        );
        const n1 = ondaA(x) * banda * 0.45;
        const n2 = ondaB(x) * banda * 0.45;
        arriba.push(`${r1(x * ancho)} ${r1(y0 + n1 + banda * (1 - punta) * 0.5)}`);
        abajo.push(`${r1(x * ancho)} ${r1(y0 + n1 * (1 - punta) + n2 * punta + banda * punta + banda * (1 - punta) * 0.5)}`);
      }
      tramos.push('M' + arriba.join('L') + 'L' + abajo.reverse().join('L') + 'Z');
    }
  }
  return tramos.join('');
}

/* Una mancha de tinta que cayó sobre el papel: borde irregular, y unas gotas
   satélite alrededor. viewBox -100 -100 200 200. */
export function mancha(semilla = 3): { nucleo: string; halo: string } {
  const rnd = azar(semilla);
  const contorno = (radio: number, rugosidad: number) => {
    const fases = Array.from({ length: 5 }, () => rnd() * Math.PI * 2);
    const n = 96;
    const pts: string[] = [];
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const r =
        radio *
        (1 +
          0.1 * Math.sin(2 * t + fases[0]) +
          0.07 * Math.sin(3 * t + fases[1]) +
          0.04 * Math.sin(7 * t + fases[2]) * rugosidad +
          0.025 * Math.sin(13 * t + fases[3]) * rugosidad +
          0.015 * Math.sin(29 * t + fases[4]) * rugosidad);
      pts.push(`${r1(Math.cos(t) * r)} ${r1(Math.sin(t) * r)}`);
    }
    return 'M' + pts.join('L') + 'Z';
  };
  /* el halo es el agua que corrió antes que el pigmento: más grande y suave */
  const halo = contorno(84, 0.6);
  let nucleo = contorno(56, 0.9);
  for (let g = 0; g < 7; g++) {
    const t = rnd() * Math.PI * 2;
    const dist = 66 + rnd() * 28;
    const rr = 1.2 + rnd() * 4;
    const cx = r1(Math.cos(t) * dist);
    const cy = r1(Math.sin(t) * dist);
    nucleo += `M${r1(cx - rr)} ${cy}a${r1(rr)} ${r1(rr)} 0 1 0 ${r1(rr * 2)} 0a${r1(rr)} ${r1(rr)} 0 1 0 ${r1(-rr * 2)} 0Z`;
  }
  return { nucleo, halo };
}

/* Ensō (円相): el círculo de un solo trazo del zen. Abre grueso, se afina y
   deja el hueco final sin cerrar. viewBox -100 -100 200 200. */
export function enso(semilla = 11): string {
  const rnd = azar(semilla);
  const inicio = -Math.PI * 0.62;
  const recorrido = Math.PI * 2 * 0.9;
  const n = 90;
  const fuera: string[] = [];
  const dentro: string[] = [];
  for (let i = 0; i <= n; i++) {
    const p = i / n;
    const t = inicio + p * recorrido;
    const radio = 78 + Math.sin(p * Math.PI * 2 + 1) * 3;
    const g = (p < 0.05 ? 6 + (p / 0.05) * 10 : 16 - p * 12) * (0.92 + rnd() * 0.16);
    fuera.push(`${r1(Math.cos(t) * (radio + g / 2))} ${r1(Math.sin(t) * (radio + g / 2))}`);
    dentro.push(`${r1(Math.cos(t) * (radio - g / 2))} ${r1(Math.sin(t) * (radio - g / 2))}`);
  }
  let d = 'M' + fuera.join('L') + 'L' + dentro.reverse().join('L') + 'Z';
  /* tres cerdas sueltas en la cola: el pincel ya casi sin tinta */
  for (let s = 0; s < 3; s++) {
    const off = (s - 1) * 4.5;
    const desde = 0.72 + rnd() * 0.06;
    const hasta = 0.93 + rnd() * 0.04;
    const a: string[] = [];
    const b: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const p = desde + ((hasta - desde) * i) / 24;
      const t = inicio + p * Math.PI * 2;
      const radio = 78 + off + Math.sin(p * Math.PI * 2 + 1) * 3;
      const g = 1.2 + rnd() * 0.8;
      a.push(`${r1(Math.cos(t) * (radio + g))} ${r1(Math.sin(t) * (radio + g))}`);
      b.push(`${r1(Math.cos(t) * radio)} ${r1(Math.sin(t) * radio)}`);
    }
    d += 'M' + a.join('L') + 'L' + b.reverse().join('L') + 'Z';
  }
  return d;
}
