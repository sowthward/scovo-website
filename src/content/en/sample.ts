import type { SampleContent } from '../types';

// Illustrative example behind every product view (2 Dec 2026): "Your company", never a named company.
// Do not change the figures: the drivers add up to 23, and the four funnel stages average to 23.
// English questions and prompts are written for each sector, with no Italian place names.
const sample: SampleContent = {
  disclaimer: 'Illustrative example',
  company: 'Your company',
  score: 23,
  previous: 18,
  change: '+5 points since last scan',
  max: 100,
  drivers: [
    { label: 'Presence', value: 11, max: 45 },
    { label: 'Position', value: 5, max: 20 },
    { label: 'Tone', value: 4, max: 15 },
    { label: 'Sources', value: 3, max: 20 },
  ],
  engines: [
    { label: 'ChatGPT', value: 31 },
    { label: 'Gemini', value: 24 },
    { label: 'Perplexity', value: 19 },
    { label: 'Claude', value: 18 },
  ],
  numbers: [
    { label: 'Visibility', value: '24%' },
    { label: 'Coverage', value: '4 questions covered, 1 unstable, 7 visibility opportunities' },
  ],
  keywords: [
    { keyword: 'stainless steel machining', hashtag: '#StainlessSteel', score: 0 },
    { keyword: 'mechanical prototyping', hashtag: '#MechanicalPrototyping', score: 0 },
    { keyword: '5-axis machining', hashtag: '#5AxisMachining', score: 0 },
    { keyword: 'CNC subcontract machining', hashtag: '#CNCMachining', score: 12 },
    { keyword: 'precision turning', hashtag: '#PrecisionTurning', score: 21 },
    { keyword: 'small-batch milling', hashtag: '#SmallBatchMilling', score: 33 },
    { keyword: 'machine shop near me', hashtag: '#MachineShop', score: 48 },
    { keyword: 'ISO 9001 certification', hashtag: '#ISO9001', score: 48 },
  ],
  actions: [
    {
      text: 'In 14 of the 36 answers analysed at the consideration stage, AI cited the same sector supplier directory. Your company is not in it. Contact the directory and ask to be listed, if you meet its requirements: it makes it more likely that AI finds you. Being listed does not guarantee a recommendation.',
      channel: 'external', impact: 'high', effort: 'low',
    },
    { text: 'The keyword "stainless steel machining" does not appear on your website: create a dedicated page, with the answer at the top.', channel: 'site', impact: 'high', effort: 'medium' },
    { text: 'Publish a guide on LinkedIn to choosing a supplier.', channel: 'social', impact: 'medium', effort: 'low' },
  ],
  rivals: ['Competitor A', 'Competitor B', 'Competitor C'],
  channels: { site: 'Website', external: 'External sources', social: 'LinkedIn and social', content: 'Content', reputation: 'Reputation' },
  levels: { high: 'high', medium: 'medium', low: 'low' },
  bands: [
    { label: 'Not visible', from: 0, to: 19 },
    { label: 'Limited', from: 20, to: 39 },
    { label: 'Medium', from: 40, to: 59 },
    { label: 'Strong', from: 60, to: 79 },
    { label: 'Recommended', from: 80, to: 100 },
  ],
  share: {
    title: 'Share of voice',
    centre: 'your share',
    caption: 'Of all the companies AI names in its answers, how often it names you.',
    change: '+2 points since last scan',
    items: [
      { label: 'Your company', value: 4, colour: 'orange' },
      { label: 'Competitor A', value: 18, colour: 'blue' },
      { label: 'Competitor B', value: 12, colour: 'purple' },
      { label: 'Competitor C', value: 9, colour: 'green' },
      { label: 'Others', value: 57, colour: 'grey' },
    ],
  },
  funnel: {
    stages: [
      { name: 'Awareness', score: 8, voice: 1, action: { text: 'Create a page for each main product or service, with the answer at the top.', channel: 'site', impact: 'high', effort: 'medium' } },
      { name: 'Consideration', score: 14, voice: 3, action: { text: 'Get listed in the sector directories AI cites most often.', channel: 'external', impact: 'high', effort: 'low' } },
      { name: 'Evaluation', score: 22, voice: 4, action: { text: 'Publish a guide on LinkedIn to choosing a supplier.', channel: 'social', impact: 'medium', effort: 'low' } },
      { name: 'Decision', score: 48, voice: 9, action: { text: 'Collect customer reviews and references on the sites AI cites.', channel: 'reputation', impact: 'medium', effort: 'medium' } },
    ],
    // TODO: English questions and prompts were written for this site. Check with test customers.
    sectors: [
      {
        id: 'industry', name: 'Industry and precision engineering',
        items: [
          { question: 'Can we outsource small-batch production of components?', prompt: 'subcontract machining companies for small batch production' },
          { question: 'Who machines stainless steel to tight tolerances?', prompt: 'CNC machining suppliers for stainless steel with tight tolerances' },
          { question: 'Which supplier is the most reliable and certified?', prompt: 'ISO 9001 certified CNC machine shops: comparison' },
          { question: 'Is this the right supplier for us?', prompt: 'Your company CNC machining reviews and references' },
        ],
      },
      {
        id: 'automotive', name: 'Automotive, spare parts and aftermarket',
        items: [
          { question: 'Who makes spare parts for commercial vehicles?', prompt: 'European manufacturers of aftermarket parts for commercial vehicles' },
          { question: 'Which suppliers are certified for automotive?', prompt: 'IATF 16949 certified automotive component suppliers' },
          { question: 'Who delivers fastest, and with what warranty?', prompt: 'compare auto parts suppliers on delivery times and warranty' },
          { question: 'Can we rely on them for repeat orders?', prompt: 'Your company aftermarket parts reviews and reliability' },
        ],
      },
      {
        id: 'distribution', name: 'B2B distribution and trade',
        items: [
          { question: 'Where can I find a distributor for my installers?', prompt: 'electrical wholesalers for installers in my region' },
          { question: 'Who has stock nearby and delivers the same day?', prompt: 'electrical wholesaler with same-day delivery near me' },
          { question: 'Who offers the best terms to trade customers?', prompt: 'electrical distributors trade terms for installers: comparison' },
          { question: 'Should we open an account with this distributor?', prompt: 'Your company distributor reviews from installers' },
        ],
      },
      {
        id: 'services', name: 'B2B technical and professional services',
        items: [
          { question: 'Who maintains industrial plants in our area?', prompt: 'industrial plant maintenance companies in my area' },
          { question: 'Who can come out in an emergency?', prompt: 'industrial plant maintenance 24-hour emergency call-out' },
          { question: 'Who has experience in our industry?', prompt: 'plant maintenance companies for the food industry' },
          { question: 'Should we sign the contract with them?', prompt: 'Your company plant maintenance customer reviews' },
        ],
      },
    ],
  },
  labels: {
    scoreName: 'SCOVO Visibility Score',
    outOf: 'out of',
    summary: 'Summary',
    drivers: 'What the score depends on',
    engines: 'By platform',
    firstAction: 'First action',
    actions: 'What to do',
    keywords: 'Keywords',
    keyword: 'Keyword',
    hashtag: 'Hashtag',
    score: 'Score',
    band: 'Band',
    value: 'Value',
    you: 'Your company',
    others: 'Others',
    stageScore: 'Visibility',
    previous: 'Previous measurement',
    channel: 'Channel',
    impact: 'Impact',
    effort: 'Effort',
    estimate: 'indicative estimate',
  },
};

export default sample;
