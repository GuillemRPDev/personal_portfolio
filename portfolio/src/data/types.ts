/**
 * Tipos de la capa de datos de proyectos.
 *
 * RepoData   → datos normalizados de la API de GitHub (o del snapshot).
 * ProjectsConfig / ProjectOverride → curación manual (projects.config.ts).
 * Project    → resultado final que consumen los componentes (ya en un idioma).
 */

import type { Localized } from '../i18n';

export type { Localized } from '../i18n';

/** Repo normalizado desde la API de GitHub. Es también el formato del snapshot. */
export interface RepoData {
  owner: string;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  stars: number;
  /** ISO 8601 del último push. */
  pushedAt: string;
  topics: string[];
  /** Bytes por lenguaje, tal cual los devuelve `/repos/{owner}/{repo}/languages`. */
  languages: Record<string, number>;
  fork: boolean;
  archived: boolean;
  isTemplate: boolean;
}

export interface GithubSnapshot {
  /** Fecha en que se generó el snapshot (ISO 8601). */
  generatedAt: string;
  repos: RepoData[];
}

export type ProjectStatus = 'en-desarrollo' | 'terminado';

export interface ProjectImage {
  /** Ruta dentro de `public/` (p. ej. `/projects/league-copilot.webp`) o URL absoluta. */
  src: string;
  alt: string;
}

/** Captura tal como se escribe en la config: el `alt` puede ir por idioma. */
export interface ProjectImageConfig {
  src: string;
  alt: Localized;
}

/**
 * Ajustes manuales por repo. Todo es opcional: lo que no pongas sale de GitHub.
 *
 * Los textos son `Localized`: un string simple (vale para todos los idiomas)
 * o un objeto por idioma `{ es: '…', en: '…' }`.
 */
export interface ProjectOverride {
  /** Título bonito. Por defecto, el nombre del repo formateado. */
  title?: Localized;
  /** Descripción. Manda sobre la de GitHub. */
  description?: Localized;
  /** Línea opcional de «Próximamente» (funcionalidades aún no terminadas). */
  upcoming?: Localized;
  /** Captura del proyecto. Sin imagen se muestra un placeholder elegante. */
  image?: ProjectImageConfig;
  /** URL de la demo. `null` oculta la `homepage` de GitHub. */
  demo?: string | null;
  /** Tecnologías que se muestran como tags y alimentan el filtro. */
  tech?: string[];
  /** Estado del proyecto. Sin estado no se muestra badge. */
  status?: ProjectStatus;
}

/** Enlace secundario en config: a un repo ('repo' u 'owner/repo') o a una URL. */
export interface SecondaryLinkConfig {
  label: Localized;
  repo?: string;
  href?: string;
}

export interface SecondaryLink {
  label: string;
  href: string;
}

export interface ProjectsConfig {
  /**
   * Si tiene valor (p. ej. 'portfolio'), SOLO se muestran tus repos con ese
   * topic en GitHub (más los destacados y los `extra`). Con `null` se muestran
   * todos tus repos públicos excepto los de `hidden`.
   */
  requireTopic: string | null;
  /** Repos destacados, en orden. Van primero y en tarjeta grande. */
  featured: string[];
  /** Repos que no se muestran nunca. */
  hidden: string[];
  /** Repos de otras cuentas ('owner/repo') en los que has colaborado. */
  extra: string[];
  /** Ajustes por repo. Clave: 'repo' (tuyo) u 'owner/repo'. */
  overrides: Record<string, ProjectOverride>;
  /** Enlaces secundarios bajo el grid (p. ej. repos de prácticas). */
  secondaryLinks: SecondaryLinkConfig[];
  /** Tecnologías que no aparecen en el filtro (p. ej. 'Jupyter Notebook'). */
  ignoredTech: string[];
}

export interface LanguageShare {
  name: string;
  /** Porcentaje 0-100 con un decimal. */
  percent: number;
}

export interface Project {
  /** 'owner/repo' en minúsculas. Estable y único. */
  id: string;
  owner: string;
  repo: string;
  title: string;
  description: string;
  upcoming: string | null;
  repoUrl: string;
  demoUrl: string | null;
  image: ProjectImage | null;
  /** Top 3 lenguajes por bytes. */
  languages: LanguageShare[];
  /** Tags de tecnología (override + topics). */
  tech: string[];
  /** Tecnologías para el filtro: tech + lenguajes. */
  filterTech: string[];
  stars: number;
  pushedAt: string;
  featured: boolean;
  /** Posición en `featured` (0, 1, 2…) o null. */
  featuredRank: number | null;
  collaboration: boolean;
  status: ProjectStatus | null;
}

export type SortMode = 'featured' | 'recent' | 'stars';
