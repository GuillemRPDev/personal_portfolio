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
 * Textos e idiomas (español / inglés):
 *   - `title`, `description`, `upcoming`, el `alt` de las capturas y la
 *     `label` de los enlaces secundarios aceptan dos formas:
 *       description: 'Texto único'                  → vale para todos los idiomas
 *       description: { es: 'Texto', en: 'Text' }    → uno por idioma
 *     El string simple es útil para nombres propios ('League Copilot').
 *   - Orden de respaldo de cada texto, para el idioma de la página:
 *       1. override en ese idioma
 *       2. override en el otro idioma
 *       3. descripción de GitHub (no se traduce; solo para `description`)
 *       4. texto neutro en ese idioma («Proyecto publicado en GitHub…»)
 *     El título cae al nombre del repo formateado y `upcoming` a nada.
 *     Nunca queda un hueco vacío.
 *   - Los textos de abajo son PROVISIONALES: cámbialos con total libertad.
 *
 * Capturas:
 *   - Guarda la imagen en `public/projects/` (WebP, ~1600×1000, ratio 16:10)
 *     y añade `image: { src: '/projects/archivo.webp', alt: { es: '…', en: '…' } }`.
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
    'personal_portfolio',
    'Javiooli/NessunDorma',
  ],

  /** Repos que no se muestran. */
  hidden: [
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
   *   title       Título bonito.                         · texto o { es, en }
   *   description Descripción (manda sobre la de GitHub). · texto o { es, en }
   *   upcoming    Línea de «Próximamente».               · texto o { es, en }
   *   image       { src, alt } captura del proyecto.     · alt: texto o { es, en }
   *   demo        URL de la demo. `null` oculta la homepage de GitHub.
   *   tech        Tags de tecnología (también alimentan el filtro).
   *   status      'en-desarrollo' | 'terminado'.
   */
  overrides: {
    'League-Copilot': {
      title: 'League Copilot',
      status: 'en-desarrollo',
      description: {
        es: 'Coach para partidas de League of Legends. Obtiene tus partidas recientes con la Riot API, calcula métricas clave (CS/min, KDA, oro, daño y visión) y genera feedback con un LLM local (Ollama) o con la API de Anthropic, con un modo de respaldo basado solo en métricas. Tests con Jest y CI en GitHub Actions.',
        en: 'A coach for League of Legends matches. It fetches your recent games from the Riot API, computes key metrics (CS/min, KDA, gold, damage and vision) and generates feedback with a local LLM (Ollama) or the Anthropic API, with a metrics-only fallback mode. Tested with Jest, with CI on GitHub Actions.',
      },
      upcoming: {
        es: 'asistente de draft y recomendaciones con RAG.',
        en: 'draft assistant and RAG-based recommendations.',
      },
      tech: ['Next.js', 'TypeScript', 'React', 'Riot API', 'Ollama', 'Anthropic API', 'Jest', 'GitHub Actions'],
      // image: {
      //   src: '/projects/league-copilot.webp',
      //   alt: { es: 'Panel de League Copilot con métricas de una partida', en: 'League Copilot dashboard with match metrics' },
      // },
    },

    'pcf-report-builder': {
      title: 'PCF Report Builder',
      status: 'terminado',
      // Texto corto a propósito: fácil de actualizar cuando cambie el proyecto.
      description: {
        es: 'Valida datos de huella de carbono desde un CSV con Zod y genera un informe PDF de 3 páginas con tablas y gráficos. Los colores se adaptan a cada cliente.',
        en: 'Validates carbon footprint data from a CSV with Zod and generates a 3-page PDF report with tables and charts. The colors adapt to each client.',
      },
      demo: 'https://pcf-report-builder.vercel.app',
      tech: ['Next.js', 'React', 'Tailwind CSS', 'Zod', 'React PDF'],
      // image: {
      //   src: '/projects/pcf-report-builder.webp',
      //   alt: { es: 'Informe PDF generado por PCF Report Builder', en: 'PDF report generated by PCF Report Builder' },
      // },
    },

    personal_portfolio: {
      title: { es: 'Portfolio personal', en: 'Personal portfolio' },
      status: 'terminado',
      description: {
        es: 'Esta misma web, bilingüe y accesible, con 99-100 en Lighthouse. Las páginas son estáticas y solo hidratan React donde hay interacción. La lista de proyectos se sincroniza con la API de GitHub en cada build, con un snapshot de respaldo por si falla.',
        en: 'This very website: bilingual, accessible and scoring 99–100 on Lighthouse. Pages are static and only hydrate React where there is interaction. The project list syncs with the GitHub API on every build, with a fallback snapshot in case it fails.',
      },
      demo: null, // la demo es la propia página
      tech: ['Astro', 'React', 'TypeScript', 'CSS', 'Jest', 'GitHub Actions'],
    },

    'Javiooli/NessunDorma': {
      title: 'Nessun Dorma',
      status: 'terminado',
      description: {
        es: 'Proyecto final del primer curso de Desarrollo de Aplicaciones Web, desarrollado en equipo con PHP y JavaScript.',
        en: 'Final project for the first year of Web Application Development (DAW), built as a team with PHP and JavaScript.',
      },
      tech: ['PHP', 'JavaScript'],
    },

    'Javiooli/Cuina-PedRie': {
      title: 'Cuina',
      status: 'terminado',
      description: {
        es: 'Aplicación web en Django organizada en varias apps, con herencia de templates para compartir el layout entre vistas. Proyecto del segundo curso de DAW.',
        en: 'A Django web application organized into several apps, using template inheritance to share the layout across views. Second-year DAW project.',
      },
      tech: ['Python', 'Django'],
    },
  },

  /** Enlaces secundarios bajo la lista de proyectos. */
  secondaryLinks: [{ label: { es: 'Prácticas del ciclo DAW', en: 'DAW coursework' }, repo: 'DAW2' }],

  /**
   * Tecnologías que no aparecen como chip de filtro (siguen en la barra de
   * lenguajes de cada tarjeta). CSS y HTML están en casi todos los repos y
   * no ayudan a filtrar.
   */
  ignoredTech: ['CSS', 'HTML', 'Jupyter Notebook'],
};
