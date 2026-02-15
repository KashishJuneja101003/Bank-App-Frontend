import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { AuthService } from "../../core/services/auth.service";
import { LoginRequest } from "../../shared/models/auth.model";
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterModule } from "@angular/router";

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  template: `
  <div class="login-wrapper d-flex justify-content-center align-items-center vh-100">
    <div class="glass-card p-5">
      <div class="text-center mb-4 fade-in">
        <h1 class="fw-bold">Welcome Back!</h1>
        <p class="text-muted">Login to continue</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="fade-in-delay">
        <div class="input-wrapper mb-3">

          <span class="input-icon"><i class="bi bi-envelope-fill"></i></span>
          <input 
            type="email" 
            class="form-control rounded-input" 
            placeholder="Email" 
            formControlName="email">
        </div>
        <div *ngIf="form.get('email')?.touched && form.get('email')?.invalid" class="text-danger small mb-2">
          Enter a valid email
        </div>

        <div class="input-wrapper mb-3">
          <span class="input-icon"><i class="bi bi-lock-fill"></i></span>
          <input 
            type="password" 
            class="form-control rounded-input" 
            placeholder="Password" 
            formControlName="password">
        </div>
        <div *ngIf="form.get('password')?.touched && form.get('password')?.invalid" class="text-danger small mb-3">
          Password is required
        </div>

        <button class="btn btn-glass w-100 btn-lg" [disabled]="form.invalid">
          Login
        </button>
      </form>

      <div class="text-center mt-4 fade-in-delay">
        <small class="text-light">
          Don't have an account? 
          <a routerLink="/register" class="sign-up-link">Sign up</a>
        </small>
      </div>
    </div>
  </div>
  `,
  styles: [`
    /* Dark fullscreen background */
    .login-wrapper {
      background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
      display: flex;
      justify-content: center;
      align-items: center;
    }

    /* Glassmorphic card */
    .glass-card {
      width: 400px;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      box-shadow: 0 8px 32px rgba(0,0,0,0.6);
      color: #fff;
      padding: 40px 30px;
      transition: transform 0.3s;
    }
      /* Title */
.glass-card h1 {
  font-size: 2.4rem;   /* Bigger */
  font-weight: 700;
  letter-spacing: 1px;
}

/* Subtitle */
.glass-card p {
  font-size: 1rem;
  color: rgba(255,255,255,0.7);
}


    .glass-card:hover {
      transform: translateY(-5px);
    }

    /* Input groups */
    .input-wrapper {
      position: relative;
    }




    .input-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #fff;
      font-size: 1.1rem;
    }

    /* Rounded input boxes */
    
    .rounded-input {
  width: 100%;
  padding-left: 38px;
  border-radius: 50px !important;
  background: rgba(255,255,255,0.1);
  border: none;
  color: #fff;
  height: 55px;              
  font-size: 1.05rem;        
}

.rounded-input::placeholder {
  font-size: 1rem;
  color: rgba(255,255,255,0.6);
}

    .rounded-input:focus {
      outline: none;
      background: rgba(255,255,255,0.2);
      box-shadow: 0 0 0 0.2rem rgba(255,255,255,0.1);
    }

    /* Glass button with subtle accent */
    .btn-glass {
  background: linear-gradient(135deg, #ff4e50, #f9d423);
  color: #fff;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  height: 55px;              /* Match inputs */
  font-size: 1.1rem;         /* Bigger button text */
  letter-spacing: 0.5px;
  transition: all 0.3s;
}

.text-light {
  font-size: 0.95rem;        /* Slightly bigger */
  color: rgba(255,255,255,0.85) !important;
}




    .btn-glass:hover {
      transform: scale(1.05);
    }

    /* Sign up link */
      .sign-up-link {
        font-size: 1rem;
      color: #f9d423;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s;
    }

    .sign-up-link:hover {
      text-decoration: underline;
      cursor: pointer;
    }

    /* Fade-in animations */
    .fade-in { animation: fadeIn 1s ease forwards; opacity: 0; }
    .fade-in-delay { animation: fadeIn 1s 0.3s ease forwards; opacity: 0; }

    @keyframes fadeIn {
      to { opacity: 1; }
    }
  `]
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

   errorMessage: string | null = null;

  constructor(private fb: FormBuilder,
              private auth: AuthService,
              private router: Router) {}

  submit() {
    if (this.form.invalid) return;
    this.auth.login(this.form.value as LoginRequest)
      .subscribe(res => {
        this.auth.saveAuth(res);
        if (res.role === 'MANAGER') {
          this.router.navigate(['/manager']);
        } else {
          this.router.navigate(['/clerk']);
        }
      },
      
    );
  }
}
