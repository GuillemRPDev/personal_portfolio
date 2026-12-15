/**
 * Datos globales del sitio: identidad, redes y URLs.
 *
 * ÚNICA fuente de verdad. Si cambias de usuario de GitHub, de email o de
 * LinkedIn, cámbialo SOLO aquí: navegación, footer, contacto y la carga
 * de proyectos leen de este archivo.
 *
 * Los textos que cambian con el idioma (`role`, `description`) tienen una
 * versión por idioma: `site.role[locale]`. TypeScript avisa si falta alguno.
 *
 * Nota: este archivo no importa nada en tiempo de ejecución para que el
 * script `npm run snapshot` (Node puro) pueda leerlo.
 */

import type { Locale } from '../i18n/config';

export const GITHUB_USER = 'GuillemRPDev';

export const site = {
  name: 'Guillem Riera Padilla',
  shortName: 'Guillem Riera',
  initials: 'GR',
  /** Rol profesional por idioma (title de la home, footer, foto, JSON-LD…). */
  role: {
    es: 'Desarrollador Frontend',
    en: 'Frontend Developer',
  } satisfies Record<Locale, string>,
  /** URL pública del sitio (canonical, Open Graph, sitemap). */
  url: 'https://guillemrpdev.pages.dev',
  /** Description por defecto (la de la home) por idioma. */
  description: {
    es: 'Portfolio de Guillem Riera Padilla, desarrollador frontend. Interfaces responsive y accesibles con React, TypeScript y Tailwind CSS, con base de backend en Kotlin y Spring Boot.',
    en: 'Portfolio of Guillem Riera Padilla, a frontend developer. Responsive, accessible interfaces with React, TypeScript and Tailwind CSS, plus a backend foundation in Kotlin and Spring Boot.',
  } satisfies Record<Locale, string>,
  /** Muestra el indicador «Disponible para trabajar» en el hero y en contacto. */
  availableForWork: true,
  /** ID del vídeo de presentación de YouTube. */
  youtubeVideoId: 'WdomAJG9sIk',
  githubUser: GITHUB_USER,
  email: 'guillemrierapadilla2004@gmail.com',
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    linkedin: 'https://www.linkedin.com/in/guillem-riera-padilla-01387b386',
    email: 'mailto:guillemrierapadilla2004@gmail.com',
  },
} as const;

export type Site = typeof site;

/** Enlaces sociales en el orden en que se muestran. */
export const socialLinks = [
  { id: 'github', label: 'GitHub', handle: `@${GITHUB_USER}`, href: site.links.github },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Guillem Riera Padilla', href: site.links.linkedin },
  { id: 'email', label: 'Email', handle: site.email, href: site.links.email },
] as const;

export type SocialId = (typeof socialLinks)[number]['id'];
