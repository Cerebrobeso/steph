import { Routes } from '@angular/router';
import { portfolioData } from './data/portfolio.data';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/home.routes').then((m) => m.homeRoutes),
  },
  ...portfolioData.projects.map(({ id }) => ({
    path: `progetti/${id}`,
    loadComponent: () => import('./features/project/project-page').then((m) => m.ProjectPage),
    data: { id },
  })),
  {
    path: 'privacy-policy-it',
    loadChildren: () =>
      import('./features/privacy-policy/privacy-page-it/privacy-page.routes').then(
        (m) => m.privacyPageRoutes,
      ),
  },
  {
    path: 'privacy-policy-en',
    loadChildren: () =>
      import('./features/privacy-policy/privacy-page-en/privacy-page.routes').then(
        (m) => m.privacyPageRoutes,
      ),
  },
  { path: '**', redirectTo: '' },
];
