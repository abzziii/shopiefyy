import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { WishlistService } from '../../services/ui/wishlist.service';

@Component({
  selector: 'app-best-seller-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './bestseller-card.component.html',
  styleUrl: './bestseller-card.component.css'
})
export class BestSellerCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();
  wishlist = inject(WishlistService);
  get stars(): string {
    const full = Math.round(this.product.rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
}
