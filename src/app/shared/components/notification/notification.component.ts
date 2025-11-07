import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Notification } from '../../../models/notification.model';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div 
      class="notification-item p-3 border-bottom" 
      [class.unread]="!notification.read"
      [class.read]="notification.read">
      <div class="d-flex">
        <div class="notification-icon me-3 d-flex align-items-center justify-content-center rounded-circle" 
             [class.bg-primary]="notification.type === 'message'"
             [class.bg-success]="notification.type === 'reservation'"
             [class.bg-warning]="notification.type === 'rating'"
             [class.bg-info]="notification.type === 'reminder'"
             [class.bg-secondary]="notification.type === 'system'">
          <i class="fas" 
             [class.fa-envelope]="notification.type === 'message'"
             [class.fa-calendar-check]="notification.type === 'reservation'"
             [class.fa-star]="notification.type === 'rating'"
             [class.fa-bell]="notification.type === 'reminder'"
             [class.fa-cog]="notification.type === 'system'"></i>
        </div>
        <div class="flex-grow-1">
          <div class="d-flex justify-content-between">
            <h6 class="mb-1">{{ notification.title }}</h6>
            <small class="text-muted">{{ notification.timestamp | date:'short' }}</small>
          </div>
          <p class="mb-2">{{ notification.message }}</p>
          <div class="d-flex justify-content-between align-items-center">
            <small class="text-muted" *ngIf="notification.senderName">
              De: {{ notification.senderName }}
            </small>
            <div class="notification-actions">
              <button 
                class="btn btn-sm btn-outline-primary me-2" 
                *ngIf="notification.actionUrl"
                [routerLink]="notification.actionUrl">
                Voir
              </button>
              <button 
                class="btn btn-sm btn-outline-secondary" 
                (click)="onDelete()">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notification-item {
      transition: background-color 0.2s ease;
      cursor: pointer;
    }
    
    .notification-item:hover {
      background-color: #f8f9fa;
    }
    
    .notification-item.unread {
      background-color: rgba(52, 152, 219, 0.05);
    }
    
    .notification-icon {
      width: 40px;
      height: 40px;
      min-width: 40px;
      color: white;
    }
    
    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.8rem;
    }
  `]
})
export class NotificationComponent {
  @Input() notification!: Notification;
  @Output() markAsRead = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  
  onDelete(): void {
    this.delete.emit(this.notification.id);
  }
}