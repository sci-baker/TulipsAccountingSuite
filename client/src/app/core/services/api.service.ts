import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// استيراد الموديلات (تأكد من صحة المسارات لديك)
import { Account } from '../models/account.model';
import { Company } from '../models/company.model';
import { CreatePartyDto, Party } from '../models/party.model';
import { Product, ProductCategory } from '../models/product.model';
import { PurchaseBill } from '../models/purchase-bill.model';
import { CompanySettings } from '../models/settings.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ==========================================
  // 1. شجرة الحسابات (Accounts CRUD)
  // مطابق تماماً لـ AccountController بالباك
  // ==========================================

  getAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(`${this.apiUrl}/accounts`);
  }

  getAccountById(id: number): Observable<Account> {
    return this.http.get<Account>(`${this.apiUrl}/accounts/${id}`);
  }

  createAccount(data: any): Observable<Account> {
    return this.http.post<Account>(`${this.apiUrl}/accounts`, data);
  }

  updateAccount(id: number, data: any): Observable<Account> {
    return this.http.put<Account>(`${this.apiUrl}/accounts/${id}`, data);
  }

  deleteAccount(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/accounts/${id}`);
  }

  // ==========================================
  // 2. القيود المحاسبية (Journal Entries)
  // أضيفت بناءً على الكنترولر اللي أرسلته
  // ==========================================

  getJournalEntries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/journal-entries`);
  }

  createJournalEntry(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/journal-entries`, data);
  }
  
  // ==========================================
  // 3. الشركات (Companies)
  // ==========================================

  getCompanies(): Observable<Company[]> {
    return this.http.get<Company[]>(`${this.apiUrl}/companies`);
  }

  createCompany(data: Partial<Company>): Observable<Company> {
    return this.http.post<Company>(`${this.apiUrl}/companies`, data);
  }

  // ==========================================
  // 4. الأصناف والمخازن (Products)
  // ==========================================

  // --- Products ---
getProducts(): Observable<Product[]> {
  return this.http.get<Product[]>(`${this.apiUrl}/products`);
}
addProduct(data: any): Observable<Product> {
  return this.http.post<Product>(`${this.apiUrl}/products`, data);
}
updateProduct(id: number, data: any): Observable<Product> {
  return this.http.put<Product>(`${this.apiUrl}/products/${id}`, data);
}
deleteProduct(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/products/${id}`);
}

// --- Product Categories ---
getCategories(): Observable<ProductCategory[]> {
  return this.http.get<ProductCategory[]>(`${this.apiUrl}/product-categories`);
}
createCategory(name: string): Observable<ProductCategory> {
  return this.http.post<ProductCategory>(`${this.apiUrl}/product-categories`, { name });
}
  // ==========================================
  // 5. الجهات (Parties - Customers/Suppliers)
  // ==========================================

 // جلب الكل مع إمكانية الفلترة
getParties(type?: 'CUSTOMER' | 'SUPPLIER' | 'BOTH'): Observable<Party[]> {
  let params = new HttpParams();
  if (type) params = params.set('type', type);
  return this.http.get<Party[]>(`${this.apiUrl}/parties`, { params });
}

getPartyById(id: number): Observable<Party> {
  return this.http.get<Party>(`${this.apiUrl}/parties/${id}`);
}

createParty(data: CreatePartyDto): Observable<Party> {
  return this.http.post<Party>(`${this.apiUrl}/parties`, data);
}

updateParty(id: number, data: Partial<Party>): Observable<Party> {
  return this.http.put<Party>(`${this.apiUrl}/parties/${id}`, data);
}

deleteParty(id: number): Observable<any> {
  return this.http.delete<any>(`${this.apiUrl}/parties/${id}`);
}

  // ==========================================
  // 6. المبيعات والمشتريات (Invoices & Bills)
  // ==========================================

  // ==========================================
  // 6. Invoices & Purchase Bills (Unified CRUD)
  // ==========================================

  // --- Sales Invoices ---
  getSalesInvoices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/sales-invoices`);
  }

  getSalesInvoiceById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/sales-invoices/${id}`);
  }

  createSalesInvoice(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/sales-invoices`, data);
  }
  deleteSalesInvoice(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/sales-invoices/${id}`);
  }

  // --- Purchase Bills (مطابق للكنترولر) ---
  getPurchaseBills(): Observable<PurchaseBill[]> {
    return this.http.get<PurchaseBill[]>(`${this.apiUrl}/purchase-bills`);
  }

  getPurchaseBillById(id: number): Observable<PurchaseBill> {
    return this.http.get<PurchaseBill>(`${this.apiUrl}/purchase-bills/${id}`);
  }

  createPurchaseBill(data: any): Observable<PurchaseBill> {
    return this.http.post<PurchaseBill>(`${this.apiUrl}/purchase-bills`, data);
  }

  updatePurchaseBill(id: number, data: any): Observable<PurchaseBill> {
    return this.http.put<PurchaseBill>(`${this.apiUrl}/purchase-bills/${id}`, data);
  }

  deletePurchaseBill(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/purchase-bills/${id}`);
  }
  // ==========================================
  // 7. الإعدادات (Settings)
  // ==========================================

  getSettings(): Observable<CompanySettings> {
    return this.http.get<CompanySettings>(`${this.apiUrl}/settings`);
  }
  
  updateSettings(data: CompanySettings): Observable<CompanySettings> {
    return this.http.put<CompanySettings>(`${this.apiUrl}/settings`, data);
  }
}