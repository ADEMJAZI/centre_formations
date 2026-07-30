import { CanActivateFn } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const formateurguardGuard: CanActivateFn = (route, state) => {
  const _Router = inject(Router);
  const _AuthService = inject(AuthService);

  const authUser = localStorage.getItem('auth-user');

  if (authUser !== null) {
    const user = JSON.parse(authUser).user;

    if (user.role === 'formateur') {
      return true;
    }
  }

  _Router.navigate(['/loginuser']);
  return false;
};
