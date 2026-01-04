import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="dashboard-container">
      <nav class="sidebar">
        <div class="sidebar-header">
          <h2>Tulips Accounting</h2>
        </div>
        <ul class="nav-menu">
          <li><a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Dashboard</a></li>
          <li><a routerLink="/dashboard/accounts" routerLinkActive="active">Chart of Accounts</a></li>
          <li><a routerLink="/dashboard/invoices" routerLinkActive="active">Sales Invoices</a></li>
          <li><a routerLink="/dashboard/purchases" routerLinkActive="active">Purchase Bills</a></li>
          <li><a routerLink="/dashboard/products" routerLinkActive="active">Products</a></li>
          <li><a routerLink="/dashboard/parties" routerLinkActive="active">Customers/Suppliers</a></li>
          <li><a routerLink="/dashboard/settings" routerLinkActive="active">Settings</a></li>
        </ul>
        <div class="sidebar-footer">
          <div class="user-info">
            <p>{{ currentUser()?.fullName }}</p>
            <p class="user-email">{{ currentUser()?.email }}</p>
          </div>
          <button class="btn-logout" (click)="logout()">Logout</button>
        </div>
      </nav>

      <main class="main-content">
        <header class="topbar">
          <h1>{{ pageTitle }}</h1>
        </header>
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      min-height: 100vh;
      background-color: #f5f5f5;
    }

    .sidebar {
      width: 250px;
      background-color: #2c3e50;
      color: white;
      display: flex;
      flex-direction: column;
      position: fixed;
      height: 100vh;
      overflow-y: auto;
    }

    .sidebar-header {
      padding: 20px;
      border-bottom: 1px solid #34495e;
    }

    .sidebar-header h2 {
      margin: 0;
      font-size: 20px;
      color: #3498db;
    }

    .nav-menu {
      list-style: none;
      padding: 0;
      margin: 0;
      flex: 1;
    }

    .nav-menu li {
      border-bottom: 1px solid #34495e;
    }

    .nav-menu a {
      display: block;
      padding: 15px 20px;
      color: #ecf0f1;
      text-decoration: none;
      transition: background-color 0.3s;
    }

    .nav-menu a:hover {
      background-color: #34495e;
    }

    .nav-menu a.active {
      background-color: #3498db;
      color: white;
    }

    .sidebar-footer {
      padding: 20px;
      border-top: 1px solid #34495e;
    }

    .user-info {
      margin-bottom: 15px;
    }

    .user-info p {
      margin: 5px 0;
      font-size: 14px;
    }

    .user-email {
      color: #95a5a6;
      font-size: 12px;
    }

    .btn-logout {
      width: 100%;
      padding: 10px;
      background-color: #e74c3c;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: background-color 0.3s;
    }

    .btn-logout:hover {
      background-color: #c0392b;
    }

    .main-content {
      margin-left: 250px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .topbar {
      background-color: white;
      padding: 20px 30px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border-bottom: 1px solid #e0e0e0;
    }

    .topbar h1 {
      margin: 0;
      font-size: 24px;
      color: #2c3e50;
    }

    .content-area {
      flex: 1;
      padding: 30px;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  pageTitle = 'Dashboard';
  private routerSubscription?: Subscription;

  private titleMap: { [key: string]: string } = {
    'dashboard': 'Dashboard',
    'accounts': 'Chart of Accounts',
    'invoices': 'Sales Invoices',
    'purchases': 'Purchase Bills',
    'products': 'Products',
    'parties': 'Customers/Suppliers',
    'settings': 'Settings'
  };

  constructor(
    public authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  get currentUser() {
    return this.authService.currentUser;
  }

  ngOnInit(): void {
    // Set initial title based on current route
    this.updateTitle(this.router.url);

    // Listen to route changes
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateTitle(event.url);
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  private updateTitle(url: string): void {
    const urlParts = url.split('/').filter(part => part);
    const route = urlParts[urlParts.length - 1] || 'dashboard';
    this.pageTitle = this.titleMap[route] || 'Dashboard';
  }

  logout(): void {
    this.authService.logout();
  }
}

