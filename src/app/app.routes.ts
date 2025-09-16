import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'profil-parent',
    loadComponent: () =>
      import('./account/account.component').then((m) => m.AccountComponent),
  },
  {
    path: 'children',
    loadComponent: () =>
      import('./children/children.component').then((m) => m.ChildrenComponent),
  },
  {
    path: 'paiements',
    loadComponent: () =>
      import('./payments/payments.component').then((m) => m.PaymentsComponent),
  },
  {
    path: 'présences',
    loadComponent: () =>
      import('./attendances/attendances.component').then((m) => m.AttendancesComponent),
  },
  {
    path: 'activities',
    loadComponent: () =>
      import('./activities/activities.component').then((m) => m.ActivitiesComponent),
  },
  {
    path: '',
    redirectTo: 'profil-parent',
    pathMatch: 'full',
  },
];
