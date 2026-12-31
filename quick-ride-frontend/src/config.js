// Backend settings. The values come from the .env file.
export const API_URL = import.meta.env.VITE_API_URL;
export const USE_DEMO_DATA = import.meta.env.VITE_USE_DEMO_DATA === 'true';

// Page links. Always use these instead of typing a link in a page.
export const ROUTES = {
  home: '/',
  howItWorks: '/#how-it-works',
  benefits: '/#benefits',
  about: '/about',
  plans: '/plans',
  login: '/login',
  register: '/register',
  subscription: '/subscription',
  payment: '/payment',
  customerDashboard: '/customer-dashboard',
  driverDashboard: '/driver-dashboard',
  adminDashboard: '/admin-dashboard',
};

// The dashboard for each type of user
export const DASHBOARDS = {
  customer: ROUTES.customerDashboard,
  driver: ROUTES.driverDashboard,
  admin: ROUTES.adminDashboard,
};
