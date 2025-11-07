import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Comment } from '../../../models/comment.model';
import { RatingComponent } from '../rating/rating.component';

@Component({
  selector: 'app-comment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RatingComponent],
  template: `
    <div class="comment-list-container">
      <!-- Add Comment Form (if user is logged in) -->
      <div class="card mb-4" *ngIf="showAddComment">
        <div class="card-body">
          <h5>Ajouter un commentaire</h5>
          <div class="mb-3">
            <label class="form-label">Votre note</label>
            <app-rating 
              [rating]="newCommentRating" 
              [editable]="true" 
              (ratingChange)="onRatingChange($event)"
              [showText]="true">
            </app-rating>
          </div>
          <div class="mb-3">
            <label for="commentText" class="form-label">Votre commentaire</label>
            <textarea 
              class="form-control" 
              id="commentText" 
              rows="3" 
              [(ngModel)]="newCommentText"
              placeholder="Partagez votre expérience avec cet objet..."></textarea>
          </div>
          <button 
            class="btn btn-primary" 
            (click)="addComment()"
            [disabled]="newCommentRating === 0 || !newCommentText.trim()">
            <i class="fas fa-paper-plane me-2"></i>Publier le commentaire
          </button>
        </div>
      </div>
      
      <!-- Comments Header -->
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4 class="mb-0">Commentaires ({{ comments.length }})</h4>
        <div *ngIf="averageRating > 0">
          <app-rating 
            [rating]="averageRating" 
            [maxRating]="5" 
            [editable]="false" 
            [showText]="true">
          </app-rating>
        </div>
      </div>
      
      <!-- Comments List -->
      <div class="comments-list">
        <div class="card mb-3" *ngFor="let comment of comments">
          <div class="card-body">
            <div class="d-flex">
              <img 
                [src]="comment.userAvatar" 
                [alt]="comment.userName" 
                class="rounded-circle me-3" 
                style="width: 50px; height: 50px; object-fit: cover;">
              <div class="flex-grow-1">
                <div class="d-flex justify-content-between">
                  <h6 class="mb-1">{{ comment.userName }}</h6>
                  <small class="text-muted">{{ comment.date | date:'shortDate' }}</small>
                </div>
                <div class="mb-2">
                  <app-rating 
                    [rating]="comment.rating" 
                    [maxRating]="5" 
                    [editable]="false" 
                    [showText]="false">
                  </app-rating>
                </div>
                <p class="mb-0">{{ comment.comment }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- No Comments Message -->
        <div class="text-center py-5" *ngIf="comments.length === 0">
          <i class="fas fa-comment-alt fa-2x text-muted mb-3"></i>
          <h5>Aucun commentaire pour le moment</h5>
          <p class="text-muted">Soyez le premier à partager votre expérience avec cet objet.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border-radius: 0.75rem;
      border: none;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    }
    
    .form-control {
      border-radius: 0.75rem;
    }
    
    .btn-primary {
      border-radius: 50rem;
    }
  `]
})
export class CommentListComponent {
  @Input() comments: Comment[] = [];
  @Input() averageRating: number = 0;
  @Input() showAddComment: boolean = false;
  
  @Output() commentAdded = new EventEmitter<{rating: number, comment: string}>();
  
  newCommentRating = 0;
  newCommentText = '';
  
  onRatingChange(rating: number): void {
    this.newCommentRating = rating;
  }
  
  addComment(): void {
    if (this.newCommentRating > 0 && this.newCommentText.trim()) {
      this.commentAdded.emit({
        rating: this.newCommentRating,
        comment: this.newCommentText.trim()
      });
      
      // Reset form
      this.newCommentRating = 0;
      this.newCommentText = '';
    }
  }
}