/**
 * @jest-environment node
 */
import { GithubApiError, fetchGithubRepos } from './github';

type Routes = Record<string, unknown>;

function mockFetch(routes: Routes, status = 200) {
  const calls: string[] = [];
  const fetchImpl = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input).replace('https://api.github.com', '');
    calls.push(url);
    const path = url.split('?')[0];
    const body = routes[path];
    return {
      ok: status === 200 && body !== undefined,
      status: body === undefined ? 404 : status,
      statusText: body === undefined ? 'Not Found' : 'Forbidden',
      headers: new Headers(status === 403 ? { 'x-ratelimit-remaining': '0' } : {}),
      json: async () => body,
      init,
    } as unknown as Response;
  });
  return { fetchImpl: fetchImpl as unknown as typeof fetch, calls, mock: fetchImpl };
}

const apiRepo = (owner: string, name: string) => ({
  name,
  owner: { login: owner },
  description: null,
  html_url: `https://github.com/${owner}/${name}`,
  homepage: '',
  stargazers_count: 1,
  pushed_at: '2026-10-30T21:20:09Z',
  updated_at: '2026-10-30T21:20:09Z',
  topics: ['nextjs'],
  fork: false,
  archived: false,
  is_template: false,
});

describe('fetchGithubRepos', () => {
  const routes: Routes = {
    '/users/me/repos': [apiRepo('me', 'visible'), apiRepo('me', 'hidden')],
    '/repos/other/collab': apiRepo('other', 'collab'),
    '/repos/me/visible/languages': { TypeScript: 10 },
    '/repos/other/collab/languages': { PHP: 5 },
  };

  it('normaliza repos propios y extra y pide lenguajes solo de los incluidos', async () => {
    const { fetchImpl, calls } = mockFetch(routes);
    const repos = await fetchGithubRepos({
      user: 'me',
      extra: ['other/collab'],
      includeLanguages: (repo) => repo.name !== 'hidden',
      fetchImpl,
    });

    expect(repos.map((r) => `${r.owner}/${r.name}`)).toEqual(['me/visible', 'me/hidden', 'other/collab']);
    expect(repos[0]).toMatchObject({ stars: 1, topics: ['nextjs'], languages: { TypeScript: 10 } });
    expect(repos[1].languages).toEqual({});
    expect(repos[2].languages).toEqual({ PHP: 5 });
    expect(calls).not.toContain('/repos/me/hidden/languages');
  });

  it('envía el token como cabecera Authorization si existe', async () => {
    const { fetchImpl, mock } = mockFetch(routes);
    await fetchGithubRepos({ user: 'me', token: 'abc', includeLanguages: () => false, fetchImpl });
    const init = mock.mock.calls[0][1] as RequestInit;
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer abc');
  });

  it('lanza GithubApiError si la API devuelve error (p. ej. rate limit)', async () => {
    const { fetchImpl } = mockFetch(routes, 403);
    await expect(fetchGithubRepos({ user: 'me', fetchImpl })).rejects.toBeInstanceOf(GithubApiError);
    await expect(fetchGithubRepos({ user: 'me', fetchImpl })).rejects.toThrow(/límite/);
  });
});
