export type Lang = 'it' | 'en';

type Text = Record<Lang, string>;

/** One entry gives a card on the home page and its own page under /progetti/<id> */
export interface Project {
  id: string;
  title: string;
  eyebrow: Text;
  description: Text;
  stack: string;
  image: string;
  /** Tailwind object-position used when the screenshot is cropped */
  imagePosition: string;
  imageAlt: Text;
  lead: Text;
  seo: { title: string; description: string };
  live?: { url: string; label: Text };
  code: string;
  blocks: { title: Text; text: Text }[];
}

const projects: Project[] = [
  {
    id: 'registro',
    title: 'Registro',
    eyebrow: { it: 'Web app · finanze personali', en: 'Web app · personal finance' },
    description: {
      it: 'Entrate e uscite con inserimento rapido, categorie configurabili, grafici e patrimonio.',
      en: 'Income and expenses with quick entry, configurable categories, charts and net worth.',
    },
    stack: 'Angular · Spartan · Supabase · ECharts',
    image: 'img/registro.png',
    imagePosition: 'object-top',
    imageAlt: {
      it: 'Schermata dei movimenti di Registro con i totali del mese',
      en: 'Registro transactions screen with the monthly totals',
    },
    lead: {
      it: 'Una web app per tenere sotto controllo le finanze personali: movimenti, spese ricorrenti, grafici e patrimonio. Si installa sul telefono come un’app.',
      en: 'A web app to keep personal finances under control: transactions, recurring expenses, charts and net worth. It installs on the phone like an app.',
    },
    seo: {
      title: 'Registro, app per le finanze personali | Stefano Silvestro',
      description:
        'Registro: web app installabile per entrate, uscite, spese ricorrenti, grafici e patrimonio, con Angular 22 e Supabase.',
    },
    live: {
      url: 'https://cerebrobeso.github.io/budget-app/',
      label: { it: 'Apri l’app (serve un account)', en: 'Open the app (account required)' },
    },
    code: 'https://github.com/Cerebrobeso/budget-app',
    blocks: [
      {
        title: { it: 'Tecnologie', en: 'Technologies' },
        text: {
          it: 'Angular 22, spartan-ng, Tailwind CSS 4, Supabase, Apache ECharts e service worker.',
          en: 'Angular 22, spartan-ng, Tailwind CSS 4, Supabase, Apache ECharts and a service worker.',
        },
      },
      {
        title: { it: 'Cosa fa', en: 'What it does' },
        text: {
          it: 'Movimenti con filtri e ricerca, spese ricorrenti, import di estratti conto da CSV e PDF, export e sezione patrimonio.',
          en: 'Transactions with filters and search, recurring expenses, bank statement import from CSV and PDF, export and a net worth section.',
        },
      },
      {
        title: { it: 'Architettura', en: 'Architecture' },
        text: {
          it: 'Componenti standalone e signal. L’accesso ai dati passa da un’interfaccia repository, implementata su Supabase.',
          en: 'Standalone components and signals. Data access goes through a repository interface, implemented on Supabase.',
        },
      },
      {
        title: { it: 'Grafici', en: 'Charts' },
        text: {
          it: 'Andamento per periodo, ripartizione per categoria e diagramma di Sankey da entrate a uscite.',
          en: 'Trends over time, breakdown by category and a Sankey diagram from income to expenses.',
        },
      },
    ],
  },
  {
    id: 'solitario',
    title: 'Solitario',
    eyebrow: { it: 'Gioco web · open source', en: 'Web game · open source' },
    description: {
      it: 'Klondike Solitaire in Angular 21, sviluppato con l’assistenza di Claude Code.',
      en: 'Klondike Solitaire in Angular 21, built with the help of Claude Code.',
    },
    stack: 'Angular · CDK · Tailwind · Vitest',
    image: 'img/solitario.png',
    imagePosition: 'object-left-top',
    imageAlt: {
      it: 'Schermata del gioco del solitario con sette colonne di carte',
      en: 'Screenshot of the solitaire game with seven columns of cards',
    },
    lead: {
      it: 'Un clone del classico Klondike Solitaire costruito con Angular 21 e sviluppato con l’assistenza di Claude Code.',
      en: 'A clone of the classic Klondike Solitaire built with Angular 21 with the help of Claude Code.',
    },
    seo: {
      title: 'Solitario in Angular 21 | Stefano Silvestro',
      description:
        'Klondike Solitaire costruito con Angular 21, CDK e Tailwind: tecnologie, architettura e processo di sviluppo con 94 test.',
    },
    live: {
      url: 'https://cerebrobeso.github.io/solitaire-game/',
      label: { it: 'Gioca online', en: 'Play online' },
    },
    code: 'https://github.com/Cerebrobeso/solitaire-game',
    blocks: [
      {
        title: { it: 'Tecnologie', en: 'Technologies' },
        text: {
          it: 'Angular 21, Angular CDK, Tailwind CSS v4, TypeScript, Vitest e Lucide.',
          en: 'Angular 21, Angular CDK, Tailwind CSS v4, TypeScript, Vitest and Lucide.',
        },
      },
      {
        title: { it: 'Il gioco', en: 'The game' },
        text: {
          it: 'Mazzo da 52 carte mescolato con Fisher-Yates, sette colonne, quattro fondamenta e drag & drop con validazione, anche di intere sequenze.',
          en: 'A 52-card deck shuffled with Fisher-Yates, seven columns, four foundations and validated drag & drop, including whole sequences.',
        },
      },
      {
        title: { it: 'Architettura', en: 'Architecture' },
        text: {
          it: 'Componenti standalone e stato gestito solo con signal() e computed(). Il CDK controlla ogni mossa prima del rilascio.',
          en: 'Standalone components and state handled only with signal() and computed(). The CDK checks every move before the drop.',
        },
      },
      {
        title: { it: 'Processo', en: 'Process' },
        text: {
          it: 'Pair programming con Claude Code. I 94 test unitari sono stati scritti con gli agenti, che hanno corretto anche due test già rotti.',
          en: 'Pair programming with Claude Code. The 94 unit tests were written with agents, which also fixed two tests that were already broken.',
        },
      },
    ],
  },
  {
    id: 'spotify-ytmusic',
    title: 'Spotify → YouTube Music',
    eyebrow: { it: 'Strumento locale · open source', en: 'Local tool · open source' },
    description: {
      it: 'Copia una playlist Spotify in una nuova playlist YouTube Music, da interfaccia web.',
      en: 'Copies a Spotify playlist into a new YouTube Music playlist, from a web interface.',
    },
    stack: 'Python · Flask · ytmusicapi',
    image: 'img/spotify-ytmusic.png',
    imagePosition: 'object-top',
    imageAlt: {
      it: 'Schermata iniziale dell’app con il campo per il link della playlist Spotify',
      en: 'Start screen of the app with the field for the Spotify playlist link',
    },
    lead: {
      it: 'Una piccola app che gira sul proprio computer e ricrea su YouTube Music una playlist di Spotify, scegliendo brano per brano la versione giusta.',
      en: 'A small app that runs on your own computer and rebuilds a Spotify playlist on YouTube Music, choosing the right version track by track.',
    },
    seo: {
      title: 'Da Spotify a YouTube Music | Stefano Silvestro',
      description:
        'Piccola app Python che copia una playlist Spotify su YouTube Music, in locale e con le proprie credenziali.',
    },
    code: 'https://github.com/Cerebrobeso/spotify-to-ytmusic',
    blocks: [
      {
        title: { it: 'Tecnologie', en: 'Technologies' },
        text: {
          it: 'Python, Flask, spotipy e ytmusicapi.',
          en: 'Python, Flask, spotipy and ytmusicapi.',
        },
      },
      {
        title: { it: 'Cosa fa', en: 'What it does' },
        text: {
          it: 'Legge la playlist da un link, da CSV, JSON o da una lista incollata, cerca ogni brano e crea la playlist.',
          en: 'Reads the playlist from a link, CSV, JSON or a pasted list, searches every track and creates the playlist.',
        },
      },
      {
        title: { it: 'Scelta dei brani', en: 'Track matching' },
        text: {
          it: 'Per ogni brano propone i migliori risultati: si decide quali portare e quale versione, evitando remix e live indesiderati.',
          en: 'For every track it suggests the best results: you decide which to bring over and which version, avoiding unwanted remixes and live takes.',
        },
      },
      {
        title: { it: 'Privacy', en: 'Privacy' },
        text: {
          it: 'Gira in locale: le credenziali restano sul proprio computer e non passano da server esterni.',
          en: 'It runs locally: credentials stay on your own computer and go through no external server.',
        },
      },
    ],
  },
];

export const portfolioData = {
  personal: {
    name: 'Stefano Silvestro',
    title: 'Frontend Developer',
    location: {
      it: 'Brescia, Italia',
      en: 'Brescia, Italy',
    },
  },
  social: {
    linkedin: 'https://linkedin.com/in/stefanosilvestroweb',
    github: 'https://github.com/Cerebrobeso',
    instagram: 'https://instagram.com/cerebrobeso',
  },
  intro: {
    it: "Sono un Frontend Developer con oltre 5 anni di esperienza nello sviluppo di applicazioni web e mobile, specializzato in Angular, Ionic/Capacitor e TypeScript. Ho pubblicato una libreria Angular open-source per l'integrazione di Stripe e risolto problematiche avanzate di CI/CD, conformità agli store e deep linking multi-brand.",
    en: "I am a Frontend Developer with over 5 years of experience developing web and mobile applications, specialized in Angular, Ionic/Capacitor and TypeScript. I've published an open-source Angular library for Stripe integration and solved advanced CI/CD, store-compliance and multi-brand deep linking challenges.",
  },
  areas: [
    {
      eyebrow: 'Angular · Ionic',
      title: { it: 'Sviluppo frontend e mobile', en: 'Frontend & mobile development' },
      text: {
        it: 'Applicazioni web e mobile con UI in Tailwind, testate con Vitest e Cypress per ridurre le regressioni.',
        en: 'Web and mobile applications with a Tailwind UI, tested with Vitest and Cypress to reduce regressions.',
      },
    },
    {
      eyebrow: 'Joomla',
      title: { it: 'CMS e siti web', en: 'CMS & websites' },
      text: {
        it: 'Siti aziendali e per clienti, con template custom e override di moduli.',
        en: 'Company and client websites, with custom templates and module overrides.',
      },
    },
    {
      eyebrow: 'Figma',
      title: { it: 'Design', en: 'Design' },
      text: { it: 'Realizzazione di layout e interfacce.', en: 'Layout and interface design.' },
    },
    {
      eyebrow: 'CI/CD',
      title: { it: 'DevOps e rilasci', en: 'DevOps & releases' },
      text: {
        it: 'Problematiche avanzate di CI/CD, policy di Google Play, versioning semantico e rilasci su Plesk, App Store e Google Play.',
        en: 'Advanced CI/CD issues, Google Play policies, semantic versioning and releases on Plesk, App Store and Google Play.',
      },
    },
    {
      eyebrow: 'Stripe',
      title: { it: 'Librerie open-source', en: 'Open-source libraries' },
      text: {
        it: 'Libreria Angular per l’integrazione di Stripe, con adapter nativo per Capacitor.',
        en: 'Angular library for Stripe integration, with a native Capacitor adapter.',
      },
    },
    {
      eyebrow: 'Claude Code',
      title: { it: 'AI-assisted development', en: 'AI-assisted development' },
      text: {
        it: 'Configurazione MCP e subagenti dedicati per velocizzare sviluppo, testing e code review.',
        en: 'MCP configuration and dedicated subagents to speed up development, testing and code review.',
      },
    },
    {
      eyebrow: 'Symfony · PHP',
      title: { it: 'Backend', en: 'Backend' },
      text: {
        it: 'Contributi su API Symfony/PHP, test con Postman, basi MySQL/MariaDB.',
        en: 'Contributions to Symfony/PHP APIs, testing with Postman, MySQL/MariaDB basics.',
      },
    },
    {
      eyebrow: 'Social',
      title: { it: 'Social media', en: 'Social media' },
      text: {
        it: 'Gestione dei canali social aziendali.',
        en: 'Management of company social media channels.',
      },
    },
  ],
  profile: {
    eyebrow: { it: 'Profilo', en: 'Profile' },
    title: { it: 'Descrizione professionale', en: 'Professional description' },
    text: {
      it: 'Collego design, pianificazione di architetture complesse e sviluppo, lungo l’intero ciclo di vita del progetto.',
      en: 'I connect design, complex architecture planning and development across the whole project lifecycle.',
    },
  },
  tools: [
    'Angular',
    'Ionic',
    'Capacitor',
    'TypeScript',
    'Tailwind',
    'Figma',
    'Symfony',
    'Vitest',
    'Cypress',
  ],
  marquee: {
    it: [
      'App web',
      'App mobile',
      'Design di interfacce',
      'Librerie open source',
      'CI/CD',
      'Siti Joomla',
    ],
    en: [
      'Web apps',
      'Mobile apps',
      'Interface design',
      'Open source libraries',
      'CI/CD',
      'Joomla sites',
    ],
  },
  experience: [
    {
      company: 'KerberosWeb di Galanti Matteo',
      role: {
        it: 'Web Application Developer',
        en: 'Web Application Developer',
      },
      duration: {
        it: '2020 - Presente',
        en: '2020 - Now',
      },
      description: {
        it: 'Applicazioni web e mobile, siti Joomla e interfacce in Figma, con testing, CI/CD, rilasci sugli store e contributi backend.',
        en: 'Web and mobile applications, Joomla websites and Figma interfaces, with testing, CI/CD, store releases and backend contributions.',
      },
    },
    {
      company: 'Accademia Santa Giulia',
      role: {
        it: "Laurea in Web e Comunicazione d'Impresa",
        en: 'Web and Corporate Communication Degree',
      },
      duration: {
        it: '2020',
        en: '2020',
      },
      description: {
        it: 'Laurea in web marketing e web design.',
        en: 'Web marketing and web design degree.',
      },
    },
    {
      company: 'Binarreda',
      role: {
        it: 'Web Designer',
        en: 'Web Designer',
      },
      duration: {
        it: '2019',
        en: '2019',
      },
      description: {
        it: 'Creazione del dominio, costruzione e personalizzazione sito web con WordPress, importazione dei contenuti dal vecchio sito.',
        en: 'Domain creation, website building and customization with WordPress, content import from the old website.',
      },
    },
    {
      company: 'Progetto Tangram',
      role: {
        it: 'Web Designer',
        en: 'Web Designer',
      },
      duration: {
        it: '2018',
        en: '2018',
      },
      description: {
        it: 'Aggiornamento e manutenzione del sito web, aggiornamento SEO, gestione della prenotazione dei corsi e aggiornamento della grafica e social.',
        en: 'Website updates and maintenance, SEO updates, course booking management, and graphics and social media updates.',
      },
    },
  ],
  skills: [
    {
      title: 'title.frontend',
      items: [
        {
          name: 'Angular',
          level: 3,
        },
        {
          name: 'Framework Ionic e Capacitor',
          level: 3,
        },
        {
          name: 'Vitest component/unit testing',
          level: 2,
        },
        {
          name: 'Cypress E2E testing',
          level: 2,
        },
        {
          name: 'Tailwind',
          level: 2,
        },
      ],
    },
    {
      title: 'title.design',
      items: [
        {
          name: 'Adobe Illustrator',
          level: 3,
        },
        {
          name: 'Adobe Photoshop',
          level: 2,
        },
        {
          name: 'Figma',
          level: 2,
        },
      ],
    },
    {
      title: 'title.backend',
      items: [
        {
          name: 'Symfony',
          level: 2,
        },
        {
          name: 'Postman',
          level: 2,
        },
        {
          name: 'MariaDB',
          level: 2,
        },
      ],
    },
    {
      title: 'title.integration',
      items: [
        {
          name: 'Git',
          level: 2,
        },
        {
          name: 'Jenkins CI/CD',
          level: 1,
        },
        {
          name: 'Claude Code (AI-assisted development)',
          level: 2,
        },
      ],
    },
    {
      title: 'title.cms',
      items: [
        {
          name: 'Joomla',
          level: 2,
        },
        {
          name: 'WordPress',
          level: 2,
        },
      ],
    },
  ],
  projects,
};
