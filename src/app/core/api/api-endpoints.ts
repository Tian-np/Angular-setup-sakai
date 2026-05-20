export const ApiEndpoints = {
  AUTH: {
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
} as const;

export const PUBLIC_ENDPOINTS = [
  ApiEndpoints.AUTH.LOGIN,
  ApiEndpoints.AUTH.REFRESH,
] as const;
