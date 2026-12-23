---
# Proyecto integrador de Ciencia de Datos. Todo sale del README del repo y de
# los metadatos del notebook (data/modelo_metadatos_notebook.json).
titulo: "CS2 · precio antes de salir"
tituloCorto: "CS2"
resumen: "¿Se puede saber qué tan caro va a ser un skin de Counter-Strike 2 el día que sale?"
periodo: "2026"
estado: "Publicado"
categoria: facultad
rol: "Investigación del problema y análisis del mercado."
equipo: "Siete integrantes, con el trabajo repartido. Proyecto integrador de Ciencia de Datos, UTN FRM."
stack:
  - "Python"
  - "pandas"
  - "scikit-learn"
  - "Apache Airflow"
  - "Docker"
  - "Altair"
  - "GSAP"
  - "Three.js"
orden: 2
enlace: "https://franmanuel55.github.io/CS_Skins_app/"
repo: "https://github.com/FranManuel55/CS_Skins_app"
vitrina:
  compu:
    - "../../assets/capturas/cs2/compu-1.webp"
    - "../../assets/capturas/cs2/compu-2.webp"
    - "../../assets/capturas/cs2/compu-3.webp"
  celu:
    - "../../assets/capturas/cs2/celu-1.webp"
    - "../../assets/capturas/cs2/celu-2.webp"
    - "../../assets/capturas/cs2/celu-3.webp"
miniatura: "../../assets/capturas/cs2/portada.webp"
miniaturaAlt: "Portada de la aplicación: la pregunta del proyecto y seis AK-47 con precios de USD 0,08 a USD 1.894."
problema: "Un skin puede valer centavos o miles de dólares. Buscamos estimar su percentil de precio sólo con lo que se conoce el día del lanzamiento."
rotuloRelevamiento: "Datos"
relevamiento: "Un pipeline en Airflow une el catálogo de ByMykel con los precios de Steam: 10.003 skins al 30/10/2026."
solucion: "Un HistGradientBoostingRegressor, comparado contra otras tres familias con validación temporal, y una app para probarlo."
resultado: "R² de 0,614 ± 0,103 con colecciones conocidas. Con las 16 más nuevas baja a 0,272 y no le gana a una tabla de rareza y exterior (0,308)."
galeria:
  - src: "../../assets/capturas/cs2/distribucion.webp"
    alt: "Histograma de precios de 10.003 skins en escala logarítmica, con la mediana en USD 4,27 y el decil superior por encima de USD 114."
    pie: "La mitad cuesta menos de USD 4,27; uno de cada diez, más de USD 114."
  - src: "../../assets/capturas/cs2/errores.webp"
    alt: "Gráfico de dispersión del percentil real contra el predicho, con cada skin coloreado por su rareza."
    pie: "Dónde acierta y dónde se equivoca el modelo."
  - src: "../../assets/capturas/cs2/proba-el-modelo.webp"
    alt: "Formulario para elegir arma, rareza, exterior y origen de un skin, con el puesto predicho: 55 de 100."
    pie: "Armás un skin que no existe y te dice en qué puesto quedaría."
---
