import {
  canonicalPath,
  dictionaries,
  getLanguageLinks,
  getTranslations,
  interpolate,
  localeStaticPaths,
  localizePath,
  preservedSearch,
  resolveLocalized,
  splitEmphasis,
  splitLocaleFromPath,
} from './index';
import { en } from './en';
import { es } from './es';

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const emphasisCount = (text: string) => splitEmphasis(text).filter((p) => p.em).length;

describe('diccionarios', () => {
  it('es.ts y en.ts tienen exactamente las mismas claves', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
  });

  it('ningún texto está vacío', () => {
    for (const [locale, messages] of Object.entries(dictionaries)) {
      for (const [key, value] of Object.entries(messages)) {
        expect({ locale, key, empty: value.trim() === '' }).toEqual({ locale, key, empty: false });
      }
    }
  });

  it('las variables {…} y la parte en *cursiva* coinciden entre idiomas', () => {
    for (const key of Object.keys(es) as (keyof typeof es)[]) {
      expect({ key, vars: placeholders(en[key]) }).toEqual({ key, vars: placeholders(es[key]) });
      expect({ key, em: emphasisCount(en[key]) }).toEqual({ key, em: emphasisCount(es[key]) });
    }
  });
});

describe('getTranslations', () => {
  it('devuelve el texto en cada idioma', () => {
    expect(getTranslations('es')('nav.projects')).toBe('Proyectos');
    expect(getTranslations('en')('nav.projects')).toBe('Projects');
  });

  it('sustituye variables', () => {
    expect(getTranslations('en')('card.updated', { time: '2 days ago' })).toBe('Updated 2 days ago');
    expect(getTranslations('es')('nav.homeAria', { name: 'Ada' })).toBe('Ada, inicio');
  });

  it('elige la forma de plural con Intl.PluralRules', () => {
    const t = getTranslations('en');
    expect(t.plural('explorer.count', 1)).toBe('1 project');
    expect(t.plural('explorer.count', 0)).toBe('0 projects');
    expect(t.plural('explorer.count', 12)).toBe('12 projects');
    const tEs = getTranslations('es');
    expect(tEs.plural('projectsPage.techCount', 1)).toBe('1 tecnología');
    // 'many' (1.000.000 en español) no existe en el diccionario: cae en 'other'
    expect(tEs.plural('explorer.count', 1_000_000)).toBe('1000000 proyectos');
  });

  it('reutiliza el mismo traductor por idioma', () => {
    expect(getTranslations('en')).toBe(getTranslations('en'));
    expect(getTranslations('en').locale).toBe('en');
  });

  it('interpolate deja intactas las variables que no se pasan', () => {
    expect(interpolate('Hola {name}, {missing}', { name: 'Ada' })).toBe('Hola Ada, {missing}');
  });
});

describe('splitEmphasis', () => {
  it('separa la parte en cursiva esté donde esté', () => {
    expect(splitEmphasis('Trabajo *seleccionado*')).toEqual([
      { text: 'Trabajo ', em: false },
      { text: 'seleccionado', em: true },
    ]);
    expect(splitEmphasis('*Full-stack* developer')).toEqual([
      { text: 'Full-stack', em: true },
      { text: ' developer', em: false },
    ]);
    expect(splitEmphasis('Sin cursiva')).toEqual([{ text: 'Sin cursiva', em: false }]);
  });
});

describe('rutas', () => {
  it('separa el idioma de la ruta', () => {
    expect(splitLocaleFromPath('/')).toEqual({ locale: 'es', path: '/' });
    expect(splitLocaleFromPath('/projects-by-tech/')).toEqual({ locale: 'es', path: '/projects-by-tech' });
    expect(splitLocaleFromPath('/en')).toEqual({ locale: 'en', path: '/' });
    expect(splitLocaleFromPath('/en/')).toEqual({ locale: 'en', path: '/' });
    expect(splitLocaleFromPath('/en/contact-form')).toEqual({ locale: 'en', path: '/contact-form' });
    // El idioma por defecto no lleva prefijo: '/es/…' no se trata como idioma
    expect(splitLocaleFromPath('/es/x').locale).toBe('es');
  });

  it('localiza rutas internas conservando el hash', () => {
    expect(localizePath('/', 'es')).toBe('/');
    expect(localizePath('/', 'en')).toBe('/en/');
    expect(localizePath('/projects-by-tech', 'en')).toBe('/en/projects-by-tech');
    expect(localizePath('/#stack', 'en')).toBe('/en/#stack');
    expect(localizePath('/#stack', 'es')).toBe('/#stack');
  });

  it('genera canonical con barra final, como el build y el sitemap', () => {
    expect(canonicalPath('/', 'es')).toBe('/');
    expect(canonicalPath('/', 'en')).toBe('/en/');
    expect(canonicalPath('/projects-by-tech', 'es')).toBe('/projects-by-tech/');
    expect(canonicalPath('/projects-by-tech/', 'en')).toBe('/en/projects-by-tech/');
  });

  it('getStaticPaths de [locale] solo genera los idiomas con prefijo', () => {
    expect(localeStaticPaths()).toEqual([{ params: { locale: 'en' } }]);
  });
});

describe('selector de idioma', () => {
  const hrefs = (pathname: string, search?: string) =>
    Object.fromEntries(getLanguageLinks(pathname, search).map((l) => [l.locale, l.href]));
  const current = (pathname: string) => getLanguageLinks(pathname).find((l) => l.current)?.locale;

  it('apunta a la misma página en el otro idioma', () => {
    expect(hrefs('/')).toEqual({ es: '/', en: '/en/' });
    expect(hrefs('/en/')).toEqual({ es: '/', en: '/en/' });
    expect(hrefs('/projects-by-tech')).toEqual({ es: '/projects-by-tech', en: '/en/projects-by-tech' });
    expect(hrefs('/en/projects-by-tech/')).toEqual({ es: '/projects-by-tech', en: '/en/projects-by-tech' });
    expect(hrefs('/contact-form/')).toEqual({ es: '/contact-form', en: '/en/contact-form' });
  });

  it('marca el idioma actual', () => {
    expect(current('/contact-form')).toBe('es');
    expect(current('/en/contact-form')).toBe('en');
  });

  it('conserva ?tech y ?orden, y descarta el resto de parámetros', () => {
    expect(hrefs('/projects-by-tech', '?tech=python&orden=recientes&utm_source=x')).toEqual({
      es: '/projects-by-tech?tech=python&orden=recientes',
      en: '/en/projects-by-tech?tech=python&orden=recientes',
    });
    expect(preservedSearch('?utm_source=x')).toBe('');
  });
});

describe('resolveLocalized', () => {
  it('idioma pedido → otro idioma → undefined', () => {
    expect(resolveLocalized({ es: 'Hola', en: 'Hello' }, 'en')).toBe('Hello');
    expect(resolveLocalized({ es: 'Hola' }, 'en')).toBe('Hola');
    expect(resolveLocalized({ en: '' }, 'es')).toBeUndefined();
    expect(resolveLocalized(undefined, 'es')).toBeUndefined();
  });

  it('un string simple vale para todos los idiomas', () => {
    expect(resolveLocalized('League Copilot', 'en')).toBe('League Copilot');
    expect(resolveLocalized('   ', 'en')).toBeUndefined();
  });
});
