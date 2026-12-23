import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
/* El `z` sale de `astro/zod`, no de `astro:content` (deprecado en Astro 7) ni
   del paquete `zod` suelto. */
import { z } from 'astro/zod';

/* Va en la raíz de src/, NO dentro de src/content/. En Astro 7 el `loader` es
   obligatorio: ya no existe la colección por convención de carpeta. */

/* Rótulos de interfaz y metadatos del <head>. Existe para que ningún .astro
   lleve una frase escrita a mano: AGENTS.md pide los textos separados del
   diseño, y eso incluye los rótulos de la navegación y del conmutador. */
const sitio = defineCollection({
  loader: file('src/content/sitio.yaml'),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    nombre: z.string(),
    saltoContenido: z.string(),
    temaClaro: z.string(),
    temaOscuro: z.string(),
    temaRotulo: z.string(),
    movRotulo: z.string(),
    movActivo: z.string(),
    movPausado: z.string(),
    heroePerfil: z.string(),
    heroeEstado: z.string(),
    piePie: z.string(),
    botonCv: z.string(),
    botonEscribime: z.string(),
    rotuloProceso: z.string(),
    rotuloCifras: z.string(),
    contactoTitulo: z.string(),
    contactoBajada: z.string(),
    /* Rótulos de interfaz que antes estaban escritos a mano en la portada:
       con dos idiomas, ninguna frase puede vivir en un .astro. */
    rotuloSecciones: z.string(),
    rotuloInicio: z.string(),
    rotuloFicha: z.string(),
    menu: z.string(),
    secciones: z.object({
      proyectos: z.string(),
      sobreMi: z.string(),
      experiencia: z.string(),
      herramientas: z.string(),
      contacto: z.string(),
    }),
    meses: z.array(z.string()).length(12),
    rangoA: z.string(),
    actualidad: z.string(),
    hoy: z.string(),
    egreso: z.string(),
    experienciaFrase: z.string(),
    creditoAntes: z.string(),
    creditoDespues: z.string(),
    volverArriba: z.string(),
    /* El enlace a la otra versión del sitio */
    idiomaOtroHref: z.string(),
    idiomaOtroLang: z.string(),
    idiomaOtroRotulo: z.string(),
    idiomaOtroNombre: z.string(),
    verProyecto: z.string(),
    verCaso: z.string(),
    verSitio: z.string(),
    verRepo: z.string(),
    volverProyectos: z.string(),
    rotuloEquipo: z.string(),
    rotuloGaleria: z.string(),
    rotuloCarta: z.string(),
    rotuloOtrosProyectos: z.string(),
    nuevaPestana: z.string(),
    rotuloEstado: z.string(),
    rotuloPeriodo: z.string(),
    categorias: z.object({ institucional: z.string(), facultad: z.string(), cliente: z.string() }),
    rotuloProblema: z.string(),
    rotuloRelevamiento: z.string(),
    rotuloRequerimientos: z.string(),
    rotuloDecision: z.string(),
    rotuloSolucion: z.string(),
    rotuloResultado: z.string(),
    rotuloRol: z.string(),
    rotuloStack: z.string(),
    nav: z.array(
      z.object({ href: z.string(), ordinal: z.string(), rotulo: z.string() })
    ),
    errorTitulo: z.string(),
    errorLinea: z.string(),
    errorVolver: z.string(),
  }),
});

const perfil = defineCollection({
  loader: file('src/content/perfil.yaml'),
  schema: z.object({
    titular: z.string(),
    titularResalte: z.string(),
    pruebaDestacada: z.string(),
    lema: z.string(),
    ficha: z.array(z.object({ etiqueta: z.string(), valor: z.string() })),
    cifras: z.array(z.object({ valor: z.string(), texto: z.string() })),
    proceso: z.array(z.object({ titulo: z.string(), texto: z.string() })).length(4),
    /* El ejemplo que recorre los cuatro pasos (Metodo.astro): cuatro piezas,
       que son los lugares que tiene la escena. */
    escena: z.object({
      alt: z.string(),
      nota: z.string(),
      pregunta: z.string(),
      hoja: z.string(),
      piezas: z.array(z.object({ dicho: z.string(), requisito: z.string(), pantalla: z.string() })).length(4),
    }),
  }),
});

const esquemaExperiencia = z.object({
    tipo: z.enum(['formacion', 'trabajo']),
    rol: z.string(),
    organizacion: z.string(),
    /* YYYY-MM. `hasta: null` cuando sigue vigente. El orden se deriva de la
       fecha, no se mantiene a mano: un campo `orden` numérico paralelo se
       desincroniza del contenido en cuanto alguien agrega una entrada. */
    desde: z.string().regex(/^\d{4}(-\d{2})?$/),
    hasta: z.string().regex(/^\d{4}-\d{2}$/).nullable(),
    detalle: z.array(z.string()),
    /* El dibujo que la representa en el camino (ui/Dibujo.astro). */
    dibujo: z.enum(['libros', 'agenda', 'casa', 'web', 'estante']),
    /* Año en que se espera terminar: es la última etapa del camino. */
    previsto: z.number().int().optional(),
    /* id del proyecto que lo muestra (src/content/proyectos). */
    caso: z.string().optional(),
});


const experiencia = defineCollection({
  loader: file('src/content/experiencia.yaml'),
  schema: esquemaExperiencia,
});
const experienciaEn = defineCollection({
  loader: file('src/content/experiencia.en.yaml'),
  schema: esquemaExperiencia,
});

const esquemaHerramientas = z.object({
  rotulo: z.string(),
  items: z.array(z.string()),
  orden: z.number(),
});
const herramientas = defineCollection({
  loader: file('src/content/herramientas.yaml'),
  schema: esquemaHerramientas,
});
const herramientasEn = defineCollection({
  loader: file('src/content/herramientas.en.yaml'),
  schema: esquemaHerramientas,
});

const esquemaEnlaces = z.object({
  rotulo: z.string(),
  valor: z.string(),
  href: z.string(),
  tipo: z.enum(['correo', 'perfil', 'archivo']),
  orden: z.number(),
});
const enlaces = defineCollection({
  loader: file('src/content/enlaces.yaml'),
  schema: esquemaEnlaces,
});
const enlacesEn = defineCollection({
  loader: file('src/content/enlaces.en.yaml'),
  schema: esquemaEnlaces,
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  /* La forma con contexto, para que `image()` optimice las miniaturas con
     astro:assets. Un string no se optimiza. */
  schema: ({ image }) =>
    z.object({
      /* Los proyectos en inglés viven en proyectos/en/ con idioma: en. */
      idioma: z.enum(['es', 'en']).default('es'),
      titulo: z.string(),
      /* Para las pestañas en pantallas angostas: una o dos palabras. */
      tituloCorto: z.string().optional(),
      resumen: z.string(),
      periodo: z.string(),
      estado: z.string(), // «En uso» — texto, nunca un chip de color
      /* Vacío mientras Francisco no confirme cuál fue su parte: la página
         no muestra el bloque antes que inventarlo. */
      rol: z.string().default(''),
      /* De dónde sale el proyecto: ordena la grilla y se muestra como rótulo. */
      categoria: z.enum(['institucional', 'facultad', 'cliente']),
      /* Quién más trabajó. Se dice siempre que no fue individual. */
      equipo: z.string().optional(),
      stack: z.array(z.string()),
      orden: z.number(),

      /* Los seis bloques del caso que pide la fase 4. Van acá y no en el
         cuerpo Markdown porque el componente los renderiza como un <dl> de
         seis <dt>/<dd>, y un <Content /> no se puede partir en seis <dd>.
         Opcionales: hoy están vacíos y se completan después de la entrevista,
         que AGENTS.md exige antes de redactar. */
      problema: z.string().optional(),
      relevamiento: z.string().optional(),
      /* En un proyecto de datos el segundo bloque no es un relevamiento con
         usuarios sino de dónde salen los datos: cada proyecto puede renombrarlo. */
      rotuloRelevamiento: z.string().optional(),
      requerimientos: z.array(z.string()).default([]),
      decision: z.string().optional(),
      solucion: z.string().optional(),
      resultado: z.string().optional(),

      /* `claro` = la estructura SE ABRE: el bloque pasa a ancho completo
         sobre la superficie honda, sin pilares y con densidad de rojo CERO.
         Es como se marca el caso del Notti: por presencia, no por ausencia.
         «Noten que acá no hay acento» es una lectura que nadie hace en un
         escaneo de cuarenta segundos. */
      superficie: z.enum(['papel', 'claro']).default('papel'),

      diagrama: z.boolean().default(false),
      /* Pasos del diagrama de flujo genérico, por idioma. */
      diagramaRotulo: z.string().optional(),
      pasos: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
      notaConfidencialidad: z.string().optional(),
      /* Mientras no haya captura, el marco muestra este rotulo. Decirlo es
         mejor que un mockup de relleno, y reserva el espacio igual. */
      tituloHueco: z.string().default('Captura pendiente'),
      notaHueco: z.string().default(''),
      /* Carta de quien usa el sistema: cita textual e imagen ya anonimizada. */
      carta: z
        .object({ cita: z.string(), firma: z.string(), imagen: image(), alt: z.string().min(1), nota: z.string() })
        .optional(),
      /* La vitrina de la portada muestra pocos y fuertes; el resto se llega
         desde «Otros proyectos». */
      enPortada: z.boolean().default(true),
      /* Pantallas reales para la compu (16:10) y el celular (1:2): tres y tres,
         que es lo que espera la animación de recorrido (vitrina.css). */
      vitrina: z.object({ compu: z.array(image()).length(3), celu: z.array(image()).length(3) }).optional(),
      miniatura: image().optional(),
      miniaturaAlt: z.string().optional(),
      /* Ausente mientras no haya destino real. Nunca un enlace sin destino.
         Regex en vez de .url(), que está deprecado en el zod de Astro 7. */
      enlace: z.string().regex(/^https?:\/\/\S+$/).optional(),
      repo: z.string().regex(/^https?:\/\/\S+$/).optional(),
      /* Capturas para la página del proyecto, cada una con su texto
         alternativo y un pie que dice qué se está viendo. */
      galeria: z
        .array(z.object({ src: image(), alt: z.string().min(1), pie: z.string() }))
        .default([]),
    })
    /* Si hay miniatura tiene que haber alt, y el build falla si falta. Antes
       el componente hacía `alt={d.miniaturaAlt ?? ''}`, y ese `?? ''`
       desactivaba el propio guard de alt de astro:assets: una imagen sin
       describir pasaba el build en silencio. */
    .refine((p) => !p.miniatura || (p.miniaturaAlt && p.miniaturaAlt.length > 0), {
      message: 'Si el proyecto tiene `miniatura`, necesita `miniaturaAlt` con el texto alternativo.',
      path: ['miniaturaAlt'],
    }),
});

export const collections = {
  sitio,
  perfil,
  experiencia,
  experienciaEn,
  herramientas,
  herramientasEn,
  enlaces,
  enlacesEn,
  proyectos,
};
