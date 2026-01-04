import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="settings-page">
      <h2>Settings</h2>
      <p>This page will display your application settings.</p>
    </div>
  `,
  styles: [`
    .settings-page {
      padding: 20px;
    }
    .settings-page h2 {
      color: #2c3e50;
      margin-bottom: 10px;
    }
  `]
})
export class SettingsComponent {}

