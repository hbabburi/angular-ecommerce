import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './features/auth/auth.service';
import { CartService } from './features/cart/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <div class="nav container">
        <a class="brand" routerLink="/products">ShopEase</a>
        <nav>
          <a routerLink="/products" routerLinkActive="active">Products</a>
          @if (auth.isAuthenticated()) {
            <a routerLink="/cart" routerLinkActive="active">Cart ({{ cart.totalQuantity() }})</a>
            <a routerLink="/profile" routerLinkActive="active">Profile</a>
            <button class="nav-button" (click)="logout()">Logout</button>
          } @else {
            <a routerLink="/login">Login</a>
            <a class="join" routerLink="/register">Register</a>
          }
        </nav>
      </div>
    </header>
    <main class="container"><router-outlet /></main>
    <footer>All rights &#64;ShopEase </footer>
  `,
  styles: [`
    .topbar { background:#fff; border-bottom:1px solid #e8ebf0; position:sticky; top:0; z-index:10; }
    .nav { min-height:68px; display:flex; align-items:center; justify-content:space-between; gap:20px; }
    .brand { font-size:22px; font-weight:800; text-decoration:none; color:#202a44; letter-spacing:-.5px; }
    nav { display:flex; align-items:center; gap:20px; }
    nav a,.nav-button { text-decoration:none; color:#4b5565; font-size:14px; background:none; border:0; padding:8px 0; }
    nav a.active { color:#202a44; font-weight:700; }
    nav .join { background:#202a44; color:white; padding:9px 13px; border-radius:8px; }
    footer { text-align:center; padding:35px 12px; color:#7b8494; font-size:13px; }
    @media(max-width:600px) { .nav { align-items:flex-start; flex-direction:column; padding:14px 0; } nav { width:100%; gap:14px; flex-wrap:wrap; } }
  `]
})
export class AppComponent {
  readonly auth = inject(AuthService);
  readonly cart = inject(CartService);
  private router = inject(Router);

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
