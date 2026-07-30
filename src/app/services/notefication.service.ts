import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NoteficationService {
  private apiUrl = 'http://localhost:3000/apprenant'; // Update the base URL to your backend's URL

  constructor(private socket: Socket, private http: HttpClient) {
    this.connect();
  }

  private connect() {
    this.socket.on('connect', () => {
      console.log('Connected to notification server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from notification server');
    });
  }

  // Listen for new notifications (real-time via socket)
  getNewNotification(): Observable<any> {
    return this.socket.fromEvent('admin-notification');
  }

  // Mark a notification as read
  markAsRead(notificationId: string) {
    this.socket.emit('mark-notification-read', notificationId);
  }

 
  ngOnDestroy() {
    this.socket.disconnect();
  }
}
