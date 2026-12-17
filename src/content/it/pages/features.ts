import type { PageBase } from '../../types';
import plans from '../plans';

const page = {
  key: 'features',
  slug: 'funzionalita',
  view: 'Features',
  published: false, // hidden again 3 Dec 2026 until it is ready; reachable by address, noindex
  navLabel: 'Funzionalità',
  meta: { title: 'Funzionalità | SCOVO', description: 'Cosa include ogni piano SCOVO, voce per voce: motori AI, misurazione, dashboard, azioni, report e assistenza.' },
  h1: 'Funzionalità',
  lead: "SCOVO misura la tua visibilità sull'AI e ti consiglia le azioni per migliorarla.",
  tableCaption: 'Confronto delle funzionalità per piano',
  choosePlan: 'Scegli il piano da vedere',
  // Only the plan names and the feature rows: no prices on this page (TBC guard).
  columns: plans.plans.map((p) => ({ key: p.key, name: p.name })),
  groups: plans.featureGroups.map((g) => ({ ...g, rows: g.rows.filter((r) => r.published !== false) })),
} satisfies PageBase;

export default page;
