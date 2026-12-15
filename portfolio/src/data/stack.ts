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
  siAstro,
  siClaude,
  siCss,
  siDjango,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siGithubactions,
  siGithubcopilot,
  siHtml5,
  siJavascript,
  siJest,
  siKotlin,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siRedux,
  siSpringboot,
  siStorybook,
  siTailwindcss,
  siTypescript,
  siVite,
  siZod,
} from 'simple-icons';

export interface StackItem {
  name: string;
  /** Path SVG (viewBox 0 0 24 24). */
  path: string;
}

/** Categorías. Cada una necesita su clave `stack.group.<id>` en los diccionarios. */
export type StackGroupId = 'frontend' | 'backend' | 'quality' | 'tools';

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
      item('Tailwind CSS', siTailwindcss),
      item('JavaScript', siJavascript),
      item('HTML', siHtml5),
      item('CSS', siCss),
      item('Redux', siRedux),
      item('Zod', siZod),
      item('Astro', siAstro),
      item('Next.js', siNextdotjs),
    ],
  },
  {
    id: 'backend',
    items: [
      item('Kotlin', siKotlin),
      item('Spring Boot', siSpringboot),
      item('MySQL', siMysql),
      item('Node.js', siNodedotjs),
      item('Python', siPython),
      item('Django', siDjango),
    ],
  },
  {
    id: 'quality',
    items: [item('Jest', siJest), item('Storybook', siStorybook), item('Figma', siFigma)],
  },
  {
    id: 'tools',
    items: [
      item('Git', siGit),
      item('GitHub', siGithub),
      item('GitHub Actions', siGithubactions),
      item('Docker', siDocker),
      item('Vite', siVite),
      item('Claude', siClaude),
      item('GitHub Copilot', siGithubcopilot),
    ],
  },
];

export const stackItems: StackItem[] = stackGroups.flatMap((g) => g.items);
