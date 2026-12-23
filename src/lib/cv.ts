import { existsSync } from 'node:fs';
import { join } from 'node:path';

/* Fuente de verdad única sobre si hay CV publicado, chequeada contra el
   filesystem en tiempo de build y no contra una bandera en un YAML.

   De acá dependen DOS cosas, y por eso vive en un solo lugar:
   1. Que el botón de CV exista. Un primario que devuelve 404 liquida la
      credibilidad del sitio en un tap.
   2. Cuál de las dos acciones es el relleno de acento. El presupuesto de la
      dirección A es de DOS rellenos en toda la página (Inicio y Contacto):
      si hay CV, el relleno es el CV y el mailto queda secundario; si no hay,
      el mailto asciende a primario. Nunca cuatro rellenos, nunca un hueco. */
export const hayCv = existsSync(join(process.cwd(), 'public', 'cv.pdf'));
