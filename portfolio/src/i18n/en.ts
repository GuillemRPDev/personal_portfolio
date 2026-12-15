/**
 * Textos de interfaz en inglés (US).
 *
 * Tipado con `Messages`: si falta o sobra una clave respecto a `es.ts`,
 * TypeScript da error. Mismas convenciones que `es.ts` ({variables},
 * *cursiva* y plurales .one/.other).
 */
import type { Messages } from './es';

export const en: Messages = {
  // ---- Layout and SEO ------------------------------------------------------
  'layout.skipLink': 'Skip to content',
  'meta.projects.title': 'Projects',
  'meta.projects.description':
    'Projects by Guillem Riera Padilla, frontend developer: filter by technology and sort by featured, most recent or most stars. Synced with GitHub.',
  'meta.contact.title': 'Contact',
  'meta.contact.description':
    'Get in touch with Guillem Riera Padilla, a junior frontend developer looking for a role in Barcelona or remote, and open to freelance projects.',

  // ---- Common --------------------------------------------------------------
  'common.availableForWork': 'Available for work',
  'common.newTab': '(opens in a new tab)',

  // ---- Navigation ----------------------------------------------------------
  'nav.label': 'Main',
  'nav.homeAria': '{name}, home',
  'nav.home': 'Home',
  'nav.experience': 'Experience',
  'nav.projects': 'Projects',
  'nav.stack': 'Stack',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.github': 'GitHub (opens in a new tab)',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',
  'nav.language': 'Language',

  // ---- Footer --------------------------------------------------------------
  'footer.sectionsLabel': 'Sections',
  'footer.navigation': 'Navigation',
  'footer.social': 'Social',
  'footer.builtWith': 'Built with',
  'footer.backToTop': 'Back to top',

  // ---- Hero ----------------------------------------------------------------
  'hero.role': '*Frontend* developer',
  'hero.lead':
    'I build responsive, accessible interfaces with React, TypeScript and Tailwind CSS. I spent almost a year at Volkswagen Group Services, and I have a backend foundation in Kotlin and Spring Boot.',
  'hero.ctaProjects': 'View projects',
  'hero.ctaContact': 'Get in touch',
  'hero.stackLabel': 'Core stack',
  'hero.scroll': 'Scroll',
  'hero.scrollAria': 'Scroll down to my experience',

  // ---- Experience ----------------------------------------------------------
  'experience.eyebrow': 'Experience',
  'experience.title': 'Where I have *worked*',
  'experience.lead': 'Internal applications, websites and reusable components, in a team and on my own.',

  // ---- Projects section (home) ---------------------------------------------
  'projects.eyebrow': 'Projects',
  'projects.title': 'Selected *work*',
  'projects.lead':
    'A selection of what I have built, from AI coaches to report generators. The list syncs automatically with my GitHub.',
  'projects.viewAll': 'View all projects',
  'projects.neutralDescription': 'Project published on GitHub. The code and details are in the repository.',

  // ---- Project card --------------------------------------------------------
  'card.inProgress': 'In progress',
  'card.collaboration': 'Collaboration',
  'card.upcoming': 'Coming soon',
  'card.tech': 'Technologies',
  'card.moreTags': 'and {count} more: {list}',
  'card.languages': 'Languages: {list}',
  'card.stars.one': 'star',
  'card.stars.other': 'stars',
  'card.updated': 'Updated {time}',
  'card.code': 'Code',
  'card.codeHidden': 'for {title} on GitHub (opens in a new tab)',
  'card.demo': 'Demo',
  'card.demoHidden': 'of {title} (opens in a new tab)',

  // ---- Projects page -------------------------------------------------------
  'projectsPage.eyebrow': 'Projects',
  'projectsPage.title': 'Everything I have',
  'projectsPage.highlight': 'built',
  'projectsPage.subtitle':
    'Personal projects, coursework and collaborations. The list syncs with my GitHub: filter by technology or sort them however you like.',
  'projectsPage.techCount.one': '{count} technology',
  'projectsPage.techCount.other': '{count} technologies',

  // ---- Project explorer (filters and sorting) ------------------------------
  'explorer.heading': 'Project list',
  'explorer.filterLabel': 'Filter by technology',
  'explorer.all': 'All',
  'explorer.count.one': '{count} project',
  'explorer.count.other': '{count} projects',
  'explorer.with': 'with',
  'explorer.sortLabel': 'Sort by',
  'explorer.sort.featured': 'Featured',
  'explorer.sort.recent': 'Most recent',
  'explorer.sort.stars': 'Most stars',
  'explorer.summary.featured': 'featured first',
  'explorer.summary.recent': 'most recent first',
  'explorer.summary.stars': 'most stars first',
  'explorer.empty': 'No projects with this technology yet.',
  'explorer.showAll': 'Show all',
  'explorer.alsoOnGithub': 'Also on GitHub',

  // ---- Stack ---------------------------------------------------------------
  'stack.eyebrow': 'Stack',
  'stack.title': 'The tools I *build with*',
  'stack.lead':
    'My core stack is React, TypeScript and Tailwind CSS. I have used Next.js and Node.js in personal projects, and Python and Django during my training.',
  'stack.group.frontend': 'Frontend',
  'stack.group.backend': 'Backend',
  'stack.group.quality': 'Testing and design',
  'stack.group.tools': 'Tools',

  // ---- About ---------------------------------------------------------------
  'about.eyebrow': 'About',
  'about.title': 'Frontend, with *full-stack foundations*',
  'about.p1':
    'I’m {name}, a frontend developer with an advanced vocational degree in Web Application Development. I specialize in React and TypeScript, and at Volkswagen Group Services I also worked on the backend with Kotlin and Spring Boot, so I understand what is on the other side of the API.',
  'about.p2':
    'I make sure interfaces are responsive and accessible (WCAG) and that the code is tested. I work with Scrum, and I use Claude and Copilot every day, always reviewing what they generate.',
  'about.photoAlt': 'Portrait of {name}',
  'about.fact.education.label': 'Education',
  'about.fact.education.value': 'Advanced vocational degree in Web Application Development (DAW)',
  'about.fact.languages.label': 'Languages',
  'about.fact.languages.value': 'Native Spanish and Catalan, B2 English (Cambridge First)',
  'about.fact.goal.label': 'Looking for',
  'about.fact.goal.value': 'A junior frontend role, in Barcelona or remote',

  // ---- Intro video ---------------------------------------------------------
  'video.title': 'Introduction video by {name}',
  'video.play': 'Play: {title}',
  'video.eyebrow': 'Introduction',
  'video.caption': 'Meet me on video',
  'video.watchOnYoutube': 'Watch the video on YouTube',

  // ---- Contact (home section) ----------------------------------------------
  'contact.eyebrow': 'Contact',
  'contact.title': 'Have a project *in mind*?',
  'contact.lead':
    'I’m looking for a junior frontend developer role in Barcelona or remote, and I’m open to new freelance projects. Send me a message and let’s talk.',
  'contact.cta': 'Write to me',
  'contact.copy': 'Copy email',
  'contact.copied': 'Copied!',
  'contact.copiedStatus': 'Email {email} copied to clipboard',

  // ---- Contact page --------------------------------------------------------
  'contactPage.eyebrow': 'Contact',
  'contactPage.title': 'Let’s talk about your',
  'contactPage.highlight': 'project',
  'contactPage.subtitle':
    'Looking for a frontend developer for your team, or have an idea you want to build? Write to me and I’ll get back to you as soon as possible.',
  'contactPage.sectionLabel': 'Contact form and channels',
  'contactPage.findMe': 'Or find me on',

  // ---- Form ----------------------------------------------------------------
  'form.title': 'Send me a message',
  'form.required': 'All fields are required.',
  'form.name': 'Name',
  'form.email': 'Email',
  'form.message': 'Message',
  'form.messagePlaceholder': 'Tell me about the role or the project…',
  'form.honeypot': 'Company',
  'form.submit': 'Send message',
  'form.submitting': 'Sending…',
  'form.mailtoHint': 'This will open your email app.',
  'form.alsoWrite': 'You can also email me at',
  'form.successTitle': 'Message sent!',
  'form.successText': 'Thanks for reaching out. I’ll get back to you as soon as possible.',
  'form.mailtoTitle': 'Opening your email…',
  'form.mailtoText':
    'Your email app should have opened with the message ready to send. If it didn’t, email me at {email}.',
  'form.sendAnother': 'Send another message',
  'form.mailtoSubject': 'Contact from your portfolio: {name}',
  'form.error.name': 'Please enter your name.',
  'form.error.email': 'Please enter a valid email, e.g. name@company.com.',
  'form.error.message': 'Tell me a little more (at least 10 characters).',
  'form.error.notConfigured': 'The form is not set up yet.',
  'form.error.server': 'The server returned an error ({status}).',
  'form.error.network': 'Could not connect. Check your connection and try again.',
};
