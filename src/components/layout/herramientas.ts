/* El jardín de «Herramientas»: la piedra que tocás suelta ondas, y las vecinas
   se mecen cuando les llegan. Son animaciones de una sola vez. */
export function activarHerramientas(): void {
  const jardin = document.querySelector<HTMLElement>('[data-jardin]');
  if (!jardin) return;
  const piedras = [...jardin.querySelectorAll<HTMLElement>('.guijarro')];
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');

  const mecer = (p: HTMLElement, cuanto: number, demora: number): void => {
    p.querySelector('.roca')?.animate(
      [{ transform: 'none' }, { transform: `scale(${1 + cuanto})` }, { transform: `scale(${1 - cuanto / 3})` }, { transform: 'none' }],
      { duration: 800, delay: demora, easing: 'ease-in-out' }
    );
  };
  const soltar = (p: HTMLElement, demora = 0): void => {
    p.querySelectorAll('.onda-mano').forEach((o, k) =>
      o.animate(
        [{ transform: 'scale(0.55)', opacity: 0.95 }, { transform: 'scale(1)', opacity: 0 }],
        { duration: 1500, delay: demora + k * 260, easing: 'cubic-bezier(0.2, 0.6, 0.4, 1)' }
      )
    );
    mecer(p, 0.07, demora);
  };

  const tocar = (p: HTMLElement): void => {
    if (reducido.matches) return;
    soltar(p);
    const cerca = p.offsetWidth * 2.2;
    for (const v of piedras) {
      const d = Math.hypot(v.offsetLeft - p.offsetLeft, v.offsetTop - p.offsetTop);
      if (v !== p && d < cerca) mecer(v, 0.035, 120 + (d / cerca) * 420);
    }
  };
  for (const p of piedras) {
    p.addEventListener('pointerenter', () => tocar(p));
  }

  /* La primera vez que se ve, las ondas recorren el jardín. */
  new IntersectionObserver(
    (entradas, ojo) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      ojo.disconnect();
      if (!reducido.matches) piedras.forEach((p, k) => soltar(p, k * 110));
    },
    { threshold: 0.4 }
  ).observe(jardin);
}
