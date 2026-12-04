// 27 Nov 2026: the 14-day trial is an entry offer, not what SCOVO is.
// - No general page (or llms.txt) may mention the trial. Excluded: hidden pages, and the features page, which
//   carries the plan details and the "14-day free trial" row since 2 Dec 2026 (the trial lives on pricing and features).
// - Every call to action reads the `ctaLabel` content value ("Richiedi una demo" / "Book a demo").
// - The descriptor is on the homepage (hero label, title, og:title, meta description, JSON-LD), in the footer and in llms.txt.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { walk, visibleText, isHiddenPage } from '../integrations/dist-checks.mjs';

const TRIAL = /14 giorni|14 days|14-day|\bprova\b|\btrial\b|carta di credito|credit card/gi;
const LOCALES = {
  it: { descriptor: "Visibilità sull'AI per PMI", long: "Visibilità sull'AI per piccole e medie imprese B2B", tagline: "Misura come ti vede l'AI. Guida la risposta.", signoff: 'Misura. Capisci. Agisci.', cta: 'Richiedi una demo', heroCta: "Scopri la tua visibilità sull'AI", audience: 'Piccole e medie imprese B2B', features: 'funzionalita.html', glossary: 'glossario.html' },
  en: { descriptor: 'AI visibility for B2B', long: 'AI visibility for B2B SMEs', tagline: 'Measure how AI sees you. Shape your answer.', signoff: 'Measure. Understand. Act.', cta: 'Book a demo', heroCta: 'See your AI visibility', audience: 'B2B SMEs', features: 'features.html', glossary: 'glossary.html' },
};
const builds = {};

before(() => {
  for (const loc of Object.keys(LOCALES)) {
    const out = mkdtempSync(join(tmpdir(), `scovo-${loc}-`));
    const res = spawnSync('npx', ['astro', 'build', '--outDir', out], {
      env: { ...process.env, SITE_LOCALE: loc, ASTRO_TELEMETRY_DISABLED: '1', CF_PAGES_BRANCH: '', SCOVO_PRODUCTION: '' },
      encoding: 'utf8',
    });
    assert.equal(res.status, 0, res.stdout + res.stderr);
    builds[loc] = out;
  }
});
after(() => Object.values(builds).forEach((d) => rmSync(d, { recursive: true, force: true })));

const decode = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const published = (dir) =>
  walk(dir)
    .filter((f) => f.endsWith('.html'))
    .map((f) => ({ file: relative(dir, f), html: readFileSync(f, 'utf8') }))
    .filter((p) => !isHiddenPage(p.html));

for (const [loc, want] of Object.entries(LOCALES)) {
  test(`${loc}: no published page or llms.txt mentions the trial`, () => {
    const dir = builds[loc];
    const hits = [];
    for (const p of published(dir).filter((p) => p.file !== want.features)) {
      for (const m of visibleText(p.html).matchAll(TRIAL)) hits.push(`${p.file}: "${m[0]}"`);
    }
    for (const m of readFileSync(join(dir, 'llms.txt'), 'utf8').matchAll(TRIAL)) hits.push(`llms.txt: "${m[0]}"`);
    assert.deepEqual(hits, [], 'pages that still mention the trial');
  });

  test(`${loc}: every call to action reads "${want.cta}" (the hero: "${want.heroCta}") and points to the form`, () => {
    for (const p of published(builds[loc])) {
      const orange = [...p.html.matchAll(/<(a|button)[^>]*class="[^"]*bg-orange[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)];
      for (const [, , inner] of orange) {
        const label = decode(inner.replace(/<span class="sr-only">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').trim());
        assert.ok([want.cta, want.heroCta].includes(label), `${p.file}: "${label}"`);
      }
      assert.doesNotMatch(p.html, /href="\/?#prova"/, `${p.file} still links to #prova`);
    }
    const home = readFileSync(join(builds[loc], 'index.html'), 'utf8');
    assert.match(home, /<span id="prova" aria-hidden="true"[^>]*><\/span>\s*<section id="demo"/, 'an empty #prova target sits just before the form');
  });

  test(`${loc}: logo line under the header logo; long form in title, meta and JSON-LD; tagline and sign-off in place`, () => {
    const home = decode(readFileSync(join(builds[loc], 'index.html'), 'utf8'));
    const d = want.long;
    assert.ok(home.includes(`<title>SCOVO · ${d}</title>`), 'title');
    assert.ok(home.includes(`<meta property="og:title" content="SCOVO · ${d}">`), 'og:title');
    const desc = home.match(/<meta name="description" content="([^"]*)"/)[1];
    assert.ok(desc.toLowerCase().startsWith(d.toLowerCase()), `meta description starts with the long form: ${desc}`);
    assert.ok(desc.length < 160, `meta description is ${desc.length} characters`);
    assert.equal(home.match(/<meta property="og:description" content="([^"]*)"/)[1], `${want.tagline} ${desc}`, 'og:description lead-in');
    const header = home.slice(home.indexOf('<header'), home.indexOf('</header>'));
    assert.match(header, new RegExp(`<span class="wordmark[^"]*">SCOVO</span></a>\\s*<span class="[^"]*whitespace-nowrap[^"]*">${want.descriptor}</span>`), 'logo line, one line');
    const main = home.slice(home.indexOf('<main'), home.indexOf('<h1'));
    assert.ok(main.includes(`>${want.tagline}</p>`), 'tagline above the H1');
    const footer = home.slice(home.indexOf('<footer'));
    assert.ok(footer.includes(`>${want.tagline}</p>`), 'tagline in the footer');
    assert.ok(footer.includes(`>${want.signoff}</span>`), 'sign-off in the footer bottom row');
    const demo = home.slice(home.indexOf('id="demo"'), home.indexOf('</section>', home.indexOf('id="demo"')));
    assert.ok(demo.includes(`>${want.signoff}</p>`), 'sign-off as the last line of the demo band');
    const g = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const org = g.find((n) => n['@type'] === 'Organization');
    assert.equal(org.slogan, want.tagline);
    assert.deepEqual(org.sameAs, ['https://www.linkedin.com/company/loscovo', 'https://www.facebook.com/profile.php?id=61596954520110', 'https://www.instagram.com/scovo.io/', 'https://www.youtube.com/@loScovo']);
    const app = g.find((n) => n['@type'] === 'SoftwareApplication');
    assert.ok(app.description.startsWith(d), 'SoftwareApplication description');
    assert.equal(app.applicationSubCategory, 'AI visibility tracking');
    assert.deepEqual(app.audience, { '@type': 'BusinessAudience', audienceType: want.audience });
    const llms = readFileSync(join(builds[loc], 'llms.txt'), 'utf8').split('\n');
    assert.equal(llms[0], '# SCOVO');
    assert.equal(llms[2], want.tagline, 'tagline on the line after the title');
    for (const s of ['LinkedIn', 'Facebook', 'Instagram', 'YouTube']) assert.ok(llms.some((l) => l.startsWith(`- ${s}: https://`)), `llms.txt channel ${s}`);
  });

  test(`${loc}: the footer shows the four social icons in order, 20 px, with labels, new tab and noopener`, () => {
    const home = readFileSync(join(builds[loc], 'index.html'), 'utf8');
    const footer = home.slice(home.indexOf('<footer'));
    const links = [...footer.matchAll(/<a href="([^"]+)" target="_blank" rel="noopener" aria-label="([^"]+)"[^>]*>\s*<svg width="20" height="20"/g)].map((m) => [m[1], m[2]]);
    const on = loc === 'it' ? 'su' : 'on';
    assert.deepEqual(links.map((l) => l[1]), ['LinkedIn', 'Facebook', 'Instagram', 'YouTube'].map((n) => `SCOVO ${on} ${n}`));
    assert.ok(!home.slice(home.indexOf('<header'), home.indexOf('</header>')).includes('facebook.com'), 'no social icons in the header');
  });

  test(`${loc}: "GEO" is never a headline or a button`, () => {
    for (const p of published(builds[loc])) {
      for (const [, , inner] of p.html.matchAll(/<(h[1-6]|button)[^>]*>([\s\S]*?)<\/\1>/g)) {
        assert.doesNotMatch(inner.replace(/<[^>]+>/g, ''), /\bGEO\b/, p.file);
      }
    }
    const glossary = decode(readFileSync(join(builds[loc], want.glossary), 'utf8'));
    assert.match(glossary, /<dt[^>]*>GEO \(Generative Engine Optimization\)<\/dt>/, 'glossary entry');
  });
}

test('the hidden pricing page shows three plans and the trial as its own block', () => {
  const html = readFileSync(join(builds.it, 'prezzi.html'), 'utf8');
  assert.ok(isHiddenPage(html));
  const cards = html.slice(html.indexOf('data-pricing'), html.indexOf('id="prova-14-giorni"'));
  assert.equal((cards.match(/<h3 class="h3">/g) ?? []).length, 3, 'three plan cards');
  assert.doesNotMatch(cards, />Prova</, 'no Prova plan card');
  assert.match(html, /id="prova-14-giorni"[\s\S]*Prova SCOVO per 14 giorni[\s\S]*Su quale piano si attiva la prova:/);
  const features = readFileSync(join(builds.it, 'funzionalita.html'), 'utf8');
  assert.equal((features.match(/<th scope="col" data-col=/g) ?? []).length, 3, 'three plan columns');
  assert.ok(isHiddenPage(features), 'the features page is hidden again (3 Dec 2026)');
  assert.doesNotMatch(features, /€|\/mese|\+ IVA/, 'no prices on the features page');
});
