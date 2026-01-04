import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="invoices-page">
      <h2>Sales Invoices</h2>
      <p>This page will display your sales invoices.</p>
    </div>
  `,
  styles: [`
    .invoices-page {
      padding: 20px;
    }
    .invoices-page h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }
  `]
})
export class InvoicesComponent {}

