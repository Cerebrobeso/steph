import { Project } from './portfolio.data';

const BASE = 'https://cerebrobeso.github.io/steph';
const image = `${BASE}/img/link-preview.jpg`;

export const seoData = {
  home: {
    title: 'Stefano Silvestro | Frontend Developer Angular & Ionic',
    description:
      'Stefano Silvestro, Frontend Developer a Brescia: app web e mobile con Angular, Ionic e TypeScript. Progetti, esperienza e competenze.',
    image,
    url: `${BASE}/`,
  },
  privacyIt: {
    title: 'Privacy policy | Stefano Silvestro',
    description: 'Questo sito non traccia i visitatori: niente analytics né cookie.',
    image,
    url: `${BASE}/privacy-policy-it/`,
  },
  privacyEn: {
    title: 'Privacy policy (EN) | Stefano Silvestro',
    description: 'This website does not track visitors: no analytics, no cookies.',
    image,
    url: `${BASE}/privacy-policy-en/`,
  },
};

export const projectSeo = (project: Project) => ({
  ...project.seo,
  image,
  url: `${BASE}/progetti/${project.id}/`,
});

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Stefano Silvestro',
  jobTitle: 'Frontend Developer Angular & Ionic',
  url: `${BASE}/`,
  image: `${BASE}/img/stefano-silvestro.jpg`,
  sameAs: [
    'https://linkedin.com/in/stefanosilvestroweb',
    'https://github.com/Cerebrobeso',
    'https://instagram.com/cerebrobeso',
  ],
  knowsAbout: [
    'Angular',
    'TypeScript',
    'Tailwind CSS',
    'Ionic',
    'Capacitor',
    'Joomla',
    'Figma',
    'PHP',
    'Symfony',
    'CI/CD',
    'Design',
  ],
};
