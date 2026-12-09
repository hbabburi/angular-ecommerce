import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { CartService } from '../cart/cart.service';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [RouterLink],
  template: `
    <h1 class="page-title">My profile</h1>
    @if (auth.user(); as user) {
      <section class="panel profile">
        <div class="avatar">{{ (user.name?.firstname || user.username).charAt(0).toUpperCase() }}</div>
        <div>
          <h2>{{ user.name ? user.name.firstname + ' ' + user.name.lastname : user.username }}</h2>
          <p class="muted">{{ user.email || 'Email not available from demo API' }}</p>
          <p><strong>Username:</strong> {{ user.username }}</p>
          <p><strong>User ID:</strong> {{ user.id }}</p>
          <p><strong>Cart items:</strong> {{ cart.totalQuantity() }}</p>
          <a class="btn secondary" routerLink="/cart">View my cart</a>
        </div>
      </section>
    } @else {
      <div class="panel">Profile not available. Please <a routerLink="/login">log in</a>.</div>
    }
  `,
  styles: [`
    .profile { display:flex; gap:22px; align-items:center; margin:20px 0 45px; }
    .avatar { width:76px;height:76px;border-radius:50%;background:#e9edf5;color:#202a44;display:grid;place-items:center;font-size:30px;font-weight:800;flex-shrink:0; }
    h2 { margin:0 0 8px; }
    @media(max-width:500px) { .profile { align-items:flex-start; flex-direction:column; } }
  `]
})
export class ProfileComponent {
  readonly auth = inject(AuthService);
  readonly cart = inject(CartService);
}
