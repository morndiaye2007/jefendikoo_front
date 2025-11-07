import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="rating-container">
      <!-- Display rating -->
      <div class="rating-display" *ngIf="!editable">
        <div class="stars">
          <i 
            *ngFor="let star of stars; let i = index" 
            class="fas fa-star" 
            [class.filled]="i < fullStars"
            [class.half]="i === fullStars && hasHalfStar"
            [class.empty]="i > fullStars || (i === fullStars && !hasHalfStar)">
          </i>
        </div>
        <span class="rating-text" *ngIf="showText">{{ rating }}{{ maxRating ? '/' + maxRating : '' }}</span>
      </div>
      
      <!-- Editable rating -->
      <div class="rating-input" *ngIf="editable">
        <div class="stars">
          <i 
            *ngFor="let star of stars; let i = index" 
            class="fas fa-star star-editable"
            [class.filled]="i < hoverRating || (hoverRating === 0 && i < rating)"
            (mouseenter)="onStarHover(i + 1)"
            (mouseleave)="onStarLeave()"
            (click)="onStarClick(i + 1)">
          </i>
        </div>
        <span class="rating-text" *ngIf="showText">{{ hoverRating > 0 ? hoverRating : rating }}{{ maxRating ? '/' + maxRating : '' }}</span>
      </div>
    </div>
  `,
  styles: [`
    .rating-container {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .stars {
      display: flex;
      gap: 0.25rem;
    }
    
    .fa-star {
      color: #ddd;
      font-size: 1.2rem;
    }
    
    .fa-star.filled {
      color: #FFD700;
    }
    
    .fa-star.half {
      background: linear-gradient(90deg, #FFD700 50%, #ddd 50%);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .star-editable {
      cursor: pointer;
      transition: transform 0.2s ease;
    }
    
    .star-editable:hover {
      transform: scale(1.2);
    }
    
    .rating-text {
      font-weight: 500;
      color: var(--text-dark);
    }
  `]
})
export class RatingComponent {
  @Input() rating: number = 0;
  @Input() maxRating: number = 5;
  @Input() editable: boolean = false;
  @Input() showText: boolean = true;
  
  @Output() ratingChange = new EventEmitter<number>();
  
  hoverRating = 0;
  
  get stars(): number[] {
    return Array(this.maxRating).fill(0);
  }
  
  get fullStars(): number {
    return Math.floor(this.rating);
  }
  
  get hasHalfStar(): boolean {
    return this.rating % 1 >= 0.5;
  }
  
  onStarHover(rating: number): void {
    if (this.editable) {
      this.hoverRating = rating;
    }
  }
  
  onStarLeave(): void {
    if (this.editable) {
      this.hoverRating = 0;
    }
  }
  
  onStarClick(rating: number): void {
    if (this.editable) {
      this.rating = rating;
      this.ratingChange.emit(this.rating);
    }
  }
}