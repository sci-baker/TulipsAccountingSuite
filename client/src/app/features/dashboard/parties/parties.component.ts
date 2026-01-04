import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parties',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="parties-page">
      <h2>Customers/Suppliers</h2>
      <p>This page will display your customers and suppliers.</p>
    </div>
  `,
  styles: [`
    .parties-page {
      padding: 20px;
    }
    .parties-page h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }
  `]
})
export class PartiesComponent {}

