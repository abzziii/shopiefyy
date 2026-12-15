import { inject, Injectable, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, EMPTY, switchMap } from 'rxjs';
import { Product } from '../../models/product.model';
import { AuthService } from '../api/auth.service';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private router = inject(Router);
  private url = 'http://localhost:5000/my/wishlist';
  private loaded = false;

  items = signal<Product[]>([]);

  constructor() {
    // Login aana database la irundhu load, logout aana empty
    toObservable(this.auth.user).pipe(
      switchMap(user => {
        this.loaded = false;
        this.items.set([]);
        return user
          ? this.http.get<Product[]>(this.url).pipe(catchError(() => EMPTY))
          : EMPTY;
      })
    ).subscribe(items => {
      this.items.set(items);
      this.loaded = true;
    });
  }

  has(id: string) {
    return this.items().some(p => p._id === id);
  }

  toggle(product: Product) {
    if (!this.ready()) return;

    const items = this.has(product._id)
      ? this.items().filter(p => p._id !== product._id)
      : [...this.items(), product];

    this.items.set(items);
    this.http.put(this.url, { ids: items.map(p => p._id) })
      .subscribe({ error: () => alert('Wishlist could not be saved') });
  }

  private ready() {
    if (!this.auth.user()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
    }
    return this.loaded;
  }
}
