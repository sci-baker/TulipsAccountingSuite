import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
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

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: DashboardHomeComponent },
      { path: 'accounts', component: AccountsComponent },
      { path: 'invoices', component: InvoicesComponent },
      { path: 'purchases', component: PurchasesComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'parties', component: PartiesComponent },
      { path: 'settings', component: SettingsComponent },
    ]
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];
