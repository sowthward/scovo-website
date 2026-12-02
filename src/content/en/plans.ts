import type { PlansContent } from '../types';
import { normalizePlans } from '../../lib/plans';

// ONE file for plan names, prices and limits. The pricing page and the features page both read it,
// so a value is typed once and can never differ between the two pages.
//
// SCOVO is sold in three stages at three price levels (decision of 27 Nov 2026). Names from the FAQ of 27 Nov:
// Starter, Professional, Enterprise. Prices and limits are TBC.
// To add, remove or rename a plan, edit the `plans` list. A cell you leave out is shown as "to be confirmed".
// A page that still contains a TBC cannot be published: the build fails.
// Keep this file in step with src/content/it/plans.ts.

const T = 'TBC';
const KEYS = ['starter', 'professional', 'enterprise'] as const;
/** The same value in every plan's column. */
const all = (v: boolean | string) => Object.fromEntries(KEYS.map((k) => [k, v]));

const plans: PlansContent = {
  currency: '€',
  perMonth: '/month',
  vat: '+ VAT',
  popularLabel: 'Most chosen',
  billing: { label: 'Billing', monthly: 'Monthly', annual: 'Annual' },
  planLabel: 'Plan',
  featureLabel: 'Feature',

  plans: [
    { key: 'starter', name: 'Starter', price: T, forWhom: T, button: T, popular: false, includes: [T] },
    { key: 'professional', name: 'Professional', price: T, forWhom: T, button: T, popular: false, includes: [T] },
    { key: 'enterprise', name: 'Enterprise', price: T, forWhom: T, button: T, popular: false, includes: [T] },
  ],

  // The trial is an entry offer, not a plan. It appears only on the pricing page.
  trialOffer: {
    id: 'trial',
    title: 'Try SCOVO for 14 days',
    items: ['2 measurements', '4 AI engines', '12 questions', '8 keywords', 'no credit card'],
    planLabel: 'Which plan the trial activates:',
    // From the pricing FAQ of 27 Nov: the trial runs on Starter.
    plan: 'Starter',
  },

  includesTable: {
    title: 'What each plan includes',
    lead: 'The quantities in each plan, side by side.',
    rows: [
      { label: 'AI platforms', cells: all('4') },
      { label: 'Questions monitored', cells: {} },
      { label: 'Keywords', cells: {} },
      { label: 'How often we measure', cells: {} },
      { label: 'Repeats per question', cells: {} },
      { label: 'Languages', cells: {} },
      { label: 'Comparison with the ChatGPT app', cells: {} },
    ],
  },

  // Features page, published 2 Dec 2026 without prices. Every published row is filled in (TBC guard).
  featureGroups: [
    {
      title: 'What it measures',
      description: 'Your visibility on the main AI platforms.',
      rows: [
        { label: 'AI platforms: ChatGPT, Gemini, Perplexity, Claude', cells: all(true) },
        { label: 'SCOVO Visibility Score', cells: all(true) },
        { label: 'Share of voice and competitors named by AI', cells: all(true) },
        { label: 'Visibility and share of voice by buying stage', cells: all(true) },
        { label: 'Sources cited by AI: your website, directories and sector portals, trade press, reviews, forums, LinkedIn', cells: all(true) },
      ],
    },
    {
      title: 'What you receive',
      description: 'Recommended actions and results over time.',
      rows: [
        { label: 'Content gaps and recommended actions, with channel, impact and effort', cells: all(true) },
        { label: 'Executive summary', cells: all(true) },
        { label: 'Tracking of results over time', cells: all(true) },
      ],
    },
    {
      title: 'Languages and trial',
      description: 'How many languages we measure in, and how to start.',
      rows: [
        { label: 'Languages', cells: { starter: '1', professional: '5', enterprise: '5' } },
        { label: '14-day free trial', cells: { starter: true, professional: false, enterprise: false } },
      ],
    },
  ],
};

export default normalizePlans(plans);
