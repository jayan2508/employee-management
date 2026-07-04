import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LocalStorageService } from '../../features/service/local-storage-service/local-storage.service';
import { RoleEnum } from '../../features/enum/user-role.enum';
import { AuthDataInterface } from '../../features/interfaces/auth-data.interface';

export const loginGuard: CanActivateFn = () => {
  const router = inject(Router);
  const localStorageService = inject(LocalStorageService);

  const authData = localStorageService.getItem<AuthDataInterface>('AuthData');

  if (authData && typeof authData === 'object') {
    const role = authData?.role;

    if (role === RoleEnum.SuperAdmin) {
      return router.createUrlTree(['/admin/dashboard']);
    }

    return router.createUrlTree(['/user/dashboard']);
  }

  return true;
};
