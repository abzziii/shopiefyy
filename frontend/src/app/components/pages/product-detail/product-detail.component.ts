import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProductCardComponent } from '../../../shared/product-card/product-card.component';
import { ProductService } from '../../../services/api/product.service';
import { Product } from '../../../models/product.model';
import { WishlistService } from '../../../services/ui/wishlist.service';
import { CartService } from '../../../services/ui/cart.service';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink, MatButtonModule, MatIconModule, ProductCardComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent  {
  product?: Product;
  others: Product[] = [];
  message = 'Loading...';
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  cart = inject(CartService);
  wishlist = inject(WishlistService);

  //ORDER NOW: bag la serkaama, indha product mattum checkout ku pogum
  orderNow(product: Product) {
    this.router.navigate(['/checkout'], { queryParams: { productId: product._id } });
  }
  constructor() {
    this.productService.getAll().subscribe({
      next: products => {
        this.route.paramMap.subscribe(params => { const id = params.get('id');
          this.product = products.find(p => p._id === id);
          this.message = 'Product not found.';
          const same = (p: Product) => Number(p.category === this.product?.category);
          this.others = products
            .filter(p => p._id !== id)
            .sort((a, b) => same(b) - same(a));
        });
      },
      error: () => this.message = 'Could not load products. Please Check Your Network'
    });
  }
}
