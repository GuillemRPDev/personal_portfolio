import React from 'react';
import './AnimatedTitle.css';

interface AnimatedTitleProps {
  title: string;
  /** Parte final del título en cursiva serif (p. ej. «construido»). */
  highlight?: string;
  subtitle?: string;
  /** Etiqueta superior en mono (p. ej. «Proyectos»). */
  eyebrow?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Cabecera de página con entrada animada (solo CSS). Se renderiza en build:
 * no necesita JS de cliente.
 */
const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  title,
  highlight,
  subtitle,
  eyebrow,
  className = '',
  children,
}) => {
  return (
    <header className={`page-header ${className}`.trim()}>
      <div className="page-header__bg" aria-hidden="true" />
      <div className="container page-header__inner">
        {eyebrow && <p className="eyebrow page-header__item">{eyebrow}</p>}
        <h1 className="page-header__title page-header__item">
          {title}
          {highlight && (
            <>
              {' '}
              <em>{highlight}</em>
            </>
          )}
        </h1>
        {subtitle && <p className="page-header__subtitle page-header__item">{subtitle}</p>}
        {children && <div className="page-header__extra page-header__item">{children}</div>}
      </div>
    </header>
  );
};

export default AnimatedTitle;
