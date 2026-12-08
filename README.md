# Portafolio web — Kevin Mendoza Vargas

Portafolio profesional individual que funciona como carta de presentación técnica ante reclutadores y clientes. Proyecto U3 de la carrera de Ingeniería en Informática del **Instituto Tecnológico Superior de Irapuato (ITESI)**.

🔗 **Sitio publicado:** https://kevinmvg17-cell.github.io/Portafolio/

![Vista de escritorio del portafolio](docs/capturas/escritorio-inicio.webp)

## Descripción

Sitio de una sola página con diseño oscuro inspirado en el espacio. Presenta mi perfil enfocado en **ciberseguridad, redes y soporte técnico**, mis proyectos, mis habilidades por área, mi trayectoria y un formulario de contacto.

### Secciones

| Sección | Contenido |
|---|---|
| **Hero** | Nombre, especialización, propuesta de valor y botones para descargar el CV en PDF, contactarme e ir a GitHub. |
| **Proyectos** | Tarjetas con captura, problema resuelto, stack en badges y enlaces a código y demo. Incluye una **vista detallada en modal** con arquitectura, retos técnicos y resultados. |
| **Stack y habilidades** | Clasificadas por áreas (Redes, Sistemas y hardware, Seguridad, Bases de datos y web, Herramientas, Idiomas) sin barras de porcentaje. |
| **Trayectoria** | Formación (ITESI, CECyTE, Telesecundaria) y experiencia laboral. |
| **Contacto** | Formulario con validación en JavaScript y enlaces a correo, GitHub y LinkedIn. |

## Capturas de pantalla

| Escritorio — Proyectos | Celular |
|---|---|
| ![Sección de proyectos en escritorio](docs/capturas/escritorio-proyectos.webp) | ![Vista en celular](docs/capturas/celular-inicio.webp) |

## Tecnologías empleadas

- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `article`, `dialog` y `footer`.
- **CSS3:** diseño *mobile-first* con Grid, Flexbox, variables CSS y media queries (700 px y 1000 px).
- **JavaScript (vanilla, sin librerías):**
  - Fondo de estrellas animado en `canvas`.
  - Modal de detalles de proyecto con `<dialog>`.
  - Validación del formulario del lado del cliente (nombre, correo con expresión regular y mensaje).
- **GitHub Pages** para el despliegue.

## Estructura de archivos

```
portafolio/
├── index.html                  # Página principal
├── css/
│   └── styles.css              # Estilos mobile-first
├── js/
│   └── main.js                 # Estrellas, modal y validación del formulario
├── assets/
│   └── img/                    # Imágenes de proyectos en WebP
├── docs/
│   ├── CV_Kevin_Mendoza_Vargas.pdf
│   └── capturas/               # Capturas usadas en este README
└── projects/
    └── linea-del-tiempo/       # Demo funcional de la línea del tiempo animada
        └── index.html
```

## Rendimiento y accesibilidad

- Imágenes comprimidas en **WebP** con `width`, `height` y `loading="lazy"`.
- Todas las imágenes tienen texto alternativo (`alt`).
- Estilos de foco visibles para navegar con teclado.
- Respeta la preferencia del sistema de reducir animaciones (`prefers-reduced-motion`).
- Sin desbordamiento horizontal en celular (390 px), tableta (820 px) y escritorio (1440 px).

## Cómo verlo en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/kevinmvg17-cell/Portafolio.git
   ```
2. Abre `index.html` en el navegador. No necesita instalar nada.

## Autor

**Kevin Mendoza Vargas** · Estudiante de Ingeniería en Informática, ITESI
📧 kevinmvg17@gmail.com
