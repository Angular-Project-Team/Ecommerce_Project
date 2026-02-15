import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) { }

  private BASE_URL: string = `${environment.apiUrl}/users`;

  getUserById(id: string) {
    return this.http.get(`${this.BASE_URL}/${id}`);
  }
  getAllUsers() {
    return this.http.get(this.BASE_URL);
  }
  updateUserData(id: string, data: any) {
    return this.http.patch(`${this.BASE_URL}/${id}`, data);
  }
}
