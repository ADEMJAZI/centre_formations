import { CanActivateFn } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminguardGuard: CanActivateFn = (route, state) => {
  const _Router = inject(Router);
  const _AuthService = inject(AuthService);

  const storedUser = localStorage.getItem('auth-user');

  if (storedUser) {
    const user = JSON.parse(storedUser);
    if (user?.admin?.role === 'admin') {
      return true;
    }
  }

  _Router.navigate(['/alogin']);
  return false;
};
