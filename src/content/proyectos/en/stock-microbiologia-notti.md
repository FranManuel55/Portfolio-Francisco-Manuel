---
# English version of ../stock-microbiologia-notti.md. Same restriction:
# no screenshots, no real data and no link to the app.
idioma: en
titulo: "Inventory management system"
tituloCorto: "Stock Notti"
resumen: "The inventory of the Microbiology department at Hospital Notti: what is in stock, what comes in, who took what and when."
periodo: "February 2026 — Present"
estado: "In use"
rol: "Requirements gathering with the department, frontend and backend contributions, in a team of two."
stack:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "Tailwind CSS"
  - "SQLite"
  - "Google sign-in"
orden: 1
categoria: institucional
diagrama: true
diagramaRotulo: "General flow · generic diagram"
pasos:
  - titulo: "Sign-in"
    texto: "Staff sign in with their Google account."
  - titulo: "Intake"
    texto: "Incoming supplies are logged."
  - titulo: "Inventory"
    texto: "Antibiotics, reagents and samples, with their stock."
  - titulo: "Withdrawal"
    texto: "Who took it and when is recorded."
superficie: claro
tituloHueco: "No screenshots"
notaHueco: "It's an internal system of the department: no screens or data are published."
notaConfidencialidad: "Internal system: no screenshots, data or link."
problema: "Stock control was outdated and inefficient. They needed to know what was there, who took what and when."
relevamiento: "We talked with several biochemists and the head of the area. They told us the problems and we proposed different solutions."
decision: "We considered a closed application, QR codes and a website. We chose the web: it is easy to use and works on any phone or system."
solucion: "A web app with the inventory, incoming supplies, withdrawals with person and date, and alerts for low or critical stock."
resultado: "In use today. The department sent a letter of thanks."
carta:
  cita: "This application has made it possible to optimize inventory management processes, reduce response times and thereby improve the organization of daily work…"
  firma: "Microbiology Department, Hospital Notti"
  imagen: "../../../assets/capturas/notti/carta.webp"
  alt: "Letter, in Spanish, from the Microbiology Laboratory of Hospital Pediátrico Dr. Humberto Notti certifying the development of the inventory application and thanking its authors."
  nota: "Excerpt from the letter, translated from Spanish, with personal data covered."
requerimientos:
  - "Check the stock of antibiotics, reagents and samples."
  - "Log every incoming supply."
  - "Log every withdrawal, with person and date."
  - "Alert when stock is low or critical."
  - "Work from any device."
---
