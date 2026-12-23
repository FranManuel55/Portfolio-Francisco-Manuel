# Portfolio de Francisco Manuel

Mi portfolio personal. Soy estudiante de Ingeniería en Sistemas de Información (UTN FRM, Mendoza), con perfil analista. Acá muestro cómo trabajo y los proyectos que hice, contados como casos: problema, relevamiento, solución y resultado.

[LinkedIn](https://www.linkedin.com/in/francisco-manuel-36342a252) · [Correo](mailto:fnmanuel55@gmail.com) · [CV en PDF](public/cv.pdf)

## Proyectos que incluye

| Proyecto | Qué es | Mi rol |
| :-- | :-- | :-- |
| **Stock para Microbiología, Hospital Notti** | Sistema de inventario que usa el servicio. Es interno, así que no hay capturas ni enlace. | Relevamiento, frontend y aportes en backend, en un equipo de dos |
| **CS2: precio antes de salir** ([sitio](https://franmanuel55.github.io/CS_Skins_app/) · [código](https://github.com/FranManuel55/CS_Skins_app)) | Proyecto de la facultad que estima el precio de un skin el día que sale. | Investigación del problema y análisis del mercado, en un equipo de siete |
| **Carpas Tipitipi** ([sitio](https://carpas-tipi-tipi.vercel.app) · [código](https://github.com/FranManuel55/Carpas-TipiTipi)) | Landing para un alquiler de carpas en Mendoza. | Desarrollo completo |
| **LifeJoy** ([sitio](https://lifejoy.vercel.app/login) · [código](https://github.com/FranManuel55/LifeJoy)) | Un juego de rol con tus hábitos: cumplirlos da experiencia y descuidarlos quita vida. | Diseño de las reglas y desarrollo completo |

## Cómo está hecho

- **Astro**, **TypeScript** y **Tailwind CSS**. El sitio es estático y no usa React.
- **Contenido separado del diseño:** los textos están en `src/content/` y se validan con un esquema al compilar.
- **Dos idiomas** (español e inglés) y **modo oscuro y claro**.
- **Accesibilidad:** se navega con teclado y respeta la opción de reducir movimiento del sistema.
- **Animaciones en CSS y TypeScript**, sin librerías.

## Cómo correrlo

Necesitás Node.js 22.23.4 o superior.

```sh
git clone https://github.com/FranManuel55/Portfolio-Francisco-Manuel.git
cd Portfolio-Francisco-Manuel
npm install
npm run dev
```

El sitio queda en `http://localhost:4321`.

| Comando | Qué hace |
| :-- | :-- |
| `npm run dev` | Levanta el servidor de desarrollo |
| `npm run build` | Revisa los tipos y compila en `dist/` |
| `npm run preview` | Muestra el sitio ya compilado |

## Estructura

```text
src/
├── assets/      imágenes y capturas
├── components/  portada, proyectos, fondos y piezas de interfaz
├── content/     textos en español e inglés
├── layouts/     estructura común de las páginas
├── lib/         funciones que generan los dibujos y las rutas
├── pages/       rutas del sitio
└── styles/      estilos y animaciones
```
