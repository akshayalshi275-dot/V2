import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { 
  LoginRequest, 
  LoginResponse, 
  User, 
  ApiResponse,
  RefreshTokenRequest 
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8080/api/v1/auth';
  private readonly TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'user';

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.initializeAuthFromStorage();
  }

  private initializeAuthFromStorage(): void {
    const token = this.getAccessToken();
    const user = this.getUserFromStorage();
    
    if (token && user) {
      this.currentUserSubject.next(user);
      this.isAuthenticatedSubject.next(true);
    }
  }

  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>> {
    return this.http.post<ApiResponse<LoginResponse>>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap(response => {
          if (response.status === 'SUCCESS' && response.data) {
            this.handleAuthenticationSuccess(response.data);
            this.toastr.success('Login successful!');
          }
        })
      );
  }

  logout(): void {
    const token = this.getAccessToken();
    if (token) {
      this.http.post(`${this.API_URL}/logout`, {}, {
        headers: new HttpHeaders({
          'Authorization': `Bearer ${token}`
        })
      }).subscribe({
        next: () => {
          this.clearSession();
          this.toastr.success('Logged out successfully');
        },
        error: () => {
          this.clearSession();
        }
      });
    } else {
      this.clearSession();
    }
  }

  refreshToken(): Observable<ApiResponse<LoginResponse>> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      this.logout();
      return new Observable();
    }

    return this.http.post<ApiResponse<LoginResponse>>(`${this.API_URL}/refresh`, {}, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${refreshToken}`
      })
    }).pipe(
      tap(response => {
        if (response.status === 'SUCCESS' && response.data) {
          this.updateTokens(response.data);
        }
      })
    );
  }

  private handleAuthenticationSuccess(response: LoginResponse): void {
    this.setAccessToken(response.access_token);
    this.setRefreshToken(response.refresh_token);
    
    const user: User = {
      id: response.user_id,
      username: response.username,
      email: response.email,
      firstName: response.full_name.split(' ')[0],
      lastName: response.full_name.split(' ')[1] || '',
      isActive: true,
      isLocked: false,
      roles: response.roles.map(roleName => ({ id: roleName, name: roleName })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.setUser(user);
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
  }

  private updateTokens(response: LoginResponse): void {
    this.setAccessToken(response.access_token);
    this.setRefreshToken(response.refresh_token);
  }

  private clearSession(): void {
    this.removeTokens();
    this.removeUser();
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return this.getAccessToken();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user ? user.roles.some(r => r.name === role) : false;
  }

  hasPermission(permission: string): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;
    
    // Check if user has ADMIN role (full access)
    if (user.roles.some(r => r.name === 'ADMIN')) {
      return true;
    }
    
    // Check specific permissions
    return user.roles.some(role => 
      role.permissions?.includes(permission) || 
      role.name === permission
    );
  }

  // Token Management Methods
  private getAccessToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private setAccessToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  private setRefreshToken(token: string): void {
    localStorage.setItem(this.REFRESH_TOKEN_KEY, token);
  }

  private removeTokens(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  // User Management Methods
  private getUserFromStorage(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  private setUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  private removeUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  // Password Management Methods
  changePassword(request: any): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.API_URL}/change-password`, request);
  }

  forgotPassword(email: string): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.API_URL}/forgot-password`, { email });
  }

  resetPassword(request: any): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.API_URL}/reset-password`, request);
  }
}
