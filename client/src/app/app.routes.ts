import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

// استيراد الكومبوننتات
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DashboardHomeComponent } from './features/dashboard/dashboard-home/dashboard-home.component';
import { AccountsComponent } from './features/dashboard/accounts/accounts.component';
import { InvoicesComponent } from './features/dashboard/invoices/invoices.component';
import { PurchasesComponent } from './features/dashboard/purchases/purchases.component';
import { ProductsComponent } from './features/dashboard/products/products.component';
import { PartiesComponent } from './features/dashboard/parties/parties.component';
import { SettingsComponent } from './features/dashboard/settings/settings.component';
import { ChangePasswordComponent } from './features/auth/change-password/change-password.component';
import { mustChangePasswordGuard } from './core/guards/must-change-password.guard';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, data: { title: 'Secure Login' } },
  { path: 'force-change-password', component: ChangePasswordComponent, canActivate: [authGuard, mustChangePasswordGuard], data: { title: 'Change Password' } },
  {
    path: 'super-admin/dashboard',
    loadComponent: () => import('./features/super-admin/dashboard/super-admin-dashboard.component').then(m => m.SuperAdminDashboardComponent),
    canActivate: [authGuard, roleGuard],
    data: { title: 'Super Admin', roles: ['SUPER_ADMIN'] }
  },
  { path: 'register', component: RegisterComponent, data: { title: 'Business Registration' } },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard, mustChangePasswordGuard],
    children: [
      // متاحة للجميع (Dashboard Overview)
      {
        path: '',
        component: DashboardHomeComponent,
        data: { title: 'Financial Overview' }
      },

      // --- صفحات محاسبية: لـ Company Admin والمحاسب ---
      {
        path: 'accounts',
        component: AccountsComponent,
        canActivate: [roleGuard],
        data: { title: 'Chart of Accounts', roles: ['COMPANY_ADMIN', 'ACCOUNTANT'] }
      },
      {
        path: 'invoices',
        component: InvoicesComponent,
        canActivate: [roleGuard],
        data: { title: 'Sales Invoices', roles: ['COMPANY_ADMIN', 'ACCOUNTANT'] }
      },
      {
        path: 'purchases',
        component: PurchasesComponent,
        canActivate: [roleGuard],
        data: { title: 'Vendor Bills', roles: ['COMPANY_ADMIN', 'ACCOUNTANT'] }
      },
      {
        path: 'parties',
        component: PartiesComponent,
        canActivate: [roleGuard],
        data: { title: 'Partners & Contacts', roles: ['COMPANY_ADMIN', 'ACCOUNTANT'] }
      },

      // --- صفحات إدارية محرمة على المحاسب (Admin Only) ---
      // حسب الفقرة 4.5 و 4.8 في المستند الفني: الإعدادات والأصناف للأدمن فقط
      {
        path: 'products',
        component: ProductsComponent,
        canActivate: [roleGuard],
        data: { title: 'Inventory Management', roles: ['COMPANY_ADMIN'] }
      },
      {
        path: 'settings',
        component: SettingsComponent,
        canActivate: [roleGuard],
        data: { title: 'System Configuration', roles: ['COMPANY_ADMIN'] }
      },
    ]
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];