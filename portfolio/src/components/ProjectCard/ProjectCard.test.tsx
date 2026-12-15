import { render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';
import { makeProject } from '../../test/fixtures';

const NOW = Date.parse('2026-12-15T12:00:00Z');

describe('ProjectCard component', () => {
  const project = makeProject({
    title: 'Test Project',
    description: 'Project description',
    tech: ['JS', 'React'],
    repoUrl: 'https://github.com/test/test',
    languages: [
      { name: 'TypeScript', percent: 85.2 },
      { name: 'CSS', percent: 14.8 },
    ],
    pushedAt: '2026-12-01T12:00:00Z',
  });

  it('renders project card content', () => {
    render(<ProjectCard project={project} locale="es" now={NOW} />);

    expect(screen.getByRole('heading', { name: 'Test Project' })).toBeInTheDocument();
    expect(screen.getByText('Project description')).toBeInTheDocument();
    expect(screen.getByText('JS')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();

    const repoLink = screen.getByRole('link', { name: /código de test project en github/i });
    expect(repoLink).toHaveAttribute('href', project.repoUrl);
    expect(repoLink).toHaveAttribute('target', '_blank');
  });

  it('shows languages with percentages and the last update', () => {
    render(<ProjectCard project={project} locale="es" now={NOW} />);

    expect(screen.getByRole('img', { name: 'Lenguajes: TypeScript 85%, CSS 15%' })).toBeInTheDocument();
    expect(screen.getByText(/Actualizado hace 2 semanas/)).toBeInTheDocument();
  });

  it('renders demo link, badges and image placeholder when relevant', () => {
    render(
      <ProjectCard
        project={{ ...project, demoUrl: 'https://demo.dev', status: 'en-desarrollo', collaboration: true, stars: 3 }}
        locale="es" now={NOW}
        variant="featured"
      />,
    );

    expect(screen.getByRole('link', { name: /demo de test project/i })).toHaveAttribute('href', 'https://demo.dev');
    expect(screen.getByText('En desarrollo')).toBeInTheDocument();
    expect(screen.getByText('Colaboración')).toBeInTheDocument();
    expect(screen.getByText('estrellas', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('TP')).toBeInTheDocument();
  });

  it('does not render demo link or badges when absent', () => {
    render(<ProjectCard project={project} locale="es" now={NOW} />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText('En desarrollo')).not.toBeInTheDocument();
    expect(screen.queryByText('Colaboración')).not.toBeInTheDocument();
  });

  it('collapses extra tags into a +N indicator', () => {
    render(<ProjectCard project={{ ...project, tech: ['A', 'B', 'C', 'D'] }} locale="es" now={NOW} maxTags={2} />);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });
});

describe('ProjectCard in English', () => {
  const project = makeProject({
    title: 'Test Project',
    tech: ['A', 'B', 'C'],
    languages: [{ name: 'TypeScript', percent: 100 }],
    pushedAt: '2026-12-01T12:00:00Z',
    stars: 1,
    status: 'en-desarrollo',
    collaboration: true,
    upcoming: 'draft assistant.',
  });

  it('translates badges, labels and the relative date', () => {
    render(<ProjectCard project={project} locale="en" now={NOW} maxTags={2} />);

    expect(screen.getByText('In progress')).toBeInTheDocument();
    expect(screen.getByText('Collaboration')).toBeInTheDocument();
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
    expect(screen.getByText(/Updated 2 weeks ago/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Languages: TypeScript 100%' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Technologies' })).toBeInTheDocument();
    expect(screen.getByText('+1')).toHaveAttribute('aria-label', 'and 1 more: C');
    expect(screen.getByText('star')).toHaveClass('visually-hidden');
    expect(screen.getByRole('link', { name: /code for test project on github/i })).toBeInTheDocument();
    expect(screen.getByText(/Updated/).closest('time')).toHaveAttribute('title', 'December 1, 2026');
  });
});
