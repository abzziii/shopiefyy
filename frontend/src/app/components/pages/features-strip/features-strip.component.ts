import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-features-strip',
  standalone: true,
  imports: [RouterLink, NgClass],
  templateUrl: './features-strip.component.html',
  styleUrl: './features-strip.component.css'
})
export class FeaturesStripComponent {

  features = [
    {
      title: 'Free Shipping',
      description: 'On orders over $50',
      icon: 'bi-scooter',
      route: '/shipping-policy'
    },
    {
      title: 'Secure Payment',
      description: '100% secure payment',
      icon: 'bi-lock',
      route: '/payment-policy'
    },
    {
      title: 'Easy Returns',
      description: '30 days return policy',
      icon: 'bi-infinity',
      route: '/return-policy'
    },
    {
      title: 'Customer Support',
      description: '24/7 customer care',
      icon: 'bi-telephone-outbound-fill',
      route: '/contact'
    }
  ];

}
