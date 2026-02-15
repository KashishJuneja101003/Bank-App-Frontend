import { Routes } from '@angular/router';

export const MANAGER_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./dashboard.component').then(m => m.DashboardComponent) },
  { path: 'pending', loadComponent: () => import('./pending-transactions.component').then(m => m.PendingTransactionsComponent) },
  { path: 'employees', loadComponent: () => import('./employees.component').then(m => m.EmployeesComponent) }
];
