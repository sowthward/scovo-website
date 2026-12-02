import type { PageBase } from '../../types';

// Glossary, from David's draft v2 (2 Dec 2026) with the changes in the change prompt:
// "Voice share" -> "Share of voice", "Blind spot" -> "Visibility opportunity", added "SCOVO Visibility Score" and
// "Executive summary", the four suggested additions included, Source lists only the source types the product classifies.
// The long text and "Why it matters" of the two added terms were written from the Methodology page.
const page = {
  key: 'glossary',
  slug: 'glossary',
  view: 'Glossary',
  published: true,
  navLabel: 'Glossary',
  meta: {
    title: 'Glossary | SCOVO',
    description: 'AI visibility terms explained plainly: SCOVO Visibility Score, share of voice, mention, citation, source, GEO and more.',
  },
  h1: 'Glossary',
  lead: 'The words you will find in SCOVO reports and in conversations about AI visibility, in plain language.',
  note: 'Mention or citation, in one line: a mention is the AI saying your name; a citation is the AI showing your page as its evidence.',
  more: 'Read more',
  why: 'Why it matters',
  terms: [
    {
      term: 'AEO (Answer Engine Optimization)',
      short: 'Shaping your content so AI and search tools can use it as a direct answer.',
      long: 'Answer Engine Optimization means writing and organising your information so a tool can lift it straight into an answer, for example clear questions and answers, facts and figures. It is closely related to GEO.',
      why: 'When your content is easy to quote, the AI is more likely to use it, and to cite you as the source.',
    },
    {
      term: 'AI assistant (LLM, Large Language Model)',
      short: 'A tool like ChatGPT, Gemini or Perplexity that answers questions in plain language.',
      long: 'AI assistants are built on Large Language Models: software trained on huge amounts of text so it can understand questions and write answers. SCOVO checks how several of these assistants talk about your company.',
      why: 'Each assistant can give a different answer, and your buyers do not all use the same one. You need to know how you appear across all of them.',
    },
    {
      term: 'Buyer journey stage',
      short: 'Where a buyer is in their decision: Awareness, Consideration, Evaluation or Decision.',
      long: 'Buyers ask different questions as they get closer to choosing: what solutions exist (Awareness), which options suit them (Consideration), how suppliers compare (Evaluation) and who to contact (Decision). SCOVO groups its questions by stage.',
      why: 'Being named early is good, but being named at the Decision stage wins the order. Seeing where the AI drops you tells you which content to create next.',
    },
    {
      term: 'Citation',
      short: 'When an AI points to your website or page as a source for its answer.',
      long: 'A citation happens when the AI shows a link to your website, or one of your pages, as the place it got its information from. You can be mentioned without being cited, and cited without being mentioned in the text. The strongest result is both: your name in the answer and your page as the proof.',
      why: 'A citation tells the buyer, and the AI, that your information is trusted. It is also a direct route from the answer to your website, so it can bring you real visits and enquiries.',
    },
    {
      term: 'Executive summary',
      short: 'A summary of the results and the first actions to take, written for the person who runs the company.',
      long: 'The executive summary opens the report: your SCOVO Visibility Score, what has changed since the previous measurement, and the first actions to take, each with its channel and an indicative estimate of impact and effort.',
      why: 'You do not need to read the whole dashboard to decide what to do next. The summary gives you the essentials, and the dashboard holds the evidence when you want it.',
    },
    {
      term: 'GEO (Generative Engine Optimization)',
      short: 'The work of getting your company named and cited by the AIs that answer questions.',
      long: "Generative Engine Optimization is the AI version of search engine optimization. Instead of trying to reach the top of Google's list of links, the aim is to be named inside the answer an AI writes. SCOVO measures where you are starting from and tells you what to do next.",
      why: 'More buyers now ask an AI before they search Google or call a supplier. Companies that start early can win a place in those answers before competitors do.',
    },
    {
      term: 'Hashtag',
      short: 'Your keyword written with a # in front, ready for your posts.',
      long: 'A hashtag is a keyword with the # symbol in front of it, for example #CNCmachining. On LinkedIn and other social networks, hashtags group posts by topic so people can find them. SCOVO turns each of your keywords into a hashtag, so your posts keep repeating the topics you want to be known for.',
      why: 'Using the same hashtags again and again tells people, and the AI tools that read social media, what your company is about. It is a low-cost way to build a consistent reputation on your topics.',
    },
    {
      term: 'Keyword',
      short: 'A term you want your business to be found for.',
      long: 'Keywords are the words and phrases that describe what you sell and who you sell to, such as "CNC machining" or "industrial packaging". SCOVO uses your keywords to build realistic buyer questions and to check whether the AI links those terms to your company.',
      why: 'If the AI does not connect your company with the words buyers use, you will not come up, however good your products are. Clear keywords keep your marketing focused on the work you actually want to win.',
    },
    {
      term: 'Mention',
      short: 'When an AI names your company in an answer.',
      long: 'A mention happens when your company\'s name appears in the text of an AI\'s reply, for example "Suppliers to consider include your company and two others". The AI may or may not link to your website. SCOVO counts your mentions for every question it asks.',
      why: 'A mention puts your name in front of a buyer at the moment they are building a shortlist. If you are not named, you are not considered.',
    },
    {
      term: 'Prompt',
      short: 'The question a person types into an AI.',
      long: 'When someone uses ChatGPT, Gemini or a similar AI assistant, they type a question or request, for example "Who are the best packaging suppliers near me?". That question is the prompt. SCOVO asks the AI the same kinds of questions your buyers ask, so you can see the answers they get.',
      why: 'Your buyers are already asking these questions before they ever contact you. If you know the questions, you can make sure the answers lead to you.',
    },
    {
      term: 'SCOVO Visibility Score',
      short: 'A number from 0 to 100 that sums up how much and how AI talks about your company.',
      long: 'The score adds up four parts: Presence, how often AI names you (up to 45 points), Position (20), Tone (15) and Sources, whether AI cites your own pages (20). It is worked out from the answers to your buyers\' questions, each asked three times on every platform.',
      why: 'One number shows you where you stand and whether it moves from one measurement to the next. Under 5 points of difference, we call it stable.',
    },
    {
      term: 'SEO (Search Engine Optimization)',
      short: 'The work of helping your website appear higher in Google and other search engines.',
      long: 'Search Engine Optimization covers the changes that help search engines find, understand and rank your website.',
      why: 'It still brings visitors, and a clear, well-organised website is also one of the main sources AI assistants read. Good SEO supports good AI visibility.',
    },
    {
      term: 'Share of voice',
      short: 'Your share of the mentions, out of all the companies the AI names.',
      long: 'Add up every time the AI names a company across your questions. Your share of voice is the part of that total that is you. For example, if companies are named 20 times and 5 of those are your company, your share of voice is 25%.',
      why: 'It shows how visible you are compared with your competitors, not just whether you appear at all. Watching it rise or fall over time tells you if your efforts are working.',
    },
    {
      term: 'Source',
      short: 'The website or page the AI gets its information from.',
      long: 'AI assistants build their answers from information they find online: your website, directories and sector portals, trade press, reviews, forums and LinkedIn. These are the sources. When your own page is used as a source and shown to the reader, that is a citation.',
      why: 'Knowing which sources the AI relies on shows you where to spend your time: which directories to be listed in, which pages to update and where to publish. You stop guessing and focus on the places that shape the answer.',
    },
    {
      term: 'Visibility opportunity',
      short: 'A question the AI answers without ever mentioning you.',
      long: "A visibility opportunity (blind spot) is a buyer question that matters to your business, where the AI's answer names other companies, or none at all, but never yours.",
      why: 'Every visibility opportunity is a buyer you are not reaching, often one going straight to a competitor. They are usually the best place to start, because they show exactly what to fix.',
    },
  ],
} satisfies PageBase;

export default page;
