import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/signup.component')
        .then(m => m.SignupComponent)
  },

  {
    path: 'clerk',
    canActivate: [roleGuard],
    data: { role: 'CLERK' },
    loadChildren: () =>
      import('./features/clerk/clerk.routes')
        .then(m => m.CLERK_ROUTES)
  },

  {
    path: 'manager',
    canActivate: [roleGuard],
    data: { role: 'MANAGER' },
    loadChildren: () =>
      import('./features/manager/manager.routes')
        .then(m => m.MANAGER_ROUTES)
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
