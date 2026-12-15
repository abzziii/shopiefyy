import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { OrderService } from '../../../services/api/order.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-my-orders',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './my-orders.component.html'
})
export class MyOrdersComponent implements OnInit {
  orders = signal<Order[]>([]);

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.getOrder();
  }

  getOrder(){
      this.orderService.getOrders().subscribe({
      next: orders => this.orders.set(orders),
      error: () => alert('Could not load orders')
    });
  }

  cancel(order: Order) {
    if (!confirm('Cancel this order?')) return;
    this.orderService.cancel(order._id).subscribe({
      next: updated => this.orders.update(list =>
        list.map(o => o._id === updated._id ? updated : o)),
      error: error => alert(error.error?.message || 'Cancel failed')
    });
  }
}
