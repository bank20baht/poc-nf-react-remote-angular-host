import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./mfa/import/react-components/react-components.component').then(
        (m) => m.ReactComponentsComponent,
      ),
  },
];
