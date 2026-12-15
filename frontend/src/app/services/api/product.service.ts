
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/products';

  getAll() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getByCategory(category: string) {
    return this.http.get<Product[]>(`${this.apiUrl}/category/${encodeURIComponent(category)}`);
  }

  getBestSellers() {
    return this.http.get<Product[]>(`${this.apiUrl}/best-sellers`);
  }

  getNewArrivals() {
    return this.http.get<Product[]>(`${this.apiUrl}/new-arrivals`);
  }

  getById(id: string) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}
