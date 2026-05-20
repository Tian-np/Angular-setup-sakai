import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';

import { AuthService } from '@/app/core/auth/auth.service';
import { ToastService } from '@/app/core/services/toast.service';
import { AppRoutes } from '@/app/shared/constants/routes';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    PasswordModule,
    FormsModule,
    RippleModule,
    AppFloatingConfigurator,
  ],
  template: `
    <app-floating-configurator />
    <div
      class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-screen overflow-hidden"
    >
      <div class="flex flex-col items-center justify-center">
        <div
          style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)"
        >
          <div
            class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20"
            style="border-radius: 53px"
          >
            <div class="text-center mb-8">
              <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-4">
                Welcome back
              </div>
              <span class="text-muted-color font-medium">Sign in to continue</span>
            </div>

            <form (ngSubmit)="onSubmit()">
              <label for="login-email-input" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">
                Email
              </label>
              <input
                pInputText
                id="login-email-input"
                type="email"
                placeholder="Email address"
                class="w-full md:w-120 mb-8"
                [(ngModel)]="email"
                name="email"
                required
                autocomplete="email"
              />

              <label for="login-password-input" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">
                Password
              </label>
              <p-password
                inputId="login-password-input"
                [(ngModel)]="password"
                name="password"
                placeholder="Password"
                [toggleMask]="true"
                styleClass="mb-4"
                [fluid]="true"
                [feedback]="false"
                required
                autocomplete="current-password"
              />

              <div class="flex items-center justify-between mt-2 mb-8 gap-8">
                <div class="flex items-center">
                  <p-checkbox
                    [(ngModel)]="rememberMe"
                    name="rememberMe"
                    inputId="login-remember-checkbox"
                    binary
                    class="mr-2"
                  />
                  <label for="login-remember-checkbox">Remember me</label>
                </div>
                <span class="font-medium no-underline ml-2 text-right cursor-pointer text-primary">
                  Forgot password?
                </span>
              </div>

              <p-button
                id="login-submit-button"
                data-cy="login-submit-button"
                type="submit"
                label="Sign In"
                styleClass="w-full"
                [loading]="loading()"
                [disabled]="loading() || !email || !password"
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);

  email = '';
  password = '';
  rememberMe = false;
  readonly loading = signal(false);

  onSubmit(): void {
    if (this.loading() || !this.email || !this.password) {
      return;
    }

    this.loading.set(true);

    this.authService
      .login({
        email: this.email,
        password: this.password,
        rememberMe: this.rememberMe,
      })
      .subscribe({
        next: () => {
          this.toastService.success('Welcome', 'Signed in successfully.');
          void this.router.navigate([AppRoutes.HOME]);
        },
        error: () => {
          this.toastService.error('Sign in failed', 'Invalid email or password.');
          this.loading.set(false);
        },
        complete: () => {
          this.loading.set(false);
        },
      });
  }
}
