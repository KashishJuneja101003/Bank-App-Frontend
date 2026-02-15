import { CommonModule } from "@angular/common";
import { TransactionService } from "../../core/services/transaction.service";
import { Transaction } from "../../shared/models/transaction.model";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { Component } from "@angular/core";
import { LogoutButtonComponent } from "../../shared/components/logout-button.component";

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, LogoutButtonComponent],
  template: `
  <div class="page-wrapper min-vh-100 pt-5">
   <!-- Header -->
    <div class="container d-flex justify-content-between align-items-center mb-5">
<h2 class="dashboard-title text-center mb-5">
          Clerk Dashboard
        </h2>
      <app-logout-button></ app-logout-button>
    </div>
  <div class="form-wrapper align-items-center py-5">
    <div class="container">
      <div class="glass-card p-5">

        <h3 class="form-title text-center mb-4">
          View Transactions
        </h3>

        <!-- Account Input & Load Button -->
        <div class="row g-3 mb-4">
          <div class="col-md-8">
            <input 
              type="text" 
              class="form-control custom-input form-control-lg" 
              placeholder="Enter Account Number" 
              [(ngModel)]="accountNumber">
          </div>
          <div class="col-md-4 d-grid">
            <button class="btn load-btn btn-lg w-100" (click)="load()">
              <i class="bi bi-search"></i> Load
            </button>
          </div>
        </div>

        <!-- Transactions Table -->
        <div class="table-responsive" *ngIf="transactions.length">
          <table class="table table-striped table-hover align-middle mb-0">
            <thead class="table-dark">
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>TimeStamp</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let t of transactions">
                <td>{{ t.transactionId }}</td>
                <td>{{ t.transactionType }}</td>
                <td>{{ t.amount | currency:'INR':'symbol' }}</td>
                <td>
                  <span 
                    class="badge" 
                    [ngClass]="{
                      'bg-success': t.transactionApprovalStatus === 'APPROVED',
                      'bg-warning text-dark': t.transactionApprovalStatus === 'PENDING',
                      'bg-danger': t.transactionApprovalStatus === 'DECLINED'
                    }">
                    {{ t.transactionApprovalStatus }}
                  </span>
                </td>
                <td>{{ t.timestamp | date:'medium'}}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- No transactions message (after Load clicked) -->
        <p *ngIf="loadingAttempted && !transactions.length" class="text-center text-muted mt-3">
          No transactions found for account {{ accountNumber }}.
        </p>

      </div>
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
    .form-wrapper {
      background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
      color: #fff;
    }

    .glass-card {
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.6);
      max-width: 900px;
      margin: auto;
    }

    .form-title {
      color: #f9d423;
      font-weight: 600;
    }

    .custom-input {
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 12px;
      color: #fff;
      height: 50px;
      padding: 0 15px;
    }

    .custom-input::placeholder {
      color: rgba(255,255,255,0.6);
    }

    .custom-input:focus {
      border-color: #f9d423;
      box-shadow: 0 0 8px rgba(249,212,35,0.4);
      background: rgba(255,255,255,0.12);
      color: #fff;
    }

    .load-btn {
      background: linear-gradient(45deg, #17a2b8, #20c997);
      border: none;
      padding: 12px;
      font-weight: 600;
      border-radius: 12px;
      transition: 0.3s ease;
      color: #000;
    }

    .load-btn:disabled {
      background: grey;
      cursor: not-allowed;
    }

    table.table {
      background: rgba(255,255,255,0.05);
      color: #fff;
      border-radius: 12px;
      overflow: hidden;
    }

    table.table th, table.table td {
      vertical-align: middle;
    }

    .badge {
      font-weight: 600;
    }

    p.text-muted {
      color: rgba(255,255,255,0.6);
    }
  `]
})
export class TransactionsComponent {

  accountNumber = '';
  transactions: Transaction[] = [];
  loadingAttempted = false; // track if Load button clicked

  constructor(private service: TransactionService) {}

  load() {
    if (!this.accountNumber) return;

    this.loadingAttempted = true;
    this.transactions = []; // clear previous results

    this.service.getByAccount(this.accountNumber)
      .subscribe({
        next: (res: Transaction[]) => this.transactions = res,
        error: () => this.transactions = [] // in case of error, show "No transactions"
      });
  }
}
