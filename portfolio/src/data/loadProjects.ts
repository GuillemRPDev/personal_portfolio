/**
 * Punto de entrada de los proyectos para las páginas Astro (build time).
 *
 * 1. Pide los repos a la API de GitHub (con `GITHUB_TOKEN` si existe).
 * 2. Si falla (red, rate limit, timeout…), usa `projects.fallback.json`.
 *    El build NUNCA falla por culpa de la API.
 * 3. Mezcla con la curación de `projects.config.ts`.
 *
 * El resultado se cachea en memoria: en un build se pide una sola vez aunque
 * lo usen varias páginas, y en `npm run dev` se reutiliza 15 minutos para no
 * gastar el límite de la API en cada recarga.
 *
 * Variables de entorno:
 *   GITHUB_TOKEN       opcional, sube el límite a 5000 peticiones/hora.
 *   PORTFOLIO_OFFLINE  '1' para usar siempre el snapshot (sin red).
 */

import fallbackJson from './projects.fallback.json';
import { fetchGithubRepos } from './github';
import { isRepoVisible, mergeProjects, resolveSecondaryLinks } from './projects';
import { projectsConfig } from './projects.config';
import { GITHUB_USER } from './site';
import type { GithubSnapshot, Project, RepoData, SecondaryLink } from './types';

export interface ProjectsData {
  projects: Project[];
  secondaryLinks: SecondaryLink[];
  source: 'github' | 'fallback';
  /** Momento de la carga (ms). Se pasa a los componentes para el «hace X». */
  loadedAt: number;
}

// El JSON se infiere con tipos literales; su forma la garantiza `npm run snapshot`.
const fallback = fallbackJson as unknown as GithubSnapshot;
const CACHE_KEY = Symbol.for('portfolio.projects');
const DEV_TTL_MS = 15 * 60 * 1000;

type Cache = { at: number; promise: Promise<ProjectsData> };
type GlobalWithCache = typeof globalThis & { [CACHE_KEY]?: Cache };

/**
 * Lee una variable de entorno como texto. Ojo: Astro convierte los valores
 * numéricos y booleanos de `import.meta.env` ('1' → 1, 'true' → true), así
 * que se normaliza siempre a string.
 */
function readEnv(name: string): string | undefined {
  const fromVite = (import.meta.env as Record<string, unknown>)[name];
  const nodeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const value = fromVite ?? nodeProcess?.env?.[name];
  return value === undefined || value === null || value === '' ? undefined : String(value);
}

async function loadRepos(): Promise<{ repos: RepoData[]; source: ProjectsData['source'] }> {
  if (['1', 'true'].includes(readEnv('PORTFOLIO_OFFLINE') ?? '')) {
    return { repos: fallback.repos, source: 'fallback' };
  }
  try {
    const repos = await fetchGithubRepos({
      user: GITHUB_USER,
      extra: projectsConfig.extra,
      token: readEnv('GITHUB_TOKEN'),
      includeLanguages: (repo) => isRepoVisible(repo, projectsConfig, GITHUB_USER),
    });
    return { repos, source: 'github' };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[projects] No se pudo leer GitHub (${message}). Usando el snapshot del ${fallback.generatedAt}.`);
    return { repos: fallback.repos, source: 'fallback' };
  }
}

async function load(): Promise<ProjectsData> {
  const { repos, source } = await loadRepos();
  return {
    projects: mergeProjects(repos, projectsConfig, GITHUB_USER),
    secondaryLinks: resolveSecondaryLinks(projectsConfig, GITHUB_USER),
    source,
    loadedAt: Date.now(),
  };
}

export function getProjectsData(): Promise<ProjectsData> {
  const g = globalThis as GlobalWithCache;
  const cached = g[CACHE_KEY];
  const expired = import.meta.env.DEV && cached && Date.now() - cached.at > DEV_TTL_MS;
  if (!cached || expired) {
    g[CACHE_KEY] = { at: Date.now(), promise: load() };
  }
  return g[CACHE_KEY]!.promise;
}
