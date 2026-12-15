/**
 * Regenera `src/data/projects.fallback.json` con los datos actuales de GitHub.
 *
 *   npm run snapshot
 *   GITHUB_TOKEN=ghp_xxx npm run snapshot   (opcional, más límite de API)
 *
 * El snapshot solo se usa si la API falla durante el build. Conviene
 * regenerarlo de vez en cuando (por ejemplo, al añadir un proyecto nuevo)
 * y hacer commit del JSON.
 *
 * Se ejecuta con Node ≥ 22.18 directamente (type stripping), sin bundler.
 */

import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { fetchGithubRepos } from '../src/data/github.ts';
import { projectsConfig } from '../src/data/projects.config.ts';
import { GITHUB_USER } from '../src/data/site.ts';
import type { GithubSnapshot } from '../src/data/types.ts';

const target = fileURLToPath(new URL('../src/data/projects.fallback.json', import.meta.url));

const repos = await fetchGithubRepos({
  user: GITHUB_USER,
  extra: projectsConfig.extra,
  token: process.env.GITHUB_TOKEN,
});

const snapshot: GithubSnapshot = { generatedAt: new Date().toISOString(), repos };
await writeFile(target, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');

console.log(`Snapshot guardado con ${repos.length} repos en ${target}`);
