import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../shared/models/employee.model';
import { LogoutButtonComponent } from '../../shared/components/logout-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LogoutButtonComponent],
  template: `
  <div class="page-wrapper min-vh-100 pt-5">
   <!-- Header -->
    <div class="container d-flex justify-content-between align-items-center mb-5">
<h2 class="dashboard-title text-center mb-5">
          Manager Dashboard
        </h2>
      <app-logout-button></ app-logout-button>
    </div>
  <div class="employees-wrapper fade-in">

    <!-- Heading -->
    <h4 class="section-title text-center mb-4">Employees</h4>

    <!-- Add Employee Form -->
    <div class="glass-card p-4 mb-5 fade-in-delay">
      <h5 class="mb-3">Add New Employee</h5>
      <form [formGroup]="form" (ngSubmit)="create()">
        <div class="row g-3">

          <div class="col-md-3">
            <input 
              type="text"
              class="form-control rounded-input" 
              placeholder="Name"
              formControlName="name">
          </div>

          <div class="col-md-3">
            <input 
              type="email"
              class="form-control rounded-input" 
              placeholder="Email"
              formControlName="email">
          </div>

          <div class="col-md-2">
            <select 
              class="form-select rounded-input" 
              formControlName="role">
              <option value="CLERK">CLERK</option>
              <option value="MANAGER">MANAGER</option>
            </select>
          </div>

          <div class="col-md-2">
            <input 
              type="text"
              class="form-control rounded-input" 
              placeholder="Manager ID (for Clerk)"
              formControlName="managerId">
          </div>

          <div class="col-md-2 d-grid">
            <button 
              class="btn btn-glass btn-lg" 
              [disabled]="form.invalid">
              <i class="bi bi-plus-circle"></i> Add
            </button>
          </div>

        </div>
      </form>
    </div>

    <!-- Employees Table -->
    <div class="table-wrapper glass-card p-3 fade-in-delay">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Manager ID</th>
              <th class="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let emp of employees">
              <td>{{ emp.employeeId }}</td>
              <td>{{ emp.name }}</td>
              <td>{{ emp.email }}</td>
              <td>{{ emp.role }}</td>
              <td>{{ emp.managerId || '-' }}</td>
              <td class="text-center">
                <button 
                  class="btn btn-danger btn-sm action-btn" 
                  (click)="delete(emp.employeeId)">
                  <i class="bi bi-trash"></i> Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p *ngIf="!employees.length" class="text-center text-muted mt-3">
        No employees found.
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
    /* Wrapper */
    .employees-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
      padding: 50px 20px;
      opacity: 0;
    }

    /* Section title */
    .section-title {
      color: #f9d423;
      font-weight: 600;
      font-size: 1.6rem;
    }

    /* Glass card */
    .glass-card {
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      color: #fff;
      width: 100%;
      max-width: 900px;
      transition: transform 0.3s;
    }
    .glass-card:hover { transform: translateY(-5px); }

    /* Rounded inputs */
    .rounded-input {
      width: 100%;
      padding: 12px 20px;
      border-radius: 50px !important;
      background: rgba(255,255,255,0.1);
      border: none;
      color: #fff;
      height: 50px;
      font-size: 1rem;
    }
    .rounded-input::placeholder { color: rgba(255,255,255,0.6); }
    .rounded-input:focus {
      outline: none;
      background: rgba(255,255,255,0.2);
      box-shadow: 0 0 0 0.2rem rgba(255,255,255,0.1);
    }

    /* Glass buttons */
    .btn-glass {
      background: linear-gradient(135deg, #ff4e50, #f9d423);
      color: #fff;
      border: none;
      border-radius: 50px;
      font-weight: 600;
      height: 50px;
      font-size: 1rem;
      letter-spacing: 0.5px;
      transition: all 0.3s;
    }
    .btn-glass:hover { transform: scale(1.05); }

    /* Table wrapper with glass effect */
    .table-wrapper {
      width: 100%;
      padding: 20px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(15px);
      border-radius: 20px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      overflow-x: auto;
    }

    /* Table */
    .table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 10px;
      table-layout: auto; /* ensures columns don't squeeze */
    }

    .table thead th {
      background: rgba(0,0,0,0.6);
      color: #f9d423;
      font-weight: 600;
      text-align: left;
      border: none;
      padding: 12px 25px; /* spacing between columns */
      border-top-left-radius: 12px;
      border-top-right-radius: 12px;
    }

    .table tbody tr {
      background: rgba(255,255,255,0.05);
      color: #fff;
      border-radius: 12px;
      transition: transform 0.2s, background 0.2s, box-shadow 0.2s;
    }

    .table tbody tr:hover {
      background: rgba(249, 212, 35, 0.1);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }

    .table td {
      padding: 12px 20px; /* more horizontal spacing */
      border: none;
      word-wrap: break-word;
    }

    .table td + td { 
      border-left: 1px solid rgba(255,255,255,0.1); 
    }

    .table td.text-center { text-align: center; }

    /* Action buttons */
    .action-btn {
      font-weight: 500;
      border-radius: 50px;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: 35px;
      font-size: 0.85rem;
      letter-spacing: 0.3px;
    }
    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    }

    .text-muted { color: rgba(255,255,255,0.6); }

    /* Fade-in animations */
    .fade-in { animation: fadeIn 1s ease forwards; }
    .fade-in-delay { animation: fadeIn 1s 0.3s ease forwards; }

    @keyframes fadeIn { to { opacity: 1; } }
  `]
})
export class EmployeesComponent {

  employees: Employee[] = [];

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', Validators.required],
    role: ['CLERK', Validators.required],
    managerId: [''],
    password: ['password123']
  });

  constructor(private fb: FormBuilder,
              private employeeService: EmployeeService) {
    this.load();
  }

  load() {
    this.employeeService.getAll().subscribe(res => this.employees = res);
  }

  create() {
    this.employeeService.create(this.form.value).subscribe(() => {
      this.form.reset({ role: 'CLERK', password: 'password123' });
      this.load();
    });
  }

  delete(id: number) {
    this.employeeService.delete(id).subscribe(() => this.load());
  }
}
