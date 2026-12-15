import React from 'react';
import Icon from '../Icon/Icon';
import type { Project } from '../../data/types';
import { getTranslations, type Locale } from '../../i18n';
import { formatDate, formatPercent, formatRelativeTime } from '../../lib/format';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  /** Momento de referencia para «actualizado hace X» (mismo en build y en cliente). */
  now: number;
  /** `featured`: tarjeta grande con captura. `compact`: sin captura. */
  variant?: 'featured' | 'compact';
  /** Máximo de tags visibles; el resto se resume en «+N». */
  maxTags?: number;
  headingLevel?: 'h2' | 'h3';
  /** Resalta el dato por el que se está ordenando (fecha o estrellas). */
  highlight?: 'recent' | 'stars' | null;
}

/** 'League Copilot' → 'LC' · 'PCF Report Builder' → 'PCF' · 'Cuina' → 'CU'. */
export function initials(title: string): string {
  const words = title.split(/\s+/).filter(Boolean);
  if (/^[A-Z0-9]{2,4}$/.test(words[0] ?? '')) return words[0];
  return (words.length > 1 ? words[0][0] + words[1][0] : title.slice(0, 2)).toUpperCase();
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  locale,
  now,
  variant = project.featured ? 'featured' : 'compact',
  maxTags = 6,
  headingLevel: Heading = 'h3',
  highlight = null,
}) => {
  const {
    title,
    description,
    upcoming,
    repoUrl,
    demoUrl,
    image,
    languages,
    tech,
    stars,
    pushedAt,
    collaboration,
    status,
    owner,
    repo,
  } = project;

  const t = getTranslations(locale);
  const visibleTags = tech.slice(0, maxTags);
  const hiddenTags = tech.length - visibleTags.length;
  const languageLabel = languages.map((l) => `${l.name} ${formatPercent(l.percent)}`).join(', ');

  return (
    <article className={`project-card project-card--${variant}`} data-spotlight>
      {variant === 'featured' && (
        <div className="project-card__media">
          {image ? (
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width={1600} height={1000} />
          ) : (
            <div className="project-card__placeholder" aria-hidden="true">
              <span className="project-card__monogram">{initials(title)}</span>
              <span className="project-card__slug">
                {owner}/{repo}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="project-card__body">
        {(status === 'en-desarrollo' || collaboration) && (
          <div className="project-card__badges">
            {status === 'en-desarrollo' && (
              <span className="badge badge-accent">
                <span className="pulse-dot" aria-hidden="true" />
                {t('card.inProgress')}
              </span>
            )}
            {collaboration && (
              <span className="badge">
                <Icon name="users" size={12} />
                {t('card.collaboration')}
              </span>
            )}
          </div>
        )}

        <Heading className="project-card__title">{title}</Heading>
        <p className="project-card__description">{description}</p>

        {upcoming && (
          <p className="project-card__upcoming">
            <span className="project-card__upcoming-label">{t('card.upcoming')}</span> {upcoming}
          </p>
        )}

        {visibleTags.length > 0 && (
          <ul className="project-card__tags" aria-label={t('card.tech')}>
            {visibleTags.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
            {hiddenTags > 0 && (
              <li className="tag project-card__more" aria-label={t('card.moreTags', { count: hiddenTags, list: tech.slice(maxTags).join(', ') })}>
                +{hiddenTags}
              </li>
            )}
          </ul>
        )}

        {languages.length > 0 && (
          <div className="project-card__langs">
            <div className="project-card__lang-bar" role="img" aria-label={t('card.languages', { list: languageLabel })}>
              {languages.map((l) => (
                <span key={l.name} style={{ flexGrow: Math.max(l.percent, 1) }} />
              ))}
            </div>
            <ul className="project-card__lang-legend" aria-hidden="true">
              {languages.map((l) => (
                <li key={l.name}>
                  <span className="project-card__lang-dot" />
                  {l.name} <span className="project-card__lang-pct">{formatPercent(l.percent)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer className="project-card__footer">
          <p className="project-card__meta">
            {/* Las estrellas se ocultan si son 0, salvo al ordenar por estrellas */}
            {(stars > 0 || highlight === 'stars') && (
              <span className={`project-card__stars ${highlight === 'stars' ? 'is-highlighted' : ''}`}>
                <Icon name="star" size={13} />
                {stars}
                <span className="visually-hidden"> {t.plural('card.stars', stars)}</span>
              </span>
            )}
            <time
              dateTime={pushedAt}
              title={formatDate(pushedAt, locale)}
              className={highlight === 'recent' ? 'is-highlighted' : undefined}
            >
              {t('card.updated', { time: formatRelativeTime(pushedAt, now, locale) })}
            </time>
          </p>

          <div className="project-card__links">
            <a
              href={repoUrl}
              className="link link-muted project-card__repo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" size={14} />
              {t('card.code')}
              <span className="visually-hidden"> {t('card.codeHidden', { title })}</span>
            </a>
            {demoUrl && (
              <a href={demoUrl} className="link project-card__demo" target="_blank" rel="noopener noreferrer">
                {t('card.demo')}
                <span className="visually-hidden"> {t('card.demoHidden', { title })}</span>
                <Icon name="arrow-up-right" className="link-icon link-icon--external" />
              </a>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
};

export default ProjectCard;
