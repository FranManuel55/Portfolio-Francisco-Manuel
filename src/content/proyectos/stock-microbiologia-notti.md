---
titulo: "Sistema de gestión de stock"
tituloCorto: "Stock Notti"
resumen: "El inventario de Microbiología del Hospital Notti: qué hay, qué entra, quién retiró y cuándo."
periodo: "Febrero 2026 — Actualidad"
estado: "En uso"
rol: "Relevamiento con el servicio, frontend y aportes en backend, en un equipo de dos."
stack:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "Tailwind CSS"
  - "SQLite"
  - "Login con Google"
orden: 1
categoria: institucional
diagrama: true
diagramaRotulo: "Flujo general · esquema genérico"
pasos:
  - titulo: "Acceso"
    texto: "El personal entra con su cuenta de Google."
  - titulo: "Ingreso"
    texto: "Se carga lo que llega al servicio."
  - titulo: "Inventario"
    texto: "Antibióticos, reactivos y muestras, con su stock."
  - titulo: "Retiro"
    texto: "Queda registrado quién retiró y cuándo."

# La estructura se abre acá: ancho completo sobre la superficie honda, sin
# pilares. Es la sección con densidad de rojo CERO (regla del hospital).
superficie: claro

# RESTRICCIÓN DURA de AGENTS.md: nada de capturas, datos reales ni enlace a
# la app. Por eso este proyecto no lleva `miniatura` ni `enlace`, y nunca va
# a llevarlos. Es un sistema interno del servicio.
tituloHueco: "Sin capturas"
notaHueco: "Es un sistema interno del servicio: no se publican pantallas ni datos."
notaConfidencialidad: "Sistema interno: sin capturas, datos ni enlace."

# Cómo se llevaba el stock antes se cuenta sólo en general.
problema: "El control de stock era anticuado y poco eficiente. Hacía falta saber qué hay, quién retiró y cuándo."
relevamiento: "Hablamos con varios bioquímicos y con la directora del área. Nos contaron los problemas y les planteamos distintas soluciones."
decision: "Evaluamos una aplicación cerrada, códigos QR y una web. Elegimos la web: es fácil de usar y anda en cualquier teléfono o sistema."
solucion: "Una app web con inventario, ingresos, retiros con responsable y fecha, y avisos de stock bajo o crítico."
resultado: "Está en uso. El servicio envió una carta de agradecimiento."
# La carta va SIN DNI, firma ni matrícula: están tapados en los píxeles de la
# imagen, no con CSS. La original los muestra; no reemplazar por ella.
carta:
  cita: "Esta aplicación ha permitido optimizar los procesos de gestión de inventarios, reducir los tiempos de respuesta y de esta manera mejorar la organización del trabajo diario…"
  firma: "Servicio de Microbiología, Hospital Notti"
  imagen: "../../assets/capturas/notti/carta.webp"
  alt: "Carta del Laboratorio de Microbiología del Hospital Pediátrico Dr. Humberto Notti que certifica el desarrollo de la aplicación de stock y agradece a sus autores."
  nota: "Extracto de la carta, con los datos personales tapados."
requerimientos:
  - "Consultar el stock de antibióticos, reactivos y muestras."
  - "Registrar cada ingreso."
  - "Registrar cada retiro, con responsable y fecha."
  - "Avisar cuando el stock está bajo o crítico."
  - "Entrar desde cualquier dispositivo."
---
