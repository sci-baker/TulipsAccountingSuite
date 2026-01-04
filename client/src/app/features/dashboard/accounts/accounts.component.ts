import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="accounts-page">
      <h2>Chart of Accounts</h2>
      <p>This page will display your chart of accounts.</p>
    </div>
  `,
  styles: [`
    .accounts-page {
      padding: 20px;
    }
    .accounts-page h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }
  `]
})
export class AccountsComponent {}

