import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
// import { CategoryType } from '../app/mo/catType';
import { CategoryType } from '../models/catType';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private readonly base_URL = `${environment.apiUrl}/categories`;
  constructor(private http: HttpClient) { }

  allCategories() {
    return this.http.get<CategoryType[]>(this.base_URL);
  }
  CategorybyId(id: string) {
    return this.http.get<CategoryType>(`${this.base_URL}/${id}`);
  }
  updateCategory(id: string, newCategory: CategoryType) {
    return this.http.put(`${this.base_URL}/${id}`, newCategory);
  }
  createCategory(newCategory: CategoryType) {
    return this.http.post(this.base_URL, newCategory);
  }
  deleteCategory(id: string) {
    return this.http.delete(`${this.base_URL}/${id}`);
  }
}


