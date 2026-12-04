import type { PageBase } from '../../types';
import site from '../site';

// Homepage, 2 Dec 2026. English written from the outcome, not translated. Every section ends with a value line:
// a statement of purpose, never a promised result.
const page = {
  key: 'home',
  slug: '',
  view: 'Home',
  published: true,
  navLabel: 'Home',
  meta: {
    title: `SCOVO · ${site.descriptorLong}`,
    // Starts with the descriptor. Under 160 characters (tests/no-trial.test.mjs).
    // og:description is the tagline followed by this text (Layout.astro).
    ogLead: site.tagline,
    description: `${site.descriptorLong}: see how AI assistants see your company, which competitors they recommend, and what to do about it.`,
  },

  hero: {
    // The highlighted words are underlined in orange: orange text on Scientific Blue fails contrast (see the pull request).
    h1: ['When your prospects look for a supplier, does AI recommend ', 'you or your competitors', '?'],
    sub: 'Find out how ChatGPT, Gemini, Perplexity and Claude see your company, which competitors they recommend, and what to do so new customers in your niche can find you.',
    cta: 'See your AI visibility',
    exampleLink: 'See an example report',
    // Large visibility score in the hero (3 Dec 2026), replacing the small dashboard. Numbers come from sample.ts.
    score: {
      label: 'SCOVO Visibility Score',
      band: 'Limited visibility',
      delta: '+5 points since last measurement',
      // 'white' (default): orange ▲, white bold text. 'orange': the whole line orange at 28 px bold (fails contrast on blue).
      deltaStyle: 'white',
      example: 'Illustrative example',
      ariaLabel: 'Illustrative example. SCOVO Visibility Score: 23 out of 100, limited visibility, up 5 points since the last measurement.',
    },
  },

  benefits: {
    title: 'Why it matters for your business',
    items: [
      { icon: 'people', title: 'New customers', text: 'Get found by buyers who ask AI for a supplier like you: more qualified leads in your niche.' },
      { icon: 'compare', title: 'Your competitors', text: 'See which competitors AI recommends instead of you, and why.' },
      { icon: 'globe', title: 'Growth abroad', text: 'Measure your visibility in the languages and markets you sell to.' },
      { icon: 'tag', title: 'Focused marketing', text: 'Know where to put your time and budget: website, LinkedIn, sector directories or content.' },
    ],
  },

  search: {
    title: 'The new way B2B buyers find suppliers',
    text: 'Buyers now ask an AI for a supplier the way they used to ask a colleague. The AI answers with a few names, taken from your website but also from directories and sector portals, trade press, reviews, forums and LinkedIn. SCOVO shows whether your company is one of those names, which sources that depends on, and what to do if it is not.',
    value: 'If AI does not name you, the buyer does not find you.',
  },

  product: {
    title: 'SCOVO measures and recommends actions',
    intro: 'SCOVO identifies the biggest gaps and recommends the actions most likely to improve your visibility.',
    points: [
      { icon: 'dashboard', text: 'Executive-level insights to drive your AI search strategy' },
      { icon: 'compare', text: 'Tracking for your AI optimization efforts' },
      { icon: 'spark', text: 'Identify content gaps and take action' },
    ],
    cards: [
      {
        mock: 'score',
        title: 'How AI sees you',
        text: 'The SCOVO Visibility Score runs from 0 to 100. Next to the number you get the reasons: how often you appear, in what position, in what tone and from which sources.',
        link: 'How the score is built',
        to: { page: 'measure' },
      },
      {
        mock: 'actions',
        title: 'What to do now',
        text: 'A short list of actions, most important first. Each one shows its channel and an estimate of impact and effort.',
        link: 'See the four steps',
        to: { anchor: '#percorso' },
      },
    ],
    value: 'You know what to work on so new customers can find you.',
  },

  example: {
    id: 'esempio',
    title: 'How AI sees you',
    note: 'Points, not percentages: the score runs from 0 to 100. Under 5 points of difference we write “stable”.',
    value: 'One clear number to see whether you are among the suppliers AI puts forward.',
  },

  percorso: {
    id: 'percorso',
    title: 'Four steps to being recommended by AI',
    doLabel: 'What you can do',
    helpsLabel: 'Helps with',
    toolLabel: 'Free tool',
    steps: [
      {
        title: 'Get read',
        actions: ['Check that your website does not block AI search bots.', 'Check that your main pages open without errors.'],
        helps: ['The basis: without access, AI can neither name you nor cite you', '', ''],
        tools: [{ label: 'robots.txt and AI bot check', page: 'tool-robots' }],
      },
      {
        title: 'Get understood',
        actions: ['Say in your title, meta description and H1 what you do, for whom and where.', 'Create a page for each main product or service.'],
        helps: ['', 'Mentions', ': AI links your name to the words your customers use'],
        tools: [{ label: 'Meta tag check', page: 'tool-meta' }, { label: 'Ready for Bing?', page: 'tool-bing' }],
      },
      {
        title: 'Get cited',
        actions: ['Publish an article for each key benefit, with the answer at the top and concrete data.', 'Get listed in sector directories.'],
        helps: ['', 'Citations', ': your pages become the source AI relies on'],
        tools: [],
      },
      {
        title: 'Get chosen',
        actions: ['Publish buying guides, comparisons, real cases and FAQs.', 'Collect customer reviews.'],
        helps: ['', 'Recommendation', ': a better position and tone at the decision stage'],
        tools: [],
      },
    ],
    note: 'Mentions, citations and recommendation together make up your AI visibility. The SCOVO Visibility Score measures how much it has changed, one measurement after another.',
    value: 'Each step works towards bringing you qualified leads in your niche.',
  },

  features: {
    title: 'What does SCOVO measure, and what do you receive?',
    lead: "Each measurement reads the answers four AI platforms give to your customers' questions. You receive the result and the evidence.",
    featuresLink: 'Compare all features',
    tabs: [
      {
        label: 'What we measure',
        items: [
          { icon: 'engines', title: '4 AI platforms', text: 'ChatGPT, Gemini, Perplexity and Claude.' },
          { icon: 'question', title: "Your customers' questions", text: 'The questions a buyer would put to an AI to find a supplier like you.' },
          { icon: 'tag', title: 'Your keywords', text: 'The terms you want to be found for. Each has its own score.' },
          { icon: 'steps', title: '4 buying stages', text: 'Awareness, Consideration, Evaluation and Decision.' },
          { icon: 'people', title: 'Who is named instead of you', text: 'The competitors AI names when it does not name you.' },
          { icon: 'link', title: 'Where the AI gets its information', text: 'Your website, directories and sector portals, trade press, reviews, forums and LinkedIn.' },
          { icon: 'post', title: 'How much LinkedIn counts', text: 'Who gets cited from LinkedIn and what is worth writing.' },
          { icon: 'bot', title: 'Whether AI bots can read your website', text: 'We check that your website does not block them.' },
        ],
      },
      {
        label: 'What you receive',
        items: [
          { icon: 'mail', title: 'The executive summary', text: 'The results and the first actions to take, in a few lines.' },
          { icon: 'file', title: 'The one-page PDF', text: 'To print, or to pass to the people you work with.' },
          { icon: 'dashboard', title: 'The dashboard with the evidence', text: 'Behind every number you find the answers we read.' },
          { icon: 'compare', title: 'Before and after, from one measurement to the next', text: 'See what changed from one measurement to the next.' },
          { icon: 'hash', title: 'Content suggestions and hashtags', text: 'Ideas for your content and one hashtag per keyword.' },
        ],
      },
    ],
    value: 'Everything you need to decide where to put time and budget.',
  },

  funnel: {
    id: 'funnel',
    title: 'Where buyers find you, stage by stage',
    intro: 'A B2B buyer asks different questions at each stage. SCOVO measures your visibility and your share of voice at each stage, and tells you what to do.',
    tabsLabel: 'Choose a sector',
    questionLabel: 'The buyer wonders:',
    promptLabel: 'And asks AI:',
    note: 'Illustrative example. The values are the same for every sector.',
    value: 'Every stage where AI does not name you is a lead that goes to a competitor.',
  },

  languages: {
    id: 'estero',
    title: 'Is your company visible abroad too?',
    barsTitle: 'Visibility by language',
    bars: [
      { label: 'Italiano', value: 24 },
      { label: 'English', value: 9 },
      { label: 'Français', value: 5 },
      { label: 'Deutsch', value: 3 },
      { label: 'Español', value: 2 },
    ],
    promptHeader: 'Question',
    blocks: [
      {
        title: 'From Italy to the world',
        rows: [
          ['The Italian buyer asks', 'fornitore stampaggio plastica automotive Piemonte'],
          ['Translated word for word', 'plastic moulding automotive supplier Piedmont'],
          ['How an English or German buyer really asks', 'IATF certified injection moulding suppliers in northern Italy'],
        ],
      },
      {
        title: 'From the world to Italy',
        rows: [
          ['An English-speaking buyer asks', 'precision CNC machining subcontractor Italy small batches'],
          ['Translated word for word', 'subfornitore lavorazioni CNC di precisione Italia piccoli lotti'],
          ['How an Italian buyer really asks', 'officina CNC conto terzi piccole serie Brescia'],
        ],
      },
    ],
    text: 'Buyers in another country do not use your words translated. SCOVO writes the questions directly in each language, the way a buyer in that market would ask them, and measures your visibility language by language. You choose the languages: one on the Starter plan, five on Professional and Enterprise (Italian, English, French, Spanish, German).',
    value: 'Every market where AI cannot find you is a customer who never hears of you.',
  },

  teamStrip: { title: 'Who is behind SCOVO?', link: 'About' },

  whoFor: {
    id: 'who-its-for',
    title: 'Who is SCOVO for?',
    intro: 'For the owner of a small or medium-sized company that sells to other companies and wants new customers to find it.',
    fitTitle: "It's for you if",
    fit: [
      { icon: 'compare', text: 'You sell to other companies.' },
      { icon: 'pin', text: 'Your customers choose suppliers on capability, certifications and location.' },
      { icon: 'user', text: 'You are the owner, or one person in the company looks after marketing and sales.' },
      { icon: 'steps', text: 'You want more qualified leads in your niche, not just a number.' },
    ],
    sectorsTitle: 'Industry sectors where SCOVO can help your visibility',
    questionLabel: 'A buyer asks:',
    link: 'Go to the sector',
    // TODO: English example questions were written for this site. Check with test customers.
    cards: [
      { page: 'sector-cnc', icon: 'factory', title: 'Industry and precision engineering', covers: 'Industrial companies, subcontract machining, supply chain', question: 'CNC subcontract machining supplier for small batches' },
      { page: 'sector-automotive', icon: 'car', title: 'Automotive, spare parts and aftermarket', covers: 'Components, spare parts, aftermarket', question: 'automotive components supplier with IATF 16949' },
      { page: 'sector-b2b', icon: 'box', title: 'B2B distribution and trade', covers: 'Distributors, wholesalers, technical resellers', question: 'electrical wholesaler for installers near me' },
      { page: 'sector-services', icon: 'code', title: 'B2B technical and professional services', covers: 'Maintenance, engineering, consulting, certification', question: 'industrial plant maintenance company in my area' },
    ],
    note: 'These are examples. SCOVO works for every company that sells to other companies.',
    value: 'If you sell to other companies, your next customers are already asking AI.',
  },

  compare: {
    title: 'What changes with SCOVO?',
    lead: 'You stop guessing. You know what AI says about you and where the work is worth doing.',
    without: {
      title: 'Without SCOVO',
      items: [
        'You do not know whether AI names you.',
        'You do not know who it names instead.',
        'You guess what to publish.',
        'Website and LinkedIn work is done blind.',
        'You cannot tell whether anything changed.',
      ],
    },
    with: {
      title: 'With SCOVO',
      items: [
        'You know whether AI names you, platform by platform.',
        'You see the competitors it names instead of you.',
        'You know what to publish, in order of priority.',
        'You know which website pages and LinkedIn posts to work on.',
        'Measurement after measurement, you see what changed.',
      ],
    },
    value: 'Fewer guesses, more time for the customers who matter.',
  },

  llms: [
    'SCOVO measures and recommends actions: it measures how your company appears in answers from ChatGPT, Gemini, Perplexity and Claude, and recommends the actions to improve it.',
    'Each question is put to every platform three times. How many questions and how many measurements depends on the plan.',
    'The SCOVO Visibility Score runs from 0 to 100: Presence 45, Position 20, Tone 15, Sources 20.',
    'Every recommended action shows a channel (website, external sources, LinkedIn and social, content, reputation) and an indicative estimate of impact and effort.',
    'SCOVO also measures visibility in other languages: one on the Starter plan, five on Professional and Enterprise.',
    'SCOVO is built in Milan. The founder is David Wadsworth.',
  ],

  numbers: {
    title: 'The method in four numbers',
    items: [
      { value: 4, label: 'AI platforms', text: 'ChatGPT, Gemini, Perplexity and Claude.' },
      { value: 4, label: 'buying stages', text: 'Awareness, Consideration, Evaluation and Decision.' },
      { value: 3, label: 'repeats per question', text: 'Each question is put to every platform three times.' },
      { value: 5, label: 'action channels', text: 'Website, external sources, LinkedIn and social, content, reputation.' },
    ],
  },
} satisfies PageBase;

export default page;
