import type { PageBase } from '../../types';

// Metodologia (was "Come misuriamo"). The URL stays /come-misuriamo; /metodologia redirects here.
const page = {
  key: 'measure',
  slug: 'come-misuriamo',
  view: 'Measure',
  published: true,
  navLabel: 'Metodologia',
  meta: {
    title: 'Metodologia e KPI | SCOVO',
    description:
      "Come SCOVO misura la visibilità sull'AI: piattaforme, domande, Punteggio di visibilità SCOVO e i suoi pesi, affidabilità di una misurazione.",
  },
  h1: 'Metodologia e KPI',
  lead: 'Ogni numero che vedi in SCOVO nasce da risposte che puoi leggere. Qui trovi come le raccogliamo e come calcoliamo il punteggio.',

  // Each block is a question with its answer in the first lines. Also published as FAQPage data.
  blocks: [
    {
      id: 'motori',
      q: 'Quali piattaforme AI misuriamo?',
      a: ['Quattro: ChatGPT, Gemini, Perplexity e Claude.', 'Sono le principali piattaforme AI usate per cercare fornitori.'],
    },
    {
      id: 'domande',
      q: 'Quante domande facciamo, e quando?',
      a: [
        'Ogni domanda viene ripetuta tre volte su ogni piattaforma.',
        'Quante domande e quante misurazioni dipende dal piano. Le date di ogni misurazione sono scritte nel report.',
      ],
    },
    {
      id: 'punteggio',
      q: 'Come si calcola il Punteggio di visibilità SCOVO?',
      a: ['Il punteggio va da 0 a 100. È la somma di quattro parti, ognuna con un massimo.'],
      // TODO: the four one-line descriptions were written for this site. Confirm against the report format.
      score: {
        caption: 'Le quattro parti del Punteggio di visibilità SCOVO',
        cols: ['Parte', 'Cosa guarda', 'Punti massimi'],
        rows: [
          ['Presenza', "Quanto spesso l'AI fa il tuo nome", '45'],
          ['Posizione', 'In che posizione vieni nominato', '20'],
          ['Tono', 'Con che tono si parla di te', '15'],
          ['Fonti', 'Da quali fonti arrivano le informazioni', '20'],
        ],
        total: ['Totale', '', '100'],
        exampleTitle: 'Un esempio',
      },
    },
    {
      id: 'pesi',
      q: 'Perché questi pesi?',
      a: [
        'Presenza vale di più (45 punti) perché essere nominati è la condizione per tutto il resto.',
        "Fonti (20) premia quando l'AI usa le tue pagine come fonte a sostegno della risposta: è ciò che porta visite e fiducia. Posizione (20) conta perché i primi nomi di una lista sono quelli che il buyer contatta. Tono (15) distingue una semplice menzione da una raccomandazione.",
      ],
    },
    {
      id: 'menzione',
      q: 'Menzione o raccomandazione?',
      a: [
        "Una menzione è quando l'AI fa il nome della tua azienda. Una raccomandazione è quando ti propone come scelta adatta alla domanda del cliente.",
        "Il Punteggio di visibilità SCOVO tiene conto di entrambe: la Presenza conta le menzioni, mentre Posizione e Tono dicono quanto sei vicino a una raccomandazione.",
      ],
      link: { page: 'glossary', label: 'Leggi le definizioni nel glossario' },
    },
    {
      id: 'stabile',
      q: 'Quando diciamo che qualcosa è cambiato?',
      a: ['Solo quando il punteggio si muove di almeno 5 punti.', 'Sotto i 5 punti scriviamo «stabile», non «migliorato» o «peggiorato».'],
    },
    {
      id: 'affidabilita',
      q: "Quanto è affidabile una misurazione?",
      a: [
        "Le risposte delle AI cambiano. Per questo ogni domanda viene posta tre volte a ogni piattaforma: è un punto di partenza, non una certezza statistica.",
        "Quando un valore cambia dopo una tua azione, lo vedi; non possiamo dire con certezza che sia stata quell'azione a causarlo.",
      ],
    },
    {
      id: 'limiti',
      q: 'Cosa non fa SCOVO?',
      a: ['In questa fase SCOVO non modifica il tuo sito.', 'Ti dice cosa fare, su quale canale e con quale impegno stimato. La decisione resta a te.'],
    },
    {
      id: 'fonti-dati',
      q: 'Da dove arrivano le risposte?',
      // TODO: wording to be confirmed (open item 6, build plan decision 2).
      todo: true,
      a: [
        'I punteggi provengono dalle API ufficiali.',
        "Un piccolo campione di risposte dell'app ChatGPT è raccolto tramite Apify per confronto.",
      ],
    },
  ],

  keywordsTitle: 'Come appare una parola chiave nella dashboard?',
  keywordsLead: 'Ogni parola chiave ha il suo hashtag e il suo punteggio, da 0 a 100.',

  // The glossary moved to its own page on 2 Dec 2026.
  glossaryLink: {
    title: 'Glossario',
    lead: 'Le parole che trovi nei report, spiegate una per una.',
    link: 'Vai al glossario',
  },
} satisfies PageBase;

export default page;
