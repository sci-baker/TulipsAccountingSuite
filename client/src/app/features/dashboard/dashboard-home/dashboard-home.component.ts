import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-home">
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Accounts</h3>
          <p class="stat-value">{{ stats.accounts }}</p>
        </div>
        <div class="stat-card">
          <h3>Products</h3>
          <p class="stat-value">{{ stats.products }}</p>
        </div>
        <div class="stat-card">
          <h3>Sales Invoices</h3>
          <p class="stat-value">{{ stats.invoices }}</p>
        </div>
        <div class="stat-card">
          <h3>Customers</h3>
          <p class="stat-value">{{ stats.customers }}</p>
        </div>
      </div>

      <div class="welcome-section">
        <h2>Welcome to Tulips Accounting Suite</h2>
        <p>Manage your accounts, invoices, inventory, and more from this dashboard.</p>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-home {
      padding: 20px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .stat-card {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .stat-card h3 {
      margin: 0 0 15px 0;
      color: #666;
      font-size: 16px;
      font-weight: 500;
    }

    .stat-value {
      margin: 0;
      font-size: 36px;
      font-weight: 700;
      color: #2c3e50;
    }

    .welcome-section {
      background: white;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }

    .welcome-section h2 {
      margin: 0 0 15px 0;
      color: #2c3e50;
    }

    .welcome-section p {
      margin: 0;
      color: #666;
      font-size: 16px;
    }
  `]
})
export class DashboardHomeComponent implements OnInit {
  stats = {
    accounts: 0,
    products: 0,
    invoices: 0,
    customers: 0
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.apiService.getAccounts().subscribe({
      next: (accounts: any) => this.stats.accounts = Array.isArray(accounts) ? accounts.length : 0
    });

    this.apiService.getProducts().subscribe({
      next: (products: any) => this.stats.products = Array.isArray(products) ? products.length : 0
    });

    this.apiService.getSalesInvoices().subscribe({
      next: (invoices: any) => this.stats.invoices = Array.isArray(invoices) ? invoices.length : 0
    });

    this.apiService.getParties('CUSTOMER').subscribe({
      next: (customers: any) => this.stats.customers = Array.isArray(customers) ? customers.length : 0
    });
  }
}

