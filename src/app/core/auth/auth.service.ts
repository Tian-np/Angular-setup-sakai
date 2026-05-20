import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, finalize, map, of, tap, throwError } from 'rxjs';

import { ApiEndpoints } from '@/app/core/api/api-endpoints';
import { ApiService } from '@/app/core/api/api.service';
import {
  LoginRequest,
  LoginResponse,
  RefreshResponse,
  TokenResponse,
  User,
} from '@/app/core/auth/auth.models';
import { TokenStorageService } from '@/app/core/storage/token-storage.service';
import { AppRoutes } from '@/app/shared/constants/routes';
import { ApiResponse } from '@/app/shared/models/api-response.model';
import { environment } from '@/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly router = inject(Router);

  private readonly userSignal = signal<User | null>(null);
  private refreshInProgress = false;

  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);

  initialize(): void {
    const storedUser = this.tokenStorage.getUser();
    const accessToken = this.tokenStorage.getAccessToken();

    if (storedUser && accessToken) {
      this.userSignal.set(storedUser);
    }
  }

  login(credentials: LoginRequest): Observable<User> {
    this.tokenStorage.setRememberMe(credentials.rememberMe ?? false);

    if (environment.useMockAuth) {
      return this.mockLogin(credentials);
    }

    return this.api.post<ApiResponse<LoginResponse>>(ApiEndpoints.AUTH.LOGIN, credentials).pipe(
      tap((response) => this.persistSession(response.data.user, response.data.tokens)),
      map((response) => response.data.user),
      catchError((error) => throwError(() => error)),
    );
  }

  logout(navigate = true): void {
    if (!environment.useMockAuth && this.tokenStorage.getAccessToken()) {
      this.api.post(ApiEndpoints.AUTH.LOGOUT).subscribe({ error: () => undefined });
    }

    this.clearSession();

    if (navigate) {
      void this.router.navigate([AppRoutes.LOGIN]);
    }
  }

  refreshToken(): Observable<TokenResponse | null> {
    const refreshToken = this.tokenStorage.getRefreshToken();

    if (!refreshToken) {
      return of(null);
    }

    if (environment.useMockAuth) {
      const tokens: TokenResponse = {
        accessToken: 'mock-access-token-refreshed',
        refreshToken: 'mock-refresh-token',
      };
      this.tokenStorage.updateTokens(tokens);
      return of(tokens);
    }

    if (this.refreshInProgress) {
      return of(null);
    }

    this.refreshInProgress = true;

    return this.api
      .post<ApiResponse<RefreshResponse>>(ApiEndpoints.AUTH.REFRESH, { refreshToken })
      .pipe(
        map((response) => {
          const tokens: TokenResponse = {
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
          };
          this.tokenStorage.updateTokens(tokens);
          return tokens;
        }),
        catchError(() => {
          this.clearSession();
          return of(null);
        }),
        finalize(() => {
          this.refreshInProgress = false;
        }),
      );
  }

  getAccessToken(): string | null {
    return this.tokenStorage.getAccessToken();
  }

  private mockLogin(credentials: LoginRequest): Observable<User> {
    const user: User = {
      id: 'mock-user-id',
      email: credentials.email,
      name: credentials.email.split('@')[0] || 'Demo User',
    };
    const tokens: TokenResponse = {
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };

    this.persistSession(user, tokens);
    return of(user);
  }

  private persistSession(user: User, tokens: TokenResponse): void {
    this.tokenStorage.saveSession(user, tokens);
    this.userSignal.set(user);
  }

  private clearSession(): void {
    this.tokenStorage.clearSession();
    this.userSignal.set(null);
  }
}
