/* Foco de luz del puntero sobre las piezas marcadas con [data-foco].

   Escribe dos custom properties y nada más: el pseudoelemento que las usa ya
   está pintado y sólo se le anima la opacidad, así que esto no dispara paint
   ni layout. Los eventos se coalescen en un requestAnimationFrame, o sea un
   escrito por frame como mucho, por más que el puntero mande 300 eventos.

   Sólo se engancha donde hay puntero fino y donde no se pidió menos
   movimiento. En un celular no corre nada. */

export function activarFoco(): void {
  const finoYQuieto =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (!finoYQuieto) return;

  for (const pieza of document.querySelectorAll<HTMLElement>('[data-foco]')) {
    let pendiente = 0;
    let px = 0;
    let py = 0;

    pieza.addEventListener('pointermove', (e) => {
      const r = pieza.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 100;
      py = ((e.clientY - r.top) / r.height) * 100;
      if (pendiente) return;
      pendiente = requestAnimationFrame(() => {
        pendiente = 0;
        pieza.style.setProperty('--mx', px + '%');
        pieza.style.setProperty('--my', py + '%');
      });
    });

    pieza.addEventListener('pointerleave', () => {
      if (pendiente) cancelAnimationFrame(pendiente);
      pendiente = 0;
    });
  }
}
