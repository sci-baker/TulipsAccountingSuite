import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const mustChangePasswordGuard: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const user = auth.currentUser();

    // If not logged in, AuthGuard should have handled it, but safe check:
    if (!user) return true;

    if (user.mustChangePassword) {
        // If user MUST change password, strictly allow ONLY the change-password page.
        // However, the router applies guards before navigating.
        // If the target is ALREADY /force-change-password, we allow it.
        if (state.url.includes('force-change-password')) {
            return true;
        }

        // Otherwise redirect to it
        return router.createUrlTree(['/force-change-password']);
    }

    // If user does NOT need to change password, prevent access to /force-change-password
    if (state.url.includes('force-change-password')) {
        return router.createUrlTree(['/dashboard']);
    }

    return true;
};
