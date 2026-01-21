import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

interface Company {
  id: number;
  name: string;
  address?: string;
  currencyCode: string;
  createdAt: string;
}

interface CompanyAdmin {
  id: number;
  email: string;
  fullName: string;
  role: string;
  status: string;
}

@Component({
  selector: 'app-super-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="super-admin-container">
      <!-- Header -->
      <header class="header">
        <div class="header-content">
          <h1>🔐 Super Admin Dashboard</h1>
          <div class="user-info">
            <span>{{ auth.currentUser()?.fullName }}</span>
            <button (click)="logout()" class="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      <div class="content">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
          <nav>
            <button 
              [class.active]="activeTab() === 'overview'" 
              (click)="activeTab.set('overview')"
              class="nav-btn">
              📊 Overview
            </button>
            <button 
              [class.active]="activeTab() === 'companies'" 
              (click)="activeTab.set('companies')"
              class="nav-btn">
              🏢 Companies
            </button>
            <button 
              [class.active]="activeTab() === 'create-company'" 
              (click)="activeTab.set('create-company')"
              class="nav-btn">
              ➕ Create Company
            </button>
          </nav>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
          
          <!-- Overview Tab -->
          <div *ngIf="activeTab() === 'overview'" class="tab-content">
            <h2>Platform Overview</h2>
            <div class="stats-grid">
              <div class="stat-card">
                <h3>Total Companies</h3>
                <p class="stat-number">{{ companies().length }}</p>
              </div>
              <div class="stat-card">
                <h3>Active Users</h3>
                <p class="stat-number">{{ companies().length }}</p>
              </div>
              <div class="stat-card">
                <h3>System Health</h3>
                <p class="stat-number">✅ Good</p>
              </div>
            </div>
          </div>

          <!-- Companies Tab -->
          <div *ngIf="activeTab() === 'companies'" class="tab-content">
            <div class="tab-header">
              <h2>All Companies</h2>
              <button (click)="loadCompanies()" class="btn-refresh">🔄 Refresh</button>
            </div>
            
            <div *ngIf="loading()" class="loading">Loading companies...</div>
            
            <div *ngIf="!loading() && companies().length === 0" class="empty-state">
              <p>No companies found. Create your first company!</p>
            </div>

            <div *ngIf="!loading() && companies().length > 0" class="table-container">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Company Name</th>
                    <th>Address</th>
                    <th>Currency</th>
                    <th>Created At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let company of companies()">
                    <td>{{ company.id }}</td>
                    <td><strong>{{ company.name }}</strong></td>
                    <td>{{ company.address || 'N/A' }}</td>
                    <td>{{ company.currencyCode }}</td>
                    <td>{{ company.createdAt | date:'short' }}</td>
                    <td>
                      <button class="btn-action">View</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Create Company Tab -->
          <div *ngIf="activeTab() === 'create-company'" class="tab-content">
            <h2>Create New Company & Admin</h2>
            
            <form [formGroup]="createForm" (ngSubmit)="onCreateCompany()" class="create-form">
              
              <div class="form-section">
                <h3>🏢 Company Information</h3>
                
                <div class="form-group">
                  <label>Company Name *</label>
                  <input type="text" formControlName="companyName" placeholder="e.g. Acme Corporation">
                  <div *ngIf="createForm.get('companyName')?.invalid && createForm.get('companyName')?.touched" class="error">
                    Company name is required
                  </div>
                </div>

                <div class="form-group">
                  <label>Address</label>
                  <input type="text" formControlName="address" placeholder="e.g. 123 Main St, City">
                </div>

                <div class="form-group">
                  <label>Currency Code *</label>
                  <select formControlName="currencyCode">
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="JOD">JOD - Jordanian Dinar</option>
                    <option value="SAR">SAR - Saudi Riyal</option>
                  </select>
                </div>
              </div>

              <div class="form-section">
                <h3>👤 Company Admin Information</h3>
                
                <div class="form-group">
                  <label>Full Name *</label>
                  <input type="text" formControlName="adminFullName" placeholder="e.g. John Doe">
                  <div *ngIf="createForm.get('adminFullName')?.invalid && createForm.get('adminFullName')?.touched" class="error">
                    Admin name is required
                  </div>
                </div>

                <div class="form-group">
                  <label>Email *</label>
                  <input type="email" formControlName="adminEmail" placeholder="e.g. admin@company.com">
                  <div *ngIf="createForm.get('adminEmail')?.invalid && createForm.get('adminEmail')?.touched" class="error">
                    Valid email is required
                  </div>
                </div>

                <div class="form-group">
                  <label>Temporary Password *</label>
                  <input type="password" formControlName="adminPassword" placeholder="Minimum 6 characters">
                  <small class="hint">⚠️ User will be forced to change this on first login</small>
                  <div *ngIf="createForm.get('adminPassword')?.invalid && createForm.get('adminPassword')?.touched" class="error">
                    Password must be at least 6 characters
                  </div>
                </div>
              </div>

              <div *ngIf="errorMessage()" class="alert alert-error">
                {{ errorMessage() }}
              </div>

              <div *ngIf="successMessage()" class="alert alert-success">
                {{ successMessage() }}
              </div>

              <div class="form-actions">
                <button type="button" (click)="resetForm()" class="btn-secondary">Reset</button>
                <button type="submit" [disabled]="createForm.invalid || submitting()" class="btn-primary">
                  {{ submitting() ? 'Creating...' : '✅ Create Company & Admin' }}
                </button>
              </div>
            </form>
          </div>

        </main>
      </div>
    </div>
  `,
  styles: [`
    .super-admin-container {
      min-height: 100vh;
      background: #f5f7fa;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .header h1 {
      margin: 0;
      font-size: 1.8rem;
      font-weight: 600;
    }
    
    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .btn-logout {
      background: rgba(255,255,255,0.2);
      color: white;
      border: 1px solid rgba(255,255,255,0.3);
      padding: 0.5rem 1.2rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.2s;
    }
    
    .btn-logout:hover {
      background: rgba(255,255,255,0.3);
    }
    
    .content {
      display: flex;
      max-width: 1400px;
      margin: 2rem auto;
      gap: 2rem;
      padding: 0 2rem;
    }
    
    .sidebar {
      width: 250px;
      background: white;
      border-radius: 8px;
      padding: 1rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      height: fit-content;
    }
    
    .sidebar nav {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .nav-btn {
      background: transparent;
      border: none;
      padding: 0.75rem 1rem;
      text-align: left;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.95rem;
      transition: all 0.2s;
      color: #4a5568;
    }
    
    .nav-btn:hover {
      background: #f7fafc;
    }
    
    .nav-btn.active {
      background: #667eea;
      color: white;
      font-weight: 500;
    }
    
    .main-content {
      flex: 1;
      background: white;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    
    .tab-content h2 {
      margin-top: 0;
      color: #2d3748;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 0.75rem;
      margin-bottom: 1.5rem;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .stat-card h3 {
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
      opacity: 0.9;
      font-weight: 500;
    }
    
    .stat-number {
      font-size: 2rem;
      font-weight: 700;
      margin: 0;
    }
    
    .tab-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    
    .btn-refresh {
      background: #48bb78;
      color: white;
      border: none;
      padding: 0.6rem 1.2rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
    }
    
    .table-container {
      overflow-x: auto;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
    }
    
    .data-table th {
      background: #f7fafc;
      padding: 0.75rem;
      text-align: left;
      font-weight: 600;
      color: #4a5568;
      border-bottom: 2px solid #e2e8f0;
    }
    
    .data-table td {
      padding: 0.75rem;
      border-bottom: 1px solid #e2e8f0;
    }
    
    .data-table tr:hover {
      background: #f7fafc;
    }
    
    .btn-action {
      background: #4299e1;
      color: white;
      border: none;
      padding: 0.4rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85rem;
    }
    
    .create-form {
      max-width: 700px;
    }
    
    .form-section {
      background: #f7fafc;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1.5rem;
    }
    
    .form-section h3 {
      margin-top: 0;
      color: #2d3748;
      font-size: 1.1rem;
      margin-bottom: 1rem;
    }
    
    .form-group {
      margin-bottom: 1.2rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #4a5568;
    }
    
    .form-group input,
    .form-group select {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e2e8f0;
      border-radius: 6px;
      font-size: 0.95rem;
      box-sizing: border-box;
    }
    
    .form-group input:focus,
    .form-group select:focus {
      outline: none;
      border-color: #667eea;
    }
    
    .hint {
      display: block;
      margin-top: 0.25rem;
      font-size: 0.85rem;
      color: #718096;
    }
    
    .error {
      color: #e53e3e;
      font-size: 0.85rem;
      margin-top: 0.25rem;
    }
    
    .alert {
      padding: 1rem;
      border-radius: 6px;
      margin-bottom: 1rem;
    }
    
    .alert-error {
      background: #fed7d7;
      color: #c53030;
      border: 1px solid #fc8181;
    }
    
    .alert-success {
      background: #c6f6d5;
      color: #2f855a;
      border: 1px solid #9ae6b4;
    }
    
    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
    }
    
    .btn-primary {
      background: #667eea;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      font-size: 1rem;
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .btn-secondary {
      background: white;
      color: #4a5568;
      border: 2px solid #e2e8f0;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
    }
    
    .loading, .empty-state {
      text-align: center;
      padding: 3rem;
      color: #718096;
    }
  `]
})
export class SuperAdminDashboardComponent {
  auth = inject(AuthService);
  http = inject(HttpClient);
  router = inject(Router);
  fb = inject(FormBuilder);

  activeTab = signal<'overview' | 'companies' | 'create-company'>('overview');
  companies = signal<Company[]>([]);
  loading = signal(false);
  submitting = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  createForm: FormGroup;

  constructor() {
    this.createForm = this.fb.group({
      companyName: ['', Validators.required],
      address: [''],
      currencyCode: ['USD', Validators.required],
      adminFullName: ['', Validators.required],
      adminEmail: ['', [Validators.required, Validators.email]],
      adminPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  loadCompanies() {
    this.loading.set(true);
    this.http.get<Company[]>(`${environment.apiUrl}/companies`).subscribe({
      next: (data) => {
        this.companies.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        // Handle error
      }
    });
  }

  onCreateCompany() {
    if (this.createForm.invalid) return;

    this.submitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const payload = {
      companyName: this.createForm.value.companyName,
      address: this.createForm.value.address,
      currencyCode: this.createForm.value.currencyCode,
      adminFullName: this.createForm.value.adminFullName,
      adminEmail: this.createForm.value.adminEmail,
      adminPassword: this.createForm.value.adminPassword
    };

    this.http.post(`${environment.apiUrl}/companies/create-with-admin`, payload).subscribe({
      next: () => {
        this.successMessage.set('✅ Company and Admin created successfully!');
        this.submitting.set(false);
        this.resetForm();
        this.loadCompanies();
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to create company');
        this.submitting.set(false);
      }
    });
  }

  resetForm() {
    this.createForm.reset({
      currencyCode: 'USD'
    });
  }

  logout() {
    this.auth.logout();
  }
}
