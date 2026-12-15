import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem } from '../../models/cart-item.model';
import { Order } from '../../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService  {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/orders';

  placeOrder(cart: CartItem[], details:
    {
      name: string;
       phone: string;
       address: string })
  {
    const items = cart.map(i => ({ productId: i.product._id, qty: i.qty }));
    return this.http.post(this.apiUrl, { ...details, items });
  }
  getOrders() {
    return this.http.get<Order[]>(this.apiUrl);
  }
  cancel(id: string) {
    return this.http.put<Order>(`${this.apiUrl}/${id}/cancel`, {});
  }
}
