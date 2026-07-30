import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Formation } from '../models/Formation';
import {Comment} from 'src/app/models/Comment';
@Injectable({
  providedIn: 'root',
})
export class FormationService {
  apiUrl = 'http://localhost:3000/formation';
  apiUrl1 = 'http://localhost:3000/apprenant';

  constructor(private http: HttpClient) {}

  getallformation(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.apiUrl}/getallformation`);
  }
  addFormations(formationForm: FormData): Observable<Formation> {
    return this.http.post<Formation>(
      `${this.apiUrl}/addFormation`,
      formationForm
    );
  }
  deleteFormation(id: String): Observable<Formation> {
    return this.http.delete<Formation>(`${this.apiUrl}/deletformation/${id}`);
  }
  getFormationById(id: String): Observable<Formation> {
    return this.http.get<Formation>(`${this.apiUrl}/getformationbyid/${id}`);
  }
  getFormationByCat(category: string): Observable<Formation[]> {
    return this.http.get<Formation[]>(
      `${this.apiUrl}/getallformationbycategory/${category}`
    );
  }
  updateFormation(id: String, formationData: FormData): Observable<Formation> {
    return this.http.put<Formation>(
      `${this.apiUrl}/updateformation/${id}`,
      formationData
    );
  }

  inscriptionFormation(apprenantId: string, formationId: string): Observable<Formation> {
    return this.http.post<Formation>(
      `${this.apiUrl1}/inscrireformation/${apprenantId}/${formationId}`,
      {}
    );
  }
  likeformation(formationId: String, userId: String): Observable<Formation> {
    return this.http.post<Formation>(
      `${this.apiUrl}/likeFormation/${formationId}/${userId}`,
      {}
    );
  }
  dslikeformation(formationId: String,userId: String): Observable<Formation> {
    return this.http.delete<Formation>(
      `${this.apiUrl}/dislikeFormation/${formationId}/${userId}`,
      {}
    );
  }
    getCommentsByFormationId(formationId: string): Observable<{ comments: Comment[] }> {
    return this.http.get<{ comments: Comment[] }>(`${this.apiUrl}/getCommentsByFormationId/${formationId}`);
  }

  addComment(formationId: string, userId: string, content: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/addComment/${formationId}/${userId}`, { content });
  }
desinscriptionFormation(apprenantId: string, formationId: string): Observable<any> {
  return this.http.delete(`${this.apiUrl1}/desinscrireFormation/${apprenantId}/${formationId}`);
}



}
