// Adds the redirects that differ by site to the built _redirects file (public/_redirects holds the shared ones).
// 2 Dec 2026: "Come misuriamo" became "Metodologia". The page keeps its address; the new name redirects to it.
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BY_LOCALE = {
  it: ['/metodologia /come-misuriamo 301'],
  en: ['/methodology /how-we-measure 301'],
};

export default function localeRedirects(locale) {
  return {
    name: 'scovo-locale-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = join(fileURLToPath(dir), '_redirects');
        const lines = BY_LOCALE[locale] ?? [];
        const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
        const add = lines.filter((l) => !current.includes(l));
        if (add.length) appendFileSync(file, `${current.endsWith('\n') || !current ? '' : '\n'}# Added for ${locale} at build time (integrations/locale-redirects.mjs)\n${add.join('\n')}\n`);
      },
    },
  };
}
