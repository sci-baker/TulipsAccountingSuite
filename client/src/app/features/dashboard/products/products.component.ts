import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="products-page">
      <h2>Products</h2>
      <p>This page will display your products.</p>
    </div>
  `,
  styles: [`
    .products-page {
      padding: 20px;
    }
    .products-page h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }
  `]
})
export class ProductsComponent {}

