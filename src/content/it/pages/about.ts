import type { PageBase } from '../../types';

const page = {
  key: 'about',
  slug: 'chi-siamo',
  view: 'About',
  published: true,
  navLabel: 'Chi siamo',
  meta: {
    title: 'Chi siamo | SCOVO',
    description: "Chi c'è dietro SCOVO: nasce a Milano, da chi ha lavorato nel marketing di prodotto per il settore industriale. In Italia il tuo riferimento è Nicoletta Fava.",
  },
  h1: 'Chi siamo',
  lead: 'SCOVO aiuta le piccole e medie imprese B2B a capire come compaiono nelle risposte delle AI, e cosa fare per farsi trovare da nuovi clienti.',

  // The line and the two people come from ../team.ts.
  team: { title: "Chi c'è dietro SCOVO?" },

  why: {
    title: 'Perché esiste SCOVO?',
    text: [
      "Chi cerca un fornitore oggi lo chiede a un'AI, come una volta lo chiedeva a un collega. È la nuova ricerca dei fornitori B2B.",
      "Chi è titolare di un'azienda di solito non sa cosa risponde l'AI quando un cliente fa quella domanda. SCOVO lo misura, lo spiega in parole semplici e consiglia le azioni.",
    ],
  },

  principles: {
    title: 'Come lavoriamo?',
    lead: 'Tre regole che valgono per ogni report.',
    items: [
      { icon: 'dashboard', title: 'Numeri che puoi verificare', text: 'Dietro ogni numero ci sono le risposte lette. Le trovi nella dashboard.' },
      { icon: 'question', title: 'Parole semplici', text: "I report sono scritti per il titolare e per chi segue marketing e vendite in azienda." },
      { icon: 'compare', title: 'Nessuna promessa di risultato', text: 'Misuriamo, ti diciamo cosa fare e ti mostriamo il prima e il dopo.' },
    ],
    link: 'Leggi come misuriamo',
  },
} satisfies PageBase;

export default page;
