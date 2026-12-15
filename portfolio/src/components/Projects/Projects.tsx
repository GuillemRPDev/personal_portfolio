import React from 'react';
import Icon from '../Icon/Icon';
import ProjectCard from '../ProjectCard/ProjectCard';
import type { Project, SecondaryLink } from '../../data/types';
import './Projects.css';

interface ProjectsProps {
  /** Proyectos ya ordenados (destacados primero). */
  projects: Project[];
  /** Momento de referencia para «actualizado hace X». */
  now: number;
  secondaryLinks?: SecondaryLink[];
  /** Cuántos proyectos no destacados se muestran en la home. */
  maxOthers?: number;
}

/**
 * Sección de proyectos de la home. Se renderiza en build (sin JS de
 * cliente): los datos llegan desde GitHub vía `getProjectsData()`.
 */
const Projects: React.FC<ProjectsProps> = ({ projects, now, secondaryLinks = [], maxOthers = 3 }) => {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured).slice(0, maxOthers);

  return (
    <section id="proyectos" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-header projects__header" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-index">01</span> Proyectos
          </p>
          <h2 id="projects-title" className="section-title">
            Trabajo <em>seleccionado</em>
          </h2>
          <p className="section-lead">
            Una selección de lo que he construido, de coaches con IA a generadores de informes. La lista se
            sincroniza sola con mi GitHub.
          </p>
        </header>

        {featured.length > 0 && (
          <ul className="projects__grid" data-reveal-group>
            {featured.map((project) => (
              <li key={project.id} data-reveal>
                <ProjectCard project={project} now={now} variant="featured" />
              </li>
            ))}
          </ul>
        )}

        {others.length > 0 && (
          <ul className="projects__grid projects__grid--compact" data-reveal-group>
            {others.map((project) => (
              <li key={project.id} data-reveal>
                <ProjectCard project={project} now={now} variant="compact" />
              </li>
            ))}
          </ul>
        )}

        <div className="projects__footer" data-reveal>
          <a href="/projects-by-tech" className="btn">
            Ver todos los proyectos
            <Icon name="arrow-right" className="btn-icon btn-icon--arrow" />
          </a>
          {secondaryLinks.map((link) => (
            <a key={link.href} href={link.href} className="link link-muted" target="_blank" rel="noopener noreferrer">
              {link.label}
              <Icon name="arrow-up-right" className="link-icon link-icon--external" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
