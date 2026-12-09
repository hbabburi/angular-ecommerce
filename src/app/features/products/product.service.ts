import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { Product } from './product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://fakestoreapi.com';

  readonly products = signal<Product[]>([]);
  readonly categories = signal<string[]>([]);
  readonly selectedProduct = signal<Product | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly searchTerm = signal('');
  readonly selectedCategory = signal('all');
  readonly sortOrder = signal<'none' | 'asc' | 'desc'>('none');

  readonly filteredProducts = computed(() => {
    let result = [...this.products()];
    const category = this.selectedCategory();
    const term = this.searchTerm().trim().toLowerCase();

    if (category !== 'all') result = result.filter(p => p.category === category);
    if (term) result = result.filter(p => p.title.toLowerCase().includes(term));

    if (this.sortOrder() === 'asc') result.sort((a, b) => a.price - b.price);
    if (this.sortOrder() === 'desc') result.sort((a, b) => b.price - a.price);

    return result;
  });

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http.get<Product[]>(`${this.baseUrl}/products`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: products => this.products.set(products),
        error: () => this.error.set('Unable to load products. Please try again.')
      });
  }

  loadCategories(): void {
    this.http.get<string[]>(`${this.baseUrl}/products/categories`)
      .subscribe({
        next: categories => this.categories.set(categories),
        error: () => this.error.set('Unable to load categories.')
      });
  }

  loadProduct(id: number): void {
    this.loading.set(true);
    this.error.set(null);
    this.selectedProduct.set(null);
    this.http.get<Product>(`${this.baseUrl}/products/${id}`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: product => this.selectedProduct.set(product),
        error: () => this.error.set('Unable to load this product.')
      });
  }
}
