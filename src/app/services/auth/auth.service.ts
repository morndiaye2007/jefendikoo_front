import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface LoginRequest {
  telephone: string;
  motdepasse: string;
}

interface RegisterRequest {
  telephone: string;
  motdepasse: string;
  nomComplet: string;
  email?: string;
}

interface ApiResponse<T> { payload: T; message: string; status: string; }
type AuthResponse = ApiResponse<any>;

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiBase}/auth`;

  constructor(private http: HttpClient) { }

  // Login
  login(credentials: LoginRequest): Observable<AuthResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials, { headers });
  }

  // Register
  register(userData: RegisterRequest): Observable<AuthResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, userData, { headers });
  }

  // Logout
  logout(): void {}

  // Get token
  getToken(): string | null { return null; }

  // Check if user is authenticated
  isAuthenticated(): boolean { return true; }
}