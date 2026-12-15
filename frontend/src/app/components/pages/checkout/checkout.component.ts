import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProductService } from '../../../services/api/product.service';
import { CartItem } from '../../../models/cart-item.model';
import { CartService } from '../../../services/ui/cart.service';
import { OrderService } from '../../../services/api/order.service';

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  loading = false;
  placed = false;
  private cart = inject(CartService);
  private orderService = inject(OrderService);

  // URL la productId irundha "Order Now", illana bag checkout
  private productId = inject(ActivatedRoute).snapshot.queryParamMap.get('productId');
  private single = signal<CartItem[]>([]);

  items = computed(() => this.productId ? this.single() : this.cart.items());
  count = computed(() => this.items().reduce((sum, i) => sum + i.qty, 0));
  total = computed(() => this.items().reduce((sum, i) => sum + i.qty * i.product.price, 0));

  form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    address: ['', Validators.required]
  });

  constructor() {
    if (this.productId) {
      inject(ProductService).getById(this.productId).subscribe({
        next: product => this.single.set([{ product, qty: 1 }]),
        error: () => alert('Could not load the product')
      });
    }
  }

  placeOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.orderService.placeOrder(this.items(), this.form.getRawValue()).subscribe({
      next: () => {
        // Order Now na bag ah thoda koodadhu
        if (!this.productId) this.cart.clear();
        this.placed = true;
      },
      error: error => {
        this.loading = false;
        alert(error.error?.message || 'Order failed');
      }
    });
  }
}
