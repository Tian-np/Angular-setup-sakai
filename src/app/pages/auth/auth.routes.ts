import { Routes } from '@angular/router';

import { guestGuard } from '@/app/core/auth/guest.guard';
import { Access } from './access';
import { Error } from './error';
import { Login } from './login';

export default [
  { path: 'access', component: Access },
  { path: 'error', component: Error },
  { path: 'login', component: Login, canActivate: [guestGuard] },
] as Routes;
