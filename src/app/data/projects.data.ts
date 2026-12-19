export type Pillar = 'react-native' | 'ts-fullstack' | 'django';

export const PILLARS: { id: Pillar; label: string; blurb: string }[] = [
  {
    id: 'react-native',
    label: 'React Native',
    blurb: 'Apps móviles con Expo: navegación, estado de servidor con TanStack Query y formularios validados.',
  },
  {
    id: 'ts-fullstack',
    label: 'TypeScript full stack',
    blurb: 'React + NestJS + Prisma + PostgreSQL, con CI y despliegue en la nube. League of Coach está en producción.',
  },
  {
    id: 'django',
    label: 'Django + REST',
    blurb: 'APIs con Django REST Framework: permisos por rol, JWT, pagos en línea y pruebas automáticas.',
  },
];

export interface MediaItem {
  type: 'image' | 'video';
  src: string; // ruta relativa a la base del sitio, ej. "media/plantas/lista.webp"
  alt: string;
  caption?: string;
  poster?: string; // solo para video
  frame?: 'phone' | 'browser'; // marco decorativo
  ratio?: string; // proporción CSS de capturas que no son 16/10, ej. "1568/731"
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  name: string;
  summary: string; // texto corto de la tarjeta
  technologies: string[];
  pillars: Pillar[];
  status?: string;
  live?: string;
  repo?: string;
  links?: ProjectLink[]; // si hay varios repositorios (reemplaza a `repo`)
  featured?: boolean;
  media?: MediaItem[];
  detail: {
    overview: string;
    decisions: string[];
    next: { title: string; items: string[] };
  };
}

export const PROJECTS: Project[] = [
  {
    slug: 'league-of-coach',
    name: 'League of Coach',
    summary:
      'Plataforma de coaching para League of Legends: vincula cuentas de Riot, sincroniza el historial de la temporada y entrega estadísticas por rol y campeón, lecciones a partir de errores detectados, objetivos con ritmo de progreso y recomendación de pool de campeones.',
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'React 19', 'TanStack Query', 'Clerk', 'Sentry', 'Cloud Run', 'Supabase'],
    pillars: ['ts-fullstack'],
    status: 'En producción',
    live: 'https://leagueofcoach.pro',
    repo: 'https://github.com/MrChanclas/league-of-coach',
    featured: true,
    media: [
      {
        type: 'image',
        src: 'media/league-of-coach/panel.webp',
        frame: 'browser',
        ratio: '16/9',
        alt: 'Panel de resumen de League of Coach: cuenta vinculada con rango y KDA, cinco lecciones para arreglar, objetivo abierto y actividad semanal.',
        caption: 'Panel de resumen, en producción: rango, lecciones prioritarias, objetivo abierto y actividad de la semana.',
      },
      {
        type: 'image',
        src: 'media/league-of-coach/aprendizaje.webp',
        frame: 'browser',
        ratio: '1568/731',
        alt: 'Sección de aprendizaje con cinco lecciones sobre macro, visión y mentalidad, cada una con su explicación.',
        caption: 'Aprendizaje: lecciones generadas a partir de los errores detectados en tus partidas.',
      },
      {
        type: 'image',
        src: 'media/league-of-coach/pool.webp',
        frame: 'browser',
        ratio: '1568/731',
        alt: 'Pool de campeones por línea, con porcentaje de victorias, partidas jugadas y la salud del pool.',
        caption: 'Pool de campeones: rendimiento por campeón, salud del pool y sugerencias para sumar o cambiar.',
      },
      {
        type: 'image',
        src: 'media/league-of-coach/objetivos.webp',
        frame: 'browser',
        ratio: '1568/731',
        alt: 'Objetivo de rango en curso, con los puntos de liga que faltan para llegar a Maestro.',
        caption: 'Objetivos: meta de rango con el avance y los LP que faltan.',
      },
      {
        type: 'image',
        src: 'media/league-of-coach/landing.webp',
        frame: 'browser',
        alt: 'Página pública de League of Coach: "Deja de adivinar por qué pierdes".',
        caption: 'Página pública del sitio.',
      },
    ],
    detail: {
      overview:
        'Producto propio, en producción en leagueofcoach.pro. El jugador vincula sus cuentas de Riot y la plataforma sincroniza el historial de la temporada para mostrarle estadísticas por rol y campeón, errores detectados en sus partidas, objetivos con el ritmo necesario para cumplirlos y una recomendación de pool de campeones.',
      decisions: [
        'Backend NestJS con un módulo por dominio (cuentas, partidas, estadísticas, objetivos, aprendizaje…), Prisma sobre PostgreSQL y validación de entrada con Zod.',
        'Autenticación delegada en Clerk: un guard global exige el token y una ruta solo es pública si se marca explícitamente.',
        'Despliegue en Google Cloud Run desde GitHub Actions: primero corre la verificación (lint, tests y build) y el deploy solo sale si pasa. La autenticación con GCP usa Workload Identity Federation, sin llaves guardadas.',
        'Las migraciones corren como un job aparte antes de desplegar el código nuevo, y un smoke test comprueba /health al terminar.',
        'Tareas periódicas con Cloud Scheduler (sincronización de rangos y de partidas) y copia de seguridad semanal de la base de datos a Cloud Storage.',
        'Errores a Sentry y alertas a Discord.',
      ],
      next: {
        title: 'Límite conocido',
        items: [
          'Hoy corre con una sola instancia porque el límite de peticiones a la API de Riot se controla en memoria. Para escalar hay que compartir ese límite entre instancias (por ejemplo con Redis).',
        ],
      },
    },
  },
  {
    slug: 'rex-voleibol',
    name: 'Rex Voleibol',
    summary:
      'Sistema de administración para un club de voleibol: alumnos, categorías, mensualidades con pago en línea (Flow), asistencia por encargados y portal del alumno.',
    technologies: ['Django', 'DRF', 'JWT', 'React', 'TypeScript', 'PostgreSQL'],
    pillars: ['django'],
    media: [
      {
        type: 'image',
        src: 'media/rex-voleibol/panel.webp',
        frame: 'browser',
        alt: 'Panel del administrador con recaudación del mes, alumnos activos, cuotas por cobrar y deuda vencida.',
        caption: 'Panel del administrador: recaudación, deuda vencida y transferencias por aprobar. Datos ficticios.',
      },
      {
        type: 'image',
        src: 'media/rex-voleibol/alumnos.webp',
        frame: 'browser',
        alt: 'Lista de alumnos con categoría, apoderado de emergencia, cuota y estado.',
        caption: 'Alumnos: categoría, contacto de emergencia, cuota y descuento o beca.',
      },
      {
        type: 'image',
        src: 'media/rex-voleibol/cuotas.webp',
        frame: 'browser',
        alt: 'Cuotas del mes con su estado: pagada o vencida, y acciones para perdonar o anular.',
        caption: 'Cuotas del mes con su estado, y acciones para perdonar o anular.',
      },
      {
        type: 'image',
        src: 'media/rex-voleibol/asistencia.webp',
        frame: 'browser',
        alt: 'Planilla de asistencia de una categoría por mes, con presente, ausente y justificado.',
        caption: 'Planilla de asistencia por categoría y mes (presente, ausente, justificado).',
      },
      {
        type: 'image',
        src: 'media/rex-voleibol/portal.webp',
        frame: 'browser',
        alt: 'Portal del alumno con sus cuotas por pagar y las ya pagadas.',
        caption: 'Portal del alumno: entra solo con su RUT y ve sus cuotas.',
      },
      {
        type: 'image',
        src: 'media/rex-voleibol/encargado-dia.webp',
        frame: 'phone',
        alt: 'Vista del encargado en el celular con las categorías que entrenan hoy.',
        caption: 'Encargado de asistencia, en el celular: sus categorías del día.',
      },
      {
        type: 'image',
        src: 'media/rex-voleibol/encargado-lista.webp',
        frame: 'phone',
        alt: 'Lista de una categoría en el celular, con botones presente, ausente y justificado por alumno.',
        caption: 'Pasar lista desde el celular: presente, ausente o justificado.',
      },
    ],
    detail: {
      overview:
        'Sistema a medida para un club de voleibol: alumnos y categorías, cuotas mensuales con pago en línea, asistencia tomada por encargados y un portal donde cada alumno revisa y paga lo suyo.',
      decisions: [
        'API en Django + DRF con roles (administración, encargado de asistencia y alumno) y permiso cerrado por defecto: cada vista abre solo lo que corresponde.',
        'Un pago en línea solo se da por pagado después de consultar a la pasarela (Flow) y comparar orden y monto; no se confía en lo que informe el navegador.',
        'Sesión con token de acceso corto en memoria y renovación en una cookie httpOnly; la cuenta se bloquea temporalmente tras varios intentos fallidos.',
        'Bitácora de actividad y reporte de errores a Sentry sin datos personales ni cuerpos de petición.',
        'Importación y exportación CSV de todo o nada, que pasa por las mismas reglas de negocio que las pantallas.',
        'Frontend en React + TypeScript; las respuestas de la API se validan con esquemas Zod.',
      ],
      next: {
        title: 'Siguiente paso',
        items: ['Despliegue a producción en la nube y pruebas del backend contra PostgreSQL en CI.'],
      },
    },
  },
  {
    slug: 'catalogo-de-plantas',
    name: 'Catálogo de plantas',
    summary:
      'Catálogo para una tienda de plantas: API con fotos y login de administración, sitio web para que los clientes consulten por WhatsApp y app móvil para administrar el catálogo desde el celular.',
    technologies: ['Django', 'DRF', 'PostgreSQL', 'React', 'TypeScript', 'React Native', 'Expo', 'TanStack Query', 'GitHub Actions'],
    pillars: ['react-native', 'django'],
    links: [
      { label: 'API y sitio web', url: 'https://github.com/CaptainChala/CatalogoPlantas' },
      { label: 'App móvil', url: 'https://github.com/CaptainChala/PlantasMobile' },
    ],
    media: [
      {
        type: 'image',
        src: 'media/catalogo-de-plantas/resumen.webp',
        alt: 'Tres pantallas de la app móvil: lista de plantas, detalle de una planta y formulario de edición.',
        caption: 'La app móvil: lista, detalle y edición. Capturas del emulador de Android con datos de ejemplo.',
      },
      {
        type: 'video',
        src: 'media/catalogo-de-plantas/recorrido.mp4',
        poster: 'media/catalogo-de-plantas/recorrido-poster.webp',
        frame: 'phone',
        alt: 'Recorrido por la app: lista de plantas, plantas favoritas, detalle de una planta y pantalla de favoritas.',
        caption: 'Recorrido del cliente: ver el catálogo, abrir una planta y guardar favoritas.',
      },
      {
        type: 'video',
        src: 'media/catalogo-de-plantas/administracion.mp4',
        poster: 'media/catalogo-de-plantas/administracion-poster.webp',
        frame: 'phone',
        alt: 'Modo administrador: abrir una planta, editarla, marcarla como no disponible y guardar.',
        caption: 'Modo administrador: editar una planta y marcarla como no disponible.',
      },
      {
        type: 'image',
        src: 'media/catalogo-de-plantas/detalle.webp',
        frame: 'phone',
        alt: 'Detalle de una planta con foto, precio, cuidados y formulario para consultar por WhatsApp.',
        caption: 'Detalle con cuidados y consulta por WhatsApp.',
      },
      {
        type: 'image',
        src: 'media/catalogo-de-plantas/editar.webp',
        frame: 'phone',
        alt: 'Formulario de edición con fotos, nombre, precio, descripción y cuidados.',
        caption: 'Edición de una planta, con fotos desde la cámara o la galería.',
      },
    ],
    detail: {
      overview:
        'Catálogo de una tienda de plantas con tres piezas: una API en Django, un sitio web para que los clientes vean el catálogo y consulten por WhatsApp, y una app móvil en React Native con la que se administran plantas y fotos desde el celular.',
      decisions: [
        'Una responsabilidad por capa en Django: la vista maneja HTTP, un selector arma las consultas, el serializer da forma al JSON y un validator controla las fotos.',
        'Sin consultas N+1: un test fija en 3 las consultas del listado, sin importar cuántas plantas haya.',
        'Seguro por defecto: todo es solo para staff y la lectura del catálogo se abre explícitamente. Login por token con límite de intentos.',
        'Las fotos se achican, se enderezan y se les quita el GPS antes de guardarse; el precio es un entero en pesos.',
        'App móvil con Expo Router y TanStack Query (estados de carga, error y vacío, scroll infinito y búsqueda con debounce), token en SecureStore y formularios validados con Zod.',
        'CI en GitHub Actions: tests del backend contra PostgreSQL real, y lint, tests y build del frontend.',
      ],
      next: {
        title: 'Siguiente paso',
        items: ['Desplegar la API con https y las fotos en un bucket, y publicar la app.'],
      },
    },
  },
  {
    slug: 'obstetricia',
    name: 'Obstetricia',
    summary:
      'Seguimiento de salud obstétrica con roles (admin, profesional, paciente): ciclos, control de embarazo e ingestas anticonceptivas. Reescritura completa desde Spring Boot a NestJS + React.',
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'Tailwind'],
    pillars: ['ts-fullstack'],
    media: [
      {
        type: 'image',
        src: 'media/obstetricia/pacientes.webp',
        frame: 'browser',
        alt: 'Lista de pacientes con RUT, ciudad, teléfono y acciones.',
        caption: 'Pacientes. Todas las capturas usan datos inventados.',
      },
      {
        type: 'image',
        src: 'media/obstetricia/historial.webp',
        frame: 'browser',
        alt: 'Historial de una paciente con sus ciclos menstruales y su actividad.',
        caption: 'Historial de una paciente: ciclos y actividad registrada.',
      },
      {
        type: 'image',
        src: 'media/obstetricia/ciclos.webp',
        frame: 'browser',
        alt: 'Lista de ciclos menstruales con primer día, duración, flujo, síntomas y ánimo.',
        caption: 'Ciclos menstruales: duración, flujo, síntomas y estado de ánimo.',
      },
      {
        type: 'image',
        src: 'media/obstetricia/embarazos.webp',
        frame: 'browser',
        alt: 'Lista de controles de embarazo con semanas, trimestre y fecha de término.',
        caption: 'Control de embarazo: semanas, trimestre y fecha estimada de término.',
      },
      {
        type: 'image',
        src: 'media/obstetricia/ingestas.webp',
        frame: 'browser',
        alt: 'Registro diario de ingesta anticonceptiva, con tomada, olvidada y efectos.',
        caption: 'Ingesta anticonceptiva: registro diario, olvidos y efectos adversos.',
      },
      {
        type: 'image',
        src: 'media/obstetricia/usuarios.webp',
        frame: 'browser',
        alt: 'Administración de usuarios con sus roles: administrador, profesional y paciente.',
        caption: 'Usuarios y roles (solo visible para administración).',
      },
    ],
    detail: {
      overview:
        'Aplicación de seguimiento de salud obstétrica: pacientes, ciclos menstruales, actividad sexual, control de embarazo e ingestas anticonceptivas, con tres roles (administración, profesional y paciente).',
      decisions: [
        'Reescritura completa de una primera versión en Spring Boot + Thymeleaf hacia NestJS + Prisma + PostgreSQL en el backend y React + Vite + TypeScript + Tailwind en el frontend.',
        'Backend NestJS con un módulo por entidad, DTOs validados y autenticación JWT con un guard de roles.',
        'Frontend con rutas protegidas según la sesión y un cliente de API centralizado.',
        'Esquema versionado con migraciones de Prisma, y un seed que crea los roles y un administrador inicial.',
      ],
      next: {
        title: 'Nota',
        items: ['Proyecto privado. Las capturas usan datos de ejemplo.'],
      },
    },
  },
  {
    slug: 'green-web-dev',
    name: 'Green Web Dev',
    summary: 'Trabajo de título: calculadora de huella de carbono de sitios web, con reporte en PDF.',
    technologies: ['Node.js', 'Fastify', 'Playwright', 'React', 'TypeScript', 'CO2.js'],
    pillars: ['ts-fullstack'],
    repo: 'https://github.com/Trabajo-de-Titulo-Chala-Mancilla/greenwebdev',
    media: [
      {
        type: 'image',
        src: 'media/green-web-dev/resumen.webp',
        frame: 'browser',
        alt: 'Resultado de la calculadora para un sitio: CO2e por visita, calificación A+, proyección a 12 meses y peso promedio.',
        caption: 'Medición de un sitio real: CO₂e por visita, calificación y proyección anual.',
      },
      {
        type: 'image',
        src: 'media/green-web-dev/graficos.webp',
        frame: 'browser',
        alt: 'Gráficos de emisiones por página, peso por tipo de recurso y escenarios de emisiones a cuatro años.',
        caption: 'Emisiones por página, peso por tipo de recurso y escenarios a 4 años.',
      },
      {
        type: 'image',
        src: 'media/green-web-dev/paginas.webp',
        frame: 'browser',
        alt: 'Tabla de páginas medidas y lista de los recursos más pesados del sitio.',
        caption: 'Páginas medidas y recursos más pesados.',
      },
    ],
    detail: {
      overview:
        'Trabajo de título en la UTEM, hecho junto a una agencia digital: prototipo de calculadora de huella de carbono para sitios web. Mide un sitio real, estima sus emisiones y genera un reporte en PDF.',
      decisions: [
        'El backend abre la portada y hasta 10 páginas internas en un Chromium real (Playwright), con la caché vacía, y suma los bytes transferidos por red.',
        'Esas mediciones pasan por CO2.js con el modelo Sustainable Web Design v4 para estimar las emisiones.',
        'API en Fastify con validación Zod; frontend en React 19 + TypeScript con TanStack Query y gráficos con Chart.js. El PDF se genera en el navegador.',
        'Pruebas con Vitest, incluida una de medición con Chromium real. Despliegue con Docker Compose y Nginx.',
        'Sin base de datos: cada análisis vive solo en la sesión del navegador.',
      ],
      next: { title: 'Alcance', items: ['Prototipo desarrollado como trabajo de título.'] },
    },
  },
  {
    slug: 'concursos-san-valentin',
    name: 'Concursos San Valentín',
    summary:
      'Plataforma de concursos: registro con verificación por correo, sorteo desde un panel de administración y envío de correos en segundo plano.',
    technologies: ['Django', 'Vue.js', 'Redis', 'Celery', 'Docker'],
    pillars: ['django'],
    status: 'Prueba técnica',
    repo: 'https://github.com/CaptainChala/concursos_san_valentin',
    media: [
      {
        type: 'image',
        src: 'media/concursos-san-valentin/registro.webp',
        frame: 'browser',
        alt: 'Formulario de inscripción al sorteo con nombre, correo y teléfono.',
        caption: 'Inscripción al sorteo, con verificación del correo.',
      },
      {
        type: 'image',
        src: 'media/concursos-san-valentin/participantes.webp',
        frame: 'browser',
        alt: 'Listado de participantes con buscador y estado de verificación. Datos ficticios.',
        caption: 'Panel de administración: participantes y estado de verificación. Datos ficticios.',
      },
      {
        type: 'image',
        src: 'media/concursos-san-valentin/sorteo.webp',
        frame: 'browser',
        alt: 'Pantalla del sorteo con el botón para generar un ganador.',
        caption: 'Sorteo entre los participantes verificados.',
      },
    ],
    detail: {
      overview:
        'Prueba técnica: aplicación de concursos de San Valentín. Las personas se registran, confirman su correo y quedan en el sorteo; el administrador ve a los participantes y sortea un ganador, al que se le escribe por correo.',
      decisions: [
        'Django REST Framework + Vue 3, orquestados con Docker Compose (API, worker, Redis y frontend).',
        'El correo de verificación se envía en segundo plano con Celery + Redis, para no bloquear el registro.',
        'El enlace de verificación lleva un token JWT firmado.',
        'Configuración por variables de entorno (clave secreta, SMTP y administrador), sin credenciales en el repositorio.',
      ],
      next: {
        title: 'Quedó fuera del alcance de la prueba',
        items: [
          'Autenticación real en el panel de administración, guardar la contraseña del participante y dar vencimiento a los enlaces de verificación.',
        ],
      },
    },
  },
  {
    slug: 'catalogo-automotriz',
    name: 'Catálogo Automotriz',
    summary: 'Catálogo web de vehículos con login por roles y mantenedor con fotos.',
    technologies: ['Spring Boot', 'Thymeleaf', 'Spring Security', 'MySQL'],
    pillars: [],
    status: 'Prueba técnica',
    repo: 'https://github.com/CaptainChala/CatalogoAutomotriz',
    media: [
      {
        type: 'image',
        src: 'media/catalogo-automotriz/lista.webp',
        frame: 'browser',
        alt: 'Listado de vehículos en tarjetas con foto, patente, año, precio, estado y combustible.',
        caption: 'Listado con tarjetas. Vehículos y fotos de ejemplo (ilustraciones propias).',
      },
      {
        type: 'image',
        src: 'media/catalogo-automotriz/ficha.webp',
        frame: 'browser',
        alt: 'Ficha técnica de un vehículo con marca, modelo, año, precio, kilometraje y transmisión.',
        caption: 'Ficha técnica de un vehículo.',
      },
      {
        type: 'image',
        src: 'media/catalogo-automotriz/formulario.webp',
        frame: 'browser',
        alt: 'Formulario de modificación de un vehículo con campos y subida de imagen.',
        caption: 'Mantenedor (rol ADMIN): edición con subida de foto.',
      },
      {
        type: 'image',
        src: 'media/catalogo-automotriz/login.webp',
        frame: 'browser',
        alt: 'Pantalla de acceso con nombre de usuario y contraseña.',
        caption: 'Acceso con login por formulario y roles.',
      },
    ],
    detail: {
      overview:
        'Prueba técnica: catálogo web de vehículos para una automotora. Listado paginado, ficha técnica y mantenedor con fotos; el rol USER consulta y el rol ADMIN crea, edita y elimina.',
      decisions: [
        'Spring Boot 2.7 con MVC y Thymeleaf; persistencia con JPA sobre MySQL.',
        'Spring Security con login por formulario, contraseñas con BCrypt y @Secured en las operaciones de escritura.',
        'Validación en el servidor con Bean Validation; credenciales y base de datos por variables de entorno.',
      ],
      next: {
        title: 'Quedó fuera del alcance de la prueba',
        items: ['Usuarios en base de datos en vez de en memoria, CSRF activado y almacenamiento externo para las fotos.'],
      },
    },
  },
];
