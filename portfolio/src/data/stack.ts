/**
 * Stack tecnológico de la home. Los logos son paths de Simple Icons
 * (https://simpleicons.org), que se insertan como SVG en build.
 *
 * Para añadir una tecnología: importa su icono (`si` + nombre) y añádela
 * a la categoría que toque.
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

export interface StackGroup {
  title: string;
  items: StackItem[];
}

const item = (name: string, icon: { path: string }): StackItem => ({ name, path: icon.path });

export const stackGroups: StackGroup[] = [
  {
    title: 'Frontend',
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
    title: 'Backend',
    items: [
      item('Spring Boot', siSpringboot),
      item('Kotlin', siKotlin),
      item('Python', siPython),
      item('Django', siDjango),
      item('PHP', siPhp),
    ],
  },
  {
    title: 'Datos',
    items: [item('MySQL', siMysql), item('Pandas', siPandas)],
  },
  {
    title: 'Calidad y entrega',
    items: [item('Docker', siDocker), item('Jest', siJest), item('GitHub Actions', siGithubactions)],
  },
];

export const stackItems: StackItem[] = stackGroups.flatMap((g) => g.items);
