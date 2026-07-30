import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Formateur } from '../models/Formateur';
import { Formation } from '../models/Formation';

@Injectable({
  providedIn: 'root',
})
export class FormateurService {
  constructor(private http: HttpClient) {}
  apiUrl = 'http://localhost:3000/formateur';
  getFormateur(): Observable<Formateur[]> {
    return this.http.get<Formateur[]>(`${this.apiUrl}/getallFormateurs`);
  }

  affect(formateurId: String, formationId: String): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/affecterFormationAFormateur`, {
      formateurId,
      formationId,
    });
  }
  getFormateurByFormation(id: String): Observable<Formateur[]> {
    return this.http.get<Formateur[]>(
      `${this.apiUrl}/getFormationByFormateur/${id}`
    );
  }
  downlaodcv(id: String): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/downloadCvByFormateur/${id}`, {
      responseType: 'blob' as 'json',
    });
  }
  updateFormateur(id: string, formateur: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/updatformateur/${id}`, formateur);
  }

  activationFormateur(id: String): Observable<Formateur> {
    return this.http.get<Formateur>(
      `${this.apiUrl}/activateFormateur/${id}`,
      {}
    );
  }
  getformationsByFormateurId(formateurId: String): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/getFormationByFormateur/${formateurId}`
    );
  }
  updateCv(formateurId: String, cvFile: File): Observable<any> {
  const formData = new FormData();
  formData.append('cv', cvFile);

  return this.http.put(`http://localhost:3000/formateur/updateCv/${formateurId}`, formData);
}
  changePassword(id: string, data: { currentPassword: String; newPassword: String }) {
    return this.http.put(`${this.apiUrl}/changePassword/${id}`, data);
  }



}
