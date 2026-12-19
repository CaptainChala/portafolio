# Portafolio

Mi portafolio personal: una página con mi perfil, proyectos, experiencia, educación y habilidades técnicas.

**En vivo:** <https://captainchala.github.io/portafolio/>

## Secciones

- **Perfil:** presentación y datos de contacto.
- **Proyectos:** los proyectos que he construido, con su stack, estado y enlaces al sitio o al repositorio cuando son públicos.
- **Experiencia y educación.**
- **Skills:** lenguajes, backend, frontend y móvil, datos e infraestructura, y herramientas.

Es una sola página con navegación por anclas (sin rutas), con diseño adaptable a móvil y a escritorio.

## Tecnologías

| | |
|---|---|
| Framework | Angular 20 (componentes standalone, plantillas con control de flujo `@if`) |
| Estilos | Tailwind CSS 4 + Preline |
| Lenguaje | TypeScript |
| Tests | Jasmine + Karma (`ng test`) |
| Publicación | GitHub Actions + GitHub Pages |

## Estructura

```
src/app/components/
  header/ profile/ content/ projects/ experience/ education/ skills/ footer/
```

Los contenidos que cambian con más frecuencia (la lista de proyectos y de skills) están como datos en `projects.ts` y `skills.ts`; el resto del texto vive en las plantillas HTML de cada componente. Para agregar un proyecto basta con añadir un objeto a la lista de `projects.ts`.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
npm start          # servidor de desarrollo en http://localhost:4200
npm run build      # compila a dist/ (por defecto con base-href "/")
npm test           # pruebas unitarias con Karma (necesita Chrome)
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yaml`, que instala dependencias, compila con `--base-href=/portafolio/` y publica el resultado en la rama `gh-pages` con [`angular-cli-ghpages`](https://github.com/angular-schule/angular-cli-ghpages). El workflow también se puede lanzar a mano desde la pestaña *Actions*.

El workflow usa el `GITHUB_TOKEN` que entrega Actions y firma el commit de publicación con el bot de GitHub Actions, así que no hay credenciales ni correos personales en el repositorio.
