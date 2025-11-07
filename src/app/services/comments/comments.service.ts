import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Comment } from '../../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class CommentsService {
  // In a real app, this would call an API endpoint
  // For demo purposes, we'll simulate comments data
  
  private mockComments: Comment[] = [
    {
      id: 1,
      userId: 1,
      userName: 'Mamadou Diop',
      userAvatar: 'assets/images/profile-default.jpg',
      rating: 5,
      comment: 'Objet en excellent état, propriétaire très sympathique. Location parfaite!',
      date: '2023-10-15'
    },
    {
      id: 2,
      userId: 2,
      userName: 'Aissatou Fall',
      userAvatar: 'assets/images/profile-default.jpg',
      rating: 4,
      comment: 'Très bon outil, bien entretenu. Livraison rapide et propriétaire disponible.',
      date: '2023-09-22'
    },
    {
      id: 3,
      userId: 3,
      userName: 'Fatou Ndiaye',
      userAvatar: 'assets/images/profile-default.jpg',
      rating: 5,
      comment: 'Je recommande vivement! L\'objet correspond exactement à la description.',
      date: '2023-08-30'
    }
  ];

  constructor() { }

  // Get comments for an object
  getObjectComments(objectId: number): Observable<Comment[]> {
    // In a real app, we would filter by objectId
    // For demo, we return all comments
    return of(this.mockComments);
  }

  // Add a new comment
  addComment(objectId: number, comment: Omit<Comment, 'id'>): Observable<Comment> {
    const newComment: Comment = {
      id: this.mockComments.length + 1,
      ...comment
    };
    
    this.mockComments.push(newComment);
    return of(newComment);
  }

  // Get average rating for an object
  getObjectAverageRating(objectId: number): Observable<number> {
    if (this.mockComments.length === 0) {
      return of(0);
    }
    
    const sum = this.mockComments.reduce((acc, comment) => acc + comment.rating, 0);
    const average = sum / this.mockComments.length;
    return of(parseFloat(average.toFixed(1)));
  }
}