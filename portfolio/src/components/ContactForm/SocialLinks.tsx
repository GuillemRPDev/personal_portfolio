import React from 'react';
import Icon, { type IconName } from '../Icon/Icon';
import { getTranslations, type Locale } from '../../i18n';
import './ContactForm.css';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

interface SocialLinksProps {
  title: string;
  locale: Locale;
  links: readonly SocialLink[];
}

const ICONS: Record<string, IconName> = { github: 'github', linkedin: 'linkedin', email: 'mail' };

/** Canales de contacto. Se renderiza en build, sin JS de cliente. */
export const SocialLinks: React.FC<SocialLinksProps> = ({ title, locale, links }) => {
  const t = getTranslations(locale);
  return (
    <div className="social">
      <h2 className="eyebrow social__title">{title}</h2>
      <ul className="social__list">
        {links.map((social) => {
          const external = !social.href.startsWith('mailto:');
          return (
            <li key={social.id}>
              <a
                href={social.href}
                className="social__link"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="social__icon">
                  <Icon name={ICONS[social.id] ?? 'arrow-up-right'} size={18} />
                </span>
                <span className="social__text">
                  <span className="social__label">{social.label}</span>
                  <span className="social__handle">{social.handle}</span>
                </span>
                <Icon name={external ? 'arrow-up-right' : 'arrow-right'} className="social__arrow" />
                {external && <span className="visually-hidden"> {t('common.newTab')}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SocialLinks;
