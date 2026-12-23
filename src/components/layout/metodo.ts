/* Los cuatro pasos de «Sobre mí».

   Con lugar para fijar la sección (metodo.css, EL RECORRIDO), el paso lo elige
   el scroll: el recorrido se parte en cuatro tramos iguales. Tocar un paso
   lleva a su tramo.

   Si no se fija, igual que en la vitrina el reloj es la pincelada del paso
   actual: cuando termina de pintarse sigue el próximo, y al elegir uno a mano
   queda quieto ahí. */

/* Las mismas condiciones que en metodo.css. */
const MOVIMIENTO = '(prefers-reduced-motion: no-preference)';
const ANCHO = `${MOVIMIENTO} and (min-width: 60rem) and (min-height: 37rem)`;
const ANGOSTO = `${MOVIMIENTO} and (max-width: 59.99rem) and (min-height: 34rem)`;

/* Lo mínimo que se ve cada paso cuando el scroll va muy rápido. */
const MINIMO = 480;

export function activarMetodo(): void {
  const metodo = document.querySelector<HTMLElement>('[data-metodo]');
  if (!metodo) return;
  const pasos = [...metodo.querySelectorAll<HTMLButtonElement>('.paso-metodo')];
  const cabecera = document.querySelector<HTMLElement>('.cabecera');
  let actual = 0;

  const ir = (i: number): void => {
    actual = i % pasos.length;
    metodo.dataset.paso = String(actual + 1);
    pasos.forEach((p, k) => {
      p.dataset.estado = k < actual ? 'hecho' : k === actual ? 'actual' : 'falta';
      if (k === actual) p.setAttribute('aria-current', 'step');
      else p.removeAttribute('aria-current');
    });
  };

  /* ---- el paso según el scroll ---- */
  const ancho = window.matchMedia(ANCHO);
  const angosto = window.matchMedia(ANGOSTO);
  let recorrido: HTMLElement | null = null;
  let objetivo = 0;
  let espera = 0;

  const medidas = (r: HTMLElement) => {
    const caja = r.getBoundingClientRect();
    const alto = cabecera?.offsetHeight ?? 0;
    return { desde: caja.top - alto, largo: caja.height - (window.innerHeight - alto) };
  };

  /* De a un paso por vez, aunque el scroll haya saltado varios: así se llegan
     a ver todos. */
  const caminar = (): void => {
    espera = 0;
    if (!recorrido || objetivo === actual) return;
    ir(actual + Math.sign(objetivo - actual));
    espera = window.setTimeout(caminar, MINIMO);
  };

  const mirar = (): void => {
    if (!recorrido) return;
    const { desde, largo } = medidas(recorrido);
    const tramo = Math.floor((-desde / largo) * pasos.length);
    objetivo = Math.max(0, Math.min(pasos.length - 1, tramo));
    if (!espera) caminar();
  };

  const elegirModo = (): void => {
    recorrido = metodo.closest<HTMLElement>(ancho.matches ? '.recorrido-ancho' : '.recorrido-angosto');
    if (!ancho.matches && !angosto.matches) recorrido = null;
    metodo.toggleAttribute('data-scroll', recorrido !== null);
    mirar();
  };

  pasos.forEach((p, i) => {
    p.disabled = false;
    p.addEventListener('click', () => {
      if (recorrido) {
        const { desde, largo } = medidas(recorrido);
        window.scrollBy({ top: desde + (largo * (i + 0.5)) / pasos.length });
        return;
      }
      metodo.dataset.mano = '';
      ir(i);
    });
  });
  metodo.addEventListener('animationend', (e) => {
    if (!recorrido && e.animationName === 'ventana-pincel') ir(actual + 1);
  });

  ir(0);
  elegirModo();
  ancho.addEventListener('change', elegirModo);
  angosto.addEventListener('change', elegirModo);
  window.addEventListener('scroll', mirar, { passive: true });
  window.addEventListener('resize', mirar, { passive: true });
}
