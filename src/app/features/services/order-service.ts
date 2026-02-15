import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order } from '../../core/models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly base_URL = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) { }

  createOrder(order: Order) {
    return this.http.post<Order>(this.base_URL, order);
  }
}
