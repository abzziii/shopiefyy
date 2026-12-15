import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { ProductCardComponent } from '../../../shared/product-card/product-card.component';
import { ProductService } from '../../../services/api/product.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-shop',
  imports: [ProductCardComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css'
})
export class ShopComponent implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  allProducts: Product[] = [];
  category: string | null = null;
  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(
        switchMap(params => {
          this.category = params.get('category');
          return this.category
            ? this.productService.getByCategory(this.category)
            : this.productService.getAll();
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: data => {
          this.allProducts = data;
        },
        error: err => {
          console.error('Error loading products:', err);
          this.allProducts = [];
        }
      });
  }

  get products(): Product[] {
    return this.allProducts;
  }
}
