import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { TransactionService } from "../../core/services/transaction.service";
import { LogoutButtonComponent } from "../../shared/components/logout-button.component";

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LogoutButtonComponent],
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
          Transfer Money
        </h3>

        <div class="toast-success" *ngIf="showSuccess">
          {{ successMessage }}
        </div>

        <div class="toast-error" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()">

          <div class="mb-3">
            <input class="form-control custom-input"
                   placeholder="From Account Number"
                   formControlName="fromAccountNumber">
            <small class="error" *ngIf="isInvalid('fromAccountNumber')">
              From account number is required
            </small>
          </div>

          <div class="mb-3">
            <input class="form-control custom-input"
                   placeholder="To Account Number"
                   formControlName="toAccountNumber">
            <small class="error" *ngIf="isInvalid('toAccountNumber')">
              To account number is required
            </small>
          </div>

          <div class="mb-3">
            <input type="number"
                   class="form-control custom-input"
                   placeholder="Amount"
                   formControlName="amount">
            <small class="error" *ngIf="isInvalid('amount')">
              Enter an amount greater than 0
            </small>
          </div>

          <button class="btn transfer-btn w-100 mt-3"
                  [disabled]="form.invalid">
            <i class="bi bi-arrow-left-right"></i> Transfer
          </button>

        </form>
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
      max-width: 500px;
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

    .transfer-btn {
      background: linear-gradient(45deg, #f9d423, #ffae42);
      border: none;
      padding: 12px;
      font-weight: 600;
      border-radius: 12px;
      transition: 0.3s ease;
      color: #000;
    }

    .transfer-btn:disabled {
      background: grey;
      cursor: not-allowed;
    }

    .error {
      color: #ff4e50;
      font-size: 0.85rem;
    }

    .toast-success {
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(45deg, #28a745, #20c997);
      color: white;
      padding: 15px 25px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      font-weight: 600;
      animation: slideIn 0.4s ease;
      z-index: 1000;
    }

    .toast-error {
      position: fixed;
      top: 80px;
      right: 20px;
      background: linear-gradient(45deg, #ff4e50, #dc3545);
      color: white;
      padding: 15px 25px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      font-weight: 600;
      animation: slideIn 0.4s ease;
      z-index: 1000;
    }

    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class TransferComponent {

  form = this.fb.group({
    fromAccountNumber: ['', Validators.required],
    toAccountNumber: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]]
  });

  showSuccess = false;
  successMessage = '';
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder,
              private service: TransactionService) {}

  isInvalid(controlName: string) {
    const control = this.form.get(controlName);
    return control?.invalid && control?.touched;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { fromAccountNumber, toAccountNumber, amount } = this.form.value;
    this.service.transfer(fromAccountNumber!, toAccountNumber!, amount!)
      .subscribe({
        next: () => {
          this.showSuccess = true;
          this.errorMessage = null;
          this.successMessage = "Transfer Successful!";
          setTimeout(() => {
            this.showSuccess = false;
            this.form.reset({ fromAccountNumber: '', toAccountNumber: '', amount: 0 });
          }, 3000);
        },
        error: (err) => {
          console.error(err);
          this.showSuccess = false;
          this.errorMessage = err.error?.message || "Transfer Failed. Please try again.";
          setTimeout(() => this.errorMessage = null, 4000);
        }
      });
  }
}
