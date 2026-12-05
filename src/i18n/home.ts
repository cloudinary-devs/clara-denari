// Translations for the home page (the case ledger) and the story picker. English, French, Spanish and Brazilian Portuguese.
// Strings with {n}, {count} or {total} are filled in by the page script.

import type { Translations } from './translations';

export const homeTranslations: Translations = {
  // ---- Header and sections ------------------------------------------------
  'site.name': { en: 'Clara Denari Mysteries', fr: 'Les Mystères de Clara Denari', es: 'Los misterios de Clara Denari', 'pt-br': 'Os Mistérios de Clara Denari' },
  'home.header.dossier': { en: 'Case Dossier', fr: 'Dossier des affaires', es: 'Expediente de casos', 'pt-br': 'Dossiê de casos' },
  'home.stat.solved': { en: '{n} solved', fr: '{n} résolue(s)', es: '{n} resuelto(s)', 'pt-br': '{n} resolvido(s)' },
  'home.stat.open': { en: '{n} open', fr: '{n} ouverte(s)', es: '{n} abierto(s)', 'pt-br': '{n} aberto(s)' },
  'home.section.current': { en: 'Current Investigation', fr: 'Enquête en cours', es: 'Investigación en curso', 'pt-br': 'Investigação em andamento' },
  'home.section.ledger': { en: 'Case Ledger', fr: 'Registre des affaires', es: 'Registro de casos', 'pt-br': 'Registro de casos' },
  'header.more_adventures': { en: '📖 More Adventures', fr: '📖 Plus d\'aventures', es: '📖 Más aventuras', 'pt-br': '📖 Mais aventuras' },

  // ---- Case cards ---------------------------------------------------------
  'home.case_no': { en: 'Case No. {n}', fr: 'Affaire n° {n}', es: 'Caso n.º {n}', 'pt-br': 'Caso n.º {n}' },
  'home.file': { en: 'File {n}', fr: 'Dossier {n}', es: 'Expediente {n}', 'pt-br': 'Arquivo {n}' },
  'home.clues': { en: '{count} of {total} clues', fr: '{count} indice(s) sur {total}', es: '{count} de {total} pistas', 'pt-br': '{count} de {total} pistas' },
  'home.status.solved': { en: 'Solved', fr: 'Résolue', es: 'Resuelto', 'pt-br': 'Resolvido' },
  'home.status.in_progress': { en: 'In progress', fr: 'En cours', es: 'En curso', 'pt-br': 'Em andamento' },
  'home.status.not_started': { en: 'Not started', fr: 'Pas commencée', es: 'Sin empezar', 'pt-br': 'Não iniciado' },
  'home.cta.begin': { en: 'Begin investigation →', fr: 'Commencer l\'enquête →', es: 'Comenzar la investigación →', 'pt-br': 'Começar a investigação →' },
  'home.cta.continue': { en: 'Continue investigation →', fr: 'Poursuivre l\'enquête →', es: 'Continuar la investigación →', 'pt-br': 'Continuar a investigação →' },
  'home.cta.review': { en: 'Review case →', fr: 'Revoir l\'affaire →', es: 'Revisar el caso →', 'pt-br': 'Rever o caso →' },

  // ---- Story: The Counterfeit Countdown -----------------------------------
  'home.story.counterfeit-countdown.caseTitle': {
    en: 'The Counterfeit Countdown',
    fr: 'Le compte à rebours contrefait',
    es: 'La cuenta regresiva falsificada',
    'pt-br': 'A contagem regressiva falsificada'
  },
  'home.story.counterfeit-countdown.title': {
    en: 'Clara Denari and the Secret Agent: The Case of the Counterfeit Countdown',
    fr: 'Clara Denari et l\'Agent secret : L\'affaire du compte à rebours contrefait',
    es: 'Clara Denari y el Agente secreto: El caso de la cuenta regresiva falsificada',
    'pt-br': 'Clara Denari e o Agente Secreto: O caso da contagem regressiva falsificada'
  },
  'home.story.counterfeit-countdown.alt': {
    en: 'Clara Denari, a red-haired detective in a trench coat, studies a wristwatch through a loupe over a jewelry display case.',
    fr: 'Clara Denari, détective aux cheveux roux et en trench-coat, examine une montre à la loupe au-dessus d\'une vitrine de bijouterie.',
    es: 'Clara Denari, detective pelirroja con gabardina, examina un reloj de pulsera con una lupa sobre una vitrina de joyería.',
    'pt-br': 'Clara Denari, detetive ruiva de casaco trench, examina um relógio de pulso com uma lupa sobre uma vitrine de joalheria.'
  },
  'home.story.counterfeit-countdown.tagline': {
    en: "Midnight is coming for Maison Vesper. But the launch of the new Crepusculaire watch, the most expensive in history, has gone horribly awry. Clara Denari is on the case to repair the moment that might make or break the Maison's reputation. Can you help her fix the campaign before time runs out?",
    fr: "Minuit approche pour Maison Vesper. Mais le lancement de la nouvelle montre Crépusculaire, la plus chère de l'histoire, tourne au désastre. Clara Denari mène l'enquête pour réparer le moment qui peut faire ou défaire la réputation de la Maison. Pouvez-vous l'aider à remettre la campagne sur les rails avant la fin du temps imparti ?",
    es: 'La medianoche se acerca para Maison Vesper. Pero el lanzamiento del nuevo reloj Crepusculaire, el más caro de la historia, ha salido terriblemente mal. Clara Denari se pone manos a la obra para reparar el momento que puede consagrar o hundir la reputación de la Maison. ¿Puedes ayudarla a arreglar la campaña antes de que se acabe el tiempo?',
    'pt-br': 'A meia-noite se aproxima para a Maison Vesper. Mas o lançamento do novo relógio Crepusculaire, o mais caro da história, deu terrivelmente errado. Clara Denari está no caso para reparar o momento que pode consagrar ou arruinar a reputação da Maison. Você pode ajudá-la a consertar a campanha antes que o tempo acabe?'
  },

  // ---- Story: The Mysterious Transformations ------------------------------
  'home.story.mysterious-transformations.caseTitle': {
    en: 'The Mysterious Transformations',
    fr: 'Les Transformations Mystérieuses',
    es: 'Las Transformaciones Misteriosas',
    'pt-br': 'As Transformações Misteriosas'
  },
  'home.story.mysterious-transformations.title': {
    en: 'Clara Denari and the Mysterious Transformations',
    fr: 'Clara Denari et les Transformations Mystérieuses',
    es: 'Clara Denari y las Transformaciones Misteriosas',
    'pt-br': 'Clara Denari e as Transformações Misteriosas'
  },
  'home.story.mysterious-transformations.alt': {
    en: 'Clara Denari in a trench coat slips through a half-open wooden door, glancing back with a worried look.',
    fr: 'Clara Denari, en trench-coat, se glisse par une porte en bois entrouverte et jette un regard inquiet derrière elle.',
    es: 'Clara Denari, con gabardina, se cuela por una puerta de madera entreabierta y mira hacia atrás con gesto preocupado.',
    'pt-br': 'Clara Denari, de casaco trench, passa por uma porta de madeira entreaberta e olha para trás com ar preocupado.'
  },
  'home.story.mysterious-transformations.tagline': {
    en: 'A stolen necklace, a wild chase through Boston to discover clues to its whereabouts, and a moment for Clara Denari to make her reputation as the one who can see through images and solve the case, with your help.',
    fr: "Un collier volé, une course folle à travers Boston pour trouver des indices sur sa cachette, et l'occasion pour Clara Denari de se forger une réputation : celle qui sait voir à travers les images et résoudre l'affaire, avec votre aide.",
    es: 'Un collar robado, una frenética persecución por Boston para descubrir pistas sobre su paradero y la oportunidad de que Clara Denari se haga un nombre como quien sabe ver a través de las imágenes y resolver el caso, con tu ayuda.',
    'pt-br': 'Um colar roubado, uma perseguição frenética por Boston para descobrir pistas sobre seu paradeiro e a chance de Clara Denari ganhar fama como quem sabe enxergar através das imagens e resolver o caso, com a sua ajuda.'
  }
};
