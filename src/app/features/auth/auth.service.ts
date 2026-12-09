import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

export interface DemoUser {
  id: number;
  username: string;
  email: string;
  name?: { firstname: string; lastname: string };
}

interface LoginResponse { token: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://fakestoreapi.com';
  private readonly userKey = 'shop_user';
  private readonly tokenKey = 'shop_token';

  readonly user = signal<DemoUser | null>(this.readUser());
  readonly isAuthenticated = computed(() => !!this.user() && !!localStorage.getItem(this.tokenKey));

  private readUser(): DemoUser | null {
    try {
      const raw = localStorage.getItem(this.userKey);
      return raw ? JSON.parse(raw) as DemoUser : null;
    } catch { return null; }
  }

  login(username: string, password: string): Observable<DemoUser> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/auth/login`, { username, password }).pipe(
      tap(response => localStorage.setItem(this.tokenKey, response.token)),
      // Fake Store login returns a token but not a user object. Fetch demo users and match username.
      // The API's login endpoint validates the credentials.
      map(response => response),
      // Keep this request chain explicit; profile is loaded separately after login.
      // The login component calls setDemoUser after successful authentication.
      map(() => ({ id: 0, username, email: '' }))
    );
  }

  setDemoUser(user: DemoUser): void {
    localStorage.setItem(this.userKey, JSON.stringify(user));
    this.user.set(user);
  }

  registerDemo(user: Omit<DemoUser, 'id'> & { password: string }): DemoUser {
    const created: DemoUser = { id: Date.now(), username: user.username, email: user.email,
      name: user.name };
    // Demo-only local registration. Password is deliberately not stored.
    localStorage.setItem('shop_registered_user', JSON.stringify(created));
    this.setDemoUser(created);
    localStorage.setItem(this.tokenKey, 'demo-local-session');
    return created;
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.user.set(null);
  }
}
