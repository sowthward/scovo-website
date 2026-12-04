// 27 Nov 2026 (b): team, address, score gauge and share-of-voice donut, funnel, four steps, FAQ.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { walk, visibleText, isHiddenPage } from '../integrations/dist-checks.mjs';

const L = {
  it: { domain: 'https://loscovo.it', location: 'Milano, Italia', about: 'chi-siamo', contact: 'contatti', measure: 'come-misuriamo', stages: ['Scoperta', 'Considerazione', 'Valutazione', 'Decisione'], score: 'Punteggio di visibilità SCOVO', share: 'Quota di voce', pricing: 'prezzi', trialQ: "C'è una prova gratuita?", shown: 'nicoletta-fava', hidden: 'david-wadsworth', role: "Account Manager per l'Italia" },
  en: { domain: 'https://scovo.io', location: 'Milan, Italy', about: 'about', contact: 'contact', measure: 'how-we-measure', stages: ['Awareness', 'Consideration', 'Evaluation', 'Decision'], score: 'SCOVO Visibility Score', share: 'Share of voice', pricing: 'pricing', trialQ: 'Is there a free trial', shown: 'david-wadsworth', hidden: 'nicoletta-fava', role: 'Founder' },
};
const LINKEDIN = { 'david-wadsworth': 'david-wadsworth-8102801a', 'nicoletta-fava': 'nicoletta-maria-fava' };
const EMAIL = { 'david-wadsworth': 'david@scovo.io', 'nicoletta-fava': 'nicoletta@loscovo.it' };
const out = {};
before(() => {
  for (const loc of Object.keys(L)) {
    out[loc] = mkdtempSync(join(tmpdir(), `scovo-b-${loc}-`));
    const res = spawnSync('npx', ['astro', 'build', '--outDir', out[loc]], { env: { ...process.env, SITE_LOCALE: loc, ASTRO_TELEMETRY_DISABLED: '1', CF_PAGES_BRANCH: '', SCOVO_PRODUCTION: '' }, encoding: 'utf8' });
    assert.equal(res.status, 0, res.stdout + res.stderr);
  }
});
after(() => Object.values(out).forEach((d) => rmSync(d, { recursive: true, force: true })));

const read = (loc, f) => readFileSync(join(out[loc], f), 'utf8').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const ld = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const section = (html, id) => { const i = html.indexOf(`id="${id}"`); assert.ok(i > 0, `section #${id}`); return html.slice(i, html.indexOf('</section>', i)); };

for (const [loc, w] of Object.entries(L)) {
  test(`${loc}: JSON-LD has the person shown on this site, David as founder, and the city but not the street`, () => {
    const g = ld(read(loc, 'index.html'));
    const org = g.find((n) => n['@type'] === 'Organization');
    if (loc === 'en') assert.equal(org.founder['@id'], `${w.domain}/#david-wadsworth`);
    else assert.deepEqual(org.founder, { '@type': 'Person', name: 'David Wadsworth', sameAs: ['https://www.linkedin.com/in/david-wadsworth-8102801a'] });
    assert.deepEqual(org.address, { '@type': 'PostalAddress', addressLocality: 'Milano', addressCountry: 'IT' });
    const people = g.filter((n) => n['@type'] === 'Person');
    assert.deepEqual(people.map((p) => p['@id']), [`${w.domain}/#${w.shown}`]);
    assert.equal(people[0].email, EMAIL[w.shown]);
    assert.equal(people[0].image, `${w.domain}/team/${w.shown}.jpg`);
    assert.equal(people[0].jobTitle, w.role);
    assert.deepEqual(people[0].worksFor, { '@id': org['@id'] });
  });

  test(`${loc}: "${w.location}" shows in the footer and on the contact page; the street does not show anywhere`, () => {
    const home = read(loc, 'index.html');
    assert.ok(home.slice(home.indexOf('<footer')).includes(w.location));
    assert.ok(visibleText(read(loc, `${w.contact}.html`)).includes(w.location));
    for (const f of walk(out[loc]).filter((f) => f.endsWith('.html'))) assert.doesNotMatch(readFileSync(f, 'utf8'), /San Michele del Carso|20144/, f);
  });

  test(`${loc}: Chi siamo, Contatti and the homepage show only ${w.shown}`, () => {
    for (const page of [w.about, w.contact]) {
      const html = read(loc, `${page}.html`);
      assert.match(html, new RegExp(`<picture[^>]*><source srcset="/team/${w.shown}.webp" type="image/webp"[^>]*><img src="/team/${w.shown}.jpg" alt="[^"]+" width="96" height="96" loading="lazy"`), `${page}: photo`);
      assert.ok(html.includes(`mailto:${EMAIL[w.shown]}`), `${page}: email`);
      assert.match(html, new RegExp(`href="https://www.linkedin.com/in/${LINKEDIN[w.shown]}/?" target="_blank" rel="noopener" aria-label="[^"]+"`), `${page}: LinkedIn`);
      assert.ok(!html.includes(`/team/${w.hidden}`) && !html.includes(EMAIL[w.hidden]), `${page}: the other person is not shown`);
    }
    const home = read(loc, 'index.html');
    assert.match(home, new RegExp(`<img src="/team/${w.shown}.jpg"[^>]*width="56" height="56" loading="lazy"`), 'homepage strip');
    assert.ok(!home.includes(`/team/${w.hidden}`), 'homepage: the other person is not shown');
  });

  test(`${loc}: the gauge and the donut appear in the product card, #esempio and Metodologia`, () => {
    const home = read(loc, 'index.html');
    const hero = home.slice(home.indexOf('<main'), home.indexOf('</section>', home.indexOf('<main')));
    // The hero has its own large score since 3 Dec 2026 (tests/dec-02.test.mjs).
    void hero;
    const views = [['cosa-fa', section(home, 'cosa-fa')], ['esempio', section(home, 'esempio')], ['measure', section(read(loc, `${w.measure}.html`), 'punteggio')]];
    for (const [name, html] of views) {
      assert.ok(html.includes(`<caption>${w.score}</caption>`), `${name}: gauge table`);
      assert.ok(html.includes(`<caption>${w.share}</caption>`), `${name}: donut table`);
    }
    const ex = section(home, 'esempio');
    for (const t of ['>0<', '>25<', '>50<', '>75<', '>100<']) assert.ok(ex.includes(t), `tick ${t}`);
  });

  test(`${loc}: the funnel has four sector tabs, each an ordered list of the four stages with two donuts and an action`, () => {
    const f = section(read(loc, 'index.html'), 'funnel');
    assert.equal((f.match(/role="tab"/g) ?? []).length, 4, 'four sector tabs');
    const panels = f.split('role="tabpanel"').slice(1);
    assert.equal(panels.length, 4);
    for (const p of panels) {
      const names = [...p.matchAll(/<div class="funnel-band[^"]*"[^>]*><h4[^>]*>([^<]+)<\/h4>/g)].map((m) => m[1]);
      assert.deepEqual(names, w.stages);
      assert.equal((p.match(/<figure/g) ?? []).length, 8, 'two donuts per stage');
      assert.equal((p.match(/<span class="sr-only">/g) ?? []).length >= 8, true, 'text alternatives');
    }
  });

  test(`${loc}: the four steps sit on sand with no gauge, no tags, no percentage or gain`, () => {
    const home = read(loc, 'index.html');
    const i = home.indexOf('id="percorso"');
    const open = home.lastIndexOf('<section', i);
    const p = home.slice(open, home.indexOf('</section>', i));
    assert.match(p.slice(0, 200), /bg-sand/);
    assert.doesNotMatch(p, /<svg viewBox="0 0 120 120"|stroke-dasharray|data-seg/);
    const text = visibleText(`<body>${p}</body>`);
    assert.doesNotMatch(text, /%|\+\s?\d|Fallo tu|Possiamo farlo|Do it yourself|We can do it/);
  });

  test(`${loc}: the homepage FAQ has 9 questions with matching FAQPage JSON-LD, and no trial`, () => {
    const home = read(loc, 'index.html');
    const f = section(home, 'faq');
    const qs = [...f.matchAll(/<details[^>]*>\s*<summary[^>]*>\s*<h3[^>]*>([^<]+)<\/h3>/g)].map((m) => m[1]);
    assert.equal(qs.length, 9);
    const faqLd = ld(home).find((n) => n['@type'] === 'FAQPage');
    assert.deepEqual(faqLd.mainEntity.map((q) => q.name), qs);
    assert.ok(!home.includes(w.trialQ), 'trial question not on the homepage');
    const pricing = read(loc, `${w.pricing}.html`);
    assert.ok(isHiddenPage(pricing) && pricing.includes(w.trialQ), 'trial question on the hidden pricing page');
  });
}

test('en: no "Discovery" stage left on the English site', () => {
  for (const f of walk(out.en).filter((f) => f.endsWith('.html') || f.endsWith('.txt'))) assert.doesNotMatch(readFileSync(f, 'utf8'), /Discovery/, f);
});
