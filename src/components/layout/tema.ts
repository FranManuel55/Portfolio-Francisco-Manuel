/* Conmutador de modo claro / oscuro.

   - El sitio arranca en OSCURO para todos, sin mirar la preferencia del
     sistema. Al tocar el botón, la elección queda en localStorage y el script
     bloqueante del <head> la estampa antes del primer pintado: sin parpadeo.
   - aria-pressed dice si el modo oscuro está activo: es un botón de alternar,
     no dos botones.
   - Al cambiar, el tema nuevo se derrama desde el botón como tinta, con la
     View Transitions API. Si el navegador no la tiene, o se pidió menos
     movimiento, cambia en el acto: el feedback es el cambio mismo. */

const CLAVE = 'tema';

export function activarTema(): void {
  const boton = document.querySelector<HTMLButtonElement>('[data-tema]');
  if (!boton) return;

  const raiz = document.documentElement;
  const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Oscuro salvo elección explícita de claro. */
  const esOscuro = () => raiz.getAttribute('data-theme') !== 'light';

  const reflejar = () => boton.setAttribute('aria-pressed', String(esOscuro()));

  const aplicar = (oscuro: boolean) => {
    raiz.setAttribute('data-theme', oscuro ? 'dark' : 'light');
    try {
      localStorage.setItem(CLAVE, oscuro ? 'dark' : 'light');
    } catch {
      /* ventana privada: el cambio vale para esta visita */
    }
    reflejar();
  };

  boton.addEventListener('click', () => {
    const destino = !esOscuro();
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition || menosMovimiento.matches) {
      aplicar(destino);
      return;
    }

    /* La mancha nace en el centro del botón y crece hasta cubrir la esquina
       más lejana de la ventana. */
    const r = boton.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    raiz.style.setProperty('--tinta-x', x + 'px');
    raiz.style.setProperty('--tinta-y', y + 'px');
    raiz.style.setProperty('--tinta-r', radio + 'px');

    /* La clase separa este derrame del fundido entre páginas, que usa los
       mismos pseudo-elementos. */
    raiz.classList.add('cambia-tema');
    doc
      .startViewTransition(() => aplicar(destino))
      .finished.finally(() => raiz.classList.remove('cambia-tema'));
  });

  reflejar();
  boton.hidden = false;
}
