import type { SiteContent } from '../types';

const site: SiteContent = {
  locale: 'it',
  domain: 'https://loscovo.it',
  otherDomain: 'https://scovo.io',
  otherLocale: 'en',
  name: 'SCOVO',
  // Decided by David, 3 Dec 2026. Each is one value: change it here only.
  descriptor: "Visibilità sull'AI per PMI",
  descriptorLong: "Visibilità sull'AI per piccole e medie imprese B2B",
  tagline: "Misura come ti vede l'AI. Guida la risposta.",
  signoff: 'Misura. Capisci. Agisci.',
  description:
    'SCOVO misura e consiglia le azioni: misura come la tua azienda compare nelle risposte di ChatGPT, Gemini, Perplexity e Claude e ti consiglia cosa fare.',
  email: 'info@loscovo.it',
  ctaLabel: 'Richiedi una demo',
  parent: { text: 'un prodotto ctrlpost', url: 'https://ctrlpost.io' },
  seo: {
    keywords: "visibilità sull'AI, AI visibility, GEO, Generative Engine Optimization, AI search, PMI B2B",
    audienceType: 'Piccole e medie imprese B2B',
    llmsIntro: "SCOVO: visibilità sull'AI per piccole e medie imprese B2B. SCOVO misura e consiglia le azioni. Monitoraggio della visibilità nelle risposte delle AI (GEO).",
  },

  // A menu item whose page is hidden is not shown.
  nav: [
    { label: 'Cosa fa', anchor: '#cosa-fa' },
    // "Come funziona" now points to the funnel: the section "Come funziona: chi fa che cosa?" was removed on 2 Dec.
    { label: 'Come funziona', anchor: '#funnel' },
    { label: 'Per chi è', anchor: '#per-chi-e' },
    { label: 'Funzionalità', page: 'features' },
    { label: 'Prezzi', page: 'pricing' },
    { label: 'Settori', group: 'sectors' },
    { label: 'Metodologia', page: 'measure' },
    { label: 'Chi siamo', page: 'about' },
    { label: 'Contatti', page: 'contact' },
  ],

  footer: {
    // Funzionalità and Prezzi appear in Prodotto only once their pages are published.
    columns: [
      {
        title: 'Prodotto',
        items: [
          { label: 'Cosa fa', anchor: '#cosa-fa' },
          { label: 'Come funziona', anchor: '#funnel' },
          { label: 'Metodologia', page: 'measure' },
          { label: 'Funzionalità', page: 'features' },
          { label: 'Prezzi', page: 'pricing' },
          { label: 'Glossario', page: 'glossary' },
        ],
      },
      {
        // Each sector links to the homepage section until its page is published.
        title: 'Per chi è',
        items: [
          { label: 'Industria e meccanica di precisione', page: 'sector-cnc', fallback: '#per-chi-e' },
          { label: 'Automotive, ricambi e aftermarket', page: 'sector-automotive', fallback: '#per-chi-e' },
          { label: 'Distribuzione e commercio B2B', page: 'sector-b2b', fallback: '#per-chi-e' },
          { label: 'Servizi tecnici e professionali B2B', page: 'sector-services', fallback: '#per-chi-e' },
        ],
      },
      {
        title: 'Informazioni',
        items: [
          { label: 'Chi siamo', page: 'about' },
          { label: 'Contatti', page: 'contact' },
        ],
      },
    ],
    startTitle: 'Inizia',
    legal: [
      { label: 'Privacy', page: 'privacy' },
      { label: 'Cookie', page: 'cookie' },
    ],
    // TODO (open item 7): registered name and VAT number. The full line stays hidden until then.
    company: {
      name: '',
      vat: '',
      // Registered address once the P.IVA is filed. Shown only when showStreet is true.
      address: { street: 'Viale San Michele del Carso 11', postcode: '20144', city: 'Milano', country: 'Italia' },
      cityLabel: 'Milano',
      showStreet: false, // set to true together with the P.IVA
    },
    vatLabel: 'P.IVA',
    copyright: '© 2026 SCOVO',
    socialLabel: 'Seguici',
  },

  labels: {
    skip: 'Vai al contenuto',
    homeLink: 'SCOVO, home',
    channels: 'Canali',
    menu: 'Menu',
    close: 'Chiudi',
    language: 'Lingua',
    languageNames: { it: 'Italiano', en: 'English' },
    tbc: 'da confermare',
    todo: 'Da completare',
    included: 'Incluso',
    notIncluded: 'Non incluso',
    breadcrumb: 'Percorso',
    home: 'Home',
    hiddenNotice: 'Pagina non pubblicata. Visibile solo a chi ha il link.',
    quotes: ['«', '»'],
  },

  testimonials: {
    // Leave empty until there are real quotes. See README, "Switch on the testimonial block".
    items: [],
    title: 'Cosa dicono i clienti',
    emptyLineHome: 'Primi clienti: partecipa al pilota.',
    emptyLineSector: 'Primi clienti in questo settore: partecipa al pilota.',
  },

  form: {
    intro: "Ti mostriamo come funziona SCOVO e come l'AI parla delle aziende come la tua.",
    fields: {
      name: 'Nome',
      company: 'Azienda',
      website: 'Sito web',
      websiteHint: 'Per esempio: tuaazienda.it',
      email: 'Email',
      source: 'Come ci hai conosciuto?',
      sourcePlaceholder: 'Scegli',
      sourceOptions: ['Ricerca online', 'LinkedIn', 'Passaparola', "Me l'ha suggerito un'AI", 'Evento o fiera', 'Altro'],
      message: 'Messaggio',
      optional: 'facoltativo',
      vat: 'Partita IVA',
      vatHint: 'Per esempio: 01234567890 oppure IT01234567890',
      role: 'Ruolo',
      roleOptions: ['Titolare o socio', 'Mi occupo di marketing o vendite', 'Altro'],
    },
    requiredNote: '* campo obbligatorio',
    errors: {
      required: 'Campo obbligatorio.',
      email: 'Inserisci un indirizzo email valido.',
      website: 'Inserisci un sito web valido, per esempio tuaazienda.it.',
      vat: 'Partita IVA non valida: 11 cifre, oppure il prefisso del paese seguito dal numero.',
      privacy: "Per inviare la richiesta accetta l'informativa sulla privacy.",
    },
    privacyBefore: "Ho letto l'",
    privacyLink: 'informativa sulla privacy',
    privacyAfter: ' e accetto di essere ricontattato.',
    sending: 'Invio in corso',
    note: 'Nessun impegno.',
    success: "Richiesta ricevuta. Ti scriviamo all'indirizzo che hai indicato.",
    error: 'Non siamo riusciti a inviare la richiesta. Invia di nuovo il modulo, oppure scrivi a info@loscovo.it.',
    invalid: 'Controlla i campi evidenziati.',
  },

  notFound: {
    title: 'Pagina non trovata',
    text: "L'indirizzo che hai aperto non esiste o è stato spostato.",
    back: 'Torna alla home',
  },
};

export default site;
