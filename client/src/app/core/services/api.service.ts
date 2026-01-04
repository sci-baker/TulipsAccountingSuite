import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Companies
  getCompanies() {
    return this.http.get(`${this.apiUrl}/companies`);
  }

  getCompany(id: number) {
    return this.http.get(`${this.apiUrl}/companies/${id}`);
  }

  createCompany(data: any) {
    return this.http.post(`${this.apiUrl}/companies`, data);
  }

  // Accounts
  getAccounts() {
    return this.http.get(`${this.apiUrl}/accounts`);
  }

  createAccount(data: any) {
    return this.http.post(`${this.apiUrl}/accounts`, data);
  }

  // Products
  getProducts() {
    return this.http.get(`${this.apiUrl}/products`);
  }

  createProduct(data: any) {
    return this.http.post(`${this.apiUrl}/products`, data);
  }

  // Invoices
  getSalesInvoices() {
    return this.http.get(`${this.apiUrl}/sales-invoices`);
  }

  createSalesInvoice(data: any) {
    return this.http.post(`${this.apiUrl}/sales-invoices`, data);
  }

  // Parties (Customers/Suppliers)
  getParties(type?: string) {
    const url = type ? `${this.apiUrl}/parties?type=${type}` : `${this.apiUrl}/parties`;
    return this.http.get(url);
  }

  createParty(data: any) {
    return this.http.post(`${this.apiUrl}/parties`, data);
  }
}

