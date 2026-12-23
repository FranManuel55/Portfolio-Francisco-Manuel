/* Las URLs del sitio en un solo lugar, para que la portada, las tarjetas y
   las páginas de proyecto no armen rutas cada una a su manera.

   Los proyectos en inglés tienen id «en/<slug>» (viven en proyectos/en/):
   el slug de la URL es el mismo en los dos idiomas, sólo cambia el prefijo. */

export type Idioma = 'es' | 'en';

export const slugProyecto = (id: string) => id.replace(/^en\//, '');

export const portada = (idioma: Idioma) => (idioma === 'en' ? '/en/' : '/');

export const urlProyecto = (idioma: Idioma, id: string) =>
  `${idioma === 'en' ? '/en' : ''}/proyectos/${slugProyecto(id)}/`;

/* El mismo nombre en la tarjeta y en la página del proyecto: con eso el
   navegador lleva la captura de un lugar al otro al navegar. */
export const nombreTransicion = (id: string) => `obra-${slugProyecto(id)}`;

export const otroIdioma = (idioma: Idioma): Idioma => (idioma === 'en' ? 'es' : 'en');
