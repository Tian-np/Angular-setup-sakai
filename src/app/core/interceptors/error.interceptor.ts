import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

import { ApiEndpoints } from '@/app/core/api/api-endpoints';
import { AuthService } from '@/app/core/auth/auth.service';
import { ToastService } from '@/app/core/services/toast.service';
import { AppRoutes } from '@/app/shared/constants/routes';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const toastService = inject(ToastService);
  const router = inject(Router);

  const isAuthRequest =
    req.url.includes(ApiEndpoints.AUTH.LOGIN) ||
    req.url.includes(ApiEndpoints.AUTH.REFRESH);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !isAuthRequest) {
        return authService.refreshToken().pipe(
          switchMap((tokens) => {
            if (!tokens) {
              authService.logout(false);
              void router.navigate([AppRoutes.LOGIN]);
              return throwError(() => error);
            }

            const retryReq = req.clone({
              setHeaders: { Authorization: `Bearer ${tokens.accessToken}` },
            });

            return next(retryReq);
          }),
        );
      }

      if (error.status === 403) {
        toastService.error('Access Denied', 'You do not have permission to perform this action.');
        void router.navigate([AppRoutes.AUTH_ACCESS]);
      } else if (error.status >= 500) {
        toastService.error('Server Error', 'Something went wrong. Please try again later.');
      } else if (error.status === 0) {
        toastService.error('Network Error', 'Unable to reach the server. Check your connection.');
      } else if (!isAuthRequest && error.status !== 401) {
        const message = extractErrorMessage(error);
        toastService.error('Request Failed', message);
      }

      return throwError(() => error);
    }),
  );
};

function extractErrorMessage(error: HttpErrorResponse): string {
  if (typeof error.error === 'string') {
    return error.error;
  }

  if (error.error && typeof error.error === 'object' && 'message' in error.error) {
    return String(error.error.message);
  }

  return error.message || 'An unexpected error occurred.';
}
