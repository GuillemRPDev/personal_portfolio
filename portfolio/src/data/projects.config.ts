/**
 * ============================================================================
 *  CURACIÓN DE PROYECTOS
 * ============================================================================
 *
 * La lista de proyectos se genera sola desde GitHub en cada build. Este
 * archivo es lo único que tienes que tocar para ajustarla: no hace falta
 * editar ningún componente.
 *
 * Cómo se identifican los repos:
 *   - Tus repos:            'nombre-del-repo'        (p. ej. 'League-Copilot')
 *   - Repos de otra cuenta: 'owner/nombre-del-repo'  (p. ej. 'Javiooli/NessunDorma')
 *   Las mayúsculas no importan.
 *
 * Qué repos se muestran:
 *   - Por defecto, TODOS tus repos públicos, salvo forks, archivados,
 *     plantillas y los que pongas en `hidden`. Un repo nuevo aparece solo.
 *   - Alternativa: pon `requireTopic: 'portfolio'` y solo se mostrarán los
 *     repos que tengan ese topic en GitHub (Settings del repo → About →
 *     Topics). Los `featured` y los `extra` se muestran siempre.
 *
 * Textos:
 *   - Si un override no tiene `description`, se usa la de GitHub, y si
 *     tampoco hay, un texto neutro. Nunca queda un hueco vacío.
 *   - Los textos de abajo son PROVISIONALES: cámbialos con total libertad.
 *
 * Capturas:
 *   - Guarda la imagen en `public/projects/` (WebP, ~1600×1000, ratio 16:10)
 *     y añade `image: { src: '/projects/archivo.webp', alt: 'Descripción' }`.
 *
 * Después de cambiar algo: `npm run dev` para verlo, y haz push para que
 * Vercel lo publique.
 * ============================================================================
 */

import type { ProjectsConfig } from './types';

export const projectsConfig: ProjectsConfig = {
  /** `null` = mostrar todos menos `hidden`. 'portfolio' = solo repos con ese topic. */
  requireTopic: null,

  /** Destacados, en este orden. Van primero y en tarjeta grande. */
  featured: [
    'League-Copilot',
    'pcf-report-builder',
    'Javiooli/NessunDorma',
    'Javiooli/Cuina-PedRie',
  ],

  /** Repos que no se muestran. */
  hidden: [
    'personal_portfolio', // este mismo portfolio
    'react-pokemon', // solo tiene el README de la plantilla de Vite
    'projecteProgramacio',
    'DAW2', // se enlaza abajo como «Prácticas del ciclo DAW»
  ],

  /**
   * Repos de otras cuentas en los que has colaborado. La API de tu usuario
   * no los devuelve, así que se piden aparte. Llevan el badge «Colaboración».
   */
  extra: ['Javiooli/NessunDorma', 'Javiooli/Cuina-PedRie'],

  /**
   * Ajustes por repo. Campos disponibles (todos opcionales):
   *   title       Título bonito.
   *   description Descripción en español (manda sobre la de GitHub).
   *   upcoming    Línea de «Próximamente».
   *   image       { src, alt } captura del proyecto.
   *   demo        URL de la demo. `null` oculta la homepage de GitHub.
   *   tech        Tags de tecnología (también alimentan el filtro).
   *   status      'en-desarrollo' | 'terminado'.
   */
  overrides: {
    'League-Copilot': {
      title: 'League Copilot',
      status: 'en-desarrollo',
      description:
        'Coach para partidas de League of Legends. Obtiene tus partidas recientes con la Riot API, calcula métricas clave (CS/min, KDA, oro, daño y visión) y genera feedback con un LLM local (Ollama) o con la API de Anthropic, con un modo de respaldo basado solo en métricas. Tests con Jest y CI en GitHub Actions.',
      upcoming: 'asistente de draft y recomendaciones con RAG.',
      tech: ['Next.js', 'TypeScript', 'React', 'Riot API', 'Ollama', 'Anthropic API', 'Jest', 'GitHub Actions'],
      // image: { src: '/projects/league-copilot.webp', alt: 'Panel de League Copilot con métricas de una partida' },
    },

    'pcf-report-builder': {
      title: 'PCF Report Builder',
      status: 'terminado',
      // Texto corto a propósito: fácil de actualizar cuando cambie el proyecto.
      description:
        'Valida datos de huella de carbono desde un CSV con Zod y genera un informe PDF de 3 páginas con tablas y gráficos. Los colores se adaptan a cada cliente.',
      demo: 'https://pcf-report-builder.vercel.app',
      tech: ['Next.js', 'React', 'Tailwind CSS', 'Zod', 'React PDF'],
      // image: { src: '/projects/pcf-report-builder.webp', alt: 'Informe PDF generado por PCF Report Builder' },
    },

    'Javiooli/NessunDorma': {
      title: 'Nessun Dorma',
      status: 'terminado',
      description:
        'Proyecto final del primer curso de Desarrollo de Aplicaciones Web, desarrollado en equipo con PHP y JavaScript.',
      tech: ['PHP', 'JavaScript'],
    },

    'Javiooli/Cuina-PedRie': {
      title: 'Cuina',
      status: 'terminado',
      description:
        'Aplicación web en Django organizada en varias apps, con herencia de templates para compartir el layout entre vistas. Proyecto del segundo curso de DAW.',
      tech: ['Python', 'Django'],
    },
  },

  /** Enlaces secundarios bajo la lista de proyectos. */
  secondaryLinks: [{ label: 'Prácticas del ciclo DAW', repo: 'DAW2' }],

  /**
   * Tecnologías que no aparecen como chip de filtro (siguen en la barra de
   * lenguajes de cada tarjeta). CSS y HTML están en casi todos los repos y
   * no ayudan a filtrar.
   */
  ignoredTech: ['CSS', 'HTML', 'Jupyter Notebook'],
};
