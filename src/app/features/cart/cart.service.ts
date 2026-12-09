import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../products/product.model';

export interface CartItem { product: Product; quantity: number; }

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'shop_cart';
  readonly items = signal<CartItem[]>(this.readCart());

  readonly totalQuantity = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  private readCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) as CartItem[] : [];
    } catch { return []; }
  }

  private save(items: CartItem[]): void {
    this.items.set(items);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  add(product: Product): void {
    const existing = this.items().find(item => item.product.id === product.id);
    const updated = existing
      ? this.items().map(item => item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 } : item)
      : [...this.items(), { product, quantity: 1 }];
    this.save(updated);
  }

  setQuantity(productId: number, quantity: number): void {
    if (quantity < 1) { this.remove(productId); return; }
    this.save(this.items().map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  }

  remove(productId: number): void {
    this.save(this.items().filter(item => item.product.id !== productId));
  }

  clear(): void { this.save([]); }
}
