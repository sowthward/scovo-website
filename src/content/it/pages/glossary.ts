import type { PageBase } from '../../types';

// Glossario, scritto in italiano dalla bozza inglese v2 di David (2 Dec 2026), con le modifiche del change prompt:
// "Voice share" -> "Quota di voce", "Blind spot" -> "Opportunità di visibilità", aggiunti "Punteggio di visibilità SCOVO"
// ed "Executive Summary", incluse le quattro aggiunte suggerite, la voce Fonte elenca solo i tipi di fonte che il prodotto classifica.
// Tutte le stringhe sono in REVIEW.md.
const page = {
  key: 'glossary',
  slug: 'glossario',
  view: 'Glossary',
  published: true,
  navLabel: 'Glossario',
  meta: {
    title: 'Glossario | SCOVO',
    description: "Le parole della visibilità sull'AI spiegate in modo semplice: Punteggio di visibilità SCOVO, quota di voce, menzione, citazione, fonte, GEO e altre.",
  },
  h1: 'Glossario',
  lead: "Le parole che trovi nei report di SCOVO e quando si parla di visibilità sull'AI, spiegate in modo semplice.",
  note: "Menzione o citazione, in una riga: la menzione è l'AI che dice il tuo nome; la citazione è l'AI che mostra la tua pagina come fonte.",
  more: 'Leggi di più',
  why: 'Perché conta',
  terms: [
    {
      term: 'AEO (Answer Engine Optimization)',
      short: "Organizzare i tuoi contenuti in modo che l'AI e i motori di ricerca possano usarli come risposta diretta.",
      long: "Answer Engine Optimization vuol dire scrivere e ordinare le tue informazioni in modo che uno strumento possa riprenderle così come sono in una risposta: per esempio domande e risposte chiare, fatti e numeri. È molto vicina alla GEO.",
      why: "Quando i tuoi contenuti sono facili da riprendere, l'AI li usa più volentieri, e cita te come fonte.",
    },
    {
      term: 'Assistente AI (LLM, Large Language Model)',
      short: 'Uno strumento come ChatGPT, Gemini o Perplexity che risponde alle domande in linguaggio naturale.',
      long: 'Gli assistenti AI si basano su Large Language Model, cioè modelli linguistici di grandi dimensioni: software addestrati su enormi quantità di testo per capire le domande e scrivere risposte. SCOVO controlla come parlano della tua azienda diversi di questi assistenti.',
      why: 'Ogni assistente può dare una risposta diversa, e i tuoi clienti non usano tutti lo stesso. Ti serve sapere come compari in tutti.',
    },
    {
      term: 'Citazione',
      short: "Quando l'AI indica il tuo sito o una tua pagina come fonte della risposta.",
      long: "Si ha una citazione quando l'AI mostra un link al tuo sito, o a una tua pagina, come il posto da cui ha preso le informazioni. Puoi essere menzionato senza essere citato, e citato senza essere menzionato nel testo. Il risultato migliore è avere entrambe le cose: il tuo nome nella risposta e la tua pagina come fonte a sostegno.",
      why: "Una citazione dice al cliente, e all'AI, che le tue informazioni sono affidabili. È anche una strada diretta dalla risposta al tuo sito, quindi può portarti visite e richieste vere.",
    },
    {
      term: 'Executive Summary',
      short: "La sintesi dei risultati e delle prime azioni da fare, pensata per chi guida l'azienda.",
      long: "L'Executive Summary apre il report: il tuo Punteggio di visibilità SCOVO, cosa è cambiato dalla misurazione precedente e le prime azioni da fare, ognuna con il suo canale e una stima indicativa di impatto e impegno.",
      why: "Non devi leggere tutta la dashboard per decidere cosa fare dopo. La sintesi ti dà l'essenziale, e nella dashboard trovi le prove quando ti servono.",
    },
    {
      term: "Fase d'acquisto",
      short: 'Il punto in cui si trova chi compra nella sua decisione: Scoperta, Considerazione, Valutazione o Decisione.',
      long: "Chi compra fa domande diverse man mano che si avvicina alla scelta: quali soluzioni esistono (Scoperta), quali opzioni fanno al caso suo (Considerazione), come si confrontano i fornitori (Valutazione) e chi contattare (Decisione). SCOVO raggruppa le domande per fase.",
      why: "Essere nominati all'inizio è utile, ma essere nominati nella fase di Decisione fa vincere l'ordine. Vedere in quale fase l'AI ti perde ti dice quale contenuto creare dopo.",
    },
    {
      term: 'Fonte',
      short: "Il sito o la pagina da cui l'AI prende le informazioni.",
      long: "Gli assistenti AI costruiscono le risposte con le informazioni che trovano online: il tuo sito, elenchi e portali di settore, stampa di settore, recensioni, forum e LinkedIn. Queste sono le fonti. Quando una tua pagina viene usata come fonte e mostrata a chi legge, è una citazione.",
      why: "Sapere su quali fonti si basa l'AI ti mostra dove spendere il tuo tempo: in quali elenchi farti inserire, quali pagine aggiornare e dove pubblicare. Smetti di andare a intuito e ti concentri sui posti che formano la risposta.",
    },
    {
      term: 'GEO (Generative Engine Optimization)',
      short: 'Il lavoro per far nominare e citare la tua azienda dalle AI che rispondono alle domande.',
      long: "La Generative Engine Optimization è la versione per l'AI della SEO. Invece di cercare di arrivare in cima alla lista di link di Google, l'obiettivo è essere nominati dentro la risposta che scrive l'AI. SCOVO misura da dove parti e ti dice cosa fare dopo.",
      why: "Sempre più buyer chiedono a un'AI prima di cercare su Google o di chiamare un fornitore. Le aziende che iniziano presto possono conquistare un posto in quelle risposte prima dei concorrenti.",
    },
    {
      term: 'Hashtag',
      short: 'La tua parola chiave scritta con il # davanti, pronta per i tuoi post.',
      long: "Un hashtag è una parola chiave con il simbolo # davanti, per esempio #LavorazioniCNC. Su LinkedIn e sugli altri social, gli hashtag raggruppano i post per argomento, così le persone li trovano. SCOVO trasforma ogni tua parola chiave in un hashtag, così i tuoi post ripetono gli argomenti per cui vuoi essere conosciuto.",
      why: "Usare sempre gli stessi hashtag dice alle persone, e agli strumenti AI che leggono i social, di cosa si occupa la tua azienda. È un modo economico per costruire una reputazione coerente sui tuoi temi.",
    },
    {
      term: 'Menzione',
      short: "Quando un'AI fa il nome della tua azienda in una risposta.",
      long: "Si ha una menzione quando il nome della tua azienda compare nel testo della risposta di un'AI, per esempio «Tra i fornitori da valutare ci sono la tua azienda e altre due». L'AI può mettere o no un link al tuo sito. SCOVO conta le tue menzioni per ogni domanda che pone.",
      why: 'Una menzione mette il tuo nome davanti al cliente proprio mentre prepara la lista dei fornitori. Se non vieni nominato, non vieni considerato.',
    },
    {
      term: 'Opportunità di visibilità',
      short: "Una domanda a cui l'AI risponde senza mai nominarti.",
      long: "Un'opportunità di visibilità (punto cieco) è una domanda di un cliente importante per la tua azienda, in cui la risposta dell'AI nomina altre aziende, o nessuna, ma mai la tua.",
      why: "Ogni opportunità di visibilità è un cliente che non raggiungi, spesso uno che va dritto da un concorrente. Di solito è il punto migliore da cui partire, perché mostra con precisione cosa sistemare.",
    },
    {
      term: 'Parola chiave',
      short: 'Un termine per cui vuoi che la tua azienda venga trovata.',
      long: "Le parole chiave sono le parole e le frasi che descrivono cosa vendi e a chi, come «lavorazioni CNC» o «imballaggi industriali Lombardia». SCOVO usa le tue parole chiave per costruire domande realistiche dei clienti e per controllare se l'AI collega quei termini alla tua azienda.",
      why: "Se l'AI non collega la tua azienda alle parole che usano i clienti, non compari, per quanto buoni siano i tuoi prodotti. Parole chiave chiare tengono il tuo marketing concentrato sul lavoro che vuoi davvero ottenere.",
    },
    {
      term: 'Prompt',
      short: "La domanda che una persona scrive a un'AI.",
      long: "Quando qualcuno usa ChatGPT, Gemini o un altro assistente AI, scrive una domanda o una richiesta, per esempio «Quali sono i migliori fornitori di imballaggi vicino a Brescia?». Quella domanda è il prompt. SCOVO fa all'AI lo stesso tipo di domande che fanno i tuoi clienti, così vedi le risposte che ricevono.",
      why: 'I tuoi clienti fanno già queste domande, prima ancora di contattarti. Se conosci le domande, puoi fare in modo che le risposte portino a te.',
    },
    {
      term: 'Punteggio di visibilità SCOVO',
      short: "Un numero da 0 a 100 che riassume quanto e come l'AI parla della tua azienda.",
      long: "Il punteggio somma quattro parti: Presenza, cioè quanto spesso l'AI fa il tuo nome (fino a 45 punti), Posizione (20), Tono (15) e Fonti, cioè se l'AI cita le tue pagine (20). Si calcola dalle risposte alle domande dei tuoi clienti, ognuna posta tre volte a ogni piattaforma.",
      why: 'Un solo numero ti mostra dove sei e se si muove da una misurazione all\'altra. Sotto i 5 punti di differenza lo chiamiamo stabile.',
    },
    {
      term: 'Quota di voce',
      short: "La tua parte delle menzioni, su tutte le aziende che l'AI nomina.",
      long: "Somma tutte le volte che l'AI nomina un'azienda nelle risposte alle tue domande. La tua quota di voce è la parte di quel totale che riguarda te. Per esempio, se le aziende vengono nominate 20 volte e 5 di queste sono la tua azienda, la tua quota di voce è del 25%.",
      why: "Mostra quanto sei visibile rispetto ai concorrenti, non solo se compari o no. Guardarla salire o scendere nel tempo ti dice se il tuo lavoro funziona.",
    },
    {
      term: 'SEO (Search Engine Optimization)',
      short: 'Il lavoro per far comparire il tuo sito più in alto su Google e sugli altri motori di ricerca.',
      long: 'La Search Engine Optimization comprende le modifiche che aiutano i motori di ricerca a trovare, capire e posizionare il tuo sito.',
      why: "Porta ancora visite, e un sito chiaro e ben organizzato è anche una delle fonti principali che leggono gli assistenti AI. Una buona SEO aiuta una buona visibilità sull'AI.",
    },
  ],
} satisfies PageBase;

export default page;
