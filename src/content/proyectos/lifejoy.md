---
# Datos del repo (README, documento de diseño, código y commits, todos de
# Francisco). Las capturas son de una partida de ejemplo («Alex») con datos
# inventados: no muestran la cuenta de nadie.
titulo: "LifeJoy"
resumen: "Un juego de rol con tus hábitos: cumplirlos te da experiencia y descuidarlos te quita vida."
periodo: "Marzo — Diciembre 2026"
estado: "Publicado"
rol: "Diseño de las reglas y desarrollo completo."
stack:
  - "React"
  - "Firebase"
  - "Three.js"
  - "Tailwind CSS"
  - "JavaScript"
  - "Vite"
orden: 4
categoria: personal
enlace: "https://lifejoy.vercel.app/login"
repo: "https://github.com/FranManuel55/LifeJoy"
vitrina:
  compu:
    - "../../assets/capturas/lifejoy/compu-1.webp"
    - "../../assets/capturas/lifejoy/compu-2.webp"
    - "../../assets/capturas/lifejoy/compu-3.webp"
  celu:
    - "../../assets/capturas/lifejoy/celu-1.webp"
    - "../../assets/capturas/lifejoy/celu-2.webp"
    - "../../assets/capturas/lifejoy/celu-3.webp"
miniatura: "../../assets/capturas/lifejoy/portada.webp"
miniaturaAlt: "Tres pantallas de LifeJoy en celular: las misiones del día, el inicio con la vida y el nivel de cada área, y el personaje en 3D con la tienda de ropa."
problema: "Una lista de tareas dice qué falta hacer, pero no qué parte de tu vida estás descuidando. Y saltear un hábito hoy no tiene ninguna consecuencia a la vista."
requerimientos:
  - "Seguir seis áreas: educación, salud, hogar, finanzas, hobbies y social."
  - "Crear misiones diarias, semanales o mensuales."
  - "Ver enseguida qué se gana al cumplir y qué se pierde al fallar."
  - "Que un mal día no arruine la partida."
  - "Seguir jugando en otro dispositivo."
decision: "Los días se cierran al abrir la app, sin un servidor que lo haga. Si pasaste varios sin entrar, los calcula uno por uno, y ninguno quita más de 25 de los 100 puntos de vida."
solucion: "Una app web con niveles por área, historial en un calendario y un personaje en 3D que se viste con las monedas de las misiones. Se entra con Google y la partida queda guardada en la cuenta."
resultado: "Está publicada y se puede jugar. Las reglas del juego tienen pruebas automáticas."
galeria:
  - src: "../../assets/capturas/lifejoy/historial.webp"
    alt: "Calendario de diciembre de 2026 con once días perfectos en verde y tres días con daño en rojo, cada uno con la vida que quitó."
    pie: "El historial: días perfectos y días con daño."
  - src: "../../assets/capturas/lifejoy/personaje.webp"
    alt: "Personaje en 3D con buzo, auriculares y un gato, al lado de la tienda con ropa y precios en monedas."
    pie: "Las monedas de las misiones se gastan en la tienda."
---
