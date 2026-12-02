import type { PageBase } from '../../types';

const page = {
  key: 'about',
  slug: 'about',
  view: 'About',
  published: true,
  navLabel: 'About',
  meta: {
    title: 'About | SCOVO',
    description: 'Who is behind SCOVO: built in Milan by people who have worked in product marketing for the industrial sector, founded by David Wadsworth.',
  },
  h1: 'About',
  lead: 'SCOVO helps B2B SMEs understand how they appear in AI answers, and what to do so new customers can find them.',

  // The line and the two people come from ../team.ts.
  team: { title: 'Who is behind SCOVO?' },

  why: {
    title: 'Why does SCOVO exist?',
    text: [
      'Buyers now ask an AI for a supplier the way they used to ask a colleague. It is the new way B2B buyers find suppliers.',
      'Most owners do not know what the AI answers when a buyer asks that question. SCOVO measures it, explains it in plain words and recommends actions.',
    ],
  },

  principles: {
    title: 'How do we work?',
    lead: 'Three rules that hold for every report.',
    items: [
      { icon: 'dashboard', title: 'Numbers you can check', text: 'Behind every number are the answers we read. You find them in the dashboard.' },
      { icon: 'question', title: 'Plain words', text: 'Reports are written for the owner and for whoever looks after marketing and sales.' },
      { icon: 'compare', title: 'No promise of a result', text: 'We measure, we tell you what to do, and we show you the before and the after.' },
    ],
    link: 'Read how we measure',
  },
} satisfies PageBase;

export default page;
