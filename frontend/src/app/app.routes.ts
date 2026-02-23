import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'El Reto Mundial · Inicio'
  },
  {
    path: 'predicciones',
    loadComponent: () => import('./features/predictions/predictions.component').then((m) => m.PredictionsComponent),
    title: 'Motor de predicciones'
  },
  {
    path: 'fantasy',
    loadComponent: () => import('./features/fantasy/fantasy.component').then((m) => m.FantasyComponent),
    title: 'Fantasy táctico'
  },
  {
    path: 'ligas',
    loadComponent: () => import('./features/leagues/leagues.component').then((m) => m.LeaguesComponent),
    title: 'Ligas privadas y corporativas'
  },
  {
    path: 'marketplace',
    loadComponent: () => import('./features/marketplace/marketplace.component').then((m) => m.MarketplaceComponent),
    title: 'Marketplace y monetización'
  },
  {
    path: 'corporativo',
    loadComponent: () => import('./features/corporate/corporate.component').then((m) => m.CorporateComponent),
    title: 'Soluciones corporativas'
  },
  { path: '**', redirectTo: '' }
];
