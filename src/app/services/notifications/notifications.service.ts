import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Notification } from '../../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {
  // In a real app, this would call an API endpoint
  // For demo purposes, we'll simulate notifications data
  
  private mockNotifications: Notification[] = [
    {
      id: 1,
      userId: 1,
      type: 'message',
      title: 'Nouveau message',
      message: 'Aissatou Fall vous a envoyé un message concernant la perceuse électrique.',
      objectId: 1,
      objectName: 'Perceuse électrique',
      senderId: 2,
      senderName: 'Aissatou Fall',
      timestamp: '2023-10-15T14:30:00',
      read: false,
      actionUrl: '/objets/1'
    },
    {
      id: 2,
      userId: 1,
      type: 'reservation',
      title: 'Nouvelle réservation',
      message: 'Votre objet "Machine à coudre" a été réservé par Fatou Ndiaye.',
      objectId: 3,
      objectName: 'Machine à coudre',
      senderId: 3,
      senderName: 'Fatou Ndiaye',
      timestamp: '2023-10-14T10:15:00',
      read: true,
      actionUrl: '/objets/3'
    },
    {
      id: 3,
      userId: 1,
      type: 'rating',
      title: 'Nouvelle évaluation',
      message: 'Vous avez reçu 5 étoiles pour le prêt de votre perceuse électrique.',
      objectId: 1,
      objectName: 'Perceuse électrique',
      timestamp: '2023-10-13T16:45:00',
      read: true,
      actionUrl: '/objets/1'
    },
    {
      id: 4,
      userId: 1,
      type: 'reminder',
      title: 'Rappel de réservation',
      message: 'N\'oubliez pas de rendre la tondeuse à gazon à Aissatou Fall demain.',
      objectId: 2,
      objectName: 'Tondeuse à gazon',
      timestamp: '2023-10-12T09:30:00',
      read: true,
      actionUrl: '/objets/2'
    }
  ];
  
  private notificationsSubject = new BehaviorSubject<Notification[]>(this.mockNotifications);
  public notifications$ = this.notificationsSubject.asObservable();
  
  private unreadCountSubject = new BehaviorSubject<number>(this.getUnreadCount());
  public unreadCount$ = this.unreadCountSubject.asObservable();

  constructor() { }

  // Get user notifications
  getUserNotifications(userId: number): Observable<Notification[]> {
    const userNotifications = this.mockNotifications.filter(n => n.userId === userId);
    return of(userNotifications);
  }

  // Get unread notifications count
  getUnreadCount(): number {
    return this.mockNotifications.filter(n => !n.read).length;
  }

  // Mark notification as read
  markAsRead(notificationId: number): Observable<boolean> {
    const notification = this.mockNotifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.notificationsSubject.next(this.mockNotifications);
      this.unreadCountSubject.next(this.getUnreadCount());
      return of(true);
    }
    return of(false);
  }

  // Mark all notifications as read
  markAllAsRead(): Observable<boolean> {
    this.mockNotifications.forEach(n => n.read = true);
    this.notificationsSubject.next(this.mockNotifications);
    this.unreadCountSubject.next(0);
    return of(true);
  }

  // Delete notification
  deleteNotification(notificationId: number): Observable<boolean> {
    const index = this.mockNotifications.findIndex(n => n.id === notificationId);
    if (index !== -1) {
      this.mockNotifications.splice(index, 1);
      this.notificationsSubject.next(this.mockNotifications);
      this.unreadCountSubject.next(this.getUnreadCount());
      return of(true);
    }
    return of(false);
  }

  // Add new notification
  addNotification(notification: Omit<Notification, 'id'>): Observable<Notification> {
    const newNotification: Notification = {
      id: this.mockNotifications.length + 1,
      ...notification
    };
    
    this.mockNotifications.unshift(newNotification);
    this.notificationsSubject.next(this.mockNotifications);
    this.unreadCountSubject.next(this.getUnreadCount());
    return of(newNotification);
  }
}