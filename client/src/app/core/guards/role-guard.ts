import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/api.model';
import Swal from 'sweetalert2';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.currentUser();
  // مصفوفة الصلاحيات المسموح لها دخول هذا المسار
  const allowedRoles = route.data['roles'] as UserRole[];

  if (user && allowedRoles.includes(user.role)) {
    return true;
  }

  Swal.fire({
    icon: 'error',
    title: 'Not Authorized',
    text: 'Your current role does not have the permissions required for this section.'
  });

  router.navigate(['/dashboard']);
  return false;
};