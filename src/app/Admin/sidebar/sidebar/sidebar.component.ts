import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { Socket } from 'ngx-socket-io';
import { Subscription } from 'rxjs';
import { NoteficationService } from 'src/app/services/notefication.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  user: any;
  imageUrl: string | null = null;
  isLoginIn: boolean = false;

  // Notifications
  notifications: any[] = [];
  unreadCount = 0;
  showNotifications = false;
  private notificationSub!: Subscription;

  constructor(
    private auth: AuthService,
    private router: Router,
    private notificationService: NoteficationService,
    private socket: Socket
  ) {}

  ngOnInit(): void {
    // Get user details from AuthService
    this.user = this.auth.getUser()?.admin;
    if (this.user?.image?.path) {
      this.imageUrl = `http://localhost:3000/uploads/${this.user.image.path.split('\\').pop()}`;
    } else {
      console.log('No image found for this administrator.');
    }

    // Authenticate admin via socket
    const savedAdminId = localStorage.getItem('adminId');
    if (savedAdminId) {
      this.socket.emit('admin-auth', savedAdminId);
    }

    // Load existing notifications
    this.loadNotifications();

    // Subscribe to new notifications via WebSocket
    this.notificationSub = this.notificationService.getNewNotification().subscribe({
      next: (notification) => {
        this.notifications.unshift(notification);
        this.unreadCount++;
        console.log('Notification received:', notification);
      },
      error: (err) => console.error('Error in real-time notification:', err)
    });
  }

  async loadNotifications() {
    try {
      const notifs = await this.auth.getNotifications().toPromise();
      this.notifications = notifs || [];
      this.unreadCount = this.notifications.filter(n => !n.read).length;
    } catch (err) {
      console.error('Error loading notifications', err);
    }
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    if (!this.showNotifications) {
      this.markAllAsRead();
    }
  }

  markAllAsRead() {
    const unreadIds = this.notifications
      .filter(n => !n.read)
      .map(n => n._id);

    if (unreadIds.length > 0) {
      this.auth.markNotificationsAsRead(unreadIds).subscribe({
        next: () => {
          this.notifications.forEach(n => n.read = true);
          this.unreadCount = 0;
        },
        error: (err) => console.error('Error marking notifications as read', err)
      });
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/alogin']);
  }

  ngOnDestroy() {
    if (this.notificationSub) {
      this.notificationSub.unsubscribe();
    }
  }
}
