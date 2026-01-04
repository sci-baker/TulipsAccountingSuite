import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-purchases',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="purchases-page">
      <h2>Purchase Bills</h2>
      <p>This page will display your purchase bills.</p>
    </div>
  `,
  styles: [`
    .purchases-page {
      padding: 20px;
    }
    .purchases-page h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }
  `]
})
export class PurchasesComponent {}

