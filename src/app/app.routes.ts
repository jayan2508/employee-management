import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth-guard';
import { loginGuard } from './core/guard/login-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '',
    canActivate: [loginGuard],
    loadComponent: () => import('./layouts/auth-layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/pages/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/pages/register/register').then((m) => m.Register),
      },
    ],
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: 'admin/dashboard',
        loadComponent: () =>
          import('./features/components/admin/admin-dashboard/admin-dashboard').then(
            (m) => m.AdminDashboard,
          ),
      },
      {
        path: 'admin/user-management',
        loadComponent: () =>
          import('./features/components/admin/user-management/user-management').then(
            (m) => m.UserManagement,
          ),
      },
      {
        path: 'admin/client-details',
        loadComponent: () =>
          import('./features/components/admin/client-details/client-details').then(
            (m) => m.ClientDetails,
          ),
      },
      {
        path: 'admin/my-details',
        loadComponent: () =>
          import('./features/components/admin/my-details/my-details').then((m) => m.MyDetails),
      },
      {
        path: 'admin/user-profile',
        loadComponent: () =>
          import('./features/components/admin/user-profile/user-profile').then(
            (m) => m.UserProfile,
          ),
      },
      {
        path: 'admin/bill-management',
        loadComponent: () =>
          import('./features/components/admin/bill-management/bill-management').then(
            (m) => m.BillManagement,
          ),
      },
      {
        path: 'admin/my-cost',
        loadComponent: () =>
          import('./features/components/admin/my-cost/my-cost').then((m) => m.MyCost),
      },
      {
        path: 'user/dashboard',
        loadComponent: () =>
          import('./features/components/user/user-dashboard/user-dashboard').then(
            (m) => m.UserDashboard,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
