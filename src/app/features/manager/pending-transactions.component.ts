import { CommonModule } from "@angular/common";
import { ManagerService } from "../../core/services/manager.service";
import { Transaction } from "../../shared/models/transaction.model";
import { Component } from "@angular/core";
import { LogoutButtonComponent } from "../../shared/components/logout-button.component";

@Component({
  standalone: true,
  imports: [CommonModule, LogoutButtonComponent],
  template: `
  <div class="page-wrapper min-vh-100 pt-5">
   <!-- Header -->
    <div class="container d-flex justify-content-between align-items-center mb-5">
<h2 class="dashboard-title text-center mb-5">
          Manager Dashboard
        </h2>
      <app-logout-button></app-logout-button>
    </div>
  <div class="transactions-wrapper d-flex justify-content-center fade-in">
    <div class="glass-card p-4 w-100 mt-5" style="max-width: 900px;">
      
      <h4 class="section-title text-center mb-4">Pending Transactions</h4>

      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark">
            <tr>
              <th scope="col">Transaction ID</th>
              <th scope="col">Amount</th>
              <th scope="col" class="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let txn of transactions" class="fade-in-delay">
              <td>{{ txn.transactionId }}</td>
              <td>{{ txn.amount | currency:'INR':'symbol' }}</td>
              <td class="text-center">
                <button 
                  class="btn btn-success btn-sm me-2 action-btn" 
                  (click)="approve(txn.transactionId)">
                  <i class="bi bi-check-circle"></i> Approve
                </button>
                <button 
                  class="btn btn-danger btn-sm action-btn" 
                  (click)="decline(txn.transactionId)">
                  <i class="bi bi-x-circle"></i> Decline
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p *ngIf="!transactions.length" class="text-center text-muted mt-3">
        No pending transactions.
      </p>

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
    /* Wrapper with fade-in animation */
    .transactions-wrapper {
      background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
      padding-bottom: 50px;
      opacity: 0;
    }

    /* Section title */
    .section-title {
      color: #f9d423;
      font-weight: 600;
      font-size: 1.6rem;
    }

    /* Glassmorphic card */
    .glass-card {
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 30px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      color: #fff;
      transition: transform 0.3s;
    }

    .glass-card:hover {
      transform: translateY(-5px);
    }

    /* Table header accent */
    .table thead th {
      color: #f9d423;
      font-weight: 600;
    }

    /* Table row hover */
    .table tbody tr:hover {
      background: rgba(249, 212, 35, 0.08);
    }

    /* Action buttons */
    .action-btn {
      font-weight: 500;
      border-radius: 50px;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: 40px;
      font-size: 0.9rem;
      letter-spacing: 0.3px;
    }

    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    }

    /* Muted text */
    .text-muted {
      color: rgba(255,255,255,0.6);
    }

    /* Fade-in animations */
    .fade-in { animation: fadeIn 1s ease forwards; }
    .fade-in-delay { animation: fadeIn 1s 0.3s ease forwards; }

    @keyframes fadeIn {
      to { opacity: 1; }
    }
  `]
})
export class PendingTransactionsComponent {

  transactions: Transaction[] = [];

  constructor(private managerService: ManagerService) {
    this.load();
  }

  load() {
    this.managerService.getPendingTransactions()
      .subscribe(res => this.transactions = res);
  }

  approve(id: string) {
    this.managerService.approve(id)
      .subscribe(() => this.load());
  }

  decline(id: string) {
    this.managerService.decline(id)
      .subscribe(() => this.load());
  }
}
