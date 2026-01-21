import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Account } from '../../../core/models/account.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  accounts: Account[] = [];
  settingsForm: FormGroup;
  isLoading = true;

  constructor() {
    this.settingsForm = this.fb.group({
      arAccountId: [null],
      apAccountId: [null],
      inventoryAccountId: [null],
      revenueAccountId: [null],
      cogsAccountId: [null]
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData() {
    // جلب الحسابات + الإعدادات الحالية بآن واحد
    this.api.getAccounts().subscribe(accs => this.accounts = accs);
    this.api.getSettings().subscribe({
      next: (data) => {
        if (data) this.settingsForm.patchValue(data);
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  saveSettings() {
    const payload = this.settingsForm.value;
    this.api.updateSettings(payload).subscribe({
      next: () => {
        Swal.fire('Updated', 'System integration settings saved successfully.', 'success');
      },
      error: (err) => Swal.fire('Error', err.message, 'error')
    });
  }

  // مصفاة للحصول على الحسابات حسب نوعها (اختياري لتحسين الـ UX)
  getAccountsByType(type: string) {
    return this.accounts.filter(a => a.type === type || a.isActive);
  }
}

