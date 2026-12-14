/**
 * Application Routes Map
 */

export const ROUTER = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/login?tab=register',
  PROFILE: '/profile',
  CAREERS: '/careers',
  SOLUTIONS: '/solutions',
  NEWS: '/news',
  CONTACT: '/company/contact',
  ABOUT: '/company/about',
  NOT_FOUND: '/404',
} as const;

export default ROUTER;
