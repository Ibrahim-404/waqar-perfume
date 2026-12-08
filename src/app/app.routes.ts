import { Routes } from '@angular/router';
import { HomePage } from './features/home/home-page/home-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  {
    path: 'collection',
    loadComponent: () =>
      import('./features/collection/collection-page').then((m) => m.CollectionPage),
  },
  {
    path: 'scent/:slug',
    loadComponent: () =>
      import('./features/scent/scent-detail-page').then((m) => m.ScentDetailPage),
  },
  {
    path: 'finder',
    loadComponent: () => import('./features/finder/finder-page').then((m) => m.FinderPage),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about-page').then((m) => m.AboutPage),
  },
  { path: '**', redirectTo: '' },
];
