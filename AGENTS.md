# Portfolio de Francisco Manuel

Instrucciones para el agente que construye este proyecto. Seguilas en cada sesión.
Hablá en español de Argentina (vos).

## Objetivo
Portfolio para conseguir pasantía o puesto de **Analista de Sistemas**.
Público: RRHH y líderes técnicos.

## Cómo trabajar
- Revisá primero el estado actual del repo y decí en qué fase está.
- Una fase por vez. Al terminar: corré `npm run build`, resumí los cambios y esperá el OK.
- No inventes datos, métricas, proyectos ni testimonios. Si falta algo, preguntá.
- No instales dependencias sin explicar para qué.
- No publiques ni hagas push sin pedir permiso.

## Stack
Astro (última versión), TypeScript, Tailwind. Sitio estático.
Sin React salvo que una función lo necesite.
Si el proyecto no existe, crealo sin borrar este archivo ni `material/`.

## Diseño
- Sobrio y profesional, mobile first, una tipografía y un color de acento.
- Modo claro y oscuro, contraste AA, navegable con teclado.
- Sin barras de porcentaje de habilidades ni degradados genéricos.
- Las animaciones tienen que tener una función declarada: orientar, jerarquizar, dar
  feedback, revelar estructura o marcar progreso. La que no entra en ninguna de esas
  cinco es decoración suelta y no va. Muchas animaciones con función es mejor que pocas
  de adorno; el recuento no es un argumento.
- Toda animación: solo `transform` y `opacity`, nunca propiedades de layout ni de paint.
  Nada se mueve solo (todo movimiento está acoplado al scroll o a una interacción).
  Ningún elemento del color de acento se anima por sí solo. Nada que sea candidato a LCP
  se anima. `prefers-reduced-motion` se respeta habilitando el movimiento dentro de
  `no-preference`, no apagándolo después, y el foco de teclado y el feedback de clic no
  se apagan nunca.
- Textos y proyectos separados del diseño (`src/content/`), componentes chicos.

## Archivos de entrada
- `material/cv.pdf`: CV actualizado (copiarlo a `public/cv.pdf` para la descarga).
- `material/foto.jpg`: foto (opcional).
- `material/capturas/`: capturas de landings autorizadas.
`material/` no se sube al repo: agregalo a `.gitignore`.
Si el CV y este archivo se contradicen, preguntá.

## Contenido
**Perfil:** estudiante de 5.º año de Ingeniería en Sistemas de Información (UTN FRM),
Mendoza. Egreso estimado 2027. Perfil analista: relevar requerimientos, tratar con
usuarios y clientes, traducir necesidades en soluciones.

**Proyecto principal:** sistema de stock para el servicio de Microbiología del Hospital
Notti (febrero 2026, en uso). Hecho con un compañero; Francisco principalmente frontend,
con aportes en backend. Surgió de hablar con un bioquímico y la directora del área.
Controla inventario (antibióticos, reactivos, muestras), quién retiró y cuándo, e ingresos.
Next.js, React, TypeScript, Tailwind, libSQL/SQLite, login con Google.
El servicio envió una carta de agradecimiento.
**Restricción:** nada de capturas, datos reales ni enlace a la app.

**Clientes (enero 2026 a hoy):** landings para comercios (venta de teléfonos, óptica y
otros). Astro, Vite, Tailwind, TypeScript.

**Experiencia**
- Host en Airbnb (marzo 2024 a septiembre 2025): calificación 4,9 con más de 100 reseñas.
- Secretario en Centro Médico Laurencio (febrero 2023 a noviembre 2024): agendas,
  recepción de pacientes, digitalización de historias clínicas.

**Herramientas:** HTML, CSS, TypeScript, React, SQL, Git, GitHub, Figma.
Uso básico: Docker, Postman, Cypress. No listar Python.

**Idiomas:** español nativo, inglés intermedio.

**Contacto:** fnmanuel55@gmail.com, https://github.com/FranManuel55,
https://www.linkedin.com/in/francisco-manuel-36342a252
No publicar el teléfono.

## Fases
1. **Plan (sin código):** secciones y orden, qué se ve en los primeros 10 segundos,
   2 direcciones visuales, árbol de archivos y dudas.
2. **Base:** layout, navegación, footer, tokens de color y tipografía, modo oscuro.
   Secciones: Inicio, Proyectos, Sobre mí, Experiencia y formación,
   Herramientas e idiomas, Contacto.
3. **Contenido:** primera persona, frases cortas, sin adjetivos inflados. El titular dice
   qué es y qué busca. Botón para descargar el CV.
4. **Proyectos como casos:** problema, relevamiento, requerimientos, mi rol, solución,
   resultado. Para el Notti, un diagrama de flujo genérico. Antes de redactar,
   entrevistá a Francisco con preguntas de a una.
5. **Calidad:** revisar en 360, 768 y 1440 px; accesibilidad, imágenes con `astro:assets`,
   meta etiquetas, Open Graph, favicon y sitemap. Listar problemas antes de corregir.
6. **Publicación:** verificar que no haya claves ni datos privados y guiar el deploy en
   Vercel o Netlify.

## Terminado significa
- Build sin errores, enlaces que funcionan y buena vista en celular.
- Lighthouse 90 o más en rendimiento, accesibilidad y SEO.
- Nada privado del hospital.
- La diagnóstica "Avoid non-composited animations" de Lighthouse, vacía. Recorrido
  completo con teclado dos veces: con movimiento y con movimiento reducido activado en
  el sistema operativo. El sitio legible con JavaScript desactivado y con CSS desactivado.
