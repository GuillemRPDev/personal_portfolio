/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Opcional. Token de GitHub para subir el límite de la API en el build. */
  readonly GITHUB_TOKEN?: string;
  /** Opcional. '1' para usar siempre el snapshot de proyectos (sin red). */
  readonly PORTFOLIO_OFFLINE?: string;
  /** Endpoint del formulario de contacto (Formspree, Web3Forms…). */
  readonly PUBLIC_FORM_ENDPOINT?: string;
  /** Access key de Web3Forms (solo si usas Web3Forms). */
  readonly PUBLIC_FORM_ACCESS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
