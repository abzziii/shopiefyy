import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ProductCardComponent } from '../../../shared/product-card/product-card.component';
import { WishlistService } from '../../../services/ui/wishlist.service';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink, MatButtonModule, ProductCardComponent],
  templateUrl: './wishlist.component.html'
})
export class WishlistComponent {
  wishlist = inject(WishlistService);
}
