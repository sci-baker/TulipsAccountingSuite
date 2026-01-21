import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '../models/api.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private readonly apiUrl = environment.apiUrl;
  private tokenKey = 'auth_token';

  currentUser = signal<User | null>(null);
  private _isAuthenticated = signal<boolean>(false);

  constructor() {
    this.checkAuthStatus();
  }

  // --- ميثود الـ Register (التي كانت مفقودة) ---
  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/register`, data).pipe(
      tap(() => {
        // بعد التسجيل بنعمل تسجيل دخول تلقائي
        if (data.email && data.password) {
          this.login({ email: data.email, password: data.password }).subscribe();
        }
      })
    );
  }
  // --- ميثود فحص حالة تسجيل الدخول (اللي بطلبها الـ Guard) ---
  isAuthenticated(): boolean {
    // بنحكي إنه اليوزر مسجل دخول لو معه توكن في الـ LocalStorage
    return !!this.getToken();
  }
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        this.setToken(response.token);
        // Set user immediately from login response
        if (response.user) {
          this.currentUser.set(response.user);
          this._isAuthenticated.set(true);
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('user', JSON.stringify(response.user));
          }
          console.log('Login successful, role:', response.user.role);
        }
      })
    );
  }

  changePassword(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/change-password`, data);
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
    }
    this.currentUser.set(null);
    this._isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  loadUserProfile(): void {
    this.http.get<User>(`${this.apiUrl}/users/me`).subscribe({
      next: (user) => {
        // إحنا بنجيب الـ role هسا جاهز من السيرفر! 
        console.log('Login successful, your role is:', user.role);

        this.currentUser.set(user);
        this._isAuthenticated.set(true);

        // حفظ النسخة الصافية في التخزين
        localStorage.setItem('user', JSON.stringify(user));
      },
      error: () => this.logout()
    });
  }
  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) return localStorage.getItem(this.tokenKey);
    return null;
  }

  private setToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) localStorage.setItem(this.tokenKey, token);
    this._isAuthenticated.set(true);
  }

  private checkAuthStatus(): void {
    const token = this.getToken();
    if (token) {
      this._isAuthenticated.set(true);
      this.loadUserProfile();
    }
  }
}