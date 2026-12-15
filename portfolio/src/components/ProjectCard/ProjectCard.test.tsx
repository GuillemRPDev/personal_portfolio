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
    render(<ProjectCard project={project} now={NOW} />);

    expect(screen.getByRole('heading', { name: 'Test Project' })).toBeInTheDocument();
    expect(screen.getByText('Project description')).toBeInTheDocument();
    expect(screen.getByText('JS')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();

    const repoLink = screen.getByRole('link', { name: /código de test project en github/i });
    expect(repoLink).toHaveAttribute('href', project.repoUrl);
    expect(repoLink).toHaveAttribute('target', '_blank');
  });

  it('shows languages with percentages and the last update', () => {
    render(<ProjectCard project={project} now={NOW} />);

    expect(screen.getByRole('img', { name: 'Lenguajes: TypeScript 85%, CSS 15%' })).toBeInTheDocument();
    expect(screen.getByText(/Actualizado hace 2 semanas/)).toBeInTheDocument();
  });

  it('renders demo link, badges and image placeholder when relevant', () => {
    render(
      <ProjectCard
        project={{ ...project, demoUrl: 'https://demo.dev', status: 'en-desarrollo', collaboration: true, stars: 3 }}
        now={NOW}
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
    render(<ProjectCard project={project} now={NOW} />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText('En desarrollo')).not.toBeInTheDocument();
    expect(screen.queryByText('Colaboración')).not.toBeInTheDocument();
  });

  it('collapses extra tags into a +N indicator', () => {
    render(<ProjectCard project={{ ...project, tech: ['A', 'B', 'C', 'D'] }} now={NOW} maxTags={2} />);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });
});
