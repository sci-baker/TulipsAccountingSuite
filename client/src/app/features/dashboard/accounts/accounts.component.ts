import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Account, AccountType } from '../../../core/models/account.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  accounts: Account[] = [];
  accountForm: FormGroup;
  showForm = false;
  isEditMode = false;
  currentEditingId: number | null = null;
  accountTypes = ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'];

  constructor() {
    this.accountForm = this.fb.group({
      code: ['', [Validators.required]],
      name: ['', Validators.required],
      type: ['Asset', Validators.required],
      parentAccountId: [null] // حقل اختياري
    });
  }

  ngOnInit(): void { this.loadAccounts(); }

  loadAccounts() {
    this.api.getAccounts().subscribe({
      next: (data) => {
        // ترتيب الحسابات تصاعدياً لضمان مظهر الشجرة
        this.accounts = data.sort((a, b) => a.code.localeCompare(b.code));
      },
      error: (err) => console.error('Loading Error:', err)
    });
  }

  onSubmit() {
    if (this.accountForm.invalid) return;

    // الحصول على البيانات الخام من الفورم
    const rawValue = this.accountForm.getRawValue();

    // تجهيز الداتا وضمان تحويل الـ IDs إلى أرقام كما يتوقع الباك أند (Prisma Fix)
    const payload = {
      ...rawValue,
      // تحويل النص "1" أو "null" إلى رقم حقيقي أو null
      parentAccountId: rawValue.parentAccountId ? Number(rawValue.parentAccountId) : null
    };

    if (this.isEditMode && this.currentEditingId) {
      this.api.updateAccount(this.currentEditingId, payload).subscribe({
        next: () => this.onSuccessAction('Account Updated Successfully'),
        error: (err) => this.handleError(err)
      });
    } else {
      this.api.createAccount(payload).subscribe({
        next: () => this.onSuccessAction('New Account Created'),
        error: (err) => this.handleError(err)
      });
    }
  }

  deleteAccount(id: number) {
    Swal.fire({
      title: 'Delete Account?',
      text: "Warning: Linked journals may block deletion.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e53e3e',
      confirmButtonText: 'Confirm Delete'
    }).then((res) => {
      if (res.isConfirmed) {
        this.api.deleteAccount(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'Soft delete activated (Inactive).', 'success');
            this.loadAccounts();
          },
          error: (err) => Swal.fire('Forbidden', 'Cannot delete active accounts with data.', 'error')
        });
      }
    });
  }

  editAccount(acc: Account) {
    this.isEditMode = true;
    this.showForm = true;
    this.currentEditingId = acc.id;
    // ملئ الفورم بالقيم الموجودة
    this.accountForm.patchValue(acc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private onSuccessAction(msg: string) {
    Swal.fire({ icon: 'success', title: msg, timer: 1500, showConfirmButton: false });
    this.loadAccounts();
    this.cancelForm();
  }

  private handleError(err: any) {
    Swal.fire('Database Error', err.error?.message || err.message, 'error');
  }

  cancelForm() {
    this.showForm = false;
    this.isEditMode = false;
    this.currentEditingId = null;
    this.accountForm.reset({ type: 'Asset' });
  }

  // ميثود لحساب الإزاحة لتبدو الشجرة واضحة
  getPadding(code: string): number {
    return (code.length - 1) * 20; 
  }
}