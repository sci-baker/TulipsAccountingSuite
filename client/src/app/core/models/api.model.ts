export type UserRole = 'SUPER_ADMIN' | 'COMPANY_ADMIN' | 'ACCOUNTANT';

export interface User {
  id: number;
  email: string;
  fullName: string;
  role: UserRole;
  status: string;
  companyId?: number;
  mustChangePassword?: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  companyName: string; // أضفتها بناءً على ملف الـ PDF
  companyId?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}