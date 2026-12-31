
export const ROUTES = Object.freeze({
  HOME: '/',
  SIGNUP: '/signup',
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',

  SETUP: '/setup',
  DASHBOARD: '/dashboard',

  MEMBERS: '/members',
  MEMBER_CREATE: '/members/new',
  MEMBER_DETAILS: '/members/:memberId',
  MEMBER_EDIT: '/members/:memberId/edit',

  MEMBERSHIPS: '/memberships',
  PAYMENTS: '/payments',
  PAYMENT_COLLECT: '/payments/collect',
  EXPENSES: '/expenses',
  REPORTS: '/reports',
  NOTIFICATIONS: '/notifications',

  SETTINGS: '/settings',
  ACCOUNT: '/account',
  STAFF: '/staff'
});

export const PUBLIC_ROUTES = [
  ROUTES.SIGNUP,
  ROUTES.LOGIN,
  ROUTES.FORGOT_PASSWORD
];

export const PROTECTED_ROUTES = [
  ROUTES.SETUP,
  ROUTES.DASHBOARD,
  ROUTES.MEMBERS,
  ROUTES.MEMBERSHIPS,
  ROUTES.PAYMENTS,
  ROUTES.EXPENSES,
  ROUTES.REPORTS,
  ROUTES.NOTIFICATIONS,
  ROUTES.SETTINGS,
  ROUTES.ACCOUNT,
  ROUTES.STAFF
];
