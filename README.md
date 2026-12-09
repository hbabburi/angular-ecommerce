# ShopEase — Angular E-commerce Demo (No NgRx)

A standalone Angular 18 demo using Angular Signals, services, RxJS, HttpClient, Reactive Forms and Fake Store API.

## Features
- Product listing, search, category filtering and price sorting
- Product details
- Demo login and local demo registration
- Auth route guard and HTTP interceptor
- Profile page
- Cart with quantity controls, subtotal and LocalStorage persistence
- Responsive layout

## Requirements
- Node.js version supported by Angular 18 (use Node 20 LTS for a straightforward setup)
- npm

## Run
```bash
npm install
npm start
```
Open http://localhost:4200

## Build
```bash
npm run build
```

## Fake Store API limitations
Fake Store API is a mock/demo API:
- Its login endpoint validates seeded demo credentials and returns a demo token.
- Its registration endpoint does not provide dependable persistent user registration. This project therefore stores registrations locally in the browser and creates a demo session.
- Product/user/cart mutations are not a production backend.
- Checkout is a placeholder and does not collect payment.
- The local demo session and cart use LocalStorage. Do not store real passwords, payment data, or sensitive information there.

For a real application, implement authentication, registration, profile updates, cart/order persistence and payment on a secure backend. Never store plaintext passwords in browser storage.
