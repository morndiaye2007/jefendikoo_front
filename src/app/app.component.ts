import { Component, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NotificationsService } from './services/notifications/notifications.service';
import { Notification } from './models/notification.model';
import { NotificationListComponent } from './shared/components/notification-list/notification-list.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, NotificationListComponent]
})
export class AppComponent implements OnInit {
  title = 'jefandikoo';
  showNavigation = false;
  isMobileMenuOpen = false;
  
  // Notifications
  notifications: Notification[] = [];
  unreadCount = 0;
  showNotifications = false;

  constructor(
    private router: Router,
    private notificationsService: NotificationsService
  ) {}

  ngOnInit() {
    // Check if user is authenticated
    this.showNavigation = !!localStorage.getItem('jefandikoo_token');
    
    // Listen for route changes to update navigation visibility
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.showNavigation = !!localStorage.getItem('jefandikoo_token');
    });
    
    // Load notifications
    this.loadNotifications();
  }
  
  loadNotifications(): void {
    // In a real app, we would get the current user ID
    const userId = 1;
    this.notificationsService.getUserNotifications(userId).subscribe(notifications => {
      this.notifications = notifications;
      this.unreadCount = notifications.filter(n => !n.read).length;
    });
    
    // Listen for notification updates
    this.notificationsService.notifications$.subscribe(notifications => {
      this.notifications = notifications;
      this.unreadCount = notifications.filter(n => !n.read).length;
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  logout() {
    // Remove token from localStorage
    localStorage.removeItem('jefandikoo_token');
    // Update navigation visibility
    this.showNavigation = false;
    // Navigate to home
    this.router.navigate(['/home']);
  }
  
  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) {
      // Mark all notifications as read when opening the dropdown
      this.notificationsService.markAllAsRead().subscribe();
    }
  }
  
  markAllNotificationsAsRead() {
    this.notificationsService.markAllAsRead().subscribe();
  }
  
  deleteNotification(notificationId: number) {
    this.notificationsService.deleteNotification(notificationId).subscribe();
  }
  
  markNotificationAsRead(notificationId: number) {
    this.notificationsService.markAsRead(notificationId).subscribe();
  }
}