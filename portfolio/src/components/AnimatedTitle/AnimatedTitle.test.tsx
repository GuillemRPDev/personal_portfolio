import { render, screen } from '@testing-library/react';
import AnimatedTitle from './AnimatedTitle';

describe('AnimatedTitle component', () => {
  it('renders title and subtitle', () => {
    render(<AnimatedTitle title="Prueba" subtitle="Subtitulo" />);

    expect(screen.getByText('Prueba')).toBeInTheDocument();
    expect(screen.getByText('Subtitulo')).toBeInTheDocument();
  });

  it('does not render subtitle when not provided', () => {
    render(<AnimatedTitle title="Solo título" />);

    expect(screen.getByText('Solo título')).toBeInTheDocument();
    expect(screen.queryByText('Subtitulo')).not.toBeInTheDocument();
  });

  it('renders the highlighted part and the eyebrow inside a single h1', () => {
    render(<AnimatedTitle eyebrow="Proyectos" title="Todo lo que he" highlight="construido" />);

    expect(screen.getByRole('heading', { level: 1, name: 'Todo lo que he construido' })).toBeInTheDocument();
    expect(screen.getByText('construido').tagName).toBe('EM');
    expect(screen.getByText('Proyectos')).toBeInTheDocument();
  });
});
