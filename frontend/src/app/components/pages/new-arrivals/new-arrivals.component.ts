
import { Component, inject } from '@angular/core';
import { PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { ProductCardComponent } from '../../../shared/product-card/product-card.component';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/api/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-arrivals',
  standalone: true,
  imports: [ProductCardComponent, MatPaginatorModule, RouterLink],
  templateUrl: './new-arrivals.component.html',
  styleUrl: './new-arrivals.component.css'
})
export class NewArrivalsComponent {

  private productService = inject(ProductService);
  products: Product[] = [];
  constructor() {
    // Fetch only new arrival products
    this.productService
      .getNewArrivals()
      .subscribe(data => {
        this.products = data;
        this.pageIndex = 0;
     });
  }
  // Pagination
  pageSize = 6;
  pageIndex = 0;

  get paginatedProducts(): Product[] {
    const start = this.pageIndex * this.pageSize;
    return this.products.slice(start, start + this.pageSize);
  }
  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
  }
  onAdd(product: Product) {
    console.log('Add to cart', product);
  }
}
