import { Component } from '@angular/core';
import { HeroBannerComponent } from '../hero-banner/hero-banner.component';
import { FeaturesStripComponent } from '../features-strip/features-strip.component';
import { ShopByCategoryComponent } from '../shop-by-category/shop-by-category.component';
import { BestSellersComponent } from '../best-sellers/best-sellers.component';
import { NewArrivalsComponent } from '../new-arrivals/new-arrivals.component';

@Component({
  selector: 'app-home',
  imports: [HeroBannerComponent,FeaturesStripComponent,ShopByCategoryComponent,BestSellersComponent,NewArrivalsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
