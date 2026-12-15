import { inject, Injectable, signal, computed } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, EMPTY, switchMap } from 'rxjs';
import { CartItem } from '../../models/cart-item.model';
import { Product } from '../../models/product.model';
import { AuthService } from '../api/auth.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private router = inject(Router);
  private url = 'http://localhost:5000/my/bag';
  private loaded = false;

  items = signal<CartItem[]>([]);

  count = computed(() => this.items().reduce((sum, i) => sum + i.qty, 0));
  total = computed(() => this.items().reduce((sum, i) => sum + i.qty * i.product.price, 0));

  constructor() {
    // Login aana database la irundhu load, logout aana empty
    toObservable(this.auth.user).pipe(
      switchMap(user => {
        this.loaded = false;
         this.items.set([]);
        return user
          ? this.http.get<CartItem[]>(this.url).pipe
          (catchError(() => EMPTY))  : EMPTY; })
    ).subscribe(items => {
      this.items.set(items);
      this.loaded = true;
    });
  }
  has(id: string) {
    return this.items().some(i => i.product._id === id);
  }
  // imncrease and decrease the products
  add(product: Product) {
    if (this.ready() && !this.has(product._id)) {
      this.save([...this.items(), { product, qty: 1 }]);
    }
  }
  changeQty(id: string, step: number) {
    this.save(this.items()
      .map(i => i.product._id === id ? { ...i, qty: i.qty + step } : i)
      .filter(i => i.qty > 0));
  }
  remove(id: string) {
    this.save(this.items().filter(i => i.product._id !== id));
  }
  clear() {
    this.save([]);
  }
  private ready() {
    if (!this.auth.user()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
    }
    return this.loaded;
  }

  private save(items: CartItem[]) {
    this.items.set(items);
    const body = items.map(i => ({ product: i.product._id, qty: i.qty }));
    this.http.put(this.url, { items: body })
      .subscribe({ error: () => alert('Bag could not be saved') });
  }
}
