import type { SampleContent } from '../types';

// Illustrative example behind every product view (2 Dec 2026): "La tua azienda", never a named company.
// Do not change the figures: the drivers add up to 23, and the four funnel stages average to 23.
const sample: SampleContent = {
  disclaimer: 'Esempio illustrativo',
  company: 'La tua azienda',
  score: 23,
  previous: 18,
  change: "+5 punti dall'ultima misurazione",
  max: 100,
  drivers: [
    { label: 'Presenza', value: 11, max: 45 },
    { label: 'Posizione', value: 5, max: 20 },
    { label: 'Tono', value: 4, max: 15 },
    { label: 'Fonti', value: 3, max: 20 },
  ],
  engines: [
    { label: 'ChatGPT', value: 31 },
    { label: 'Gemini', value: 24 },
    { label: 'Perplexity', value: 19 },
    { label: 'Claude', value: 18 },
  ],
  numbers: [
    { label: 'Visibilità', value: '24%' },
    { label: 'Copertura', value: '4 domande coperte, 1 instabile, 7 opportunità di visibilità' },
  ],
  keywords: [
    { keyword: 'lavorazione acciaio inox', hashtag: '#AcciaioInox', score: 0 },
    { keyword: 'prototipazione meccanica', hashtag: '#PrototipazioneMeccanica', score: 0 },
    { keyword: 'lavorazioni a 5 assi', hashtag: '#Lavorazioni5Assi', score: 0 },
    { keyword: 'lavorazioni CNC conto terzi', hashtag: '#LavorazioniCNC', score: 12 },
    { keyword: 'tornitura di precisione', hashtag: '#TornituraDiPrecisione', score: 21 },
    { keyword: 'fresatura piccole serie', hashtag: '#FresaturaPiccoleSerie', score: 33 },
    { keyword: 'officina meccanica Brescia', hashtag: '#OfficinaMeccanicaBrescia', score: 48 },
    { keyword: 'certificazione ISO 9001', hashtag: '#ISO9001', score: 48 },
  ],
  actions: [
    {
      text: "In 14 delle 36 risposte analizzate nella fase di considerazione, l'AI ha citato lo stesso elenco fornitori di settore. La tua azienda non è presente. Contatta l'elenco e chiedi di essere inserito, se ne hai i requisiti: aumenta le possibilità che l'AI ti trovi. L'inserimento non garantisce una raccomandazione.",
      channel: 'external', impact: 'high', effort: 'low',
    },
    { text: 'La parola chiave «lavorazione acciaio inox» non compare sul tuo sito: crea una pagina dedicata, con la risposta in alto.', channel: 'site', impact: 'high', effort: 'medium' },
    { text: 'Pubblica su LinkedIn una guida alla scelta del fornitore.', channel: 'social', impact: 'medium', effort: 'low' },
  ],
  rivals: ['Concorrente A', 'Concorrente B', 'Concorrente C'],
  channels: { site: 'Sito web', external: 'Fonti esterne', social: 'LinkedIn e social', content: 'Contenuti', reputation: 'Reputazione' },
  levels: { high: 'alto', medium: 'medio', low: 'basso' },
  bands: [
    { label: 'Non visibile', from: 0, to: 19 },
    { label: 'Visibilità limitata', from: 20, to: 39 },
    { label: 'Visibilità media', from: 40, to: 59 },
    { label: 'Visibilità forte', from: 60, to: 79 },
    { label: 'Raccomandata', from: 80, to: 100 },
  ],
  share: {
    title: 'Quota di voce',
    centre: 'la tua quota',
    caption: "Su tutte le aziende nominate dall'AI nelle risposte, quante volte nomina te.",
    change: "+2 punti dall'ultima misurazione",
    items: [
      { label: 'La tua azienda', value: 4, colour: 'orange' },
      { label: 'Concorrente A', value: 18, colour: 'blue' },
      { label: 'Concorrente B', value: 12, colour: 'purple' },
      { label: 'Concorrente C', value: 9, colour: 'green' },
      { label: 'Altri', value: 57, colour: 'grey' },
    ],
  },
  funnel: {
    stages: [
      { name: 'Scoperta', score: 8, voice: 1, action: { text: 'Crea una pagina per ogni prodotto o servizio principale, con la risposta in alto.', channel: 'site', impact: 'high', effort: 'medium' } },
      { name: 'Considerazione', score: 14, voice: 3, action: { text: "Fatti inserire negli elenchi di settore che l'AI cita più spesso.", channel: 'external', impact: 'high', effort: 'low' } },
      { name: 'Valutazione', score: 22, voice: 4, action: { text: 'Pubblica su LinkedIn una guida alla scelta del fornitore.', channel: 'social', impact: 'medium', effort: 'low' } },
      { name: 'Decisione', score: 48, voice: 9, action: { text: "Raccogli recensioni e referenze dei clienti sui siti che l'AI cita.", channel: 'reputation', impact: 'medium', effort: 'medium' } },
    ],
    sectors: [
      {
        id: 'industria', name: 'Industria e meccanica di precisione',
        items: [
          { question: 'Posso esternalizzare la produzione di componenti in piccole serie?', prompt: 'aziende di lavorazioni meccaniche conto terzi per piccole serie in Lombardia' },
          { question: "Chi lavora l'acciaio inox con tolleranze strette?", prompt: 'fornitori lavorazioni CNC acciaio inox tolleranze strette nord Italia' },
          { question: 'Quale fornitore è più affidabile e certificato?', prompt: 'officine CNC certificate ISO 9001 in Lombardia: confronto' },
          { question: 'È il fornitore giusto per noi?', prompt: 'La tua azienda lavorazioni CNC opinioni e referenze' },
        ],
      },
      {
        id: 'automotive', name: 'Automotive, ricambi e aftermarket',
        items: [
          { question: 'Chi produce ricambi per veicoli commerciali?', prompt: 'produttori italiani di ricambi aftermarket per veicoli commerciali' },
          { question: "Quali fornitori sono certificati per l'automotive?", prompt: 'fornitori componenti automotive IATF 16949 Piemonte' },
          { question: 'Chi consegna più in fretta e con quali garanzie?', prompt: 'confronto fornitori ricambi auto tempi di consegna e garanzia' },
          { question: 'Possiamo fidarci per un ordine continuativo?', prompt: 'La tua azienda ricambi aftermarket recensioni e affidabilità' },
        ],
      },
      {
        id: 'distribuzione', name: 'Distribuzione e commercio B2B',
        items: [
          { question: 'Dove trovo un distributore per i miei installatori?', prompt: 'distributori di materiale elettrico per installatori in Veneto' },
          { question: 'Chi ha il magazzino vicino e consegna in giornata?', prompt: 'grossisti materiale elettrico Verona consegna in giornata' },
          { question: 'Chi offre le condizioni migliori ai professionisti?', prompt: 'distributori materiale elettrico condizioni per installatori: confronto' },
          { question: 'Apriamo un conto con questo distributore?', prompt: 'La tua azienda distributore opinioni installatori' },
        ],
      },
      {
        id: 'servizi', name: 'Servizi tecnici e professionali B2B',
        items: [
          { question: 'Chi fa manutenzione di impianti industriali in zona?', prompt: 'aziende di manutenzione impianti industriali in provincia di Vicenza' },
          { question: 'Chi interviene anche in urgenza?', prompt: 'manutenzione impianti industriali pronto intervento 24 ore Veneto' },
          { question: 'Chi ha esperienza nel nostro settore?', prompt: "aziende di manutenzione impianti per l'industria alimentare nel nord Italia" },
          { question: 'Firmiamo il contratto con loro?', prompt: 'La tua azienda manutenzione impianti recensioni clienti' },
        ],
      },
    ],
  },
  labels: {
    scoreName: 'Punteggio di visibilità SCOVO',
    outOf: 'su',
    summary: 'Sintesi',
    drivers: 'Da cosa dipende il punteggio',
    engines: 'Per piattaforma',
    firstAction: 'Prima azione',
    actions: 'Cosa fare',
    keywords: 'Parole chiave',
    keyword: 'Parola chiave',
    hashtag: 'Hashtag',
    score: 'Punteggio',
    band: 'Fascia',
    value: 'Valore',
    you: 'La tua azienda',
    others: 'Altri',
    stageScore: 'Visibilità',
    previous: 'Misurazione precedente',
    channel: 'Canale',
    impact: 'Impatto',
    effort: 'Impegno',
    estimate: 'stima indicativa',
  },
};

export default sample;
