import { CanActivateFn } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const userguardGuard: CanActivateFn = (route, state) => {
  const _Router = inject(Router);
  const _AuthService = inject(AuthService);
  if (localStorage.getItem('auth-user') !== null && JSON.parse(localStorage.getItem('auth-user')!).user.role === 'apprenant'  ) {
   // _Router.navigate(['/profil']);
   return true;
  }
  _Router.navigate(['/loginuser']);
  return false;
};
