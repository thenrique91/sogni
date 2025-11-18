import { Question } from './types';

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Quanto spesso ricordi i tuoi sogni al risveglio?",
    options: [
      { id: "a", text: "Ogni singola mattina" },
      { id: "b", text: "Qualche volta a settimana" },
      { id: "c", text: "Raramente, forse una volta al mese" },
      { id: "d", text: "Quasi mai, è tutto buio" }
    ]
  },
  {
    id: 2,
    question: "I tuoi sogni sono solitamente a colori o in bianco e nero?",
    options: [
      { id: "a", text: "Colori vividi e brillanti" },
      { id: "b", text: "Colori tenui, come acquerelli" },
      { id: "c", text: "Bianco e nero o grigio" },
      { id: "d", text: "Non saprei dirlo con certezza" }
    ]
  },
  {
    id: 3,
    question: "Hai mai sognato di perdere i denti?",
    options: [
      { id: "a", text: "Sì, è un incubo ricorrente" },
      { id: "b", text: "Sì, mi è successo una o due volte" },
      { id: "c", text: "Mai successo" },
      { id: "d", text: "Sogno spesso di non riuscire a parlare" }
    ]
  },
  {
    id: 4,
    question: "Secondo la tradizione, cosa provi quando vedi un parente defunto in sogno?",
    options: [
      { id: "a", text: "Pace e serenità" },
      { id: "b", text: "Ansia o paura" },
      { id: "c", text: "Nostalgia profonda" },
      { id: "d", text: "Confusione, il sogno è caotico" }
    ]
  },
  {
    id: 5,
    question: "Ti capita di avere sogni premonitori (Déjà-rêvé)?",
    options: [
      { id: "a", text: "Spesso, le cose accadono davvero" },
      { id: "b", text: "A volte ho questa sensazione" },
      { id: "c", text: "Sono scettico, credo sia una coincidenza" },
      { id: "d", text: "Mai successo" }
    ]
  },
  {
    id: 6,
    question: "Se sogni di cadere nel vuoto, cosa fai solitamente?",
    options: [
      { id: "a", text: "Mi sveglio di soprassalto prima di toccare terra" },
      { id: "b", text: "Atterro dolcemente o volo via" },
      { id: "c", text: "Provo una sensazione fisica di vertigine" },
      { id: "d", text: "Non sogno mai di cadere" }
    ]
  },
  {
    id: 7,
    question: "Come definiresti il tuo stato emotivo attuale?",
    options: [
      { id: "a", text: "In cerca di risposte e guida" },
      { id: "b", text: "Sereno ma curioso" },
      { id: "c", text: "Stressato e ansioso" },
      { id: "d", text: "Pieno di energia e progetti" }
    ]
  },
  {
    id: 8,
    question: "Quale di questi simboli appare più spesso nei tuoi sogni?",
    options: [
      { id: "a", text: "Acqua (mare, pioggia, fiumi)" },
      { id: "b", text: "Animali (gatti, serpenti, uccelli)" },
      { id: "c", text: "Case o stanze sconosciute" },
      { id: "d", text: "Mezzi di trasporto (treni, auto)" }
    ]
  },
  {
    id: 9,
    question: "Credi che i numeri nei sogni abbiano un significato (Smorfia)?",
    options: [
      { id: "a", text: "Assolutamente, corro a giocarli al lotto" },
      { id: "b", text: "Penso ci sia un messaggio nascosto" },
      { id: "c", text: "È solo una superstizione divertente" },
      { id: "d", text: "Non ricordo mai i numeri" }
    ]
  },
  {
    id: 10,
    question: "Perché vuoi imparare a interpretare i tuoi sogni?",
    options: [
      { id: "a", text: "Per capire meglio me stesso e il mio inconscio" },
      { id: "b", text: "Per connettermi con la saggezza degli antenati" },
      { id: "c", text: "Per risolvere problemi della vita quotidiana" },
      { id: "d", text: "Per semplice curiosità culturale" }
    ]
  }
];