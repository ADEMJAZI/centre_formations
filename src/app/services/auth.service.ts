import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { Formateur } from '../models/Formateur';
import { catchError } from 'rxjs/operators';
const USER_KEY='auth-user';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  apiUrl= 'http://localhost:3000/admin';
  apiUrl1= 'http://localhost:3000/apprenant';
  apiUrl2= 'http://localhost:3000/formateur';
  constructor(private http:HttpClient) { }
  loginAdmin(email: String, password:String) {
    return this.http.post<any>(`${this.apiUrl}/signInAdmin`,{email, password});
  }

  saveUser(user: any) {
    return window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  getUser() {
   const user =  window.localStorage.getItem(USER_KEY);
   if(user) {
     return JSON.parse(user);
   }
   return {};

  }
  logout() {
    //window.localStorage.clear();
    window.localStorage.removeItem(USER_KEY,);
    window.localStorage.removeItem('token-user');
  }
  register(firstName: string, lastName: string, phone: string, address: string, email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl1}/singUp`, { firstName, lastName, phone, address, email, password });
  }
  login(email: String, password:String) {
    return this.http.post<any>(`${this.apiUrl}/singIn`, {email, password});

  }
  registerFormateur(formData: FormData): Observable<Formateur> {
    return this.http.post<Formateur>(`${this.apiUrl2}/singUp`, formData);
  }
  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl1}/reset-password/${token}`, { newPassword });
  }
  resetPasswordformateur(token: string, newPassword: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl2}/reset-password/${token}`, { newPassword });
  }

  updateAdmin(adminId: String, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/updateProfileadmin/${adminId}`, formData);
  }

  getNotifications() {
    return this.http.get<any[]>(`http://localhost:3000/admin/notifications`);
  }

  markNotificationsAsRead(notificationIds: string[]) {
    return this.http.patch(`http://localhost:3000/admin/notifications`, { ids: notificationIds });
  }

}
