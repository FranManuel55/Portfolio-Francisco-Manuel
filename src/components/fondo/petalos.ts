/* Los pétalos, sin nada del DOM: así el mismo código corre en un worker
   (petalos.worker.ts) o, si el navegador no sabe, en la página.

   Por qué un worker: pedir un cuadro por vez en la página obligaba a todas
   las animaciones de CSS a pasar por el hilo principal, que quedaba ocupado
   más de la mitad del tiempo. Afuera, la página queda libre. */

export type Orden =
  | { tipo: 'medir'; ancho: number; alto: number; dpr: number }
  | { tipo: 'tema'; claro: boolean }
  | { tipo: 'scroll'; d: number }
  | { tipo: 'andar'; si: boolean }
  | { tipo: 'borrar' };

type Petalo = {
  x: number; y: number;
  tam: number;
  vy: number; vx: number;
  giro: number; vGiro: number;
  vuelta: number; vVuelta: number;
  vaiven: number; vVaiven: number;
  tono: number;
};

type Lienzo = HTMLCanvasElement | OffscreenCanvas;
type Pluma = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/* Sobre el papel claro hace falta un rosa más cargado que sobre la tinta. */
const OSCURO = { base: '240, 112, 150', medio: '250, 165, 188', punta: '255, 218, 227' };
const CLARO = { base: '205, 70, 112', medio: '228, 116, 148', punta: '240, 160, 182' };

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export function crearPetalos(lienzo: Lienzo): (o: Orden) => void {
  const posible = lienzo.getContext('2d') as Pluma | null;
  if (!posible) return () => {};
  const ctx: Pluma = posible;

  let ancho = 0;
  let alto = 0;
  let petalos: Petalo[] = [];
  let raf = 0;
  let ultimo = 0;
  let empuje = 0;
  let tinte = OSCURO;

  function crear(alturaInicial = false): Petalo {
    const tam = rnd(13, 25);
    return {
      x: rnd(0.02, 1.06) * ancho,
      y: alturaInicial ? rnd(0, 1) * alto : rnd(-0.1, -0.03) * alto,
      tam,
      vy: tam * rnd(1.1, 1.6), // los grandes están más cerca: caen más rápido
      vx: rnd(-12, 2),
      giro: rnd(0, Math.PI * 2),
      vGiro: rnd(-0.22, 0.22),
      vuelta: rnd(0, Math.PI * 2),
      vVuelta: rnd(0.45, 1.05),
      vaiven: rnd(0, Math.PI * 2),
      vVaiven: rnd(0.8, 1.4),
      tono: rnd(0, 1),
    };
  }

  /* La forma del pétalo: angosto en la base, ancho arriba y con la muesca de
     la flor de cerezo. No es plano: tiene el eje curvo, así que visto de
     costado queda una medialuna y no un palito. */
  function dibujar(p: Petalo): void {
    const t = p.tam;
    const frente = Math.cos(p.vuelta);
    const ancho3d = Math.max(0.2, Math.abs(frente)) * (frente < 0 ? -1 : 1);
    const curva = Math.sin(p.vuelta) * 0.24 * t;
    /* u, v en unidades del pétalo → pantalla, con el eje doblado */
    const X = (u: number, v: number) => u * t * ancho3d + curva * (1 - 4 * v * v);
    const c = (u1: number, v1: number, u2: number, v2: number, u: number, v: number) =>
      ctx.bezierCurveTo(X(u1, v1), v1 * t, X(u2, v2), v2 * t, X(u, v), v * t);

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.giro + Math.sin(p.vaiven) * 0.55);

    ctx.beginPath();
    ctx.moveTo(X(0, 0.5), t * 0.5);
    c(-0.2, 0.4, -0.46, 0.08, -0.4, -0.2);
    c(-0.36, -0.4, -0.2, -0.52, -0.11, -0.5);
    c(-0.07, -0.44, -0.03, -0.38, 0, -0.33);
    c(0.03, -0.38, 0.07, -0.44, 0.11, -0.5);
    c(0.2, -0.52, 0.36, -0.4, 0.4, -0.2);
    c(0.46, 0.08, 0.2, 0.4, 0, 0.5);
    ctx.closePath();

    /* Más cargado en la base y casi blanco en la punta. Van translúcidos:
       pasan por delante de todo y lo de abajo se sigue leyendo. */
    const alfa = 0.46 + p.tono * 0.16;
    const g = ctx.createLinearGradient(0, t * 0.5, 0, -t * 0.5);
    g.addColorStop(0, `rgba(${tinte.base}, ${alfa + 0.14})`);
    g.addColorStop(0.45, `rgba(${tinte.medio}, ${alfa})`);
    g.addColorStop(1, `rgba(${tinte.punta}, ${alfa})`);
    ctx.fillStyle = g;
    ctx.fill();

    /* La nervadura, sólo de frente y en los grandes. */
    if (Math.abs(frente) > 0.45 && t > 15) {
      ctx.beginPath();
      ctx.moveTo(X(0, 0.42), t * 0.42);
      ctx.quadraticCurveTo(X(0, 0.1), t * 0.1, X(0, -0.16), -t * 0.16);
      ctx.strokeStyle = `rgba(${tinte.base}, 0.4)`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
    ctx.restore();
  }

  function pintar(): void {
    ctx.clearRect(0, 0, ancho, alto);
    petalos.forEach(dibujar);
  }

  function avanzar(ahora: number): void {
    const dt = Math.max(0, Math.min((ahora - ultimo) / 1000, 0.05));
    ultimo = ahora;
    empuje *= 0.92; // el empuje del scroll se disipa solo
    for (const p of petalos) {
      /* Se hamacan: van de lado a lado y frenan en cada punta, como una hoja. */
      p.vaiven += p.vVaiven * dt;
      const lado = Math.cos(p.vaiven);
      p.y += (p.vy * (0.65 + 0.6 * lado * lado) + empuje) * dt;
      p.x += (p.vx + lado * p.tam * 1.3) * dt;
      p.giro += p.vGiro * dt;
      p.vuelta += p.vVuelta * dt;
      if (p.y > alto + 40 || p.x < -60 || p.x > ancho + 60) Object.assign(p, crear());
    }
    pintar();
    raf = requestAnimationFrame(avanzar);
  }

  return (o) => {
    if (o.tipo === 'medir') {
      ({ ancho, alto } = o);
      lienzo.width = Math.round(ancho * o.dpr);
      lienzo.height = Math.round(alto * o.dpr);
      ctx.setTransform(o.dpr, 0, 0, o.dpr, 0, 0);
      const cuantos = ancho < 768 ? 8 : ancho < 1400 ? 14 : 18;
      petalos = Array.from({ length: cuantos }, () => crear(true));
      pintar();
    } else if (o.tipo === 'tema') {
      tinte = o.claro ? CLARO : OSCURO;
      if (!raf) pintar();
    } else if (o.tipo === 'scroll') {
      /* topeado: un scroll violento no tiene que volverse una ventisca */
      empuje = Math.max(-90, Math.min(140, empuje + o.d * 1.6));
    } else if (o.tipo === 'andar') {
      cancelAnimationFrame(raf);
      raf = 0;
      if (o.si) {
        ultimo = performance.now();
        raf = requestAnimationFrame(avanzar);
      }
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
      ctx.clearRect(0, 0, ancho, alto);
    }
  };
}
