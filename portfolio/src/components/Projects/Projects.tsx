import React from 'react';
import Emphasis from '../Emphasis/Emphasis';
import Icon from '../Icon/Icon';
import ProjectCard from '../ProjectCard/ProjectCard';
import type { Project, SecondaryLink } from '../../data/types';
import { getTranslations, localizePath, type Locale } from '../../i18n';
import './Projects.css';

interface ProjectsProps {
  /** Proyectos ya ordenados (destacados primero), con los textos en `locale`. */
  projects: Project[];
  locale: Locale;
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
const Projects: React.FC<ProjectsProps> = ({ projects, locale, now, secondaryLinks = [], maxOthers = 3 }) => {
  const t = getTranslations(locale);
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured).slice(0, maxOthers);

  return (
    <section id="proyectos" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-header projects__header" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-index">02</span> {t('projects.eyebrow')}
          </p>
          <h2 id="projects-title" className="section-title">
            <Emphasis text={t('projects.title')} />
          </h2>
          <p className="section-lead">{t('projects.lead')}</p>
        </header>

        {featured.length > 0 && (
          <ul className="projects__grid" data-reveal-group>
            {featured.map((project) => (
              <li key={project.id} data-reveal>
                <ProjectCard project={project} locale={locale} now={now} variant="featured" />
              </li>
            ))}
          </ul>
        )}

        {others.length > 0 && (
          <ul className="projects__grid projects__grid--compact" data-reveal-group>
            {others.map((project) => (
              <li key={project.id} data-reveal>
                <ProjectCard project={project} locale={locale} now={now} variant="compact" />
              </li>
            ))}
          </ul>
        )}

        <div className="projects__footer" data-reveal>
          <a href={localizePath('/projects-by-tech', locale)} className="btn">
            {t('projects.viewAll')}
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
