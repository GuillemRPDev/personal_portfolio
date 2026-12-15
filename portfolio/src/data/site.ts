/**
 * Datos globales del sitio: identidad, redes y URLs.
 *
 * ÚNICA fuente de verdad. Si cambias de usuario de GitHub, de email o de
 * LinkedIn, cámbialo SOLO aquí: navegación, footer, contacto y la carga
 * de proyectos leen de este archivo.
 *
 * Nota: este archivo no importa nada en tiempo de ejecución para que el
 * script `npm run snapshot` (Node puro) pueda leerlo.
 */

export const GITHUB_USER = 'GuillemRPDev';

export const site = {
  name: 'Guillem Riera Padilla',
  shortName: 'Guillem Riera',
  initials: 'GR',
  role: 'Desarrollador Full Stack',
  /** URL pública del sitio (canonical, Open Graph, sitemap). */
  url: 'https://personal-portfolio-alpha-roan.vercel.app',
  locale: 'es_ES',
  description:
    'Portfolio de Guillem Riera Padilla, desarrollador full stack. Aplicaciones web con React, TypeScript, Next.js, Spring Boot y Django, de la interfaz a la API.',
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
