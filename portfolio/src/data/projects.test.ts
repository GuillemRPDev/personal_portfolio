import {
  NEUTRAL_DESCRIPTION,
  collectTechs,
  filterProjects,
  isRepoVisible,
  mergeProjects,
  parseRepoRef,
  prettifyRepoName,
  resolveSecondaryLinks,
  sortProjects,
  techKey,
  topLanguages,
} from './projects';
import { projectsConfig } from './projects.config';
import fallback from './projects.fallback.json';
import type { RepoData } from './types';
import { OWNER, makeConfig, makeProject, makeRepo } from '../test/fixtures';

describe('helpers', () => {
  it('parseRepoRef añade el owner por defecto y normaliza a minúsculas', () => {
    expect(parseRepoRef('League-Copilot', OWNER)).toBe('guillemrpdev/league-copilot');
    expect(parseRepoRef('Javiooli/NessunDorma', OWNER)).toBe('javiooli/nessundorma');
  });

  it('prettifyRepoName formatea guiones, guiones bajos y camelCase', () => {
    expect(prettifyRepoName('pcf-report-builder')).toBe('Pcf Report Builder');
    expect(prettifyRepoName('projecteProgramacio')).toBe('Projecte Programacio');
    expect(prettifyRepoName('personal_portfolio')).toBe('Personal Portfolio');
  });

  it('techKey iguala variantes del mismo nombre', () => {
    expect(techKey('Next.js')).toBe(techKey('nextjs'));
    expect(techKey('Tailwind CSS')).toBe(techKey('tailwind-css'));
  });

  it('topLanguages devuelve los 3 principales con porcentaje sobre el total', () => {
    const result = topLanguages({ TypeScript: 700, CSS: 200, JavaScript: 50, HTML: 50 });
    expect(result).toEqual([
      { name: 'TypeScript', percent: 70 },
      { name: 'CSS', percent: 20 },
      { name: 'JavaScript', percent: 5 },
    ]);
    expect(topLanguages({})).toEqual([]);
  });
});

describe('isRepoVisible', () => {
  const config = makeConfig({ hidden: ['secret'], featured: ['Javiooli/Featured'], extra: ['Javiooli/Collab'] });

  it('oculta forks, archivados, plantillas y repos de `hidden`', () => {
    expect(isRepoVisible(makeRepo({ name: 'ok' }), config, OWNER)).toBe(true);
    expect(isRepoVisible(makeRepo({ name: 'f', fork: true }), config, OWNER)).toBe(false);
    expect(isRepoVisible(makeRepo({ name: 'a', archived: true }), config, OWNER)).toBe(false);
    expect(isRepoVisible(makeRepo({ name: 't', isTemplate: true }), config, OWNER)).toBe(false);
    expect(isRepoVisible(makeRepo({ name: 'SECRET' }), config, OWNER)).toBe(false);
  });

  it('muestra repos de otras cuentas solo si están en `extra` o `featured`', () => {
    expect(isRepoVisible(makeRepo({ owner: 'Javiooli', name: 'Collab' }), config, OWNER)).toBe(true);
    expect(isRepoVisible(makeRepo({ owner: 'Javiooli', name: 'Featured' }), config, OWNER)).toBe(true);
    expect(isRepoVisible(makeRepo({ owner: 'Javiooli', name: 'Other' }), config, OWNER)).toBe(false);
  });

  it('con `requireTopic` solo muestra repos con ese topic (más destacados y extra)', () => {
    const topicConfig = makeConfig({ requireTopic: 'portfolio', featured: ['star'] });
    expect(isRepoVisible(makeRepo({ name: 'a', topics: ['portfolio'] }), topicConfig, OWNER)).toBe(true);
    expect(isRepoVisible(makeRepo({ name: 'b', topics: ['react'] }), topicConfig, OWNER)).toBe(false);
    expect(isRepoVisible(makeRepo({ name: 'star' }), topicConfig, OWNER)).toBe(true);
  });
});

describe('mergeProjects', () => {
  const repos: RepoData[] = [
    makeRepo({ name: 'old', pushedAt: '2025-01-01T00:00:00Z', description: 'Desc de GitHub' }),
    makeRepo({ name: 'popular', stars: 5, pushedAt: '2024-01-01T00:00:00Z' }),
    makeRepo({ name: 'recent', pushedAt: '2026-06-01T00:00:00Z', topics: ['react', 'portfolio'] }),
    makeRepo({ name: 'second', pushedAt: '2020-01-01T00:00:00Z' }),
    makeRepo({ name: 'first', pushedAt: '2020-01-01T00:00:00Z', homepage: 'https://first.dev' }),
    makeRepo({ name: 'hidden-one' }),
    makeRepo({ owner: 'Javiooli', name: 'Collab', languages: { PHP: 80, JavaScript: 20 } }),
  ];

  const config = makeConfig({
    featured: ['first', 'second'],
    hidden: ['hidden-one'],
    extra: ['Javiooli/Collab'],
    overrides: {
      first: { title: 'Primero', description: 'Override', status: 'en-desarrollo', tech: ['Next.js'] },
      second: { demo: 'https://second.dev' },
      'javiooli/collab': { title: 'Colaboración' },
    },
  });

  const projects = mergeProjects(repos, config, OWNER);

  it('ordena: destacados en orden de config, después estrellas y después último push', () => {
    // popular (5★) → recent (jun 2026) → Collab (ene 2026) → old (2025)
    expect(projects.map((p) => p.repo)).toEqual(['first', 'second', 'popular', 'recent', 'Collab', 'old']);
  });

  it('excluye los ocultos', () => {
    expect(projects.find((p) => p.repo === 'hidden-one')).toBeUndefined();
  });

  it('aplica overrides y marca destacados', () => {
    const first = projects[0];
    expect(first.title).toBe('Primero');
    expect(first.description).toBe('Override');
    expect(first.status).toBe('en-desarrollo');
    expect(first.featured).toBe(true);
    expect(first.featuredRank).toBe(0);
    expect(first.tech).toEqual(['Next.js']);
  });

  it('usa la homepage de GitHub como demo salvo que el override diga otra cosa', () => {
    expect(projects[0].demoUrl).toBe('https://first.dev');
    expect(projects[1].demoUrl).toBe('https://second.dev');
    const withNull = mergeProjects(repos, { ...config, overrides: { first: { demo: null } } }, OWNER);
    expect(withNull[0].demoUrl).toBeNull();
  });

  it('descripción: override → GitHub → texto neutro (nunca vacía)', () => {
    expect(projects.find((p) => p.repo === 'old')?.description).toBe('Desc de GitHub');
    expect(projects.find((p) => p.repo === 'popular')?.description).toBe(NEUTRAL_DESCRIPTION);
  });

  it('marca como colaboración los repos de otras cuentas', () => {
    const collab = projects.find((p) => p.repo === 'Collab');
    expect(collab?.collaboration).toBe(true);
    expect(collab?.title).toBe('Colaboración');
    expect(collab?.languages[0]).toEqual({ name: 'PHP', percent: 80 });
    expect(projects[0].collaboration).toBe(false);
  });

  it('convierte topics en tags legibles y genera las tecnologías del filtro', () => {
    const recent = projects.find((p) => p.repo === 'recent');
    expect(recent?.tech).toEqual(['React', 'Portfolio']);
    const collab = projects.find((p) => p.repo === 'Collab');
    expect(collab?.filterTech).toEqual(['PHP', 'JavaScript']);
  });

  it('no repite repos duplicados en la entrada', () => {
    const twice = mergeProjects([...repos, makeRepo({ name: 'OLD' })], config, OWNER);
    expect(twice.filter((p) => p.repo.toLowerCase() === 'old')).toHaveLength(1);
  });
});

describe('sortProjects', () => {
  const a = makeProject({ repo: 'a', title: 'A', stars: 0, pushedAt: '2026-03-01T00:00:00Z' });
  const b = makeProject({ repo: 'b', title: 'B', stars: 3, pushedAt: '2025-01-01T00:00:00Z' });
  const c = makeProject({ repo: 'c', title: 'C', stars: 0, pushedAt: '2026-05-01T00:00:00Z', featured: true, featuredRank: 0 });

  it('recent: por último push', () => {
    expect(sortProjects([a, b, c], 'recent').map((p) => p.repo)).toEqual(['c', 'a', 'b']);
  });

  it('stars: por estrellas y, en empate, por último push', () => {
    expect(sortProjects([a, b, c], 'stars').map((p) => p.repo)).toEqual(['b', 'c', 'a']);
  });

  it('featured: destacados primero', () => {
    expect(sortProjects([a, b, c], 'featured').map((p) => p.repo)).toEqual(['c', 'b', 'a']);
  });

  it('no modifica el array original', () => {
    const list = [a, b, c];
    sortProjects(list, 'recent');
    expect(list.map((p) => p.repo)).toEqual(['a', 'b', 'c']);
  });
});

describe('tecnologías y filtro', () => {
  const projects = [
    makeProject({ repo: 'x', filterTech: ['React', 'TypeScript'] }),
    makeProject({ repo: 'y', filterTech: ['react', 'Python'] }),
  ];

  it('collectTechs cuenta y ordena por frecuencia', () => {
    const techs = collectTechs(projects);
    expect(techs[0]).toEqual({ name: 'React', key: 'react', count: 2 });
    expect(techs.map((t) => t.name)).toEqual(['React', 'Python', 'TypeScript']);
  });

  it('filterProjects filtra por clave de tecnología', () => {
    expect(filterProjects(projects, 'python').map((p) => p.repo)).toEqual(['y']);
    expect(filterProjects(projects, null)).toHaveLength(2);
  });

  it('ignoredTech quita tecnologías del filtro', () => {
    const [project] = mergeProjects(
      [makeRepo({ name: 'nb', languages: { 'Jupyter Notebook': 90, Python: 10 } })],
      makeConfig({ ignoredTech: ['Jupyter Notebook'] }),
      OWNER,
    );
    expect(project.filterTech).toEqual(['Python']);
    expect(project.languages.map((l) => l.name)).toEqual(['Jupyter Notebook', 'Python']);
  });
});

describe('resolveSecondaryLinks', () => {
  it('convierte repos en URLs de GitHub', () => {
    const links = resolveSecondaryLinks(
      makeConfig({ secondaryLinks: [{ label: 'DAW', repo: 'DAW2' }, { label: 'Web', href: 'https://x.dev' }] }),
      OWNER,
    );
    expect(links).toEqual([
      { label: 'DAW', href: `https://github.com/${OWNER}/DAW2` },
      { label: 'Web', href: 'https://x.dev' },
    ]);
  });
});

describe('configuración real + snapshot', () => {
  const projects = mergeProjects(fallback.repos as unknown as RepoData[], projectsConfig, OWNER);

  it('muestra los destacados en el orden pedido', () => {
    expect(projects.slice(0, 4).map((p) => p.title)).toEqual([
      'League Copilot',
      'PCF Report Builder',
      'Nessun Dorma',
      'Cuina',
    ]);
  });

  it('oculta los repos de la lista `hidden`', () => {
    const repos = projects.map((p) => p.repo);
    for (const hidden of ['personal_portfolio', 'react-pokemon', 'projecteProgramacio', 'DAW2']) {
      expect(repos).not.toContain(hidden);
    }
  });

  it('League Copilot no menciona funcionalidades sin terminar en la descripción', () => {
    const league = projects[0];
    expect(league.status).toBe('en-desarrollo');
    expect(league.description).not.toMatch(/RAG|draft/i);
  });

  it('PCF Report Builder tiene descripción y demo', () => {
    const pcf = projects[1];
    expect(pcf.description).not.toBe(NEUTRAL_DESCRIPTION);
    expect(pcf.demoUrl).toBe('https://pcf-report-builder.vercel.app');
  });

  it('las colaboraciones llevan el badge', () => {
    expect(projects[2].collaboration).toBe(true);
    expect(projects[3].collaboration).toBe(true);
  });

  it('no queda ninguna referencia a la cuenta antigua', () => {
    expect(JSON.stringify(projects)).not.toMatch(/AwAGratis/i);
  });
});
