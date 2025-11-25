import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { GuestLayoutComponent } from './core/layouts/guest-layout/guest-layout.component';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { AUTH_ROUTES } from './features/auth/auth.routes';
import { NotFoundComponent } from './features/static-pages/not-found/not-found.component';
import { HOME_ROUTES } from './features/home/home.routes';

export const routes: Routes = [
  // main layout == user logged in
  {
    path: '',
    component: MainLayoutComponent,
    children: HOME_ROUTES,
  },
  //  authentication guards
  {
    path: '',
    component: AuthLayoutComponent,
    children: AUTH_ROUTES,
  },

  // {
  //   path: '',
  //   component: MainLayoutComponent,
  //   children: [
  //     {
  //       path: 'home',
  //       children: HOME_ROUTES,
  //     },
  //   ],
  // },

  // Guest layout == user is not registered nor logged in
  {
    path: 'guest',
    component: GuestLayoutComponent,
  },

  // not found routes lazy loaded
  {
    path: 'not-found',
    loadComponent: () =>
      import('./features/static-pages/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
    title: '404 - Page Not Found',
  },
  {
    path: '**',
    redirectTo: 'not-found',
  },
];
