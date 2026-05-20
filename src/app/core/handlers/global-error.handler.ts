import { ErrorHandler, Injectable, inject } from '@angular/core';

import { ToastService } from '@/app/core/services/toast.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly toastService = inject(ToastService);

  handleError(error: unknown): void {
    console.error(error);

    if (error instanceof Error && !error.message.includes('ExpressionChangedAfterItHasBeenCheckedError')) {
      this.toastService.error('Unexpected Error', error.message);
    }
  }
}
