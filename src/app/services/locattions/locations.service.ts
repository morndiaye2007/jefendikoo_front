import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  userId: number;
}

@Injectable({
  providedIn: 'root'
})
export class LocationsService {
  private apiUrl = `${environment.apiBase}/locations`;

  constructor(private http: HttpClient) { }

  // Get all locations
  getLocations(): Observable<Location[]> {
    return this.http.get<Location[]>(this.apiUrl);
  }

  // Get location by ID
  getLocationById(id: number): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/${id}`);
  }

  // Create a new location
  createLocation(location: Location): Observable<Location> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<Location>(this.apiUrl, location, { headers });
  }

  // Update a location
  updateLocation(id: number, location: Location): Observable<Location> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<Location>(`${this.apiUrl}/${id}`, location, { headers });
  }

  // Delete a location
  deleteLocation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}