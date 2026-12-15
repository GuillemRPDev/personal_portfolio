/**
 * Experiencia profesional de la home, de más reciente a más antigua.
 *
 * Cada texto va en todos los idiomas: TypeScript avisa si falta alguno.
 * Los nombres de empresas y tecnologías no se traducen.
 */
import type { Locale } from '../i18n/config';

type Text = Record<Locale, string>;

export interface ExperienceProject {
  title: Text;
  /** Contexto breve: equipo, usuarios, duración… */
  meta?: Text;
  points: Text[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: Text;
  period: Text;
  /** Trabajo actual: se marca con el punto animado. */
  current?: boolean;
  summary: Text;
  projects?: ExperienceProject[];
  tech?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: 'freelance',
    company: 'Freelance',
    role: { es: 'Desarrollador frontend', en: 'Frontend developer' },
    period: { es: 'Actualidad', en: 'Present' },
    current: true,
    summary: {
      es: 'Estoy desarrollando la web de Boda Especialistas.',
      en: 'I’m building the website for Boda Especialistas.',
    },
  },
  {
    id: 'volkswagen-group-services',
    company: 'Volkswagen Group Services',
    role: { es: 'Desarrollador frontend en prácticas', en: 'Frontend developer intern' },
    period: { es: 'Jun 2025 – may 2026', en: 'Jun 2025 – May 2026' },
    summary: {
      es: 'Casi un año de prácticas remuneradas en IT Cloud, en equipos multidisciplinares con Scrum. Todos los proyectos eran responsive y accesibles, siguiendo las pautas WCAG.',
      en: 'Almost a year as a paid intern in IT Cloud, working in cross-functional Scrum teams. Every project was responsive and accessible, following the WCAG guidelines.',
    },
    projects: [
      {
        title: { es: 'Aplicación interna para SEAT', en: 'Internal application for SEAT' },
        meta: { es: 'Equipo de 4 · unos 50 usuarios · 5 meses', en: 'Team of 4 · around 50 users · 5 months' },
        points: [
          {
            es: 'Gestiona incidencias digitales de vehículos. Sustituyó un proceso en Excel con datos duplicados e incongruentes y redujo notablemente el tiempo que llevaba.',
            en: 'It manages digital vehicle incidents. It replaced an Excel process with duplicate, inconsistent data and noticeably cut the time it took.',
          },
          {
            es: 'Frontend con React y TypeScript: tablas de datos, estado global y roles con Redux, formularios validados con Zod y tests unitarios con Jest.',
            en: 'Frontend in React and TypeScript: data tables, global state and user roles with Redux, forms validated with Zod, and unit tests with Jest.',
          },
          {
            es: 'Backend con Kotlin, Spring Boot y MySQL: la API REST que consume el frontend, Docker y parte del CI/CD en GitHub.',
            en: 'Backend in Kotlin, Spring Boot and MySQL: the REST API the frontend consumes, plus Docker and part of the CI/CD on GitHub.',
          },
        ],
      },
      {
        title: { es: 'Web del departamento', en: 'Department website' },
        points: [
          {
            es: 'Presentó el departamento a posibles clientes y sustituyó a un PowerPoint.',
            en: 'It introduced the department to potential clients and replaced a PowerPoint deck.',
          },
          {
            es: 'La desarrollé a partir de un diseño en Figma con React, TypeScript, Astro y Tailwind CSS, con componentes reutilizables y tests en Jest.',
            en: 'I built it from a Figma design with React, TypeScript, Astro and Tailwind CSS, using reusable components and Jest tests.',
          },
        ],
      },
      {
        title: { es: 'Biblioteca de componentes compartida', en: 'Shared component library' },
        meta: { es: '30-40 componentes', en: '30–40 components' },
        points: [
          {
            es: 'Creé varios componentes, como un árbol de directorios y uno de subida de imágenes, documentados en Storybook.',
            en: 'I created several components, such as a directory tree and an image uploader, documented in Storybook.',
          },
          {
            es: 'Amplié otros con nuevas props y funcionalidad para que fueran más reutilizables.',
            en: 'I extended others with new props and features to make them more reusable.',
          },
        ],
      },
    ],
    tech: [
      'React',
      'TypeScript',
      'Redux',
      'Zod',
      'Astro',
      'Tailwind CSS',
      'Jest',
      'Storybook',
      'Figma',
      'Kotlin',
      'Spring Boot',
      'MySQL',
      'Docker',
    ],
  },
  {
    id: 'comerc-rubi',
    company: 'Comerç Rubí',
    role: { es: 'Diseñador web y de contenido multimedia', en: 'Web and multimedia designer' },
    period: { es: 'Nov 2021 – may 2022', en: 'Nov 2021 – May 2022' },
    summary: {
      es: 'Maquetación web con HTML y CSS, y diseño de publicaciones para redes sociales.',
      en: 'Web layout with HTML and CSS, and design of social media posts.',
    },
  },
];
