import { render, screen, within } from '@testing-library/react';
import Projects from './Projects';
import { makeProject } from '../../test/fixtures';

const NOW = Date.parse('2026-12-15T12:00:00Z');

describe('Projects section', () => {
  const projects = [
    makeProject({ repo: 'a', title: 'Alpha', featured: true, featuredRank: 0 }),
    makeProject({ repo: 'b', title: 'Beta', featured: true, featuredRank: 1 }),
    makeProject({ repo: 'c', title: 'Gamma' }),
  ];

  it('renders the title and one card per project', () => {
    render(<Projects projects={projects} now={NOW} />);

    expect(screen.getByRole('heading', { level: 2, name: /trabajo seleccionado/i })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    ['Alpha', 'Beta', 'Gamma'].forEach((title) =>
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument(),
    );
  });

  it('limits the number of non featured projects', () => {
    render(<Projects projects={projects} now={NOW} maxOthers={0} />);
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('links to the full project list and secondary links', () => {
    render(
      <Projects
        projects={projects}
        now={NOW}
        secondaryLinks={[{ label: 'Prácticas del ciclo DAW', href: 'https://github.com/x/DAW2' }]}
      />,
    );

    const section = screen.getByRole('region', { name: /trabajo seleccionado/i });
    expect(within(section).getByRole('link', { name: /ver todos los proyectos/i })).toHaveAttribute(
      'href',
      '/projects-by-tech',
    );
    expect(within(section).getByRole('link', { name: /prácticas del ciclo daw/i })).toHaveAttribute(
      'href',
      'https://github.com/x/DAW2',
    );
  });
});
