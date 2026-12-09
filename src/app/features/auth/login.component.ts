import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="auth-wrap">
      <form class="panel auth-card" [formGroup]="form" (ngSubmit)="submit()">
        <h1>Welcome back</h1>
        <p class="muted">Sign in to continue shopping.</p>
        <div class="field">
          <label for="username">Username</label>
          <input id="username" formControlName="username" autocomplete="username">
          @if (form.controls.username.touched && form.controls.username.invalid) {
            <small class="error">Enter your username (at least 3 characters).</small>
          }
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" type="password" formControlName="password" autocomplete="current-password">
          @if (form.controls.password.touched && form.controls.password.invalid) {
            <small class="error">Password must contain at least 4 characters.</small>
          }
        </div>
        @if (error()) { <p class="error">{{ error() }}</p> }
        <button class="btn submit" type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Signing in…' : 'Login' }}
        </button>
        <p class="muted">No account? <a routerLink="/register">Register</a></p>
        <p class="hint">Demo API login requires a seeded Fake Store username and password.</p>
      </form>
    </section>
  `,
  styles: [`
    .auth-wrap { min-height:65vh; display:grid; place-items:center; padding:35px 0; }
    .auth-card { width:min(440px,100%); }
    h1 { margin:0 0 8px; }
    .submit { width:100%; margin-top:8px; }
    .hint { font-size:12px; color:#7b8494; line-height:1.5; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private http = inject(HttpClient);
  private router = inject(Router);
  readonly loading = signal(false);
  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.error.set('');
    const { username, password } = this.form.getRawValue();

    this.http.post<{token: string}>('https://fakestoreapi.com/auth/login', { username, password })
      .subscribe({
        next: response => {
          localStorage.setItem('shop_token', response.token);
          this.http.get<any[]>('https://fakestoreapi.com/users')
            .subscribe({
              next: users => {
                const user = users.find(u => u.username === username);
                if (!user) {
                  this.auth.setDemoUser({ id: 0, username, email: '' });
                } else {
                  this.auth.setDemoUser(user);
                }
                this.loading.set(false);
                this.router.navigateByUrl('/products');
              },
              error: () => {
                this.auth.setDemoUser({ id: 0, username, email: '' });
                this.loading.set(false);
                this.router.navigateByUrl('/products');
              }
            });
        },
        error: () => {
          this.loading.set(false);
          this.error.set('Login failed. Check the demo username and password, then try again.');
        }
      });
  }
}
