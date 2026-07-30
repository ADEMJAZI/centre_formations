import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Apprenant } from '../models/Apprenant';

@Injectable({
  providedIn: 'root'
})
export class ApprenantService {

  constructor( private http:HttpClient) { }
  apiUrl= 'http://localhost:3000/apprenant';
  getApprenants(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/getallapprenant`);
  }

  deleteApprenant(id: String): Observable<any> {
     return this.http.delete<Apprenant>(`${this.apiUrl}/deleteapprenant/${id}`);
  }
    updateApp(id:String,AppyData:FormData): Observable<Apprenant> {
      return this.http.put<any>(`${this.apiUrl}/editprofile/${id}`,AppyData);
    }
    getformationsByApprenantId(apprenantId: String): Observable<any> {
      return this.http.get<any>(`${this.apiUrl}/getformationbyapprenant/${apprenantId}`);
    }
}
