import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { AccountService } from "../../core/services/account.service";
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LogoutButtonComponent } from "../../shared/components/logout-button.component";

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LogoutButtonComponent],
  template: `
  <div class="page-wrapper min-vh-100 pt-3">
   <!-- Header -->
    <div class="container d-flex justify-content-between align-items-center ">
<h2 class="dashboard-title text-center mb-5">
          Clerk Dashboard
        </h2>
      <app-logout-button></ app-logout-button>
    </div>
  <div class="form-wrapper  align-items-center ">
  <div class="container">
      <div class="glass-card p-5">
        <h3 class="form-title text-center mb-4">
          Create New Account
        </h3>

        <div class="toast-success" *ngIf="showSuccess">
  Account Created Successfully
</div>

<div class="toast-error" *ngIf="errorMessage">
  {{ errorMessage }}
</div>

<small class="error"
       *ngIf="form.get('panNumber')?.errors?.['duplicate']">
  {{ form.get('panNumber')?.getError('duplicate') }}
</small>


<small class="error"
       *ngIf="form.get('email')?.errors?.['duplicate']">
  {{ form.get('email')?.getError('duplicate') }}
</small>


<small class="error"
       *ngIf="form.get('aadharNumber')?.errors?.['duplicate']">
  {{ form.get('aadharNumber')?.getError('duplicate') }}
</small>




        <form [formGroup]="form" (ngSubmit)="submit()">

          <!-- PERSONAL INFO -->
          <h6 class="section-title">Personal Information</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <input class="form-control custom-input"
                     placeholder="Owner Name"
                     formControlName="ownerName">
              <small class="error" *ngIf="isInvalid('ownerName')">
                Owner name is required
              </small>
            </div>

            <div class="col-md-6">
              <input class="form-control custom-input"
                     type="number"
                     placeholder="Balance"
                     formControlName="balance">
              <small class="error" *ngIf="isInvalid('balance')">
                Balance is required
              </small>
            </div>

            <div class="col-md-6">
              <input class="form-control custom-input"
                     type="date"
                     formControlName="dateOfBirth">
              <small class="error" *ngIf="isInvalid('dateOfBirth')">
                Date of birth is required
              </small>
            </div>

            <div class="col-md-6">
              <select class="form-select custom-input"
                      formControlName="ownerGender">
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
              <small class="error" *ngIf="isInvalid('ownerGender')">
                Gender is required
              </small>
            </div>
          </div>

          <!-- ACCOUNT DETAILS -->
          <h6 class="section-title mt-4">Account Details</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <select class="form-select custom-input"
                      formControlName="accountType">
                <option value="">Select Type</option>
                <option value="SAVINGS">Savings</option>
                <option value="CURRENT">Current</option>
              </select>
              <small class="error" *ngIf="isInvalid('accountType')">
                Account type is required
              </small>
            </div>

            <div class="col-md-6">
              <select class="form-select custom-input"
                      formControlName="accountStatus">
                <option value="">Select Status</option>
                <option value="ACTIVE">Active</option>
                <option value="CLOSED">Closed</option>
                <option value="FROZEN">Frozen</option>
              </select>
              <small class="error" *ngIf="isInvalid('accountStatus')">
                Account status is required
              </small>
            </div>
          </div>

          <!-- CONTACT -->
          <h6 class="section-title mt-4">Contact Information</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <input class="form-control custom-input"
                     placeholder="Email"
                     formControlName="email">
              <small class="error" *ngIf="form.get('email')?.errors?.['required'] && form.get('email')?.touched">
                Email is required
              </small>
              <small class="error" *ngIf="form.get('email')?.errors?.['email']">
                Enter valid email
              </small>
            </div>

            <div class="col-md-6">
              <input class="form-control custom-input"
                     placeholder="Phone Number"
                     formControlName="phoneNumber">
              <small class="error" *ngIf="isInvalid('phoneNumber')">
                Valid 10-digit phone required
              </small>
            </div>
          </div>

          <!-- KYC -->
          <h6 class="section-title mt-4">KYC Details</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <input class="form-control custom-input"
                     placeholder="PAN Number"
                     formControlName="panNumber">
              <small class="error" *ngIf="isInvalid('panNumber')">
                PAN is required
              </small>
            </div>

            <div class="col-md-6">
              <input type="text" maxlength="12" class="form-control custom-input"
                     placeholder="Aadhar Number"
                     formControlName="aadharNumber">
              <small class="error" *ngIf="isInvalid('aadharNumber')">
                12-digit Aadhar required
              </small>
            </div>
          </div>

          <!-- ADDRESS -->
          <h6 class="section-title mt-4">Address</h6>
          <div formGroupName="address" class="row g-3">
            <div class="col-md-2">
              <input class="form-control custom-input"
                     placeholder="HNo"
                     formControlName="houseNo">
            </div>
            <div class="col-md-3">
              <input class="form-control custom-input"
                     placeholder="Street"
                     formControlName="street">
            </div>
            <div class="col-md-2">
              <input class="form-control custom-input"
                     placeholder="City"
                     formControlName="city">
            </div>
            <div class="col-md-2">
              <input class="form-control custom-input"
                     placeholder="State"
                     formControlName="state">
            </div>
            <div class="col-md-3">
              <input class="form-control custom-input"
                     placeholder="Pincode"
                     formControlName="pincode">
            </div>
          </div>

          <button class="btn submit-btn w-100 mt-4"
                  [disabled]="form.invalid">
            Create Account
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
      max-width: 1100px;
      margin: auto;
    }

    .section-title {
      color: #f9d423;
      font-weight: 600;
    }

    .custom-input {
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 12px;
      color: #fff;
    }

    .custom-input::placeholder {
      color: rgba(255,255,255,0.6);
    }

    .custom-input:focus {
      border-color: #f9d423;
      box-shadow: 0 0 8px rgba(249,212,35,0.4);
      color: #fff;
      background: rgba(255,255,255,0.12);
    }

    /* Fix dropdown visibility */
    select.custom-input option {
      background-color: #2c2c2c;
      color: #fff;
    }

    .submit-btn {
      background: linear-gradient(45deg, #f9d423, #ff4e50);
      border: none;
      padding: 12px;
      font-weight: 600;
      border-radius: 12px;
      transition: 0.3s ease;
      color: #000;
    }

    .submit-btn:disabled {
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

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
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



  `]
})
export class CreateAccountComponent {

  errorMessage: string | null = null;

  constructor(private fb: FormBuilder,
              private accountService: AccountService) {}

  form = this.fb.group({
    ownerName: ['', Validators.required],
    balance: ['',[Validators.required, Validators.min(0)]],
    accountStatus: ['ACTIVE', [Validators.required]],
    accountType: ['SAVINGS', [Validators.required]],
    ownerGender: ['FEMALE', [Validators.required]],
    dateOfBirth: ['', Validators.required],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    email: ['', [Validators.required, Validators.email]],
    panNumber: ['', Validators.required],
    aadharNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{12}$/)]],
    address: this.fb.group({
      houseNo: ['', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', Validators.required]
    })
  });

  isInvalid(controlName: string) {
    const control = this.form.get(controlName);
    return control?.invalid && control?.touched;
  }

  showSuccess = false;

submit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }
const aadharNumber = this.form.get('aadharNumber')?.value?.trim();
  console.log(aadharNumber +" " + aadharNumber?.length +" " + typeof aadharNumber);

  this.accountService.createAccount(this.form.value)
    .subscribe({
      next: () => {
        this.showSuccess = true;
        this.errorMessage = null;

        setTimeout(() => {
          this.showSuccess = false;
          this.form.reset();
        }, 3000);
      },
     error: (err) => {

  this.showSuccess = false;

  if (err.status === 409 && err.error.fieldErrors) {

    const fieldErrors = err.error.fieldErrors;

    // Convert all field errors into one message string
    this.errorMessage = Object.values(fieldErrors).join(' | ');

  } else if (err.error?.message) {

    // If backend sends general message
    this.errorMessage = err.error.message;

  } else {

    this.errorMessage = "Something went wrong. Please try again.";

  }

  // Auto hide toast after 4 seconds
  setTimeout(() => {
    this.errorMessage = null;
  }, 4000);
}


    });
}

}
