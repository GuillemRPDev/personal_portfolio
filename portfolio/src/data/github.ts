/**
 * Cliente mínimo de la API REST de GitHub, usado SOLO en build time.
 *
 * Autocontenido (solo `import type`) para poder ejecutarlo también desde
 * `scripts/snapshot.ts` con Node, sin bundler.
 *
 * Peticiones por build: 1 (lista de repos) + 1 por cada repo `extra`
 * + 1 de lenguajes por cada repo visible. Sin token, la API permite 60/h
 * por IP; con `GITHUB_TOKEN`, 5000/h.
 */

import type { RepoData } from './types';

const API_URL = 'https://api.github.com';

interface ApiRepo {
  name: string;
  owner: { login: string };
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  pushed_at: string | null;
  updated_at: string;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  is_template?: boolean;
}

export class GithubApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'GithubApiError';
    this.status = status;
  }
}

export interface FetchReposOptions {
  /** Usuario de GitHub cuyos repos se listan. */
  user: string;
  /** Repos de otras cuentas ('owner/repo'). */
  extra?: string[];
  /** Token opcional (sube el límite de 60 a 5000 peticiones/hora). */
  token?: string;
  /** Para qué repos se piden los lenguajes. Por defecto, todos. */
  includeLanguages?: (repo: RepoData) => boolean;
  /** Timeout por petición. */
  timeoutMs?: number;
  /** Inyectable para tests. */
  fetchImpl?: typeof fetch;
}

export function normalizeRepo(api: ApiRepo, languages: Record<string, number> = {}): RepoData {
  return {
    owner: api.owner.login,
    name: api.name,
    description: api.description,
    htmlUrl: api.html_url,
    homepage: api.homepage,
    stars: api.stargazers_count,
    pushedAt: api.pushed_at ?? api.updated_at,
    topics: api.topics ?? [],
    languages,
    fork: api.fork,
    archived: api.archived,
    isTemplate: api.is_template ?? false,
  };
}

/** Descarga los repos del usuario + los `extra`, con sus lenguajes. Lanza si algo falla. */
export async function fetchGithubRepos(options: FetchReposOptions): Promise<RepoData[]> {
  const { user, extra = [], token, includeLanguages = () => true, timeoutMs = 10_000 } = options;
  const doFetch = options.fetchImpl ?? fetch;

  const getJson = async <T>(path: string): Promise<T> => {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'portfolio-build',
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await doFetch(`${API_URL}${path}`, { headers, signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) {
      const remaining = res.headers.get('x-ratelimit-remaining');
      const reason = remaining === '0' ? 'límite de peticiones agotado' : res.statusText;
      throw new GithubApiError(`GitHub ${res.status} en ${path} (${reason})`, res.status);
    }
    return (await res.json()) as T;
  };

  // 1. Repos propios (paginado por si algún día hay más de 100).
  const own: ApiRepo[] = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await getJson<ApiRepo[]>(
      `/users/${encodeURIComponent(user)}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
    );
    own.push(...batch);
    if (batch.length < 100) break;
  }

  // 2. Repos de colaboración en otras cuentas.
  const extras = await Promise.all(
    extra.map((ref) => getJson<ApiRepo>(`/repos/${ref.split('/').map(encodeURIComponent).join('/')}`)),
  );

  // 3. Lenguajes, solo de los repos que se van a mostrar.
  const repos = [...own, ...extras].map((api) => normalizeRepo(api));
  return Promise.all(
    repos.map(async (repo) => {
      if (!includeLanguages(repo)) return repo;
      const languages = await getJson<Record<string, number>>(
        `/repos/${encodeURIComponent(repo.owner)}/${encodeURIComponent(repo.name)}/languages`,
      );
      return { ...repo, languages };
    }),
  );
}
