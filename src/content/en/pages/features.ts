import type { PageBase } from '../../types';
import plans from '../plans';

const page = {
  key: 'features',
  slug: 'features',
  view: 'Features',
  published: false, // hidden again 3 Dec 2026 until it is ready; reachable by address, noindex
  navLabel: 'Features',
  meta: { title: 'Features | SCOVO', description: 'What each SCOVO plan includes, line by line: AI engines, measurement, dashboard, actions, report and support.' },
  h1: 'Features',
  lead: "SCOVO measures your AI visibility and recommends actions to improve it.",
  tableCaption: 'Feature comparison by plan',
  choosePlan: 'Choose the plan to view',
  // Only the plan names and the feature rows: no prices on this page (TBC guard).
  columns: plans.plans.map((p) => ({ key: p.key, name: p.name })),
  groups: plans.featureGroups.map((g) => ({ ...g, rows: g.rows.filter((r) => r.published !== false) })),
} satisfies PageBase;

export default page;
