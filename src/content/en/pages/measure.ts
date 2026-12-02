import type { PageBase } from '../../types';

// Methodology (was "How we measure"). The URL stays /how-we-measure; /methodology redirects here.
const page = {
  key: 'measure',
  slug: 'how-we-measure',
  view: 'Measure',
  published: true,
  navLabel: 'Methodology',
  meta: {
    title: 'Methodology and KPIs | SCOVO',
    description:
      'How SCOVO measures AI visibility: platforms, questions, the SCOVO Visibility Score and its weights, and how reliable a measurement is.',
  },
  h1: 'Methodology and KPIs',
  lead: 'Every number you see in SCOVO comes from answers you can read. This page explains how we collect them and how we work out the score.',

  blocks: [
    {
      id: 'motori',
      q: 'Which AI platforms do we measure?',
      a: ['Four: ChatGPT, Gemini, Perplexity and Claude.', 'They are the main AI platforms used to look for suppliers.'],
    },
    {
      id: 'domande',
      q: 'How many questions do we ask, and when?',
      a: [
        'Each question is repeated three times on every platform.',
        'How many questions and how many measurements depends on the plan. The dates of each measurement are shown in the report.',
      ],
    },
    {
      id: 'punteggio',
      q: 'How is the SCOVO Visibility Score built?',
      a: ['The score runs from 0 to 100. It is the sum of four parts, each with a maximum.'],
      // TODO: the four one-line descriptions were written for this site. Confirm against the report format.
      score: {
        caption: 'The four parts of the SCOVO Visibility Score',
        cols: ['Part', 'What it looks at', 'Maximum points'],
        rows: [
          ['Presence', 'How often the AI names you', '45'],
          ['Position', 'Where in the answer you are named', '20'],
          ['Tone', 'The tone in which you are described', '15'],
          ['Sources', 'Which sources the information comes from', '20'],
        ],
        total: ['Total', '', '100'],
        exampleTitle: 'An example',
      },
    },
    {
      id: 'pesi',
      q: 'Why these weights?',
      a: [
        'Presence counts most (45 points) because being named is the condition for everything else.',
        "Sources (20) rewards AI using your pages as evidence: that is what brings visits and trust. Position (20) matters because the first names in a list are the ones a buyer contacts. Tone (15) tells a plain mention apart from a recommendation.",
      ],
    },
    {
      id: 'menzione',
      q: 'Mention or recommendation?',
      a: [
        'A mention is when AI names your company. A recommendation is when it puts you forward as a good fit for the buyer\'s question.',
        'The SCOVO Visibility Score takes both into account: Presence counts the mentions, while Position and Tone show how close you are to a recommendation.',
      ],
      link: { page: 'glossary', label: 'Read the definitions in the glossary' },
    },
    {
      id: 'stabile',
      q: 'When do we say something has changed?',
      a: ['Only when the score moves by 5 points or more.', 'Under 5 points we write "stable", not "better" or "worse".'],
    },
    {
      id: 'affidabilita',
      q: 'How reliable is a measurement?',
      a: [
        'AI answers change. That is why each question is put to every platform three times: it is a starting point, not statistical proof.',
        'When a value changes after something you did, you see it; we cannot say for certain that your action caused it.',
      ],
    },
    {
      id: 'limiti',
      q: 'What does SCOVO not do?',
      a: ['In this phase SCOVO does not change your website.', 'It tells you what to do, on which channel and with how much estimated effort. The decision stays with you.'],
    },
    {
      id: 'fonti-dati',
      q: 'Where do the answers come from?',
      // TODO: wording to be confirmed (open item 6, build plan decision 2).
      todo: true,
      a: ['The scores come from the official APIs.', 'A small sample of answers from the ChatGPT app is collected through Apify for comparison.'],
    },
  ],

  keywordsTitle: 'What does a keyword look like in the dashboard?',
  keywordsLead: 'Each keyword has its hashtag and its own score, from 0 to 100.',

  glossaryLink: {
    title: 'Glossary',
    lead: 'The words you will find in the reports, explained one by one.',
    link: 'Go to the glossary',
  },
} satisfies PageBase;

export default page;
