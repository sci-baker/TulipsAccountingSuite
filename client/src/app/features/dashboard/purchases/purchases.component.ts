import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { PurchaseBill } from '../../../core/models/purchase-bill.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-purchases',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './purchases.component.html',
  styleUrl: './purchases.component.css'
})
export class PurchasesComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  purchaseBills: PurchaseBill[] = [];
  suppliers: any[] = [];
  products: any[] = [];
  billForm: FormGroup;
  showForm = false;

  constructor() {
    this.billForm = this.fb.group({
      supplierId: ['', Validators.required],
      billNo: ['PB-' + Math.random().toString(36).substr(2, 5).toUpperCase(), Validators.required],
      billDate: [new Date().toISOString().substring(0, 10), Validators.required],
      dueDate: [null],
      lines: this.fb.array([]) 
    });
  }

  get lines() { return this.billForm.get('lines') as FormArray; }

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData() {
    this.api.getPurchaseBills().subscribe(data => this.purchaseBills = data);
    this.api.getParties('SUPPLIER').subscribe(data => this.suppliers = data);
    this.api.getProducts().subscribe(data => this.products = data);
  }

  addLine() {
    const lineGroup = this.fb.group({
      productId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [0, [Validators.required, Validators.min(0.01)]],
      lineTotal: [{ value: 0, disabled: true }]
    });
    this.lines.push(lineGroup);
  }

  onProductChange(index: number) {
    const line = this.lines.at(index);
    const prodId = Number(line.get('productId')?.value);
    const product = this.products.find(p => p.id === prodId);
    if (product) {
      line.patchValue({ unitPrice: product.purchasePrice });
      this.calculateLineTotal(index);
    }
  }

  calculateLineTotal(index: number) {
    const line = this.lines.at(index);
    const total = (Number(line.get('quantity')?.value) || 0) * (Number(line.get('unitPrice')?.value) || 0);
    line.patchValue({ lineTotal: total });
  }

  getGrandTotal(): number {
    return this.lines.controls.reduce((sum, ctrl) => sum + (Number(ctrl.get('lineTotal')?.value) || 0), 0);
  }

  /**
   * IMPORTANT: Data Transformation for Prisma (Explicit casting to Number)
   */
  submitBill() {
    if (this.billForm.invalid || this.lines.length === 0) {
      Swal.fire('Form Invalid', 'Please ensure all items and details are filled.', 'warning');
      return;
    }

    // 1. Get raw form data
    const rawData = this.billForm.getRawValue();

    // 2. Transform the payload to satisfy Backend requirements (IDs must be numbers)
    const payload = {
      ...rawData,
      supplierId: Number(rawData.supplierId), // تحويل لـ Int
      // معالجة المصفوفة لتحويل الحقول بداخلها
      lines: rawData.lines.map((item: any) => ({
        productId: Number(item.productId),  // هذا هو حل المشكلة (Prisma: Int)
        quantity: Number(item.quantity),    // التأكد أنه رقم
        unitPrice: Number(item.unitPrice)   // التأكد أنه رقم
      }))
    };

    console.log('Sending Formatted Payload:', payload);

    this.api.createPurchaseBill(payload).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Purchase Bill Posted & Inventory Updated',
          timer: 1500,
          showConfirmButton: false
        });
        this.loadInitialData();
        this.resetForm();
      },
      error: (err) => {
        console.error('Submission Error:', err);
        Swal.fire('Posting Failed', err.error?.message || 'Server connection error', 'error');
      }
    });
  }

  resetForm() {
    this.showForm = false;
    this.billForm.reset({
      billDate: new Date().toISOString().substring(0, 10),
      billNo: 'PB-' + Math.random().toString(36).substr(2, 5).toUpperCase()
    });
    while (this.lines.length !== 0) { this.lines.removeAt(0); }
  }
}