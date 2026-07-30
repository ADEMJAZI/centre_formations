import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/Category';



@Injectable({
  providedIn: 'root'
})
export class CategoryService {

   apiUrl= 'http://localhost:3000/category';
  constructor(private http:HttpClient) { }
  getCategory(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/getCategories`);
  }
  aadCaregorie(categoryData:Category): Observable<Category> {
    return this.http.post<Category>(`${this.apiUrl}/createCategory`,categoryData);
  }
  deleteCategory(id:String): Observable<Category> {
    return this.http.delete<Category>(`${this.apiUrl}/deleteCategory/${id}`);
  }
  updateCategory(id:String,categoryData:Category): Observable<Category> {
    return this.http.put<Category>(`${this.apiUrl}/updateCategory/${id}`,categoryData);
  }
  getCategoryById(id:String): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/getCategory/${id}`);
  }
}
