
import { Component, inject } from '@angular/core';
import { ProductService } from '../../../services/api/product.service';
import { RouterLink } from '@angular/router';
import { BestSellerCardComponent } from '../../../shared/bestseller-card/bestseller-card.component';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-best-sellers',
  standalone: true,
  imports: [RouterLink, BestSellerCardComponent],
  templateUrl: './best-sellers.component.html',
  styleUrl: './best-sellers.component.css'
})
export class BestSellersComponent {

  private productService = inject(ProductService);
  products: Product[] = [];
  constructor() {
    // Fetch only best seller products
    this.productService
      .getBestSellers()
      .subscribe(data => {
        this.products = data;
      });
  }
  onAdd(product: Product) {
    console.log('Add to cart', product);
  }

}
