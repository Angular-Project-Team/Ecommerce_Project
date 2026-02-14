import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { isLoggedGuard } from './core/guards/is-logged-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '', 
    loadComponent: () =>
      import('./layouts/home-layout/home-layout').then(m => m.HomeLayout),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./features/Home/home').then((m) => m.Home),
      },
    ],
  },
  {
    path: '', 
    loadComponent: () =>
      import('./layouts/blank-layout/blank-layout').then(m => m.BlankLayout),
    children: [
      {
        path: 'shopping',
        loadComponent: () => import('./features/shopping/shopping').then((m) => m.Shopping),
      },
      {
        path: 'favourite',
        canActivate: [authGuard],
        loadComponent: () => import('./features/favourite/favourite').then((m) => m.Favourite),
      },
      {
        path: 'product/:id',
        loadComponent: () =>
          import('./features/product-details/product-details').then((m) => m.ProductDetails),
      },
      {
        path: 'cart',
        // canActivate: [authGuard],

        loadComponent: () => import('./features/cart/cart').then((m) => m.Cart),
      },
      {
        path: 'checkout',
        canActivate: [authGuard],
        loadComponent: () => import('./features/checkout/checkout').then((m) => m.Checkout),
      },
      {
        path: 'about-us',
        loadComponent: () => import('./features/about-us/about-us').then((m) => m.AboutUs),
      },
      {
        path: 'contact-us',
        loadComponent: () =>
          import('./features/contact-us/contact-us').then(m => m.ContactUs)
      },
      {
        path: 'user-profile',
        canActivate: [authGuard],

        loadComponent: () =>
          import('./features/user-profile/user-profile').then((m) => m.UserProfile),
        children: [
          { path: '', redirectTo: 'account-details', pathMatch: 'full' },
          {
            path: 'account-details',

            loadComponent: () =>
              import('./features/user-profile/components/account-details/account-details').then(
                (m) => m.AccountDetails,
              ),
          },
          {
            path: 'saved-payment',
            loadComponent: () =>
              import('./features/user-profile/components/saved-payment/saved-payment').then(
                (m) => m.SavedPayment,
              ),
          },
          {
            path: 'orders',
            loadComponent: () =>
              import('./features/user-profile/components/orders/orders').then((m) => m.Orders),
          },
        ],
      },
    ],
  },
  {
    path: '', 
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then(m => m.AuthLayout),
    children: [
      {
        path: 'login',
        canActivate: [isLoggedGuard],
        loadComponent: () => import('./auth/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        canActivate: [isLoggedGuard],

        loadComponent: () => import('./auth/register/register').then((m) => m.Register),
      },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
