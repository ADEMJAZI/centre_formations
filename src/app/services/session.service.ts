import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SessionFormation } from '../models/SessionFormation';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  apiUrl = 'http://localhost:3000/session';
  constructor( private http:HttpClient) { }
  createSession( sessionDate:SessionFormation):Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/addSession`,sessionDate)
  }
  getSession():Observable<any>{
    return this.http.get<any>(`${this.apiUrl}/getsession`)
  }
  deleteSessionformation(id:String):Observable<any>{
    return this.http.delete<any>(`${this.apiUrl}/deletesession/${id}`)
  }
updateSession(id: string, sessionData: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/updateSession/${id}`, sessionData);
}

}
