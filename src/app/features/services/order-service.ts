import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order } from '../../core/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly base_URL = 'http://localhost:3000/orders';

  constructor(private http: HttpClient) { }

  createOrder(order: Order) {
    return this.http.post<Order>(this.base_URL, order);
  }
}
