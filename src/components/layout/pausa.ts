/* El botón del pie que frena todo lo que se mueve solo: los pétalos
   (Sakura.astro mira el atributo) y las animaciones de constante.css (leen
   --pausa). La elección se recuerda; el <head> la estampa antes de pintar. */
export function activarPausa(): void {
  soloCerca();
  const boton = document.querySelector<HTMLButtonElement>('[data-pausa]');
  if (!boton) return;
  const raiz = document.documentElement;
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pausado = () => raiz.dataset.animaciones === 'off';

  const rotular = () => {
    boton.hidden = reducido.matches; // no hay nada que pausar
    boton.textContent = (pausado() ? boton.dataset.pausado : boton.dataset.activo) ?? '';
  };
  rotular();
  reducido.addEventListener('change', rotular);

  boton.addEventListener('click', () => {
    const apagar = !pausado();
    if (apagar) raiz.dataset.animaciones = 'off';
    else delete raiz.dataset.animaciones;
    try {
      if (apagar) localStorage.setItem('animaciones', 'off');
      else localStorage.removeItem('animaciones');
    } catch {
      /* ventana privada: vale para esta visita */
    }
    rotular();
  });
}

/* Cada sección se mueve sólo mientras está cerca de la pantalla. No es un
   detalle: el navegador deja de darle capa propia a lo que quedó lejos, y sus
   animaciones pasan a costar en el hilo principal sin que nadie las vea. */
function soloCerca(): void {
  const mira = new IntersectionObserver(
    (cambios) => {
      for (const c of cambios) c.target.classList.toggle('lejos', !c.isIntersecting);
    },
    { rootMargin: '300px 0px' }
  );
  document.querySelectorAll('main > section, main > .detalle-visual').forEach((s) => mira.observe(s));
}
