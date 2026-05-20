import { Injectable } from '@angular/core';

import { StorageKeys } from '@/app/shared/constants/storage-keys';
import { TokenResponse, User } from '@/app/core/auth/auth.models';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private storage: Storage = sessionStorage;

  setRememberMe(remember: boolean): void {
    this.storage = remember ? localStorage : sessionStorage;
  }

  saveSession(user: User, tokens: TokenResponse): void {
    this.storage.setItem(StorageKeys.ACCESS_TOKEN, tokens.accessToken);

    if (tokens.refreshToken) {
      this.storage.setItem(StorageKeys.REFRESH_TOKEN, tokens.refreshToken);
    }

    this.storage.setItem(StorageKeys.USER, JSON.stringify(user));
  }

  clearSession(): void {
    for (const key of Object.values(StorageKeys)) {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
  }

  getAccessToken(): string | null {
    return (
      sessionStorage.getItem(StorageKeys.ACCESS_TOKEN) ??
      localStorage.getItem(StorageKeys.ACCESS_TOKEN)
    );
  }

  getRefreshToken(): string | null {
    return (
      sessionStorage.getItem(StorageKeys.REFRESH_TOKEN) ??
      localStorage.getItem(StorageKeys.REFRESH_TOKEN)
    );
  }

  getUser(): User | null {
    const raw =
      sessionStorage.getItem(StorageKeys.USER) ?? localStorage.getItem(StorageKeys.USER);

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  updateTokens(tokens: TokenResponse): void {
    this.storage.setItem(StorageKeys.ACCESS_TOKEN, tokens.accessToken);

    if (tokens.refreshToken) {
      this.storage.setItem(StorageKeys.REFRESH_TOKEN, tokens.refreshToken);
    }
  }
}
