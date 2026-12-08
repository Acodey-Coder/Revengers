import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'REVENGERS — Official Comic Universe',
  },
  {
    path: 'comics/:slug',
    loadComponent: () =>
      import('./features/comics/comic-detail/comic-detail.component').then(
        (m) => m.ComicDetailComponent
      ),
    title: 'Chapter — REVENGERS',
  },
  {
    path: 'characters/:slug',
    loadComponent: () =>
      import('./features/characters/character-profile/character-profile.component').then(
        (m) => m.CharacterProfileComponent
      ),
    title: 'Character — REVENGERS',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
