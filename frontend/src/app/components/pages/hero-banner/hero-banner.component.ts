import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FloatingCard } from './models/floating-card.model';

@Component({
  selector: 'app-hero-banner',
  imports: [RouterLink],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.css'
})
export class HeroBannerComponent {
  tag = 'TRENDING NOW';
  title = 'Discover Products You’ll Love';
  description = 'Shop the latest trending products curated for modern lifestyles.';


 floatingCards: FloatingCard[] = [
    {
    name: 'Cooling Class',
    price: 999,
    image: '/images/accessories/accessories-02.webp',
    position: 'card-1'
  },
   {
    name: 'Smart Watch',
    price: 3999,
    image: '/images/watches/watches-01.webp',
    position: 'card-2'
  },
   {
    name: 'Sneakers',
    price: 1999,
    image: '/images/shoes/shoes-01.webp',
    position: 'card-3'
  },
   {
    name: 'bages',
    price: 2999,
    image: '/images/bags/bags-01.webp',
    position: 'card-4'
  }
];
}
