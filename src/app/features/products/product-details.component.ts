import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from './product.service';
import { CartService } from '../cart/cart.service';
import { Product } from './product.model';

@Component({
  standalone: true,
  selector: 'app-product-details',
  imports: [CurrencyPipe, RouterLink],
  template: `
    <p class="back"><a routerLink="/products">← Back to products</a></p>
    @if (products.loading()) {
      <div class="panel">Loading product…</div>
    } @else if (products.error()) {
      <div class="panel error">{{ products.error() }}</div>
    } @else {
      @if (products.selectedProduct(); as product) {
        <article class="detail panel">
          <div class="photo"><img [src]="product.image" [alt]="product.title"></div>
          <div>
            <small class="muted category">{{ product.category }}</small>
            <h1>{{ product.title }}</h1>
            <p class="rating">★ {{ product.rating.rate }} ({{ product.rating.count }} reviews)</p>
            <h2>{{ product.price | currency:'USD' }}</h2>
            <p class="description">{{ product.description }}</p>
            <button class="btn" (click)="add(product)">Add to cart</button>
            @if (added) { <p class="success">Added to your cart.</p> }
          </div>
        </article>
      }
    }
  `,
  styles: [`
    .back { margin:26px 0; }
    .back a { text-decoration:none; color:#475467; }
    .detail { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.2fr); gap:38px; margin-bottom:40px; }
    .photo { min-height:350px; display:grid; place-items:center; }
    .photo img { width:100%; height:350px; object-fit:contain; }
    .category { text-transform:capitalize; }
    h1 { line-height:1.25; }
    .rating { color:#a66a00; }
    .description { line-height:1.75; color:#596579; }
    .success { color:#067647; font-size:14px; }
    @media(max-width:700px) { .detail { grid-template-columns:1fr; } }
  `]
})
export class ProductDetailsComponent implements OnInit, OnDestroy {
  readonly products = inject(ProductService);
  private cart = inject(CartService);
  private route = inject(ActivatedRoute);
  private id = 0;
  added = false;

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (Number.isInteger(this.id) && this.id > 0) this.products.loadProduct(this.id);
  }

  add(product: Product): void {
    this.cart.add(product);
    this.added = true;
  }

  ngOnDestroy(): void {
    this.products.selectedProduct.set(null);
    this.products.error.set(null);
  }
}
