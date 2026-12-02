import type { PlansContent } from '../types';
import { normalizePlans } from '../../lib/plans';

// ONE file for plan names, prices and limits. The pricing page and the features page both read it,
// so a value is typed once and can never differ between the two pages.
//
// SCOVO is sold in three stages at three price levels (decision of 27 Nov 2026). Names from the FAQ of 27 Nov:
// Starter, Professional, Enterprise. Prices and limits are TBC.
// To add, remove or rename a plan, edit the `plans` list. A cell you leave out is shown as "da confermare".
// A page that still contains a TBC cannot be published: the build fails.
// Keep this file in step with src/content/en/plans.ts.

const T = 'TBC';
const KEYS = ['starter', 'professional', 'enterprise'] as const;
/** The same value in every plan's column. */
const all = (v: boolean | string) => Object.fromEntries(KEYS.map((k) => [k, v]));

const plans: PlansContent = {
  currency: '€',
  perMonth: '/mese',
  vat: '+ IVA',
  popularLabel: 'Il più scelto',
  billing: { label: 'Fatturazione', monthly: 'Mensile', annual: 'Annuale' },
  planLabel: 'Piano',
  featureLabel: 'Funzionalità',

  plans: [
    { key: 'starter', name: 'Starter', price: T, forWhom: T, button: T, popular: false, includes: [T] },
    { key: 'professional', name: 'Professional', price: T, forWhom: T, button: T, popular: false, includes: [T] },
    { key: 'enterprise', name: 'Enterprise', price: T, forWhom: T, button: T, popular: false, includes: [T] },
  ],

  // The trial is an entry offer, not a plan. It appears only on the pricing page.
  trialOffer: {
    id: 'prova-14-giorni',
    title: 'Prova SCOVO per 14 giorni',
    items: ['2 misurazioni', '4 motori AI', '12 domande', '8 parole chiave', 'nessuna carta di credito'],
    planLabel: 'Su quale piano si attiva la prova:',
    // From the pricing FAQ of 27 Nov: the trial runs on Starter.
    plan: 'Starter',
  },

  includesTable: {
    title: 'Cosa include ogni piano',
    lead: "Le quantità di ogni piano, una accanto all'altra.",
    rows: [
      { label: 'Piattaforme AI', cells: all('4') },
      { label: 'Domande monitorate', cells: {} },
      { label: 'Parole chiave', cells: {} },
      { label: 'Frequenza delle misurazioni', cells: {} },
      { label: 'Ripetizioni per domanda', cells: {} },
      { label: 'Lingue', cells: {} },
      { label: "Confronto con l'app ChatGPT", cells: {} },
    ],
  },

  // Features page, published 2 Dec 2026 without prices. Every published row is filled in (TBC guard).
  featureGroups: [
    {
      title: 'Cosa misura',
      description: 'La tua visibilità sulle principali piattaforme AI.',
      rows: [
        { label: 'Piattaforme AI: ChatGPT, Gemini, Perplexity, Claude', cells: all(true) },
        { label: 'Punteggio di visibilità SCOVO', cells: all(true) },
        { label: "Quota di voce e concorrenti nominati dall'AI", cells: all(true) },
        { label: "Visibilità e quota di voce per fase d'acquisto", cells: all(true) },
        { label: "Fonti citate dall'AI: il tuo sito, elenchi e portali di settore, stampa di settore, recensioni, forum, LinkedIn", cells: all(true) },
      ],
    },
    {
      title: 'Cosa ricevi',
      description: 'Le azioni consigliate e i risultati nel tempo.',
      rows: [
        { label: 'Lacune nei contenuti e azioni consigliate, con canale, impatto e impegno', cells: all(true) },
        { label: 'Executive Summary', cells: all(true) },
        { label: 'Monitoraggio dei risultati nel tempo', cells: all(true) },
      ],
    },
    {
      title: 'Lingue e prova',
      description: 'In quante lingue misuriamo e come iniziare.',
      rows: [
        { label: 'Lingue', cells: { starter: '1', professional: '5', enterprise: '5' } },
        { label: 'Prova gratuita di 14 giorni', cells: { starter: true, professional: false, enterprise: false } },
      ],
    },
  ],
};

export default normalizePlans(plans);
