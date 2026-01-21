import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './invoices.component.html',
  styleUrl: './invoices.component.css'
})
export class InvoicesComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  invoices: any[] = [];
  customers: any[] = [];
  products: any[] = [];
  allAccounts: any[] = [];
  invoiceForm: FormGroup;
  showForm = false;

  constructor() {
    this.invoiceForm = this.fb.group({
      customerId: ['', Validators.required],
      invoiceNo: ['INV-' + Date.now().toString().slice(-5), Validators.required],
      invoiceDate: [new Date().toISOString().substring(0, 10), Validators.required],
      arAccountId: ['', Validators.required], 
      salesAccountId: ['', Validators.required], 
      lines: this.fb.array([])
    });
  }

  get lines() { return this.invoiceForm.get('lines') as FormArray; }

  ngOnInit(): void { this.loadData(); }

  loadData() {
    this.api.getSalesInvoices().subscribe(data => this.invoices = data);
    this.api.getParties('CUSTOMER').subscribe(data => this.customers = data);
    this.api.getProducts().subscribe(data => this.products = data);
    this.api.getAccounts().subscribe(data => this.allAccounts = data);
  }

  viewInvoice(id: number) {
    this.api.getSalesInvoiceById(id).subscribe({
      next: (inv) => {
        let itemsHtml = `
          <table style="width:100%; text-align:left; border-collapse:collapse; margin-top:15px">
            <tr style="background:#f8fafc">
              <th style="padding:10px; font-size:12px; color:#64748b">Item Description</th>
              <th style="padding:10px; font-size:12px; color:#64748b">Qty</th>
              <th style="padding:10px; font-size:12px; color:#64748b">Price</th>
            </tr>
            ${inv.lines.map((l:any) => `
              <tr>
                <td style="padding:12px; border-bottom:1px solid #f1f5f9; font-weight:600">${l.product?.name || '---'}</td>
                <td style="padding:12px; border-bottom:1px solid #f1f5f9">${l.quantity}</td>
                <td style="padding:12px; border-bottom:1px solid #f1f5f9">$${l.unitPrice}</td>
              </tr>
            `).join('')}
          </table>
          <div style="text-align:right; margin-top:20px; font-size:18px; font-weight:800; color:#10b981">
             Total Due: $${inv.totalAmount}
          </div>
        `;
        Swal.fire({ title: `Sale #${inv.invoiceNo}`, html: itemsHtml, confirmButtonText: 'Understood', width: '650px' });
      }
    });
  }

  addLine() {
    const lineGroup = this.fb.group({
      productId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [0, Validators.required],
      lineTotal: [{value: 0, disabled: true}]
    });
    this.lines.push(lineGroup);
  }

  onProductChange(index: number) {
    const line = this.lines.at(index);
    const prod = this.products.find(p => p.id === Number(line.get('productId')?.value));
    if (prod) {
      line.patchValue({ unitPrice: prod.salePrice });
      this.calculateLineTotal(index);
    }
  }

  calculateLineTotal(index: number) {
    const line = this.lines.at(index);
    const q = Number(line.get('quantity')?.value) || 0;
    const p = Number(line.get('unitPrice')?.value) || 0;
    line.patchValue({ lineTotal: q * p });
  }

  getGrandTotal(): number {
    return this.lines.controls.reduce((sum, ctrl) => sum + (Number(ctrl.get('lineTotal')?.value) || 0), 0);
  }

  submitInvoice() {
    if (this.invoiceForm.invalid || this.lines.length === 0) return;

    const rawData = this.invoiceForm.getRawValue();

    // القضاء على مشكلة Prisma (تحويل الـ String إلى Number يدوياً)
    const payload = {
      ...rawData,
      customerId: Number(rawData.customerId),
      arAccountId: Number(rawData.arAccountId),
      salesAccountId: Number(rawData.salesAccountId),
      lines: rawData.lines.map((line: any) => ({
        productId: Number(line.productId),
        quantity: Number(line.quantity),
        unitPrice: Number(line.unitPrice)
      }))
    };

    this.api.createSalesInvoice(payload).subscribe({
      next: () => {
        Swal.fire({ icon: 'success', title: 'Sale Posted Successfully', timer: 1500, showConfirmButton: false });
        this.loadData();
        this.cancelForm();
      },
      error: (err) => Swal.fire('Error Posting', err.error?.message || err.message, 'error')
    });
  }

  cancelForm() {
    this.showForm = false;
    this.invoiceForm.reset({
      invoiceDate: new Date().toISOString().substring(0, 10),
      invoiceNo: 'INV-' + Date.now().toString().slice(-5)
    });
    while (this.lines.length !== 0) { this.lines.removeAt(0); }
  }
}