import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationComponent } from '../notification/notification.component';
import { Notification } from '../../../models/notification.model';

@Component({
  selector: 'app-notification-list',
  standalone: true,
  imports: [CommonModule, NotificationComponent],
  template: `
    <div class="notification-list-container">
      <!-- Header -->
      <div class="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h5 class="mb-0">Notifications</h5>
        <div>
          <span class="badge bg-primary me-2">{{ unreadCount }} non lues</span>
          <button 
            class="btn btn-sm btn-outline-primary" 
            (click)="onMarkAllAsRead()"
            [disabled]="unreadCount === 0">
            <i class="fas fa-check-double me-1"></i>Tout marquer comme lu
          </button>
        </div>
      </div>
      
      <!-- Notifications List -->
      <div class="notifications-list" style="max-height: 400px; overflow-y: auto;">
        <app-notification
          *ngFor="let notification of notifications"
          [notification]="notification"
          (delete)="onDeleteNotification($event)"
          (markAsRead)="onMarkAsRead($event)">
        </app-notification>
        
        <!-- No notifications message -->
        <div class="text-center py-5" *ngIf="notifications.length === 0">
          <i class="fas fa-bell-slash fa-2x text-muted mb-3"></i>
          <h5>Aucune notification</h5>
          <p class="text-muted">Vous n'avez aucune notification pour le moment.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notification-list-container {
      background: white;
      border-radius: 0.75rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      border: 1px solid #dee2e6;
      overflow: hidden;
    }
  `]
})
export class NotificationListComponent {
  @Input() notifications: Notification[] = [];
  @Input() unreadCount: number = 0;
  
  @Output() markAllAsRead = new EventEmitter<void>();
  @Output() deleteNotification = new EventEmitter<number>();
  @Output() markAsRead = new EventEmitter<number>();
  
  onDeleteNotification(notificationId: number): void {
    this.deleteNotification.emit(notificationId);
  }
  
  onMarkAsRead(notificationId: number): void {
    this.markAsRead.emit(notificationId);
  }
  
  onMarkAllAsRead(): void {
    this.markAllAsRead.emit();
  }
}