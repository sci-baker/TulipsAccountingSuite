import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-change-password',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <div class="change-password-container">
      <div class="card">
        <h2>Change Password Required</h2>
        <p class="subtitle">For your security, you must change your password before proceeding.</p>
        
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          
          <div class="form-group">
            <label>Current Password</label>
            <input type="password" formControlName="oldPassword" class="form-control" />
            <div *ngIf="form.get('oldPassword')?.invalid && form.get('oldPassword')?.touched" class="error">
              Required
            </div>
          </div>

          <div class="form-group">
            <label>New Password</label>
            <input type="password" formControlName="newPassword" class="form-control" />
            <div *ngIf="form.get('newPassword')?.invalid && form.get('newPassword')?.touched" class="error">
              Min 6 characters required
            </div>
          </div>

          <div class="form-group">
            <label>Confirm New Password</label>
            <input type="password" formControlName="confirmPassword" class="form-control" />
            <div *ngIf="form.hasError('mismatch') && form.get('confirmPassword')?.touched" class="error">
              Passwords do not match
            </div>
          </div>
          
          <div *ngIf="errorMessage" class="alert alert-error">{{ errorMessage }}</div>

          <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading">
            {{ loading ? 'Updating...' : 'Change Password' }}
          </button>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .change-password-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: #f3f4f6;
    }
    .card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 400px;
    }
    h2 { margin-top: 0; color: #1f2937; text-align: center; }
    .subtitle { color: #6b7280; text-align: center; margin-bottom: 1.5rem; font-size: 0.9rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #374151; }
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      box-sizing: border-box;
    }
    .error { color: #ef4444; font-size: 0.8rem; margin-top: 0.25rem; }
    .alert { padding: 0.75rem; border-radius: 6px; margin-bottom: 1rem; }
    .alert-error { background: #fee2e2; color: #b91c1c; }
    .btn { width: 100%; padding: 0.75rem; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
    .btn-primary { background: #4f46e5; color: white; }
    .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
  `]
})
export class ChangePasswordComponent {
    form: FormGroup;
    loading = false;
    errorMessage = '';

    authService = inject(AuthService);
    router = inject(Router);
    fb = inject(FormBuilder);

    constructor() {
        this.form = this.fb.group({
            oldPassword: ['', Validators.required],
            newPassword: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', Validators.required]
        }, { validators: this.passwordMatchValidator });
    }

    passwordMatchValidator(g: FormGroup) {
        return g.get('newPassword')?.value === g.get('confirmPassword')?.value
            ? null : { mismatch: true };
    }

    onSubmit() {
        if (this.form.invalid) return;

        this.loading = true;
        this.errorMessage = '';

        const { oldPassword, newPassword } = this.form.value;

        this.authService.changePassword({ oldPassword, newPassword }).subscribe({
            next: () => {
                // Success -> redirect to default route (Dashboard)
                // Update user state locally if needed, but the backend updated the DB.
                // We might want to refresh user profile.
                this.authService.loadUserProfile();
                // Small delay to ensure profile is reloaded? loadUserProfile is async/observable.
                // But simpler: just navigate. The Guard checks user().mustChangePassword.
                // If loadUserProfile hasn't finished, the old user object still has mustChangePassword=true.
                // We should manually update the local user object or wait for loadUserProfile.
                // Let's manually update locally to be fast.
                const currentUser = this.authService.currentUser();
                if (currentUser) {
                    this.authService.currentUser.set({ ...currentUser, mustChangePassword: false });
                }

                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                this.loading = false;
                this.errorMessage = err.error?.message || 'Failed to change password.';
            }
        });
    }
}
