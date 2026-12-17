// 2 Dec 2026 change prompt, "done when" checks that the other suites do not cover.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { walk, visibleText, isHiddenPage } from '../integrations/dist-checks.mjs';

const out = {};
before(() => {
  for (const loc of ['it', 'en']) {
    out[loc] = mkdtempSync(join(tmpdir(), `scovo-d-${loc}-`));
    const res = spawnSync('npx', ['astro', 'build', '--outDir', out[loc]], { env: { ...process.env, SITE_LOCALE: loc, ASTRO_TELEMETRY_DISABLED: '1', CF_PAGES_BRANCH: '', SCOVO_PRODUCTION: '' }, encoding: 'utf8' });
    assert.equal(res.status, 0, res.stdout + res.stderr);
  }
});
after(() => Object.values(out).forEach((d) => rmSync(d, { recursive: true, force: true })));

// Visible text of every published page, without the social-channel links ("SCOVO su YouTube" is a channel, not a source).
const publishedText = (loc) =>
  walk(out[loc])
    .filter((f) => f.endsWith('.html'))
    .map((f) => ({ f, html: readFileSync(f, 'utf8') }))
    .filter(({ html }) => !isHiddenPage(html))
    .map(({ f, html }) => ({ f: f.slice(out[loc].length + 1), text: visibleText(html.replace(/<ul[^>]*data-social[\s\S]*?<\/ul>/g, '')) }));

const BANNED = [
  /imprenditor/i, /nell'AI/, /competitive intelligence/i, /analisi competitiva/i, /Officina Esempio/, /Passaparola Digitale/i,
  /digital word of mouth/i, /Copilot/, /Fallo tu/, /Passa al tuo web developer/, /Può farlo/, /Possiamo farlo noi/, /Do it yourself/,
  /Pass to your web developer/, /We can do it for you/, /chi fa che cosa/i, /who does what\?/i, /\bleaders\b/i, /non è un cliente reale/,
  /Punteggio SCOVO\b/, /SCOVO score\b/, /punti? ciech/i, /email con il verdetto/i, /hashtag pronti/i, /Come misuriamo/, /How we measure/,
];
const SOURCES = [/YouTube/i, /Wikipedia/i, /Reddit/i, /associazion/i, /\bassociations?\b/i, /marketplace/i, /siti di confronto/i, /comparison sites?/i, /siti dei distributori/i, /distributor sites?/i];

for (const loc of ['it', 'en']) {
  test(`${loc}: none of the retired words, labels or services on a published page`, () => {
    const hits = [];
    for (const { f, text } of publishedText(loc)) for (const re of BANNED) { const m = text.match(re); if (m) hits.push(`${f}: "${m[0]}"`); }
    for (const re of BANNED) { const m = readFileSync(join(out[loc], 'llms.txt'), 'utf8').match(re); if (m) hits.push(`llms.txt: "${m[0]}"`); }
    assert.deepEqual(hits, []);
  });

  test(`${loc}: no source type outside the agreed list is named`, () => {
    const hits = [];
    for (const { f, text } of publishedText(loc)) for (const re of SOURCES) { const m = text.match(re); if (m) hits.push(`${f}: "${m[0]}"`); }
    assert.deepEqual(hits, []);
  });

  test(`${loc}: the glossary is published; features (hidden again on 3 Dec) and pricing are hidden and unlinked`, () => {
    const [features, glossary, pricing] = loc === 'it' ? ['funzionalita', 'glossario', 'prezzi'] : ['features', 'glossary', 'pricing'];
    const fe = readFileSync(join(out[loc], `${features}.html`), 'utf8');
    const gl = readFileSync(join(out[loc], `${glossary}.html`), 'utf8');
    assert.ok(isHiddenPage(fe) && !isHiddenPage(gl));
    assert.ok(isHiddenPage(readFileSync(join(out[loc], `${pricing}.html`), 'utf8')));
    const set = JSON.parse(gl.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((n) => n['@type'] === 'DefinedTermSet');
    assert.equal(set.hasDefinedTerm.length, 15);
    assert.equal((gl.slice(gl.indexOf('<main')).match(/<details/g) ?? []).length, 15, 'one "read more" per term');
    assert.doesNotMatch(visibleText(gl), /TODO/, 'the glossary is complete');
    const home = readFileSync(join(out[loc], 'index.html'), 'utf8');
    assert.ok(home.slice(home.indexOf('<footer')).includes(`>${loc === 'it' ? 'Glossario' : 'Glossary'}</a>`), 'footer: glossary');
    for (const f of walk(out[loc]).filter((f) => f.endsWith('.html') || f.endsWith('.xml') || f.endsWith('.txt'))) {
      const t = readFileSync(f, 'utf8');
      if (f.endsWith('.html') && isHiddenPage(t)) continue;
      assert.doesNotMatch(t, new RegExp(`href="/${features}"|/${features}\\b`), `${f} links to the hidden features page`);
    }
  });

  test(`${loc}: the form marks the required fields and offers the optional VAT number and role`, () => {
    const home = readFileSync(join(out[loc], 'index.html'), 'utf8');
    const form = home.slice(home.indexOf('id="demo"'));
    for (const n of ['name', 'company', 'website', 'email', 'privacy']) assert.match(form, new RegExp(`id="f-${n}"[^>]*required`), `${n} required`);
    for (const n of ['vat', 'role', 'source']) assert.doesNotMatch(form, new RegExp(`id="f-${n}"[^>]*required`), `${n} optional`);
    for (const n of ['name', 'company', 'website', 'email', 'vat', 'privacy']) assert.ok(form.includes(`id="f-${n}-error"`), `${n} error slot`);
    assert.ok(form.includes(loc === 'it' ? '* campo obbligatorio' : '* required field'));
  });

  test(`${loc}: /metodologia (or /methodology) redirects to the methodology page`, () => {
    const r = readFileSync(join(out[loc], '_redirects'), 'utf8');
    assert.ok(r.includes(loc === 'it' ? '/metodologia /come-misuriamo 301' : '/methodology /how-we-measure 301'));
  });

  test(`${loc}: the only dark band is the footer`, () => {
    const home = readFileSync(join(out[loc], 'index.html'), 'utf8');
    assert.doesNotMatch(home.slice(0, home.indexOf('<footer')), /class="[^"]*\b(bg-charcoal|bg-black)\b/);
  });
}

for (const loc of ['it', 'en']) {
  test(`${loc}: the hero shows the large score (orange arc to 23, +5 line) and no small dashboard`, () => {
    const home = readFileSync(join(out[loc], 'index.html'), 'utf8');
    const hero = home.slice(home.indexOf('<main'), home.indexOf('</section>', home.indexOf('<main')));
    assert.match(hero, /<figure[^>]*role="img"[^>]*aria-label="[^"]*23[^"]*"/);
    assert.match(hero, /stroke="var\(--color-orange\)"/);
    assert.match(hero, loc === 'it' ? /\+5 punti dall'ultima misurazione|\+5 punti dall&#39;ultima misurazione/ : /\+5 points since last measurement/);
    assert.doesNotMatch(hero, /<figcaption|Sintesi|Summary/, 'no small dashboard');
  });

  test(`${loc}: a visible heading sits above the four sectors`, () => {
    const home = readFileSync(join(out[loc], 'index.html'), 'utf8');
    assert.match(home, loc === 'it' ? /<h3 class="h3 mt-12">Settori in cui SCOVO può aiutare la tua visibilità<\/h3>/ : /<h3 class="h3 mt-12">Industry sectors where SCOVO can help your visibility<\/h3>/);
  });
}

// 3 Dec 2026: no horizontal scroll on phones. Visually hidden tables must sit in a hidden wrapper, because
// sr-only on a <table> does not shrink it (that pushed the homepage to 497 px wide from 27 Nov to 3 Dec).
for (const loc of ['it', 'en']) {
  test(`${loc}: every visually hidden table sits inside a visually hidden wrapper`, () => {
    for (const f of walk(out[loc]).filter((f) => f.endsWith('.html'))) {
      assert.doesNotMatch(readFileSync(f, 'utf8'), /<table[^>]*class="[^"]*\bsr-only\b/, f);
    }
  });
}
