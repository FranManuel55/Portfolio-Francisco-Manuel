---
# English version of ../cs2-skins.md.
idioma: en
titulo: "CS2 · price before release"
tituloCorto: "CS2"
resumen: "Can we tell how expensive a Counter-Strike 2 skin will be on the day it is released?"
periodo: "2026"
estado: "Published"
categoria: facultad
rol: "Problem research and market analysis."
equipo: "Seven members, with the work shared. Data Science capstone project, UTN FRM."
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
    - "../../../assets/capturas/cs2/compu-1.webp"
    - "../../../assets/capturas/cs2/compu-2.webp"
    - "../../../assets/capturas/cs2/compu-3.webp"
  celu:
    - "../../../assets/capturas/cs2/celu-1.webp"
    - "../../../assets/capturas/cs2/celu-2.webp"
    - "../../../assets/capturas/cs2/celu-3.webp"
miniatura: "../../../assets/capturas/cs2/portada.webp"
miniaturaAlt: "The app's cover: the project question and six AK-47s priced from USD 0.08 to USD 1,894."
problema: "A skin can be worth cents or thousands of dollars. We set out to estimate its price percentile using only what is known on release day."
rotuloRelevamiento: "Data"
relevamiento: "An Airflow pipeline joins the ByMykel catalog with Steam prices: 10,003 skins as of 10/30/2026."
solucion: "A HistGradientBoostingRegressor, compared against three other model families with time-based validation, and an app to try it."
resultado: "R² of 0.614 ± 0.103 on known collections. On the 16 newest ones it drops to 0.272 and doesn't beat a rarity-and-exterior table (0.308)."
galeria:
  - src: "../../../assets/capturas/cs2/distribucion.webp"
    alt: "Histogram of prices for 10,003 skins on a log scale, with the median at USD 4.27 and the top decile above USD 114."
    pie: "Half cost less than USD 4.27; one in ten, more than USD 114."
  - src: "../../../assets/capturas/cs2/errores.webp"
    alt: "Scatter plot of actual versus predicted percentile, each skin colored by its rarity."
    pie: "Where the model gets it right and where it misses."
  - src: "../../../assets/capturas/cs2/proba-el-modelo.webp"
    alt: "Form to pick a skin's weapon, rarity, exterior and origin, with the predicted rank: 55 out of 100."
    pie: "Build a skin that doesn't exist and see where it would rank."
---

The app itself is in Spanish.
