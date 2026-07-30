import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Payement } from '../models/Payement';

@Injectable({
  providedIn: 'root'
})
export class PayementService {
  apiUrl = 'http://localhost:3000/payement';
  constructor(private http:HttpClient) { }
  getAllPayement(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/getPayement`);
  }
  getPayementByapprenantId(apprenantId: String): Observable<Payement[]> {
    return this.http.get<Payement[]>(`${this.apiUrl}/getPayementByapprenantId/${apprenantId}`);
  }
  creetpayementByParams(apprenantId: String, formationId: String, tranches: {montant_tranche:number}): Observable<any> {
    return this.http.post(`${this.apiUrl}/createPayement/${apprenantId}/${formationId}`, { tranches });
  }

}
