import { Component } from '@angular/core';

interface ProjectLink {
  label: string;
  url: string;
}

interface Project {
  name: string;
  description: string;
  technologies: string[];
  status?: string;
  live?: string;
  repo?: string;
  // Para proyectos con más de un repositorio público (reemplaza a `repo`).
  links?: ProjectLink[];
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
})
export class Projects {
  projects: Project[] = [
    {
      name: 'League of Coach',
      description:
        'Plataforma de coaching para League of Legends: vincula cuentas de Riot, sincroniza el historial de la temporada y entrega estadísticas por rol y campeón, lecciones a partir de errores detectados, objetivos con ritmo de progreso y recomendación de pool de campeones.',
      technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'React 19', 'TanStack Query', 'Clerk', 'Sentry', 'Cloud Run', 'Supabase'],
      status: 'En producción',
      live: 'https://leagueofcoach.pro',
      repo: 'https://github.com/MrChanclas/league-of-coach',
      featured: true,
    },
    {
      name: 'Rex Voleibol',
      description:
        'Sistema de administración para un club de voleibol: alumnos, categorías, mensualidades con pago en línea (Flow), asistencia por encargados y portal del alumno.',
      technologies: ['Django', 'DRF', 'JWT', 'React', 'TypeScript', 'PostgreSQL'],
      status: 'En desarrollo',
    },
    {
      name: 'Catálogo de plantas',
      description:
        'Catálogo para una tienda de plantas: API con fotos y login de administración, sitio web para que los clientes consulten por WhatsApp y app móvil para administrar el catálogo desde el celular.',
      technologies: ['Django', 'DRF', 'PostgreSQL', 'React', 'TypeScript', 'React Native', 'Expo', 'TanStack Query', 'GitHub Actions'],
      links: [
        { label: 'API y sitio web', url: 'https://github.com/CaptainChala/CatalogoPlantas' },
        { label: 'App móvil', url: 'https://github.com/CaptainChala/PlantasMobile' },
      ],
    },
    {
      name: 'Obstetricia',
      description:
        'Seguimiento de salud obstétrica con roles (admin, profesional, paciente): ciclos, control de embarazo e ingestas anticonceptivas. Reescritura completa desde Spring Boot a NestJS + React.',
      technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'Tailwind'],
    },
    {
      name: 'Green Web Dev',
      description: 'Trabajo de título: herramienta para medir la huella de carbono de sitios web.',
      technologies: ['Node.js', 'Express', 'React', 'CO2.js'],
      repo: 'https://github.com/Trabajo-de-Titulo-Chala-Mancilla/greenwebdev',
    },
    {
      name: 'Concursos San Valentín',
      description:
        'Plataforma de concursos: registro con verificación por correo, sorteo desde un panel de administración y envío de correos en segundo plano.',
      technologies: ['Django', 'Vue.js', 'Redis', 'Celery', 'Docker'],
      status: 'Prueba técnica',
      repo: 'https://github.com/CaptainChala/concursos_san_valentin',
    },
    {
      name: 'Catálogo Automotriz',
      description: 'Catálogo web de vehículos con login por roles y mantenedor con fotos.',
      technologies: ['Spring Boot', 'Thymeleaf', 'Spring Security', 'MySQL'],
      status: 'Prueba técnica',
      repo: 'https://github.com/CaptainChala/CatalogoAutomotriz',
    },
  ];
}
