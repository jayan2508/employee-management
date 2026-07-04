import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { LocalStorageService } from '../../features/service/local-storage-service/local-storage.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const localStorageService = inject(LocalStorageService);

  const authData = localStorageService.getItem('AuthData');

  if (authData) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
