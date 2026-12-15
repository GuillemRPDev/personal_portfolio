import type { Project, ProjectsConfig, RepoData } from '../data/types';

export const OWNER = 'GuillemRPDev';

export function makeRepo(overrides: Partial<RepoData> = {}): RepoData {
  const name = overrides.name ?? 'repo';
  const owner = overrides.owner ?? OWNER;
  return {
    owner,
    name,
    description: null,
    htmlUrl: `https://github.com/${owner}/${name}`,
    homepage: null,
    stars: 0,
    pushedAt: '2026-01-01T00:00:00Z',
    topics: [],
    languages: {},
    fork: false,
    archived: false,
    isTemplate: false,
    ...overrides,
  };
}

export function makeConfig(overrides: Partial<ProjectsConfig> = {}): ProjectsConfig {
  return {
    requireTopic: null,
    featured: [],
    hidden: [],
    extra: [],
    overrides: {},
    secondaryLinks: [],
    ignoredTech: [],
    ...overrides,
  };
}

export function makeProject(overrides: Partial<Project> = {}): Project {
  const repo = overrides.repo ?? 'demo-project';
  const owner = overrides.owner ?? OWNER;
  return {
    id: `${owner}/${repo}`.toLowerCase(),
    owner,
    repo,
    title: 'Demo Project',
    description: 'Descripción de prueba',
    upcoming: null,
    repoUrl: `https://github.com/${owner}/${repo}`,
    demoUrl: null,
    image: null,
    languages: [],
    tech: [],
    filterTech: [],
    stars: 0,
    pushedAt: '2026-01-01T00:00:00Z',
    featured: false,
    featuredRank: null,
    collaboration: false,
    status: null,
    ...overrides,
  };
}
