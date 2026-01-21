import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { forkJoin, of } from 'rxjs'; // ضفنا of
import { catchError } from 'rxjs/operators'; // ضفنا catchError

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent implements OnInit {
  private api = inject(ApiService);

  today: Date = new Date();
  isLoading = true;

  stats = [
    { title: 'Total Accounts', value: 0, icon: '📂', color: '#3498db' },
    { title: 'Active Products', value: 0, icon: '📦', color: '#e67e22' },
    { title: 'Sales Invoices', value: 0, icon: '🧾', color: '#2ecc71' },
    { title: 'Total Customers', value: 0, icon: '👥', color: '#9b59b6' }
  ];

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData() {
    // هاد التعديل بخلي الصفحة ما تعلق لو فيه API لسا مش جاهز بالباك أند
    forkJoin({
      accounts: this.api.getAccounts().pipe(catchError(() => of([]))),
      products: this.api.getProducts().pipe(catchError(() => of([]))),
      invoices: this.api.getSalesInvoices().pipe(catchError(() => of([]))),
      customers: this.api.getParties('CUSTOMER').pipe(catchError(() => of([])))
    }).subscribe({
      next: (res) => {
        this.stats[0].value = res.accounts?.length || 0;
        this.stats[1].value = res.products?.length || 0;
        this.stats[2].value = res.invoices?.length || 0;
        this.stats[3].value = res.customers?.length || 0;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Fatal dashboard error:', err);
        this.isLoading = false;
      }
    });
  }
}