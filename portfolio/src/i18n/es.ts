/**
 * Textos de interfaz en español (idioma de referencia).
 *
 * Este archivo define las claves: `en.ts` (y cualquier idioma nuevo) se
 * tipa con `Messages`, así que TypeScript da error si le falta o le sobra
 * una clave.
 *
 * Convenciones:
 *   {nombre}          Variable que se sustituye: t('card.updated', { time }).
 *   *texto*           Parte en cursiva serif (<em>) en titulares. Se pinta
 *                     con el componente <Emphasis />.
 *   clave.one/.other  Plurales. Se usan con t.plural('clave', n) y el
 *                     número va en {count}.
 *
 * Los nombres de tecnologías, el nombre propio y las descripciones de
 * GitHub no se traducen.
 */
export const es = {
  // ---- Layout y SEO --------------------------------------------------------
  'layout.skipLink': 'Saltar al contenido',
  'meta.projects.title': 'Proyectos',
  'meta.projects.description':
    'Proyectos de Guillem Riera Padilla, desarrollador frontend: filtra por tecnología y ordena por destacados, recientes o estrellas. Sincronizado con GitHub.',
  'meta.contact.title': 'Contacto',
  'meta.contact.description':
    'Contacta con Guillem Riera Padilla, desarrollador frontend junior. Busco puesto en Barcelona o en remoto, y estoy abierto a proyectos freelance.',

  // ---- Comunes -------------------------------------------------------------
  'common.availableForWork': 'Disponible para trabajar',
  'common.newTab': '(se abre en una pestaña nueva)',

  // ---- Navegación ----------------------------------------------------------
  'nav.label': 'Principal',
  'nav.homeAria': '{name}, inicio',
  'nav.home': 'Inicio',
  'nav.experience': 'Experiencia',
  'nav.projects': 'Proyectos',
  'nav.stack': 'Stack',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',
  'nav.github': 'GitHub (se abre en una pestaña nueva)',
  'nav.openMenu': 'Abrir menú',
  'nav.closeMenu': 'Cerrar menú',
  'nav.language': 'Idioma',

  // ---- Footer --------------------------------------------------------------
  'footer.sectionsLabel': 'Secciones',
  'footer.navigation': 'Navegación',
  'footer.social': 'Redes',
  'footer.builtWith': 'Hecho con',
  'footer.backToTop': 'Volver arriba',

  // ---- Hero ----------------------------------------------------------------
  'hero.role': 'Desarrollador *Frontend*',
  'hero.lead':
    'Creo interfaces responsive y accesibles con React, TypeScript y Tailwind CSS. He trabajado casi un año en Volkswagen Group Services, y tengo base de backend con Kotlin y Spring Boot.',
  'hero.ctaProjects': 'Ver proyectos',
  'hero.ctaContact': 'Contactar',
  'hero.stackLabel': 'Stack principal',
  'hero.scroll': 'Desplázate',
  'hero.scrollAria': 'Desplázate hasta la experiencia',

  // ---- Experiencia ---------------------------------------------------------
  'experience.eyebrow': 'Experiencia',
  'experience.title': 'Dónde he *trabajado*',
  'experience.lead': 'Aplicaciones internas, webs y componentes reutilizables, en equipo y por mi cuenta.',

  // ---- Sección de proyectos (home) ----------------------------------------
  'projects.eyebrow': 'Proyectos',
  'projects.title': 'Trabajo *seleccionado*',
  'projects.lead':
    'Una selección de lo que he construido, de coaches con IA a generadores de informes. La lista se sincroniza sola con mi GitHub.',
  'projects.viewAll': 'Ver todos los proyectos',
  /** Último recurso si un repo no tiene descripción ni override. */
  'projects.neutralDescription': 'Proyecto publicado en GitHub. El código y los detalles están en el repositorio.',

  // ---- Tarjeta de proyecto -------------------------------------------------
  'card.inProgress': 'En desarrollo',
  'card.collaboration': 'Colaboración',
  'card.upcoming': 'Próximamente',
  'card.tech': 'Tecnologías',
  'card.moreTags': 'y {count} más: {list}',
  'card.languages': 'Lenguajes: {list}',
  'card.stars.one': 'estrella',
  'card.stars.other': 'estrellas',
  'card.updated': 'Actualizado {time}',
  'card.code': 'Código',
  'card.codeHidden': 'de {title} en GitHub (se abre en una pestaña nueva)',
  'card.demo': 'Demo',
  'card.demoHidden': 'de {title} (se abre en una pestaña nueva)',

  // ---- Página de proyectos -------------------------------------------------
  'projectsPage.eyebrow': 'Proyectos',
  'projectsPage.title': 'Todo lo que he',
  'projectsPage.highlight': 'construido',
  'projectsPage.subtitle':
    'Proyectos personales, de formación y colaboraciones. La lista se sincroniza con mi GitHub: filtra por tecnología u ordénalos como prefieras.',
  'projectsPage.techCount.one': '{count} tecnología',
  'projectsPage.techCount.other': '{count} tecnologías',

  // ---- Explorador de proyectos (filtros y orden) --------------------------
  'explorer.heading': 'Lista de proyectos',
  'explorer.filterLabel': 'Filtrar por tecnología',
  'explorer.all': 'Todos',
  'explorer.count.one': '{count} proyecto',
  'explorer.count.other': '{count} proyectos',
  'explorer.with': 'con',
  'explorer.sortLabel': 'Ordenar por',
  'explorer.sort.featured': 'Destacados',
  'explorer.sort.recent': 'Más recientes',
  'explorer.sort.stars': 'Más estrellas',
  'explorer.summary.featured': 'destacados primero',
  'explorer.summary.recent': 'los más recientes primero',
  'explorer.summary.stars': 'los de más estrellas primero',
  'explorer.empty': 'No hay proyectos con esta tecnología todavía.',
  'explorer.showAll': 'Ver todos',
  'explorer.alsoOnGithub': 'También en GitHub',

  // ---- Stack ---------------------------------------------------------------
  'stack.eyebrow': 'Stack',
  'stack.title': 'Herramientas con las que *construyo*',
  'stack.lead':
    'Mi stack principal es React, TypeScript y Tailwind CSS. Next.js y Node.js los he usado en proyectos personales, y Python y Django, en mi formación.',
  'stack.group.frontend': 'Frontend',
  'stack.group.backend': 'Backend',
  'stack.group.quality': 'Testing y diseño',
  'stack.group.tools': 'Herramientas',

  // ---- Sobre mí ------------------------------------------------------------
  'about.eyebrow': 'Sobre mí',
  'about.title': 'Frontend, con *base fullstack*',
  'about.p1':
    'Soy {name}, desarrollador frontend y Técnico Superior en Desarrollo de Aplicaciones Web. Me especializo en React y TypeScript, y en Volkswagen Group Services también trabajé en el backend con Kotlin y Spring Boot, así que entiendo lo que hay al otro lado de la API.',
  'about.p2':
    'Cuido que las interfaces sean responsive y accesibles (WCAG) y que el código tenga tests. Trabajo con Scrum, y uso Claude y Copilot a diario revisando siempre lo que generan.',
  'about.photoAlt': 'Retrato de {name}',
  'about.fact.education.label': 'Formación',
  'about.fact.education.value': 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
  'about.fact.languages.label': 'Idiomas',
  'about.fact.languages.value': 'Español y catalán nativos, inglés B2 (Cambridge First)',
  'about.fact.goal.label': 'Qué busco',
  'about.fact.goal.value': 'Puesto frontend junior, en Barcelona o en remoto',

  // ---- Vídeo de presentación ----------------------------------------------
  'video.title': 'Vídeo de presentación de {name}',
  'video.play': 'Reproducir: {title}',
  'video.eyebrow': 'Presentación',
  'video.caption': 'Conóceme en vídeo',
  'video.watchOnYoutube': 'Ver el vídeo en YouTube',

  // ---- Contacto (sección de la home) --------------------------------------
  'contact.eyebrow': 'Contacto',
  'contact.title': '¿Tienes un proyecto *en mente*?',
  'contact.lead':
    'Busco un puesto como desarrollador frontend junior en Barcelona o en remoto, y estoy abierto a nuevos proyectos freelance. Escríbeme y lo hablamos.',
  'contact.cta': 'Escríbeme',
  'contact.copy': 'Copiar email',
  'contact.copied': '¡Copiado!',
  'contact.copiedStatus': 'Email {email} copiado al portapapeles',

  // ---- Página de contacto --------------------------------------------------
  'contactPage.eyebrow': 'Contacto',
  'contactPage.title': 'Hablemos de tu',
  'contactPage.highlight': 'proyecto',
  'contactPage.subtitle':
    '¿Buscas un desarrollador frontend para tu equipo o tienes una idea que quieres construir? Escríbeme y te respondo lo antes posible.',
  'contactPage.sectionLabel': 'Formulario y canales de contacto',
  'contactPage.findMe': 'O encuéntrame en',

  // ---- Formulario ----------------------------------------------------------
  'form.title': 'Envíame un mensaje',
  'form.required': 'Todos los campos son obligatorios.',
  'form.name': 'Nombre',
  'form.email': 'Email',
  'form.message': 'Mensaje',
  'form.messagePlaceholder': 'Cuéntame sobre el puesto o el proyecto…',
  'form.honeypot': 'Empresa',
  'form.submit': 'Enviar mensaje',
  'form.submitting': 'Enviando…',
  'form.mailtoHint': 'Se abrirá tu cliente de correo.',
  'form.alsoWrite': 'También puedes escribirme a',
  'form.successTitle': '¡Mensaje enviado!',
  'form.successText': 'Gracias por escribirme. Te responderé lo antes posible.',
  'form.mailtoTitle': 'Abriendo tu correo…',
  'form.mailtoText':
    'Se ha abierto tu cliente de correo con el mensaje preparado. Si no se abre, escríbeme a {email}.',
  'form.sendAnother': 'Enviar otro mensaje',
  'form.mailtoSubject': 'Contacto desde el portfolio: {name}',
  'form.error.name': 'Escribe tu nombre.',
  'form.error.email': 'Introduce un email válido, p. ej. nombre@empresa.com.',
  'form.error.message': 'Cuéntame un poco más (mínimo 10 caracteres).',
  'form.error.notConfigured': 'El formulario no está configurado.',
  'form.error.server': 'El servidor respondió con un error ({status}).',
  'form.error.network': 'No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.',
};

/** Forma de un diccionario: mismas claves que el español, todas obligatorias. */
export type Messages = { readonly [K in keyof typeof es]: string };
