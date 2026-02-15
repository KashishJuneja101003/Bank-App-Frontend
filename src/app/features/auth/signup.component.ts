import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { Role } from "../../shared/enums/Role";
import { EmployeeService } from "../../core/services/employee.service";

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  template: `
  <div class="login-wrapper d-flex justify-content-center align-items-center vh-100">
    <div class="glass-card p-5">
      <div class="text-center mb-4 fade-in">
        <h1 class="fw-bold">Create Account</h1>
        <p class="text-muted">Sign up to get started</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="fade-in-delay">

        <!-- Name -->
        <div class="input-wrapper mb-3">
          <span class="input-icon"><i class="bi bi-person-fill"></i></span>
          <input type="text" class="form-control rounded-input" placeholder="Full Name" formControlName="name">
        </div>
        <div *ngIf="form.get('name')?.touched && form.get('name')?.invalid" class="text-danger small mb-2">
          Name is required
        </div>

        <!-- Email -->
        <div class="input-wrapper mb-3">
          <span class="input-icon"><i class="bi bi-envelope-fill"></i></span>
          <input type="email" class="form-control rounded-input" placeholder="Email" formControlName="email">
        </div>
        <div *ngIf="form.get('email')?.touched && form.get('email')?.invalid" class="text-danger small mb-2">
          Enter a valid email
        </div>

        <!-- Password -->
        <div class="input-wrapper mb-3">
          <span class="input-icon"><i class="bi bi-lock-fill"></i></span>
          <input type="password" class="form-control rounded-input" placeholder="Password" formControlName="password">
        </div>
        <div *ngIf="form.get('password')?.touched && form.get('password')?.invalid" class="text-danger small mb-3">
          Password is required
        </div>

        <!-- Role Selection -->
        <div class="input-wrapper mb-4">
          <select class="form-select rounded-select" formControlName="role">
            <option [ngValue]="Role.CLERK">Clerk</option>
            <option [ngValue]="Role.MANAGER">Manager</option>
          </select>
        </div>

        <button class="btn btn-glass w-100 btn-lg" [disabled]="form.invalid">
          Sign Up
        </button>
      </form>

      <div class="text-center mt-4 fade-in-delay">
        <small class="text-light">
          Already have an account? 
          <a routerLink="/login" class="sign-up-link">Login</a>
        </small>
      </div>
    </div>
  </div>
  `,
  styles: [`
    /* unified input and select styles */
    .rounded-input, .rounded-select {
      width: 100%;
      border-radius: 50px;
      background: rgba(255,255,255,0.1);
      border: none;
      height: 55px;
      font-size: 1.05rem;
      transition: background 0.2s;
    }
    .rounded-input { padding-left: 38px; color: #fff; }
    .rounded-input::placeholder { color: rgba(255,255,255,0.6); }
    .rounded-input:focus { outline: none; background: rgba(255,255,255,0.2); }
    .rounded-select { padding: 0 16px; color: #000; -webkit-appearance: none; -moz-appearance: none; appearance: none; }

    .login-wrapper { background: linear-gradient(135deg, #1a1a1a, #2c2c2c); display: flex; justify-content: center; align-items: center; }
    .glass-card { width: 400px; border-radius: 20px; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); box-shadow: 0 8px 32px rgba(0,0,0,0.6); color: #fff; padding: 40px 30px; transition: transform 0.3s; }
    .glass-card:hover { transform: translateY(-5px); }
    .input-wrapper { position: relative; }
    .input-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #fff; font-size: 1.1rem; }
    .btn-glass { background: linear-gradient(135deg, #ff4e50, #f9d423); color: #fff; border: none; border-radius: 50px; font-weight: 600; height: 55px; font-size: 1.1rem; letter-spacing: 0.5px; transition: all 0.3s; }
    .btn-glass:hover { transform: scale(1.05); }
    .text-light { font-size: 0.95rem; color: rgba(255,255,255,0.85) !important; }
    .sign-up-link { font-size: 1rem; color: #f9d423; font-weight: 600; text-decoration: none; transition: all 0.3s; }
    .sign-up-link:hover { text-decoration: underline; cursor: pointer; }
    .fade-in { animation: fadeIn 1s ease forwards; opacity: 0; }
    .fade-in-delay { animation: fadeIn 1s 0.3s ease forwards; opacity: 0; }
    @keyframes fadeIn { to { opacity: 1; } }
  `]
})
export class SignupComponent {
  Role = Role;

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    role: [Role.CLERK, Validators.required]
  });

  constructor(private fb: FormBuilder,
              private employeeService: EmployeeService,
              private router: Router) {}

  submit() {
    if (this.form.invalid) return;

    this.employeeService.create(this.form.value).subscribe({
      next: res => {
        console.log('Employee saved:', res);
        this.router.navigate(['/login']); // redirect after signup
      },
      error: err => console.error('Error saving employee', err)
    });
  }
}
