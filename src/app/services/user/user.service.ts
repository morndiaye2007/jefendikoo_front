import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface User {
  id: number;
  name: string;
  email: string;
  rating: number;
  location: string;
}

interface UserProfile {
  user: User;
  objectsLent: any[];
  currentReservations: any[];
  history: any[];
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiBase}/utilisateurs`;

  constructor(private http: HttpClient) { }

  // Get user by ID (backend: GET /utilisateurs/{id})
  getUserById(userId: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${userId}`);
  }

  // Update user profile
  updateUserProfile(userId: number, userData: Partial<User>): Observable<User> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<User>(`${this.apiUrl}/${userId}`, userData, { headers });
  }

  // List users (backend: GET /utilisateurs/all)
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/all`);
  }
}