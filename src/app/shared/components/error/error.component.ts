import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="error-container">
      <div class="error-content text-center">
        <div class="error-icon bg-danger bg-opacity-10 rounded-circle p-3 d-inline-flex mb-3">
          <i class="fas fa-exclamation-triangle text-danger fs-1"></i>
        </div>
        <h3>{{ title }}</h3>
        <p class="text-muted">{{ message }}</p>
        <div class="mt-3" *ngIf="showRetry">
          <button class="btn btn-primary" (click)="retry.emit()">
            <i class="fas fa-redo me-2"></i>Réessayer
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 2rem;
      min-height: 200px;
    }
    
    .error-icon {
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `]
})
export class ErrorComponent {
  @Input() title: string = 'Une erreur est survenue';
  @Input() message: string = 'Impossible de charger les données. Veuillez réessayer.';
  @Input() showRetry: boolean = true;
  @Output() retry = new EventEmitter<void>();
}