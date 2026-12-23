/* Las pestañas de la vitrina de proyectos.

   El avance solo no tiene reloj propio: lo marca la pincelada que se pinta
   debajo del nombre (vitrina.css). Cuando termina, pasa al siguiente. Así lo
   que ves es exactamente el tiempo que falta, y todo lo que frena la animación
   (mouse encima, foco, botón de pausa, sección lejos) frena también el avance.
   Apenas elegís uno vos, deja de avanzar. */
export function activarVitrina(): void {
  const vitrina = document.querySelector<HTMLElement>('[data-vitrina]');
  const lista = vitrina?.querySelector<HTMLElement>('[data-vitrina-lista]');
  if (!vitrina || !lista) return;
  const tabs = [...lista.querySelectorAll<HTMLButtonElement>('.ficha-tab')];
  const piezas = [...vitrina.querySelectorAll<HTMLElement>('.pieza')];
  let actual = 0;

  lista.setAttribute('role', 'tablist');
  tabs.forEach((t, i) => {
    t.setAttribute('role', 'tab');
    t.id = `proyecto-tab-${i}`;
    t.setAttribute('aria-controls', `proyecto-panel-${i}`);
    piezas[i].id = `proyecto-panel-${i}`;
    piezas[i].setAttribute('role', 'tabpanel');
    piezas[i].setAttribute('aria-labelledby', t.id);
  });

  const mostrar = (i: number): void => {
    actual = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => {
      const si = k === actual;
      t.setAttribute('aria-selected', String(si));
      t.toggleAttribute('data-activa', si);
      t.tabIndex = si ? 0 : -1;
      /* inert: lo que no se ve tampoco se tabula ni se lee */
      piezas[k].inert = !si;
      piezas[k].dataset.lado = si ? 'activa' : k < actual ? 'antes' : 'despues';
    });
  };
  /* Al volver de un caso se retoma el proyecto que estabas mirando, no el
     primero. Sin almacenamiento (modo privado estricto) arranca de cero. */
  let inicial = 0;
  try {
    inicial = Number(sessionStorage.getItem('vitrina') ?? 0) || 0;
    sessionStorage.removeItem('vitrina');
  } catch { /* sin almacenamiento */ }
  mostrar(inicial);
  vitrina.querySelectorAll('.pieza-enlaces .boton-sec').forEach((a) =>
    a.addEventListener('click', () => {
      try { sessionStorage.setItem('vitrina', String(actual)); } catch { /* sin almacenamiento */ }
    }));

  const elegir = (i: number): void => {
    vitrina.dataset.mano = '';
    mostrar(i);
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => elegir(i)));
  lista.addEventListener('keydown', (e) => {
    const a = { ArrowDown: actual + 1, ArrowRight: actual + 1, ArrowUp: actual - 1, ArrowLeft: actual - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (a === undefined) return;
    e.preventDefault();
    elegir(a);
    tabs[actual].focus();
  });
  lista.addEventListener('animationend', (e) => {
    if (e.animationName === 'ventana-pincel') mostrar(actual + 1);
  });

  /* Las pantallas que esperan fuera del marco están recortadas, y el navegador
     no carga una imagen diferida que no se ve: aparecerían en negro. Se piden
     todas juntas cuando la sección se acerca. */
  new IntersectionObserver((entradas, ojo) => {
    if (!entradas.some((e) => e.isIntersecting)) return;
    vitrina.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
    ojo.disconnect();
  }, { rootMargin: '900px' }).observe(vitrina);

  /* En el celular se pasa deslizando el dedo. */
  let x0 = 0;
  let y0 = 0;
  vitrina.addEventListener('touchstart', (e) => {
    x0 = e.changedTouches[0].clientX;
    y0 = e.changedTouches[0].clientY;
  }, { passive: true });
  const soltar = (): void => {
    delete vitrina.dataset.arrastra;
    vitrina.style.removeProperty('--dedo');
  };
  vitrina.addEventListener('touchmove', (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (e.touches.length > 1) return soltar();
    if (!('arrastra' in vitrina.dataset) && (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.5)) return;
    vitrina.dataset.arrastra = '';
    vitrina.style.setProperty('--dedo', `${Math.round(dx * 0.45)}px`);
  }, { passive: true });
  vitrina.addEventListener('touchcancel', soltar, { passive: true });
  vitrina.addEventListener('touchend', (e) => {
    const iba = 'arrastra' in vitrina.dataset;
    soltar();
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (iba && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) elegir(actual + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* Profundidad: con el mouse, el celular se corre más que la compu. */
  let pedido = 0;
  vitrina.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    cancelAnimationFrame(pedido);
    pedido = requestAnimationFrame(() => {
      const r = vitrina.getBoundingClientRect();
      vitrina.style.setProperty('--nx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      vitrina.style.setProperty('--ny', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }, { passive: true });
}
