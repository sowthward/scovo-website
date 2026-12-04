import type { PageBase } from '../../types';
import site from '../site';

// Homepage, 2 Dec 2026. Every section ends with a short value line: a statement of purpose, never a promised result.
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
    description: `${site.descriptorLong}: scopri come le AI vedono la tua azienda, quali concorrenti raccomandano e cosa fare.`,
  },

  hero: {
    // The highlighted words are underlined in orange: orange text on Scientific Blue fails contrast (see the pull request).
    h1: ["Quando i tuoi potenziali clienti cercano un fornitore, l'AI consiglia ", 'te o i tuoi concorrenti', '?'],
    sub: 'Scopri come ChatGPT, Gemini, Perplexity e Claude vedono la tua azienda, quali concorrenti raccomandano e cosa fare per farti trovare da nuovi clienti nella tua nicchia.',
    cta: "Scopri la tua visibilità sull'AI",
    exampleLink: 'Guarda un esempio di report',
    // Large visibility score in the hero (3 Dec 2026), replacing the small dashboard. Numbers come from sample.ts.
    score: {
      label: 'Punteggio di visibilità SCOVO',
      band: 'Visibilità limitata',
      delta: "+5 punti dall'ultima misurazione",
      // 'white' (default): orange ▲, white bold text. 'orange': the whole line orange at 28 px bold (fails contrast on blue).
      deltaStyle: 'white',
      example: 'Esempio illustrativo',
      ariaLabel: "Esempio illustrativo. Punteggio di visibilità SCOVO: 23 su 100, visibilità limitata, 5 punti in più dall'ultima misurazione.",
    },
  },

  benefits: {
    title: 'Perché conta per il tuo business',
    items: [
      { icon: 'people', title: 'Nuovi clienti', text: "Fatti trovare dai buyer che chiedono all'AI un fornitore come te: più contatti qualificati nella tua nicchia." },
      { icon: 'compare', title: 'I tuoi concorrenti', text: "Scopri quali concorrenti l'AI consiglia al posto tuo, e perché." },
      { icon: 'globe', title: "Crescita all'estero", text: 'Misura la tua visibilità nelle lingue e nei mercati in cui vendi.' },
      { icon: 'tag', title: 'Marketing mirato', text: 'Sai dove concentrare tempo e budget: sito, LinkedIn, elenchi di settore o contenuti.' },
    ],
  },

  // Replaces "Passaparola Digitale" (Nicoletta's point 05).
  search: {
    title: 'La nuova ricerca dei fornitori B2B',
    text: "Chi cerca un fornitore oggi lo chiede a un'AI, come una volta lo chiedeva a un collega. L'AI risponde con pochi nomi, presi dal tuo sito ma anche da elenchi e portali di settore, stampa di settore, recensioni, forum e LinkedIn. SCOVO ti mostra se tra quei nomi c'è la tua azienda, da quali fonti dipende e cosa fare se non c'è.",
    value: "Se l'AI non ti nomina, il cliente non ti trova.",
  },

  // Positioning line (decision 2). The id stays "cosa-fa" for the menu.
  product: {
    title: 'SCOVO misura e consiglia le azioni',
    intro: 'SCOVO individua le lacune più grandi e ti consiglia le azioni con più probabilità di migliorare la tua visibilità.',
    points: [
      { icon: 'dashboard', text: "Executive Summary per guidare la tua strategia di ricerca sull'AI" },
      { icon: 'compare', text: "Monitora i risultati del tuo lavoro di ottimizzazione per l'AI" },
      { icon: 'spark', text: "Individua le lacune nei contenuti e passa all'azione" },
    ],
    cards: [
      {
        mock: 'score',
        title: "Come ti vede l'AI",
        text: 'Il Punteggio di visibilità SCOVO va da 0 a 100. Accanto al numero trovi i motivi: quanto compari, in che posizione, con che tono e da quali fonti.',
        link: 'Come si calcola il punteggio',
        to: { page: 'measure' },
      },
      {
        mock: 'actions',
        title: 'Cosa fare adesso',
        text: "Una lista corta di azioni, dalla più importante. Ogni azione indica il canale e una stima di impatto e impegno.",
        link: 'Vedi i quattro passi',
        to: { anchor: '#percorso' },
      },
    ],
    value: 'Sai su cosa lavorare per farti trovare da nuovi clienti.',
  },

  // Gauge and share-of-voice donut. "Guarda un esempio di report" in the hero points here.
  example: {
    id: 'esempio',
    title: "Come ti vede l'AI",
    note: 'Punti, non percentuali: il punteggio va da 0 a 100. Sotto i 5 punti di differenza scriviamo «stabile».',
    value: "Un numero chiaro per capire se sei tra i fornitori che l'AI propone.",
  },

  // Four steps, on sand. No gauge and no progress graphic (decision 7).
  percorso: {
    id: 'percorso',
    title: "Quattro passi per farti raccomandare dall'AI",
    doLabel: 'Cosa puoi fare',
    helpsLabel: 'Aiuta',
    toolLabel: 'Strumento gratuito',
    steps: [
      {
        title: 'Fatti leggere',
        actions: ['Controlla che il sito non blocchi i bot di ricerca delle AI.', 'Verifica che le pagine principali si aprano senza errori.'],
        helps: ["La base: senza accesso l'AI non può né nominarti né citarti", '', ''],
        // Shown only when the tool page exists and is published.
        tools: [{ label: 'Controllo robots.txt e bot AI', page: 'tool-robots' }],
      },
      {
        title: 'Fatti capire',
        actions: ['Scrivi in titolo, meta description e H1 cosa fai, per chi e dove.', 'Crea una pagina per ogni prodotto o servizio.'],
        helps: ['Le ', 'menzioni', ": l'AI collega il tuo nome alle parole chiave dei clienti"],
        tools: [{ label: 'Controllo meta tag', page: 'tool-meta' }, { label: 'Pronto per Bing?', page: 'tool-bing' }],
      },
      {
        title: 'Fatti citare',
        actions: ['Pubblica un articolo per ogni vantaggio chiave, con la risposta in alto e dati concreti.', 'Fatti inserire negli elenchi di settore.'],
        helps: ['Le ', 'citazioni', ": le tue pagine diventano la fonte dell'AI"],
        tools: [],
      },
      {
        title: 'Fatti scegliere',
        actions: ['Pubblica guide alla scelta, confronti, casi reali e FAQ.', 'Raccogli recensioni dei clienti.'],
        helps: ['La ', 'raccomandazione', ': posizione e tono migliori nella fase di decisione'],
        tools: [],
      },
    ],
    note: "Menzioni, citazioni e raccomandazione insieme formano la tua visibilità sull'AI. Il Punteggio di visibilità SCOVO misura quanto è cambiata, misurazione dopo misurazione.",
    value: 'Ogni passo lavora per portarti contatti qualificati nella tua nicchia.',
  },

  features: {
    title: 'Cosa misura SCOVO e cosa ricevi?',
    lead: 'Ogni misurazione legge le risposte di quattro piattaforme AI alle domande dei tuoi clienti. Tu ricevi il risultato e le prove.',
    featuresLink: 'Confronta tutte le funzionalità',
    tabs: [
      {
        label: 'Cosa misuriamo',
        items: [
          { icon: 'engines', title: '4 piattaforme AI', text: 'ChatGPT, Gemini, Perplexity e Claude.' },
          { icon: 'question', title: 'Le domande dei tuoi clienti', text: "Le domande che un cliente farebbe a un'AI per trovare un fornitore come te." },
          { icon: 'tag', title: 'Le tue parole chiave', text: 'I termini per cui vuoi essere trovato. Ognuno ha il suo punteggio.' },
          { icon: 'steps', title: '4 fasi di acquisto', text: 'Scoperta, Considerazione, Valutazione e Decisione.' },
          { icon: 'people', title: 'Chi viene nominato al posto tuo', text: "I concorrenti che l'AI nomina quando non nomina te." },
          { icon: 'link', title: "Da dove l'AI prende le informazioni", text: 'Il tuo sito, elenchi e portali di settore, stampa di settore, recensioni, forum e LinkedIn.' },
          { icon: 'post', title: 'Quanto conta LinkedIn', text: 'Chi viene citato da LinkedIn e cosa conviene scrivere.' },
          { icon: 'bot', title: "Se i bot dell'AI possono leggere il tuo sito", text: 'Controlliamo che il tuo sito non li blocchi.' },
        ],
      },
      {
        label: 'Cosa ricevi',
        items: [
          { icon: 'mail', title: "L'Executive Summary", text: 'La sintesi dei risultati e delle prime azioni da fare.' },
          { icon: 'file', title: 'Il PDF di una pagina', text: 'Da stampare o da girare a chi lavora con te.' },
          { icon: 'dashboard', title: 'La dashboard con le prove', text: 'Dietro ogni numero trovi le risposte lette.' },
          { icon: 'compare', title: "Il prima e il dopo tra una misurazione e l'altra", text: "Vedi cosa è cambiato da una misurazione all'altra." },
          { icon: 'hash', title: 'Suggerimenti di contenuto e hashtag', text: 'Idee per i tuoi contenuti e un hashtag per ogni parola chiave.' },
        ],
      },
    ],
    value: 'Tutto quello che serve per decidere dove investire tempo e budget.',
  },

  // Vertical purchase funnel with sector tabs. The data is in sample.ts (funnel). Not claimed as unique.
  funnel: {
    id: 'funnel',
    title: 'Dove ti trovano, fase per fase',
    intro: "Chi compra per un'azienda fa domande diverse in ogni fase. SCOVO misura la tua visibilità e la tua quota di voce in ogni fase, e ti dice cosa fare.",
    tabsLabel: 'Scegli il settore',
    questionLabel: 'Il cliente si chiede:',
    promptLabel: "E chiede all'AI:",
    note: 'Esempio illustrativo. I valori sono gli stessi per ogni settore.',
    value: "Ogni fase in cui l'AI non ti nomina è un contatto che va a un concorrente.",
  },

  // Multilingual visibility. Illustrative values.
  languages: {
    id: 'estero',
    title: "La tua azienda è visibile anche all'estero?",
    barsTitle: 'Visibilità per lingua',
    bars: [
      { label: 'Italiano', value: 24 },
      { label: 'English', value: 9 },
      { label: 'Français', value: 5 },
      { label: 'Deutsch', value: 3 },
      { label: 'Español', value: 2 },
    ],
    promptHeader: 'Domanda',
    blocks: [
      {
        title: "Dall'Italia al mondo",
        rows: [
          ['Il buyer italiano chiede', 'fornitore stampaggio plastica automotive Piemonte'],
          ['Tradotto parola per parola', 'plastic moulding automotive supplier Piedmont'],
          ['Come chiede davvero un buyer inglese o tedesco', 'IATF certified injection moulding suppliers in northern Italy'],
        ],
      },
      {
        title: "Dal mondo all'Italia",
        rows: [
          ['An English-speaking buyer asks', 'precision CNC machining subcontractor Italy small batches'],
          ['Translated word for word', 'subfornitore lavorazioni CNC di precisione Italia piccoli lotti'],
          ['How an Italian buyer really asks', 'officina CNC conto terzi piccole serie Brescia'],
        ],
      },
    ],
    text: 'Chi compra in un altro paese non usa le tue parole tradotte. SCOVO scrive le domande direttamente in ogni lingua, come le farebbe un buyer di quel mercato, e misura la tua visibilità lingua per lingua. Scegli tu le lingue: una nel piano Starter, cinque nei piani Professional ed Enterprise (italiano, inglese, francese, spagnolo, tedesco).',
    value: "Ogni mercato in cui l'AI non ti trova è un cliente che non ti conosce.",
  },

  // Slim strip before the FAQ. The line and the person come from team.ts.
  teamStrip: { title: "Chi c'è dietro SCOVO?", link: 'Chi siamo' },

  // "Per chi è": owners first, four sectors (decision 3).
  whoFor: {
    id: 'per-chi-e',
    title: 'Per chi è SCOVO?',
    intro: 'Per il titolare di una piccola o media impresa che vende ad altre aziende e vuole farsi trovare da nuovi clienti.',
    fitTitle: 'È per te se',
    fit: [
      { icon: 'compare', text: 'Vendi ad altre aziende.' },
      { icon: 'pin', text: 'I tuoi clienti scelgono i fornitori per capacità, certificazioni e zona.' },
      { icon: 'user', text: 'Sei il titolare, o in azienda c\'è una persona che segue marketing e vendite.' },
      { icon: 'steps', text: 'Vuoi più contatti qualificati nella tua nicchia, non solo un numero.' },
    ],
    sectorsTitle: 'Settori in cui SCOVO può aiutare la tua visibilità',
    questionLabel: 'Un cliente chiede:',
    link: 'Vai al settore',
    // A card links to its sector page only when that page is published.
    cards: [
      { page: 'sector-cnc', icon: 'factory', title: 'Industria e meccanica di precisione', covers: 'Aziende industriali, lavorazioni conto terzi, subfornitura', question: 'fornitore lavorazioni CNC conto terzi Brescia' },
      { page: 'sector-automotive', icon: 'car', title: 'Automotive, ricambi e aftermarket', covers: 'Componentistica, ricambi, aftermarket', question: 'fornitore componenti automotive Torino IATF 16949' },
      { page: 'sector-b2b', icon: 'box', title: 'Distribuzione e commercio B2B', covers: 'Distributori, grossisti, rivenditori tecnici', question: 'distributore materiale elettrico Verona per installatori' },
      { page: 'sector-services', icon: 'code', title: 'Servizi tecnici e professionali B2B', covers: 'Manutenzione, ingegneria, consulenza, certificazione', question: 'manutenzione impianti industriali Vicenza' },
    ],
    note: 'Questi sono esempi. SCOVO funziona per tutte le aziende che vendono ad altre aziende.',
    value: "Se vendi ad altre aziende, i tuoi prossimi clienti stanno già chiedendo all'AI.",
  },

  compare: {
    title: 'Cosa cambia con SCOVO?',
    lead: "Smetti di andare a intuito. Sai cosa dice di te l'AI e dove conviene lavorare.",
    without: {
      title: 'Senza SCOVO',
      items: [
        "Non sai se l'AI fa il tuo nome.",
        'Non sai chi nomina al posto tuo.',
        'Decidi a intuito cosa pubblicare.',
        'Lavori su sito e LinkedIn alla cieca.',
        'Non sai se qualcosa è cambiato.',
      ],
    },
    with: {
      title: 'Con SCOVO',
      items: [
        "Sai se l'AI fa il tuo nome, piattaforma per piattaforma.",
        'Vedi i concorrenti che nomina al posto tuo.',
        'Sai cosa pubblicare, in ordine di priorità.',
        'Sai su quali pagine del sito e su quali post LinkedIn lavorare.',
        'Misurazione dopo misurazione, vedi cosa è cambiato.',
      ],
    },
    value: 'Meno tentativi, più tempo per i clienti che contano.',
  },

  // Key facts for /llms.txt, in plain sentences. No ctrlpost here: it appears in the footer only.
  llms: [
    'SCOVO misura e consiglia le azioni: misura la visibilità della tua azienda nelle risposte di ChatGPT, Gemini, Perplexity e Claude e consiglia le azioni per migliorarla.',
    'Ogni domanda viene posta tre volte a ogni piattaforma. Quante domande e quante misurazioni dipende dal piano.',
    'Il Punteggio di visibilità SCOVO va da 0 a 100: Presenza 45, Posizione 20, Tono 15, Fonti 20.',
    'Ogni azione consigliata indica un canale (sito web, fonti esterne, LinkedIn e social, contenuti, reputazione) e una stima indicativa di impatto e impegno.',
    'SCOVO misura la visibilità anche in altre lingue: una nel piano Starter, cinque nei piani Professional ed Enterprise.',
    "SCOVO nasce a Milano. Nicoletta Fava è Account Manager per l'Italia.",
  ],

  // Facts about the method, not about customers.
  numbers: {
    title: 'Il metodo in quattro numeri',
    items: [
      { value: 4, label: 'piattaforme AI', text: 'ChatGPT, Gemini, Perplexity e Claude.' },
      { value: 4, label: 'fasi di acquisto', text: 'Scoperta, Considerazione, Valutazione e Decisione.' },
      { value: 3, label: 'ripetizioni per domanda', text: 'Ogni domanda viene posta tre volte a ogni piattaforma.' },
      { value: 5, label: 'canali di azione', text: 'Sito web, fonti esterne, LinkedIn e social, contenuti, reputazione.' },
    ],
  },
} satisfies PageBase;

export default page;
