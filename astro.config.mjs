// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // El CSS entero son ~17 KB y el sitio tiene dos páginas: servirlo como hoja
  // externa cuesta una petición que bloquea el render, y el default 'auto'
  // sólo inlinea por debajo de 4 KB. Inlinearlo saca esa petición de la ruta
  // crítica, que es de lo poco que mueve el LCP en un sitio de texto puro.
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()]
  }
});