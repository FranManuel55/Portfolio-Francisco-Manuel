/* Sección activa en la nav + altura real de la cabecera fija.

   Son dos cosas y las dos son necesarias por la misma razón: la cabecera
   ahora es sticky.

   1. ALTURA. `scroll-padding-top` tiene que valer exactamente lo que mide la
      barra, o cada ancla aterriza debajo de ella y el elemento enfocado queda
      tapado (WCAG 2.4.11 Focus Not Obscured). Un valor fijo en el CSS mentiría
      en cuanto la nav envuelva en dos filas, así que se mide con un
      ResizeObserver y se escribe en una custom property.

   2. SECCIÓN ACTIVA. Es información de orientación real, no decoración, así
      que va al árbol de accesibilidad con aria-current y no sólo como color.
      Un IntersectionObserver no basta por sí solo para «cuál está arriba»:
      con secciones más altas que el viewport puede no haber ninguna
      intersectando el umbral, así que se elige la última cuyo tope ya pasó
      la línea de la cabecera. */

export function activarNav(): void {
  const cabecera = document.querySelector<HTMLElement>('.cabecera');
  const nav = document.querySelector<HTMLElement>('.nav-anclas');
  if (!cabecera || !nav) return;

  const raiz = document.documentElement;

  /* ---- 1. altura real de la cabecera ---- */
  const medir = () => {
    raiz.style.setProperty('--altura-cabecera', cabecera.offsetHeight + 'px');
  };
  medir();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(medir).observe(cabecera);
  } else {
    window.addEventListener('resize', medir, { passive: true });
  }

  /* ---- 2. sección activa ---- */
  const enlaces = [...nav.querySelectorAll<HTMLAnchorElement>('.nav-enlace')];
  const pares = enlaces
    .map((a) => {
      const id = a.getAttribute('href')?.slice(1) ?? '';
      const seccion = document.getElementById(id);
      return seccion ? { a, seccion } : null;
    })
    .filter((x): x is { a: HTMLAnchorElement; seccion: HTMLElement } => x !== null);

  if (!pares.length) return;

  const marca = document.createElement('span');
  marca.className = 'nav-marca';
  marca.setAttribute('aria-hidden', 'true');
  nav.appendChild(marca);

  let actual: HTMLAnchorElement | null = null;

  function pintar(): void {
    /* Más que el 1rem de scroll-padding-top: si no, al llegar por un ancla
       queda marcada la sección anterior. */
    const linea = cabecera!.offsetHeight + 24;
    /* En el héroe no hay sección activa: arranca en null, no en la primera. */
    let elegido: (typeof pares)[number] | null = null;
    for (const par of pares) {
      if (par.seccion.getBoundingClientRect().top <= linea) elegido = par;
    }

    /* Al final de la página gana la última, aunque su tope no haya llegado:
       si no, la última sección nunca se marca y el usuario cree que la nav
       está rota. */
    const alFinal =
      window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    if (alFinal) elegido = pares[pares.length - 1];

    if ((elegido?.a ?? null) === actual) return;
    actual = elegido?.a ?? null;

    for (const { a } of pares) a.removeAttribute('aria-current');
    if (!elegido) {
      marca.style.opacity = '0';
      return;
    }
    elegido.a.setAttribute('aria-current', 'true');

    const r = elegido.a.getBoundingClientRect();
    const rn = nav!.getBoundingClientRect();
    /* La marca mide 1 px y se escala al ancho del enlace: así se desliza de
       una sección a la otra animando sólo transform, nunca width ni left. */
    marca.style.transform = `translateX(${r.left - rn.left}px) scaleX(${r.width})`;
    marca.style.opacity = '1';
  }

  let pendiente = 0;
  const alScroll = () => {
    if (pendiente) return;
    pendiente = requestAnimationFrame(() => {
      pendiente = 0;
      pintar();
    });
  };

  pintar();
  window.addEventListener('scroll', alScroll, { passive: true });
  window.addEventListener('resize', alScroll, { passive: true });
}
