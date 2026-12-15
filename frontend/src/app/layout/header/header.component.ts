import { Component, inject} from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/ui/cart.service';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/api/auth.service';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatInputModule,
    MatMenuModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private router = inject(Router);
 cartCount = inject(CartService).count;
 auth = inject(AuthService);
 menu = [
  { label: 'Home', link: '/home' },
  { label: 'Shop', link: '/shop' },
  { label: 'New Arrivals', link: '/new-arrivals' },
  { label: 'Best Sellers', link: '/best-sellers' },
];
categories = [
  { name: 'Accessories', slug: 'accessories' },
  { name: 'Bags', slug: 'bags' },
  { name: 'Kids', slug: 'kids' },
  { name: 'Men', slug: 'men' },
  { name: 'Women', slug: 'women' },
  { name: 'Shoes', slug: 'shoes' },
  { name: 'Watches', slug: 'watches' }
];
  onSearch(input: HTMLInputElement) {
    const q = input.value.trim();
    if (!q) return;
    this.router.navigate(['/shop'], { queryParams: { q } });
  }
}
