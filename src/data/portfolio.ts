export interface KpiItem {
  value: string;
  label: string;
  detail: string;
}

export interface StackLayer {
  id: 'data' | 'frontend' | 'ui-cms' | 'devops';
  name: string;
  shortLabel: string;
  summary: string;
  items: string[];
}

export interface ProjectCase {
  id: string;
  title: string;
  domain: string;
  metric: string;
  metricLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  /** Sustituye por URL real de repositorio o demo cuando esté disponible */
  link?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string[];
  current?: boolean;
}

export interface EducationItem {
  year: string;
  degree: string;
  institution: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  note?: string;
}

export const PROFILE = {
  fullName: 'Francisco José Morales Estévez',
  displayName: 'Fran Morales',
  headline: 'Data & Desarrollador Web Frontend',
  location: 'Granada, España',
  availability: 'Disponible para proyectos y equipos tech',
  positioning:
    'Más de 8 años transformando datos complejos en interfaces web rápidas y visuales. Combino ingeniería y analítica de datos (Python, SQL, Power BI), desarrollo frontend (React, JS, PHP) e IA generativa para crear productos con impacto real en negocio.',
  contact: {
    email: 'hola@efemorales.es',
    phone: '665 374 516',
    linkedin: 'https://www.linkedin.com/in/fran-morales-estévez-122571148',
    website: 'https://efemorales.es',
  },
} as const;

export const KPIS: KpiItem[] = [
  {
    value: '+8 años',
    label: 'Experiencia en tecnología',
    detail: 'Arquitectura web, analítica y liderazgo técnico',
  },
  {
    value: '+200',
    label: 'Alumnos formados',
    detail: 'Desarrollo web, datos e IA con alta inserción laboral en Granada',
  },
  {
    value: '+50%–100%',
    label: 'Tráfico orgánico SEO',
    detail: 'Incremento sostenido en e-commerce y webs corporativas',
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'data',
    name: 'Data & IA',
    shortLabel: 'Data & IA',
    summary:
      'Modelado, análisis exploratorio, cuadros de mando ejecutivos e integración práctica de IA generativa.',
    items: ['Python', 'Pandas', 'SQL', 'Power BI', 'Tableau', 'IA Generativa'],
  },
  {
    id: 'frontend',
    name: 'Web & Frontend',
    shortLabel: 'Frontend',
    summary:
      'Interfaces reactivas, arquitectura de componentes y desarrollo full-stack orientado a rendimiento.',
    items: ['JavaScript', 'React', 'PHP', 'HTML5', 'CSS3'],
  },
  {
    id: 'ui-cms',
    name: 'UI, CMS & Optimización',
    shortLabel: 'UI & SEO',
    summary:
      'Diseño de interfaces, despliegue de comercio electrónico y optimización técnica para buscadores.',
    items: ['Figma', 'WordPress', 'PrestaShop', 'SEO Técnico'],
  },
  {
    id: 'devops',
    name: 'Herramientas & DevOps',
    shortLabel: 'DevOps',
    summary:
      'Control de versiones, flujos colaborativos y entornos reproducibles listos para producción.',
    items: ['Git', 'GitHub', 'Docker'],
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'ecommerce-seo',
    title: 'Arquitectura E-commerce & Crecimiento SEO',
    domain: 'Moka Comunicación & Freelance',
    metric: '+50% a +100%',
    metricLabel: 'tráfico orgánico',
    summary:
      'Dirección técnica, desarrollo y optimización de tiendas online y plataformas corporativas centradas en velocidad de carga, arquitectura de información y conversión.',
    highlights: [
      'Auditoría y ejecución de SEO técnico sobre catálogos WordPress y PrestaShop.',
      'Optimización de rendimiento frontend y tiempos de respuesta en páginas de producto.',
      'Coordinación de equipo multidisciplinar y mentorización de perfiles junior.',
    ],
    stack: ['WordPress', 'PrestaShop', 'PHP', 'JavaScript', 'SEO Técnico'],
    featured: true,
  },
  {
    id: 'data-to-ui',
    title: 'Analítica de Datos & Visualización Web',
    domain: 'Data Engineering & BI',
    metric: 'Data → UI',
    metricLabel: 'flujo end-to-end',
    summary:
      'Transformación de conjuntos de datos complejos en paneles interactivos e indicadores accionables, conectando pipelines en Python y SQL con capas visuales en Power BI, Tableau y React.',
    highlights: [
      'Limpieza, modelado y consultas analíticas con Python, Pandas y SQL.',
      'Integración de IA generativa y prompt engineering en flujos de análisis y producto.',
    ],
    stack: ['Python', 'Pandas', 'SQL', 'Power BI', 'Tableau', 'React'],
  },
  {
    id: 'tech-lab-eag',
    title: 'Formación Técnica en Entornos Reales de Empresa',
    domain: 'Escuela Arte Granada',
    metric: '+200',
    metricLabel: 'profesionales formados',
    summary:
      'Diseño curricular e impartición práctica de desarrollo web, interfaces, datos e inteligencia artificial replicando flujos reales de ingeniería con Git, Docker y despliegues en producción.',
    highlights: [
      'Planes de estudio actualizados en PHP, Diseño de Interfaces Web, Lenguaje de Marcas, SEO e IA.',
      'Alta inserción laboral en el ecosistema tecnológico de Granada.',
    ],
    stack: ['React', 'PHP', 'Figma', 'IA Generativa', 'Git', 'Docker'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2018 – Actualidad',
    role: 'Docente Técnico (Desarrollo Web, Datos e IA)',
    organization: 'Escuela Arte Granada',
    current: true,
    summary: [
      'Diseño e impartición de planes de estudio en PHP, Diseño de Interfaces Web, Lenguaje de Marcas, SEO, Herramientas Frontend e IA.',
      'Metodología práctica simulando entornos reales de empresa con alta inserción laboral.',
    ],
  },
  {
    period: 'Ene 2018 – Nov 2020',
    role: 'Responsable del Departamento Web',
    organization: 'Moka Comunicación',
    summary: [
      'Liderazgo técnico de equipo multidisciplinar y mentorización de perfiles junior y en prácticas.',
      'Desarrollo y despliegue de e-commerce y webs corporativas (WordPress, PrestaShop) con mejoras sostenidas de tráfico orgánico del 50% al +100%.',
    ],
  },
  {
    period: 'Jul 2017 – Actualidad',
    role: 'Desarrollador Web Freelance',
    organization: 'Proyectos Independientes',
    current: true,
    summary: [
      'Desarrollo de proyectos web a medida y tiendas online optimizadas para conversión, accesibilidad y velocidad.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    year: '2025',
    degree: 'Máster en Big Data e Inteligencia Artificial',
    institution: 'Davante',
  },
  {
    year: '2025',
    degree: 'CFGS en Desarrollo de Aplicaciones Web (DAW)',
    institution: 'Davante',
  },
  {
    year: '2016',
    degree: 'Curso de Diseño y Desarrollo Web',
    institution: 'Escuela Arte Granada',
  },
  {
    year: '2013',
    degree: 'CFGM en Sistemas Informáticos y Redes',
    institution: 'IES Zaidín-Vergeles',
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'Español',
    level: 'Nativo',
  },
  {
    name: 'Inglés',
    level: 'Técnico / Profesional',
    note: 'Lectura y escritura de documentación técnica',
  },
];
