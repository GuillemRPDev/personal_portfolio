/**
 * Stack tecnológico de la home. Los logos son paths de Simple Icons
 * (https://simpleicons.org), que se insertan como SVG en build.
 *
 * Para añadir una tecnología: importa su icono (`si` + nombre) y añádela
 * a la categoría que toque.
 *
 * Los nombres de las tecnologías no se traducen. El de cada categoría sale
 * de los diccionarios: clave `stack.group.<id>` en `src/i18n/es.ts` y `en.ts`.
 */
import {
  siCss,
  siDjango,
  siDocker,
  siGithubactions,
  siJavascript,
  siJest,
  siKotlin,
  siMysql,
  siNextdotjs,
  siPandas,
  siPhp,
  siPython,
  siReact,
  siSpringboot,
  siAstro,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';

export interface StackItem {
  name: string;
  /** Path SVG (viewBox 0 0 24 24). */
  path: string;
}

/** Categorías. Cada una necesita su clave `stack.group.<id>` en los diccionarios. */
export type StackGroupId = 'frontend' | 'backend' | 'data' | 'quality';

export interface StackGroup {
  id: StackGroupId;
  items: StackItem[];
}

const item = (name: string, icon: { path: string }): StackItem => ({ name, path: icon.path });

export const stackGroups: StackGroup[] = [
  {
    id: 'frontend',
    items: [
      item('React', siReact),
      item('TypeScript', siTypescript),
      item('JavaScript', siJavascript),
      item('Next.js', siNextdotjs),
      item('Astro', siAstro),
      item('Tailwind CSS', siTailwindcss),
      item('CSS', siCss),
    ],
  },
  {
    id: 'backend',
    items: [
      item('Spring Boot', siSpringboot),
      item('Kotlin', siKotlin),
      item('Python', siPython),
      item('Django', siDjango),
      item('PHP', siPhp),
    ],
  },
  {
    id: 'data',
    items: [item('MySQL', siMysql), item('Pandas', siPandas)],
  },
  {
    id: 'quality',
    items: [item('Docker', siDocker), item('Jest', siJest), item('GitHub Actions', siGithubactions)],
  },
];

export const stackItems: StackItem[] = stackGroups.flatMap((g) => g.items);
