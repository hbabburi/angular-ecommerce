import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Demo only: Fake Store API does not require this token for product GET requests.
  const token = localStorage.getItem('shop_token');
  if (!token || !req.url.startsWith('https://fakestoreapi.com')) {
    return next(req);
  }
  return next(req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  }));
};
