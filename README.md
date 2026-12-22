# Portfolio

Il mio portfolio personale: <https://cerebrobeso.github.io/steph/>

Sito statico in italiano e inglese, con una pagina per ogni progetto. Non usa analytics né cookie.

## Tecnologie

- **Angular 22**: componenti standalone, signals, prerendering di tutte le pagine
- **Tailwind CSS 4**, con palette e scala tipografica in `src/styles.css`
- **spartan-ng** e icone **Lucide** (`@ng-icons/lucide`)
- **ngx-translate** per italiano e inglese
- **Vitest** e **ESLint**
- **GitHub Pages**, con pubblicazione tramite GitHub Actions

## Comandi

Serve Node 24, la versione usata in CI.

```bash
npm install
npm start              # sviluppo su http://localhost:4200
npm test               # test
npm run lint           # lint
npm run build:github   # build di produzione + sitemap.xml in dist/steph/browser
```

## Struttura

```
src/app/
  core/components/     header, footer, riquadro contatti, scheda progetto
  features/            home, pagina progetto, privacy policy
  data/                contenuti (portfolio.data.ts) e meta tag (seo.data.ts)
  shared/              banner privacy e servizi (lingua, SEO, traduzioni)
public/i18n/           testi dell'interfaccia (it.json, en.json)
public/img/            immagini e schermate dei progetti
scripts/sitemap.mjs    genera la sitemap dalle pagine prerenderizzate
```

## Aggiungere un progetto

1. Metti la schermata in `public/img/`.
2. Aggiungi una voce a `projects` in `src/app/data/portfolio.data.ts`.

Scheda in Home, pagina `/progetti/<id>`, meta tag e sitemap si creano da soli. Il riquadro in evidenza in cima alla Home è invece scritto a mano in `src/app/features/home/home.html`.

## Email di contatto

L'indirizzo non compare in chiaro: è codificato in base64 in `src/app/core/components/contact/contact.ts` e il link `mailto:` viene creato solo al clic. Per cambiarlo, genera il nuovo valore con `btoa('nome@dominio.it')` nella console del browser.

È una protezione contro i bot più semplici, non una cifratura.

## Pubblicazione

Ogni push su `main` pubblica il sito (`.github/workflows/main.yml`).

Per creare una versione, con changelog e tag:

```bash
npm run release -- --release-as patch   # oppure minor, major
git push --follow-tags origin main
```
