import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Product, ProductCategory } from '../../../core/models/product.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  products: Product[] = [];
  categories: ProductCategory[] = [];
  productForm: FormGroup;
  showForm = false;
  isEditMode = false;
  currentProductId: number | null = null;

  constructor() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      sku: [''],
      categoryId: ['', Validators.required],
      salePrice: [0, [Validators.required, Validators.min(0)]],
      purchasePrice: [0, [Validators.required, Validators.min(0)]],
      initialQuantity: [0], // يتم استخدامها في الباك أند عند الإضافة لأول مرة
      reorderLevel: [0]
    });
  }

  ngOnInit(): void { this.loadData(); }

  loadData() {
    this.api.getProducts().subscribe(data => this.products = data);
    this.api.getCategories().subscribe(data => this.categories = data);
  }

  submitProduct() {
    if (this.productForm.invalid) return;

    const request = this.isEditMode && this.currentProductId
      ? this.api.updateProduct(this.currentProductId, this.productForm.getRawValue())
      : this.api.addProduct(this.productForm.value);

    request.subscribe({
      next: () => {
        Swal.fire('Saved!', 'Inventory updated.', 'success');
        this.loadData();
        this.resetForm();
      },
      error: (err) => Swal.fire('Error', err.error.message, 'error')
    });
  }

  // ميزة إضافة قسم جديد سريعة بـ Swal
  addNewCategory() {
    Swal.fire({
      title: 'New Category',
      input: 'text',
      inputPlaceholder: 'Enter category name...',
      showCancelButton: true
    }).then((result) => {
      if (result.value) {
        this.api.createCategory(result.value).subscribe(() => this.loadData());
      }
    });
  }

  editProduct(p: Product) {
    this.isEditMode = true;
    this.showForm = true;
    this.currentProductId = p.id;
    this.productForm.patchValue(p);
  }

  deleteProduct(id: number) {
    Swal.fire({ title: 'Are you sure?', icon: 'warning', showCancelButton: true }).then(res => {
      if (res.isConfirmed) this.api.deleteProduct(id).subscribe(() => this.loadData());
    });
  }

  resetForm() {
    this.showForm = false;
    this.isEditMode = false;
    this.productForm.reset({ salePrice: 0, purchasePrice: 0, initialQuantity: 0 });
  }
}

