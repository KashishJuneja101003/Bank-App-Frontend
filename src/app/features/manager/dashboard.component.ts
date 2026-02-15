import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { LogoutButtonComponent } from '../../shared/components/logout-button.component';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, LogoutButtonComponent],
  template: `
  <div class="page-wrapper min-vh-100 pt-3">
 <!-- Header -->
  <div class="container d-flex justify-content-between align-items-center py-3">
<h2 class="dashboard-title text-center mb-5">
        Manager Dashboard
      </h2>
    <app-logout-button></app-logout-button>
  </div>
  
  <div class="dashboard-wrapper min-vh-100 py-5">


    <!-- Dashboard Cards -->
    <div class="container">
      <div class="actions-grid">

        <a routerLink="pending" class="glass-card text-decoration-none">
          <i class="bi bi-clock-history action-icon"></i>
          <h5 class="card-title">Pending Transactions</h5>
          <p class="card-subtitle">Approve or review all pending transactions</p>
        </a>

        <a routerLink="employees" class="glass-card text-decoration-none">
          <i class="bi bi-people-fill action-icon"></i>
          <h5 class="card-title">Manage Employees</h5>
          <p class="card-subtitle">Add, edit, or remove employee accounts</p>
        </a>

      </div>

      <router-outlet class="mt-5"></router-outlet>
    </div>
</div>
  </div>
  `,
  styles: [`
    .page-wrapper {
  background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
  color: #fff;
  min-height: 100vh;
}
    /* Background */
    .dashboard-wrapper {
      background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
      color: #fff;
    }

    /* Header title */
    .dashboard-title {
      font-size: 2rem;
      font-weight: 700;
      color: #f9d423;
    }



    /* Grid layout */
    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 30px;
      max-width: 900px;
      margin: 0 auto;
    }

    /* Glass Cards */
    .glass-card {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 12px;
      padding: 25px 15px;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(20px);
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      color: #fff;
      transition: all 0.3s ease;
      text-align: center;
      min-height: 160px;
    }

    .glass-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 35px rgba(249, 212, 35, 0.3);
    }

    /* Icon */
    .action-icon {
      font-size: 2.5rem;
      color: #f9d423;
      transition: 0.3s ease;
    }

    .glass-card:hover .action-icon {
      transform: scale(1.15);
      color: #ff4e50;
    }

    /* Card text */
    .card-title {
      margin: 0;
      font-size: 1.4rem;
      font-weight: 600;
      color: #f9d423;
    }

    .card-subtitle {
      margin: 0;
      font-size: 0.9rem;
      color: rgba(255,255,255,0.6);
      text-align: center;
    }

  `]
})
export class DashboardComponent {

  constructor(private auth: AuthService,
              private router: Router) {}
}
