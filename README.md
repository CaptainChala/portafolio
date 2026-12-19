# Portafolio

Mi portafolio personal: una página con mi perfil, proyectos, experiencia, educación y habilidades técnicas.

**En vivo:** <https://captainchala.github.io/portafolio/>

## Secciones

- **Sobre mí:** el enfoque (React Native, TypeScript full stack con React + NestJS, y Django + REST) con tres accesos que filtran los proyectos.
- **Proyectos:** tarjetas con filtro por enfoque. Cada una abre una ficha de detalle (en un modal) con el resumen, las decisiones técnicas, lo que falta y, cuando hay, capturas o videos del proyecto funcionando.
- **Experiencia, recomendaciones y educación.**
- **Skills:** lenguajes, backend, frontend y móvil, datos e infraestructura, y herramientas.

Es una sola página (sin rutas). En pantallas anchas la identidad y la navegación quedan fijas en una barra lateral que marca la sección visible; en móvil y tablet pasan a una barra superior. Cada ficha de proyecto tiene enlace propio (`#proyecto-<slug>`).

## Tecnologías

| | |
|---|---|
| Framework | Angular 20 (componentes standalone, señales y plantillas con control de flujo `@if`/`@for`) |
| Estilos | Tailwind CSS 4 |
| Lenguaje | TypeScript |
| Tests | Jasmine + Karma (`ng test`) |
| Publicación | GitHub Actions + GitHub Pages |

## Estructura

```
src/app/
  data/projects.data.ts      proyectos: tarjeta, ficha de detalle y medios
  state/portfolio.state.ts   filtro activo y proyecto abierto (se refleja en la URL)
  components/
    content/                 layout: barra lateral + contenido
    profile/ side-nav/       identidad, contacto y navegación con sección activa
    about/ projects/ experience/ recomdendaciones/ education/ skills/ footer/
    project-modal/           ficha de detalle (accesible: Esc, foco atrapado, scroll bloqueado)
    media-gallery/           carrusel de imágenes y videos con marcos de teléfono o navegador
public/media/<slug>/         capturas y videos de cada proyecto
```

### Agregar un proyecto o sus capturas

1. Agrega un objeto a `PROJECTS` en `src/app/data/projects.data.ts` (resumen, enfoque, decisiones técnicas, enlaces).
2. Pon las imágenes (WebP) y videos (WebM o MP4, cortos y sin audio) en `public/media/<slug>/` y lístalos en `media`, con su texto `alt`. Si el proyecto es móvil usa `frame: 'phone'`; si es web, `frame: 'browser'`.
3. Con `prefers-reduced-motion` activado los videos no se reproducen solos.

Las capturas deben usar siempre datos de ejemplo: nada de datos personales, claves ni cuentas reales.

## Desarrollo

Requiere Node.js 22.13 o superior y pnpm 11 (la versión exacta está en `packageManager` de `package.json`; `corepack enable` la instala sola).

```bash
pnpm install
pnpm start         # servidor de desarrollo en http://localhost:4200
pnpm build         # compila a dist/ (por defecto con base-href "/")
pnpm test          # pruebas con Karma; necesita un navegador Chromium (Chrome o Edge)
```

Si Karma no encuentra el navegador, define `CHROME_BIN` con la ruta del ejecutable y usa `pnpm ng test --watch=false --browsers=ChromeHeadless`.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yaml`, que instala dependencias con pnpm (respetando `pnpm-lock.yaml`), compila con `--base-href=/portafolio/` y publica el resultado en la rama `gh-pages` con [`angular-cli-ghpages`](https://github.com/angular-schule/angular-cli-ghpages). El workflow también se puede lanzar a mano desde la pestaña *Actions*.

El workflow usa el `GITHUB_TOKEN` que entrega Actions y firma el commit de publicación con el bot de GitHub Actions, así que no hay credenciales ni correos personales en el repositorio.
