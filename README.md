# Portfolio · Guillem Riera Padilla

Portfolio personal construido con **Astro 5 + React 18 (islands)** y CSS plano por componente. Es estático, rápido y accesible, y la lista de proyectos se genera sola desde GitHub en cada build.

## Stack

- **Astro 5**: páginas estáticas, componentes `.astro` sin JS para todo lo que no es interactivo.
- **React 18**: solo dos islas (`ProjectsByTech` con filtros y orden, y `ContactForm`), hidratadas con `client:idle`. El resto de componentes React se renderiza en build.
- **CSS plano** con un sistema de tokens en `src/styles/index.css` (colores, tipografía fluida, espaciado, radios, sombras y movimiento).
- **Fuentes self-hosted**: Geist, Geist Mono e Instrument Serif (Fontsource) con preload.
- **Jest + Testing Library** para tests unitarios y de componentes.

## Puesta en marcha

```bash
cd portfolio
npm install
npm run dev        # http://localhost:4321
npm test           # tests
npm run build      # astro check + build de producción
npm run preview    # sirve el build
npm run snapshot   # regenera el snapshot de proyectos (ver abajo)
```

Copia `portfolio/.env.example` como `portfolio/.env` si quieres configurar las variables opcionales.

## Estructura

```
portfolio/
├─ src/
│  ├─ data/
│  │  ├─ site.ts                  ← nombre, rol, usuario de GitHub, redes y email (fuente única)
│  │  ├─ projects.config.ts       ← CURACIÓN de proyectos (destacados, ocultos, textos…)
│  │  ├─ projects.fallback.json   ← snapshot de respaldo si la API falla
│  │  ├─ github.ts                ← cliente de la API de GitHub (build time)
│  │  ├─ projects.ts              ← mezcla, visibilidad, orden y filtro (puro, testeado)
│  │  ├─ loadProjects.ts          ← punto de entrada para las páginas (API → snapshot)
│  │  └─ stack.ts                 ← tecnologías de la sección Stack (Simple Icons)
│  ├─ components/                 ← un directorio por componente, con su CSS
│  ├─ layouts/Layout.astro        ← SEO, Open Graph, fuentes, nav y footer
│  ├─ pages/                      ← index, projects-by-tech, contact-form
│  ├─ scripts/                    ← reveal al hacer scroll y spotlight del cursor
│  └─ styles/index.css            ← tokens y utilidades globales
├─ scripts/snapshot.ts            ← regenera projects.fallback.json
└─ public/                        ← favicon, og.png, robots.txt
```

## Proyectos desde GitHub

Durante `astro build` se llama a la API de GitHub (usuario definido en `src/data/site.ts`):

1. Se listan los repos públicos del usuario y los repos `extra` de otras cuentas.
2. Se piden los lenguajes (`/languages`) solo de los repos que se van a mostrar.
3. Se mezclan con `src/data/projects.config.ts` y se ordenan: **destacados → estrellas → último push**.

Si la API falla (sin red, rate limit, timeout…), el build usa `src/data/projects.fallback.json` y **nunca falla**. Cada página lee de la misma fuente, con caché en memoria (una sola tanda de peticiones por build).

### Curación (`projects.config.ts`)

| Campo           | Para qué sirve                                                                     |
| --------------- | ---------------------------------------------------------------------------------- |
| `featured`      | Repos destacados, en orden. Van primero y en tarjeta grande.                        |
| `hidden`        | Repos que no se muestran nunca.                                                    |
| `extra`         | Repos de otras cuentas (`owner/repo`) en los que has colaborado → badge «Colaboración». |
| `overrides`     | Por repo: `title`, `description`, `upcoming`, `image`, `demo`, `tech`, `status`.   |
| `requireTopic`  | Alternativa a `hidden`: con `'portfolio'`, solo salen repos con ese topic.          |
| `secondaryLinks`| Enlaces secundarios bajo la lista (p. ej. «Prácticas del ciclo DAW»).              |
| `ignoredTech`   | Tecnologías que no aparecen como chip de filtro.                                   |

**Modo por defecto (recomendado):** se muestran todos tus repos públicos excepto forks, archivados, plantillas y los de `hidden`. Un repo nuevo aparece solo en el siguiente build.

**Modo topic:** pon `requireTopic: 'portfolio'` y añade el topic `portfolio` a los repos que quieras mostrar (en GitHub: página del repo → ⚙️ junto a *About* → *Topics*). Los `featured` y `extra` se muestran siempre.

### Variables de entorno

| Variable                 | Dónde        | Descripción                                                    |
| ------------------------ | ------------ | -------------------------------------------------------------- |
| `GITHUB_TOKEN`           | Vercel/local | Opcional. Sube el límite de la API de 60 a 5000 peticiones/hora. |
| `PORTFOLIO_OFFLINE`      | local        | `1` para usar siempre el snapshot.                              |
| `PUBLIC_FORM_ENDPOINT`   | Vercel/local | URL del servicio del formulario (Formspree, Web3Forms…).        |
| `PUBLIC_FORM_ACCESS_KEY` | Vercel/local | Solo Web3Forms: la access key.                                  |

### Rebuild diario

`.github/workflows/rebuild.yml` llama cada día (y a mano con *Run workflow*) a un **Deploy Hook de Vercel** guardado en el secret `VERCEL_DEPLOY_HOOK`:

1. Vercel → tu proyecto → **Settings → Git → Deploy Hooks**. Nombre: `rebuild-diario`, rama: `main` → **Create Hook** y copia la URL.
2. GitHub → este repo → **Settings → Secrets and variables → Actions → New repository secret**. Nombre: `VERCEL_DEPLOY_HOOK`, valor: la URL.
3. Pruébalo en **Actions → Rebuild diario en Vercel → Run workflow**.

## Formulario de contacto

`src/components/ContactForm/submitContact.ts` envía el mensaje por `POST` JSON a `PUBLIC_FORM_ENDPOINT`. Funciona con Formspree y, añadiendo `PUBLIC_FORM_ACCESS_KEY`, con Web3Forms. Muestra los estados *enviando*, *enviado* y *error* en la propia UI e incluye un honeypot anti-spam. Si no hay endpoint configurado, abre el cliente de correo con el mensaje ya escrito.

## Accesibilidad y rendimiento

- HTML semántico, «saltar al contenido», foco visible, `aria-*` en menú, filtros y formulario.
- `prefers-reduced-motion`: se desactivan animaciones, marquee y spotlight.
- La home no envía React al navegador. El vídeo de YouTube usa una *facade*: el reproductor solo se carga al pulsar.
- Foto optimizada a WebP responsive con `astro:assets`. Sitemap, `robots.txt`, Open Graph, Twitter cards y JSON-LD.
