import { Routes } from '@angular/router';
import { authGuard } from './services/api/auth.guard';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
  // Authentication Pages
  {
    path: 'login',
    loadComponent: () =>import('./components/auth/login/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'register',
    loadComponent: () =>import('./components/auth/register/register.component')
        .then(m => m.RegisterComponent)
  },

  // Main Website Layout
  {
    path: '', component: LayoutComponent,
    children: [
      { path: '',redirectTo: 'home',pathMatch: 'full'},
      // Home
       {path: 'home',
        loadComponent: () => import('./components/pages/home/home.component')
        .then(m=> m.HomeComponent)
       },
      // Shop
      { path: 'shop',
        loadComponent: () => import('./components/pages/shop/shop.component')
            .then(m => m.ShopComponent)
      },
      // New Arrivals
      { path: 'new-arrivals',
        loadComponent: () =>import('./components/pages/new-arrivals/new-arrivals.component')
            .then(m => m.NewArrivalsComponent)
      },
      // Best Sellers
      {  path: 'best-sellers',
        loadComponent: () =>import('./components/pages/best-sellers/best-sellers.component')
            .then(m => m.BestSellersComponent)
      },
      // Policy pages
      { path: 'contact',
        loadComponent: () => import('./components/polices/contact/contact.component')
            .then(m => m.ContactComponent)
      },
      { path: 'return-policy',
        loadComponent: () => import('./components/polices/return-policy/return-policy.component')
            .then(m => m.ReturnPolicyComponent)
      },
      { path: 'shipping-policy',
        loadComponent: () => import('./components/polices/shipping-policy/shipping-policy.component')
            .then(m => m.ShippingPolicyComponent)
      },
      { path: 'payment-policy',
        loadComponent: () => import('./components/polices/payment-policy/payment-policy.component')
            .then(m => m.PaymentPolicyComponent)
      },
      // Product Details
      {path: 'product/:id',
        loadComponent: () => import('./components/pages/product-detail/product-detail.component')
            .then(m => m.ProductDetailComponent)
      },
      // Bag
      { path: 'bag',
        loadComponent: () => import('./components/pages/bag/bag.component')
            .then(m => m.BagComponent)
      },
           // Wishlist
      { path: 'wishlist',
        loadComponent: () => import('./components/pages/wishlist/wishlist.component')
            .then(m => m.WishlistComponent)
      },
            // Checkout
      { path: 'checkout',
        canActivate: [authGuard],
        loadComponent: () => import('./components/pages/checkout/checkout.component')
            .then(m => m.CheckoutComponent)
      },
            // My Orders
      { path: 'my-orders',
        canActivate: [authGuard],
        loadComponent: () => import('./components/pages/my-orders/my-orders.component')
            .then(m => m.MyOrdersComponent)
      },

    ]
  },
  // Invalid URL
  { path: '**',redirectTo: 'home'}
];
