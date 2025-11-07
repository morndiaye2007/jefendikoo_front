import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Objet } from '../../models/objet.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ObjetsService {
  private apiUrl = `${environment.apiBase}/objets`;

  constructor(private http: HttpClient) { }

  // Get all objects
  getObjets(): Observable<Objet[]> {
    return this.http.get<Objet[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Get object by ID
  getObjetById(id: number): Observable<Objet> {
    return this.http.get<Objet>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Create a new object
  createObjet(objet: Objet): Observable<Objet> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<Objet>(this.apiUrl, objet, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  // Update an object
  updateObjet(id: number, objet: Objet): Observable<Objet> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<Objet>(`${this.apiUrl}/${id}`, objet, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  // Delete an object
  deleteObjet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Error handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur inconnue est survenue!';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Code d'erreur: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => errorMessage);
  }
}