import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from './product.service';

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section>
      <h1 class="page-title">Find your next favourite</h1>
      <p class="muted">Explore our demo catalogue of products.</p>

      <div class="toolbar">
        <input
          aria-label="Search products"
          placeholder="Search by product name..."
          [value]="products.searchTerm()"
          (input)="products.searchTerm.set($any($event.target).value)"
        />
        <select aria-label="Filter category"
          [value]="products.selectedCategory()"
          (change)="products.selectedCategory.set($any($event.target).value)">
          <option value="all">All categories</option>
          @for (category of products.categories(); track category) {
            <option [value]="category">{{ category }}</option>
          }
        </select>
        <select aria-label="Sort products"
          [value]="products.sortOrder()"
          (change)="products.sortOrder.set($any($event.target).value)">
          <option value="none">Featured</option>
          <option value="asc">Price: low to high</option>
          <option value="desc">Price: high to low</option>
        </select>
      </div>

      @if (products.loading()) {
        <div class="panel state">Loading products…</div>
      } @else if (products.error()) {
        <div class="panel state error">{{ products.error() }}
          <button class="btn" (click)="reload()">Try again</button>
        </div>
      } @else {
        <div class="product-grid">
          @for (product of products.filteredProducts(); track product.id) {
            <article class="product-card">
              <a [routerLink]="['/products', product.id]" class="image-wrap">
                <img [src]="product.image" [alt]="product.title" loading="lazy" class="product-image">
              </a>
              <div class="card-content">
                <small class="muted category">{{ product.category }}</small>
                <a class="product-title" [routerLink]="['/products', product.id]">{{ product.title }}</a>
                <div class="rating">★ {{ product.rating.rate }} <span class="muted">({{ product.rating.count }})</span></div>
                <div class="card-bottom">
                  <strong>{{ product.price | currency:'USD' }}</strong>
                  <a class="btn" [routerLink]="['/products', product.id]">Details</a>
                </div>
              </div>
            </article>
          } @empty {
            <div class="panel state">No products match your filters.</div>
          }
        </div>
      }
    </section>
  `,
  styles: [`
    .product-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:18px; margin:22px 0 40px; }
    .product-card { background:white; border:1px solid #e8ebf0; border-radius:13px; overflow:hidden; display:flex; flex-direction:column; }
    .image-wrap { height:250px; display:grid; place-items:center; padding:18px; background:#fff; overflow:hidden; }
    .product-image { width:100%; height:250px; max-width:100%; object-fit:contain; display:block; }
    .card-content { padding:15px; display:flex; flex-direction:column; flex:1; }
    .category { text-transform:capitalize; }
    .product-title { text-decoration:none; font-weight:650; line-height:1.4; margin:8px 0; min-height:42px; }
    .rating { font-size:13px; color:#a66a00; margin:5px 0 15px; }
    .card-bottom { display:flex; justify-content:space-between; align-items:center; margin-top:auto; }
    .state { margin:25px 0; display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
  `]
})
export class ProductListComponent implements OnInit {
  readonly products = inject(ProductService);
  ngOnInit(): void {
    if (!this.products.products().length) this.products.loadProducts();
    if (!this.products.categories().length) this.products.loadCategories();
  }
  reload(): void { this.products.loadProducts(); }
}
