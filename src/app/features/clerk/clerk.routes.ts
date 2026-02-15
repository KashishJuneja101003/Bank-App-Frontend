import { Routes } from '@angular/router';

export const CLERK_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./dashboard.component').then(m => m.DashboardComponent) },
  { path: 'create-account', loadComponent: () => import('./create-account.component').then(m => m.CreateAccountComponent) },
  { path: 'deposit', loadComponent: () => import('./deposit.component').then(m => m.DepositComponent) },
  { path: 'withdraw', loadComponent: () => import('./withdraw.component').then(m => m.WithdrawComponent) },
  { path: 'transfer', loadComponent: () => import('./transfer.component').then(m => m.TransferComponent) },
  { path: 'transactions', loadComponent: () => import('./transactions.component').then(m => m.TransactionsComponent) }
];
