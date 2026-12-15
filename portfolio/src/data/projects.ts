/**
 * Lógica pura de proyectos: mezcla datos de GitHub + curación, visibilidad,
 * ordenación y tecnologías para el filtro.
 *
 * Sin efectos secundarios ni imports en tiempo de ejecución: se testea con
 * Jest y se puede reutilizar en el navegador (orden y filtro en cliente).
 */

import type {
  LanguageShare,
  Project,
  ProjectsConfig,
  RepoData,
  SecondaryLink,
  SortMode,
} from './types';

export const NEUTRAL_DESCRIPTION =
  'Proyecto publicado en GitHub. El código y los detalles están en el repositorio.';

/* -------------------------------------------------------------------------- */
/*  Identificadores                                                           */
/* -------------------------------------------------------------------------- */

export function repoId(owner: string, name: string): string {
  return `${owner}/${name}`.toLowerCase();
}

/** 'repo' → 'owner/repo' (owner por defecto) · 'owner/repo' → igual. En minúsculas. */
export function parseRepoRef(ref: string, defaultOwner: string): string {
  const clean = ref.trim().replace(/^\/+|\/+$/g, '');
  return (clean.includes('/') ? clean : `${defaultOwner}/${clean}`).toLowerCase();
}

function refSet(refs: string[], owner: string): Set<string> {
  return new Set(refs.map((ref) => parseRepoRef(ref, owner)));
}

/* -------------------------------------------------------------------------- */
/*  Normalización de nombres                                                  */
/* -------------------------------------------------------------------------- */

/** 'pcf-report-builder' → 'Pcf Report Builder' · 'projecteProgramacio' → 'Projecte Programacio'. */
export function prettifyRepoName(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[-_\s.]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const TOPIC_ALIASES: Record<string, string> = {
  ai: 'IA',
  anthropic: 'Anthropic API',
  astro: 'Astro',
  css: 'CSS',
  django: 'Django',
  docker: 'Docker',
  'github-actions': 'GitHub Actions',
  html: 'HTML',
  javascript: 'JavaScript',
  jest: 'Jest',
  kotlin: 'Kotlin',
  llm: 'LLM',
  mysql: 'MySQL',
  nextjs: 'Next.js',
  'next-js': 'Next.js',
  nodejs: 'Node.js',
  ollama: 'Ollama',
  pandas: 'Pandas',
  php: 'PHP',
  postgresql: 'PostgreSQL',
  python: 'Python',
  react: 'React',
  'riot-api': 'Riot API',
  'spring-boot': 'Spring Boot',
  springboot: 'Spring Boot',
  tailwind: 'Tailwind CSS',
  tailwindcss: 'Tailwind CSS',
  typescript: 'TypeScript',
  vercel: 'Vercel',
  zod: 'Zod',
};

/** Topic de GitHub ('github-actions') → nombre legible ('GitHub Actions'). */
export function prettifyTopic(topic: string): string {
  const key = topic.toLowerCase();
  return TOPIC_ALIASES[key] ?? prettifyRepoName(key);
}

/** Clave para comparar tecnologías: 'Next.js' ≡ 'nextjs' ≡ 'next-js'. */
export function techKey(name: string): string {
  return name.toLowerCase().replace(/[\s.\-_]/g, '');
}

function uniqueTech(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const key = techKey(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/*  Lenguajes                                                                 */
/* -------------------------------------------------------------------------- */

/** Los `limit` lenguajes principales por bytes, con porcentaje (1 decimal). */
export function topLanguages(languages: Record<string, number>, limit = 3): LanguageShare[] {
  const entries = Object.entries(languages).filter(([, bytes]) => bytes > 0);
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (total === 0) return [];
  return entries
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, bytes]) => ({ name, percent: Math.round((bytes / total) * 1000) / 10 }));
}

/* -------------------------------------------------------------------------- */
/*  Visibilidad                                                               */
/* -------------------------------------------------------------------------- */

/**
 * ¿Se muestra este repo?
 * - `hidden` gana siempre.
 * - Destacados y `extra` se muestran siempre.
 * - Repos de otras cuentas que no estén en `extra`/`featured`: no.
 * - Forks, archivados y plantillas: no.
 * - Con `requireTopic`, solo repos que tengan ese topic.
 */
export function isRepoVisible(repo: RepoData, config: ProjectsConfig, owner: string): boolean {
  const id = repoId(repo.owner, repo.name);
  if (refSet(config.hidden, owner).has(id)) return false;
  if (refSet(config.featured, owner).has(id) || refSet(config.extra, owner).has(id)) return true;
  if (repo.owner.toLowerCase() !== owner.toLowerCase()) return false;
  if (repo.fork || repo.archived || repo.isTemplate) return false;
  if (config.requireTopic) {
    const topic = config.requireTopic.toLowerCase();
    return repo.topics.some((t) => t.toLowerCase() === topic);
  }
  return true;
}

/* -------------------------------------------------------------------------- */
/*  Mezcla                                                                    */
/* -------------------------------------------------------------------------- */

function cleanUrl(url: string | null | undefined): string | null {
  const value = url?.trim();
  return value && /^https?:\/\//i.test(value) ? value : null;
}

function findOverride(config: ProjectsConfig, id: string, owner: string) {
  for (const [ref, override] of Object.entries(config.overrides)) {
    if (parseRepoRef(ref, owner) === id) return override;
  }
  return undefined;
}

/** Convierte un repo + su override en un `Project`. */
export function toProject(repo: RepoData, config: ProjectsConfig, owner: string): Project {
  const id = repoId(repo.owner, repo.name);
  const override = findOverride(config, id, owner) ?? {};
  const featuredIds = config.featured.map((ref) => parseRepoRef(ref, owner));
  const rank = featuredIds.indexOf(id);
  const ignored = new Set(config.ignoredTech.map(techKey));
  const requiredTopic = config.requireTopic?.toLowerCase();

  const languages = topLanguages(repo.languages);
  const topicTech = repo.topics
    .filter((t) => t.toLowerCase() !== requiredTopic)
    .map(prettifyTopic);
  const tech = uniqueTech([...(override.tech ?? []), ...topicTech]);
  const filterTech = uniqueTech([...tech, ...languages.map((l) => l.name)]).filter(
    (t) => !ignored.has(techKey(t)),
  );

  return {
    id,
    owner: repo.owner,
    repo: repo.name,
    title: override.title?.trim() || prettifyRepoName(repo.name),
    description: override.description?.trim() || repo.description?.trim() || NEUTRAL_DESCRIPTION,
    upcoming: override.upcoming?.trim() || null,
    repoUrl: repo.htmlUrl,
    demoUrl: override.demo === undefined ? cleanUrl(repo.homepage) : cleanUrl(override.demo),
    image: override.image ?? null,
    languages,
    tech,
    filterTech,
    stars: repo.stars,
    pushedAt: repo.pushedAt,
    featured: rank !== -1,
    featuredRank: rank === -1 ? null : rank,
    collaboration: repo.owner.toLowerCase() !== owner.toLowerCase(),
    status: override.status ?? null,
  };
}

/**
 * Mezcla repos de la API con la curación y devuelve los proyectos visibles
 * ordenados (destacados → estrellas → último push).
 */
export function mergeProjects(repos: RepoData[], config: ProjectsConfig, owner: string): Project[] {
  const unique = new Map<string, RepoData>();
  for (const repo of repos) {
    const id = repoId(repo.owner, repo.name);
    if (!unique.has(id)) unique.set(id, repo);
  }
  const projects = [...unique.values()]
    .filter((repo) => isRepoVisible(repo, config, owner))
    .map((repo) => toProject(repo, config, owner));
  return sortProjects(projects, 'featured');
}

/* -------------------------------------------------------------------------- */
/*  Ordenación                                                                */
/* -------------------------------------------------------------------------- */

const byPushedDesc = (a: Project, b: Project) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt);
const byStarsDesc = (a: Project, b: Project) => b.stars - a.stars;
const byTitle = (a: Project, b: Project) => a.title.localeCompare(b.title, 'es');

/** Devuelve una copia ordenada. No modifica el array original. */
export function sortProjects(projects: Project[], mode: SortMode): Project[] {
  const list = [...projects];
  switch (mode) {
    case 'recent':
      return list.sort((a, b) => byPushedDesc(a, b) || byTitle(a, b));
    case 'stars':
      return list.sort((a, b) => byStarsDesc(a, b) || byPushedDesc(a, b) || byTitle(a, b));
    case 'featured':
    default:
      return list.sort((a, b) => {
        if (a.featuredRank !== null && b.featuredRank !== null) return a.featuredRank - b.featuredRank;
        if (a.featuredRank !== null) return -1;
        if (b.featuredRank !== null) return 1;
        return byStarsDesc(a, b) || byPushedDesc(a, b) || byTitle(a, b);
      });
  }
}

/* -------------------------------------------------------------------------- */
/*  Tecnologías y filtro                                                      */
/* -------------------------------------------------------------------------- */

export interface TechCount {
  name: string;
  key: string;
  count: number;
}

/** Tecnologías presentes en los proyectos, de más a menos frecuente. */
export function collectTechs(projects: Project[]): TechCount[] {
  const map = new Map<string, TechCount>();
  for (const project of projects) {
    for (const name of project.filterTech) {
      const key = techKey(name);
      const entry = map.get(key);
      if (entry) entry.count += 1;
      else map.set(key, { name, key, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));
}

/** Filtra por clave de tecnología (`techKey`). `null` = todos. */
export function filterProjects(projects: Project[], key: string | null): Project[] {
  if (!key) return projects;
  return projects.filter((p) => p.filterTech.some((t) => techKey(t) === key));
}

/** Resuelve los enlaces secundarios de la config a URLs absolutas. */
export function resolveSecondaryLinks(config: ProjectsConfig, owner: string): SecondaryLink[] {
  return config.secondaryLinks.flatMap((link) => {
    if (link.href) return [{ label: link.label, href: link.href }];
    if (!link.repo) return [];
    const [refOwner, refName] = link.repo.includes('/') ? link.repo.split('/') : [owner, link.repo];
    return [{ label: link.label, href: `https://github.com/${refOwner}/${refName}` }];
  });
}
