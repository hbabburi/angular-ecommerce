import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="auth-wrap">
      <form class="panel auth-card" [formGroup]="form" (ngSubmit)="submit()">
        <h1>Create account</h1>
        <p class="muted">Register a local demo account.</p>
        <div class="field"><label>First name</label><input formControlName="firstname"></div>
        <div class="field"><label>Last name</label><input formControlName="lastname"></div>
        <div class="field"><label>Username</label><input formControlName="username"></div>
        <div class="field"><label>Email</label><input type="email" formControlName="email"></div>
        <div class="field"><label>Password</label><input type="password" formControlName="password"></div>
        @if (error()) { <p class="error">{{ error() }}</p> }
        <button class="btn submit" type="submit" [disabled]="form.invalid">Create account</button>
        <p class="muted">Already registered? <a routerLink="/login">Login</a></p>
        <p class="hint">This demo registration is stored locally in this browser. It does not create a persistent Fake Store API account.</p>
      </form>
    </section>
  `,
  styles: [`
    .auth-wrap { display:grid; place-items:center; padding:35px 0; }
    .auth-card { width:min(460px,100%); }
    h1 { margin:0 0 8px; }
    .submit { width:100%; margin-top:8px; }
    .hint { font-size:12px; line-height:1.5; color:#7b8494; }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    firstname: ['', Validators.required],
    lastname: ['', Validators.required],
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const value = this.form.getRawValue();
    this.auth.registerDemo({
      username: value.username,
      email: value.email,
      password: value.password,
      name: { firstname: value.firstname, lastname: value.lastname }
    });
    this.router.navigateByUrl('/profile');
  }
}
