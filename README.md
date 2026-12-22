# Portafolio de Tomas Vergara

Sitio personal de Tomas Vergara, desarrollador full stack y fundador de [Nexo Software SpA](https://nexosoftware.cl/). Presenta proyectos, experiencia y un formulario de contacto.

Sitio: [portfolio-tvj.vercel.app](https://portfolio-tvj.vercel.app/). Código fuente en [GitHub](https://github.com/tomasvergaraj/portfolio), desplegado en Vercel.

## Stack

| Área | Tecnología |
| --- | --- |
| UI | React 18, TypeScript |
| Build | Vite 5 |
| Estilos | Tailwind CSS 3 (paleta propia `ink` / `paper`, tipografía Geist) |
| Animación | Framer Motion |
| Routing | React Router 6 |
| Iconos | Lucide React |
| Formulario | EmailJS (envío desde el navegador, sin backend) |
| Efectos gráficos | WebGL sin dependencias (grano de papel y retrato halftone en el hero) |

## Funcionalidades

- Tema claro y oscuro con preferencia guardada en `localStorage` y respaldo en `prefers-color-scheme`.
- Catálogo de proyectos alimentado por un único archivo de datos, con página de detalle por proyecto.
- Formulario de contacto con estados de envío y error.
- Diseño responsive, enlace para saltar al contenido y soporte de `prefers-reduced-motion`.
- SEO: metadatos Open Graph y Twitter, URL canónica, `robots.txt`, `sitemap.xml` y título dinámico por página.
- Efectos WebGL diferidos hasta después del primer pintado y desactivados en móvil.

## Estructura

```
public/             Recursos estáticos (CV, favicon, imágenes, manifest)
src/
  components/       Navbar, Footer, ProjectCard, TechBadges, PaperGrain, HalftonePortrait
  pages/            Home, Projects, ProjectDetail, About, Contact, NotFound
  data/             projects.json y mapa de iconos de tecnologías
  hooks/            useDarkMode, usePageTitle
  lib/              Utilidades WebGL compartidas
  types/            Tipos TypeScript
```

## Contenido compartido

La experiencia, el stack, los proyectos principales, sus capturas y el CV se editan en el [portafolio 3D](https://github.com/tomasvergaraj/portfolio-3d) y se traen con:

```bash
npm run sync
```

Los demás proyectos (E-Commerce, Taskflow y otros) se editan aquí, en `src/data/projects.json`.

## Desarrollo

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

El servidor de desarrollo queda en `http://localhost:3000`.

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Chequeo de tipos y build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | ESLint sobre `src` y archivos de configuración |

## Variables de entorno

El formulario de contacto usa EmailJS. Copia `.env.example` a `.env` y completa los valores:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Estas claves se incluyen en el bundle del cliente por diseño de EmailJS. Restringe el uso por dominio desde el panel de EmailJS.

## Contenido

- **Proyectos:** se editan en `src/data/projects.json`. Cada entrada define título, slug, descripción, problema, solución, tecnologías, funcionalidades, imágenes, enlaces y categoría (ver `src/types/index.ts`).
- **Proyectos destacados de la home:** lista `FEATURED_SLUGS` en `src/pages/Home.tsx`.
- **Experiencia y stack:** `src/pages/About.tsx`.
- **Datos de contacto y redes:** `src/pages/Contact.tsx` y `src/components/Footer.tsx`.
- **Colores y tipografía:** `tailwind.config.js`; variables del tema oscuro en `src/index.css`.

## Despliegue

El proyecto se despliega en Vercel. `vercel.json` redirige todas las rutas a `index.html` (SPA) y aplica caché de un año a `/assets`. Configura las variables de entorno de EmailJS en el proyecto de Vercel.

El build también funciona en cualquier hosting estático: `npm run build` y publicar `dist/` con una regla de fallback a `index.html`.
