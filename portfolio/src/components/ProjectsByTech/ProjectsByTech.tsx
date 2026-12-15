import React, { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Icon from '../Icon/Icon';
import ProjectCard from '../ProjectCard/ProjectCard';
import { collectTechs, filterProjects, sortProjects } from '../../data/projects';
import type { Project, SecondaryLink, SortMode } from '../../data/types';
import './ProjectsByTech.css';

export const SORT_OPTIONS: { value: SortMode; label: string; param: string; summary: string }[] = [
  { value: 'featured', label: 'Destacados', param: 'destacados', summary: 'destacados primero' },
  { value: 'recent', label: 'Más recientes', param: 'recientes', summary: 'los más recientes primero' },
  { value: 'stars', label: 'Más estrellas', param: 'estrellas', summary: 'los de más estrellas primero' },
];

interface ProjectsByTechProps {
  projects: Project[];
  /** Momento de referencia para «actualizado hace X» (el del build). */
  now: number;
  secondaryLinks?: SecondaryLink[];
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Aplica el cambio con View Transitions si el navegador lo soporta. */
function withTransition(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!doc.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  doc.startViewTransition(() => flushSync(update));
}

const transitionName = (id: string) => `project-${id.replace(/[^a-z0-9-]/g, '-')}`;

/**
 * Explorador de proyectos: filtro por tecnología (chips), selector de orden
 * y grid único. Las tecnologías salen de los lenguajes, topics y tags de
 * los repos. El estado se refleja en la URL (?tech=…&orden=…).
 */
const ProjectsByTech: React.FC<ProjectsByTechProps> = ({ projects, now, secondaryLinks = [] }) => {
  const [tech, setTech] = useState<string | null>(null);
  const [sort, setSort] = useState<SortMode>('featured');
  const urlReady = useRef(false);

  const techs = useMemo(() => collectTechs(projects), [projects]);
  const visible = useMemo(() => sortProjects(filterProjects(projects, tech), sort), [projects, tech, sort]);
  const activeTech = techs.find((t) => t.key === tech);

  // Estado inicial desde la URL (después de hidratar, para no desajustar el HTML).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTech = params.get('tech');
    const urlSort = SORT_OPTIONS.find((o) => o.param === params.get('orden'));
    if (urlTech && techs.some((t) => t.key === urlTech)) setTech(urlTech);
    if (urlSort) setSort(urlSort.value);
    urlReady.current = true;
  }, [techs]);

  // Refleja filtro y orden en la URL para poder compartirla.
  useEffect(() => {
    if (!urlReady.current) return;
    const url = new URL(window.location.href);
    if (tech) url.searchParams.set('tech', tech);
    else url.searchParams.delete('tech');
    const sortParam = SORT_OPTIONS.find((o) => o.value === sort)?.param;
    if (sort !== 'featured' && sortParam) url.searchParams.set('orden', sortParam);
    else url.searchParams.delete('orden');
    window.history.replaceState(null, '', url);
  }, [tech, sort]);

  const changeTech = (key: string | null) => withTransition(() => setTech(key));
  const changeSort = (value: SortMode) => withTransition(() => setSort(value));

  return (
    <section className="pbt" aria-labelledby="pbt-title">
      <div className="container">
        <h2 id="pbt-title" className="visually-hidden">
          Lista de proyectos
        </h2>

        <div className="pbt__toolbar">
          <div className="pbt__filters" role="group" aria-label="Filtrar por tecnología">
            <button
              type="button"
              className="pbt__chip"
              aria-pressed={tech === null}
              onClick={() => changeTech(null)}
            >
              Todos <span className="pbt__chip-count">{projects.length}</span>
            </button>
            {techs.map((t) => (
              <button
                key={t.key}
                type="button"
                className="pbt__chip"
                aria-pressed={tech === t.key}
                onClick={() => changeTech(tech === t.key ? null : t.key)}
              >
                {t.name} <span className="pbt__chip-count">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="pbt__controls">
            <p className="pbt__count" role="status" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'proyecto' : 'proyectos'}
              {activeTech && (
                <>
                  {' '}
                  con <strong>{activeTech.name}</strong>
                </>
              )}
              <span className="pbt__count-sort">
                {' · '}
                {SORT_OPTIONS.find((o) => o.value === sort)?.summary}
              </span>
            </p>
            <label className="pbt__sort">
              <span className="pbt__sort-label">Ordenar por</span>
              <span className="pbt__select">
                <select value={sort} onChange={(e) => changeSort(e.target.value as SortMode)}>
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <Icon name="chevron-down" size={14} className="pbt__select-icon" />
              </span>
            </label>
          </div>
        </div>

        {visible.length > 0 ? (
          <ul className="pbt__grid">
            {visible.map((project) => (
              <li
                key={project.id}
                className="pbt__item"
                style={{ ['viewTransitionName' as string]: transitionName(project.id) } as React.CSSProperties}
              >
                <ProjectCard project={project} now={now} highlight={sort === 'featured' ? null : sort} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="pbt__empty">
            <p>No hay proyectos con esta tecnología todavía.</p>
            <button type="button" className="btn" onClick={() => changeTech(null)}>
              Ver todos
            </button>
          </div>
        )}

        {secondaryLinks.length > 0 && (
          <div className="pbt__secondary">
            <p className="eyebrow">También en GitHub</p>
            <ul>
              {secondaryLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link" target="_blank" rel="noopener noreferrer">
                    {link.label}
                    <Icon name="arrow-up-right" className="link-icon link-icon--external" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsByTech;
