import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { AuthService } from '../../core/services/auth.service';
import { LogoutButtonComponent } from "../../shared/components/logout-button.component";

@Component({
  standalone: true,
  imports: [RouterModule, CommonModule, LogoutButtonComponent],
  template: `
    <div class="dashboard-wrapper min-vh-100 py-5">
      <div class="container">

      <!-- Header -->
    <div class="container d-flex justify-content-between align-items-center mb-5">
<h2 class="dashboard-title text-center mb-5">
          Clerk Dashboard
        </h2>
      <app-logout-button></ app-logout-button>
    </div>

        <!-- Dashboard Options -->
        <div class="actions-grid">
          <a
            *ngFor="let action of clerkActions"
            [routerLink]="action.route"
            class="glass-card text-decoration-none"
          >
            <i class="bi {{ action.icon }} action-icon"></i>
            <h5 class="card-title">{{ action.label }}</h5>
          </a>
        </div>

        <router-outlet class="mt-5"></router-outlet>

      </div>
    </div>
  `,
  styles: [`

  
    /* Background */
    .dashboard-wrapper {
      background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
      color: #fff;
    }

    /* Title */
    .dashboard-title {
      font-size: 2.3rem;
      font-weight: 700;
      letter-spacing: 1px;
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
      height: 150px;                
      display: flex;
      flex-direction: column;
      justify-content: center;     
      align-items: center;
      gap: 12px;                    

      border-radius: 20px;
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(20px);
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      transition: all 0.3s ease;
      color: #fff;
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
      letter-spacing: 0.5px;
      text-align: center;
    }

  `]
})
export class DashboardComponent {
constructor(private auth: AuthService,
              private router: Router) {}
  clerkActions = [
    { label: 'Create Account', route: 'create-account', icon: 'bi-person-plus' },
    { label: 'Deposit', route: 'deposit', icon: 'bi-cash-stack' },
    { label: 'Withdraw', route: 'withdraw', icon: 'bi-wallet2' },
    { label: 'Transfer', route: 'transfer', icon: 'bi-arrow-left-right' },
    { label: 'View Transactions', route: 'transactions', icon: 'bi-journal-text' },
  ];

}
