import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // استيراد ضروري لـ SSR
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  companyId?: number;
}

export interface AuthResponse {
  token: string;
}

export interface User {
  id: number;
  email: string;
  fullName: string;
  isSuperAdmin: boolean;
  status: string;
  companies?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private tokenKey = 'auth_token';
  
  currentUser = signal<User | null>(null);
  private _isAuthenticated = signal<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object // حقن المعرف لمعرفة المنصة (سيرفر أم متصفح)
  ) {
    this.checkAuthStatus();
  }

  isAuthenticated(): boolean {
    return this._isAuthenticated() && !!this.getToken();
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        this.setToken(response.token);
        this.loadUserProfile();
      })
    );
  }

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/register`, data).pipe(
      tap(() => {
        if (data.email && data.password) {
          this.login({ email: data.email, password: data.password }).subscribe();
        }
      })
    );
  }

  logout(): void {
    // التحقق من أننا في المتصفح قبل استخدام localStorage
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
    }
    this.currentUser.set(null);
    this._isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    // التحقق من أننا في المتصفح قبل استخدام localStorage
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  setToken(token: string): void {
    // التحقق من أننا في المتصفح قبل استخدام localStorage
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.tokenKey, token);
    }
    this._isAuthenticated.set(true);
  }

  loadUserProfile(): void {
    this.http.get<User>(`${this.apiUrl}/users/me`).subscribe({
      next: (user) => {
        this.currentUser.set(user);
        this._isAuthenticated.set(true);
      },
      error: () => {
        this.logout();
      }
    });
  }

  private checkAuthStatus(): void {
    const token = this.getToken();
    if (token) {
      this._isAuthenticated.set(true);
      this.loadUserProfile();
    }
  }
}