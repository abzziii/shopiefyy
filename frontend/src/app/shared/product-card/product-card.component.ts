import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { WishlistService } from '../../services/ui/wishlist.service';
import { CartService } from '../../services/ui/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();
  wishlist = inject(WishlistService);
  constructor(private cart: CartService) {
    this.addToCart.subscribe(p => this.cart.add(p));
  }
  get discount(): number {
    const { price, oldPrice } = this.product;
    return oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;
  }
  get stars(): string {
    const full = Math.round(this.product.rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
}
