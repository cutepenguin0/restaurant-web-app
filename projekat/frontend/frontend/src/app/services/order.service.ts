import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OrderItem } from '../models/orderItem';
import { Orders } from '../models/orders';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http: HttpClient) { }

  orderFood(rId: string, gId: string, date: Date, oStatus: string, price: number, o: OrderItem[]) {
    const data = {
      restaurant_id: rId,
      guest_id: gId,
      date: date,
      status: oStatus,
      total_price: price,
      basket: o
    }
    return this.http.post<any>("http://localhost:4000/orders/orderFood", data)
  }

  getAllOrders(restaurantId: string) {
    return this.http.get<Orders[]>(`http://localhost:4000/orders/getAllOrders/${restaurantId}`);
  }

  cancelOrder(orderId: string) {
    return this.http.get<any>(`http://localhost:4000/orders/cancelOrder/${orderId}`);
  }

  approveOrder(orderId: string, dt: string) {
    return this.http.get<any>(`http://localhost:4000/orders/approveOrder/${orderId}/${dt}`);
  }

  getGuestOrders(guestId: string) {
    return this.http.get<any>(`http://localhost:4000/orders/getGuestOrders/${guestId}`);
  }
}
