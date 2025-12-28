import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'rendez-vous', 
    pathMatch: 'full' 
  },
  { 
    path: 'rendez-vous', 
    loadComponent: () => import('./pages/rendez-vous-liste/rendez-vous-liste').then(m => m.RendezVousListe),
    title: 'Liste des rendez-vous'
  }
];