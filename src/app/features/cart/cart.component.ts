import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from './cart.service';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  template: `
    <h1 class="page-title">Your shopping cart</h1>
    @if (cart.items().length === 0) {
      <div class="panel empty">
        <h2>Your cart is empty</h2>
        <p class="muted">Find something you like and add it to your cart.</p>
        <a class="btn" routerLink="/products">Browse products</a>
      </div>
    } @else {
      <div class="cart-layout">
        <section class="panel">
          @for (item of cart.items(); track item.product.id) {
            <div class="cart-row">
              <img [src]="item.product.image" [alt]="item.product.title">
              <div class="item-info">
                <strong>{{ item.product.title }}</strong>
                <span class="muted">{{ item.product.price | currency:'USD' }} each</span>
                <button class="remove" (click)="cart.remove(item.product.id)">Remove</button>
              </div>
              <input class="qty" type="number" min="1" [value]="item.quantity"
                (change)="cart.setQuantity(item.product.id, +$any($event.target).value)">
              <strong>{{ item.product.price * item.quantity | currency:'USD' }}</strong>
            </div>
          }
        </section>
        <aside class="panel summary">
          <h2>Order summary</h2>
          <p><span>Items</span><strong>{{ cart.totalQuantity() }}</strong></p>
          <p><span>Subtotal</span><strong>{{ cart.subtotal() | currency:'USD' }}</strong></p>
          <p><span>Shipping</span><strong>Free</strong></p>
          <hr>
          <p class="total"><span>Total</span><strong>{{ cart.subtotal() | currency:'USD' }}</strong></p>
          <button class="btn checkout" (click)="checkout()">Continue to checkout</button>
          <p class="muted note">Demo checkout only. No payment is collected.</p>
        </aside>
      </div>
    }
  `,
  styles: [`
    .empty { text-align:center; padding:55px 20px; }
    .cart-layout { display:grid; grid-template-columns:minmax(0,1.7fr) minmax(250px,1fr); gap:20px; margin:22px 0 45px; align-items:start; }
    .cart-row { display:grid; grid-template-columns:75px minmax(100px,1fr) 65px 90px; gap:15px; align-items:center; padding:15px 0; border-bottom:1px solid #edf0f4; }
    .cart-row:last-child { border-bottom:0; }
    .cart-row img { width:70px; height:70px; object-fit:contain; }
    .item-info { display:grid; gap:6px; }
    .item-info strong { font-size:14px; }
    .remove { border:0; background:none; color:#b42318; padding:0; text-align:left; font-size:12px; }
    .qty { width:60px; padding:8px; border:1px solid #d5dbe5; border-radius:6px; }
    .summary h2 { margin-top:0; }
    .summary p { display:flex; justify-content:space-between; gap:12px; }
    .summary .total { font-size:18px; }
    .checkout { width:100%; margin-top:12px; }
    .note { font-size:12px; }
    @media(max-width:800px) { .cart-layout { grid-template-columns:1fr; } }
    @media(max-width:500px) { .cart-row { grid-template-columns:55px 1fr 55px; } .cart-row img { width:50px;height:50px; } .cart-row > strong { grid-column:2; } }
  `]
})
export class CartComponent {
  readonly cart = inject(CartService);
  checkout(): void {
    alert('Demo checkout: connect a backend and payment provider to accept orders.');
  }
}
