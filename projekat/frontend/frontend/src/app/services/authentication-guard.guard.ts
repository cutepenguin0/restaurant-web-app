import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from './auth-service.service';
import { inject } from '@angular/core';

export const authenticationGuardGuard: CanActivateFn = (route, state) => {
  const oauthService: AuthServiceService = inject(AuthServiceService);
  const router: Router = inject(Router);
  const roleExpected = route.data['expectedRole'];
  if (oauthService.hasRole(roleExpected)){
    return true;
  } else {
    router.navigate(['']);
    return false;
  }
};
