import { fireEvent, render, screen } from '@testing-library/react';
import ProjectsByTech from './ProjectsByTech';
import { makeProject } from '../../test/fixtures';

const NOW = Date.parse('2026-12-15T12:00:00Z');

const projects = [
  makeProject({
    repo: 'league',
    title: 'League',
    featured: true,
    featuredRank: 0,
    filterTech: ['TypeScript', 'Next.js'],
    pushedAt: '2026-10-01T00:00:00Z',
  }),
  makeProject({ repo: 'cuina', title: 'Cuina', filterTech: ['Python', 'Django'], pushedAt: '2026-02-01T00:00:00Z', stars: 4 }),
  makeProject({ repo: 'pcf', title: 'PCF', filterTech: ['TypeScript'], pushedAt: '2026-11-01T00:00:00Z' }),
];

const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);

describe('ProjectsByTech', () => {
  // El filtro y el orden se guardan en la URL: cada test empieza limpio.
  beforeEach(() => window.history.replaceState(null, '', '/'));

  it('restores filter and sort from the URL', () => {
    window.history.replaceState(null, '', '/?tech=python&orden=recientes');
    render(<ProjectsByTech projects={projects} locale="es" now={NOW} />);

    expect(screen.getByRole('button', { name: /python/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('combobox', { name: /ordenar por/i })).toHaveValue('recent');
    expect(titles()).toEqual(['Cuina']);
  });

  it('builds filter chips from the projects technologies', () => {
    render(<ProjectsByTech projects={projects} locale="es" now={NOW} />);

    const group = screen.getByRole('group', { name: /filtrar por tecnología/i });
    expect(group).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /todos/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /typescript/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /django/i })).toBeInTheDocument();
  });

  it('filters the grid by technology and announces the result', () => {
    render(<ProjectsByTech projects={projects} locale="es" now={NOW} />);

    fireEvent.click(screen.getByRole('button', { name: /typescript/i }));

    expect(screen.getByRole('button', { name: /typescript/i })).toHaveAttribute('aria-pressed', 'true');
    expect(titles()).toEqual(['League', 'PCF']);
    expect(screen.getByRole('status')).toHaveTextContent('2 proyectos con TypeScript');

    // Pulsar otra vez el chip activo quita el filtro
    fireEvent.click(screen.getByRole('button', { name: /typescript/i }));
    expect(titles()).toHaveLength(3);
  });

  it('sorts by featured, recent and stars', () => {
    render(<ProjectsByTech projects={projects} locale="es" now={NOW} />);
    const select = screen.getByRole('combobox', { name: /ordenar por/i });

    expect(titles()).toEqual(['League', 'Cuina', 'PCF']);

    fireEvent.change(select, { target: { value: 'recent' } });
    expect(titles()).toEqual(['PCF', 'League', 'Cuina']);

    fireEvent.change(select, { target: { value: 'stars' } });
    expect(titles()).toEqual(['Cuina', 'PCF', 'League']);
  });

  it('makes the active sort visible in the status and on the cards', () => {
    const { container } = render(<ProjectsByTech projects={projects} locale="es" now={NOW} />);
    const select = screen.getByRole('combobox', { name: /ordenar por/i });

    expect(screen.getByRole('status')).toHaveTextContent('destacados primero');
    expect(container.querySelectorAll('.is-highlighted')).toHaveLength(0);

    fireEvent.change(select, { target: { value: 'recent' } });
    expect(screen.getByRole('status')).toHaveTextContent('los más recientes primero');
    expect(container.querySelectorAll('time.is-highlighted')).toHaveLength(3);

    // Al ordenar por estrellas se muestran también los proyectos con 0
    fireEvent.change(select, { target: { value: 'stars' } });
    expect(screen.getByRole('status')).toHaveTextContent('los de más estrellas primero');
    expect(container.querySelectorAll('.project-card__stars.is-highlighted')).toHaveLength(3);
  });

  it('renders secondary links', () => {
    render(
      <ProjectsByTech
        projects={projects}
        locale="es" now={NOW}
        secondaryLinks={[{ label: 'Prácticas del ciclo DAW', href: 'https://github.com/x/DAW2' }]}
      />,
    );
    expect(screen.getByRole('link', { name: /prácticas del ciclo daw/i })).toBeInTheDocument();
  });
});

describe('ProjectsByTech in English', () => {
  beforeEach(() => window.history.replaceState(null, '', '/en/projects-by-tech'));
  afterEach(() => document.body.replaceChildren());

  it('translates chips, sorting and the status text', () => {
    render(<ProjectsByTech projects={projects} locale="en" now={NOW} />);

    expect(screen.getByRole('group', { name: 'Filter by technology' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^all/i })).toHaveAttribute('aria-pressed', 'true');
    const select = screen.getByRole('combobox', { name: 'Sort by' });
    expect(screen.getByRole('option', { name: 'Most recent' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /typescript/i }));
    expect(screen.getByRole('status')).toHaveTextContent('2 projects with TypeScript · featured first');

    fireEvent.change(select, { target: { value: 'stars' } });
    expect(screen.getByRole('status')).toHaveTextContent('most stars first');
  });

  it('keeps ?tech and ?orden in the language switch links', () => {
    // Enlaces del selector tal como los pinta LanguageSwitch.astro
    const nav = document.createElement('nav');
    nav.innerHTML =
      '<a data-lang-link="es" href="/projects-by-tech">ES</a><a data-lang-link="en" href="/en/projects-by-tech">EN</a>';
    document.body.append(nav);

    render(<ProjectsByTech projects={projects} locale="en" now={NOW} />);
    fireEvent.click(screen.getByRole('button', { name: /python/i }));
    fireEvent.change(screen.getByRole('combobox', { name: 'Sort by' }), { target: { value: 'recent' } });

    expect(window.location.search).toBe('?tech=python&orden=recientes');
    expect(nav.querySelector('[data-lang-link="es"]')).toHaveAttribute('href', '/projects-by-tech?tech=python&orden=recientes');
    expect(nav.querySelector('[data-lang-link="en"]')).toHaveAttribute('href', '/en/projects-by-tech?tech=python&orden=recientes');
  });
});
