/**
 * Safe client-side storage utility for Infinilab
 */

export const STORAGE = {
  TOKEN: 'infinilab_auth_token',
  REFRESH_TOKEN: 'infinilab_refresh_token',
  ADMIN_TOKEN: 'admin_token',
  USER_INFO: 'infinilab_user_info',
  LANGUAGE: 'infinilab_language',
} as const;

export function getStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(key) || sessionStorage.getItem(key) || null;
  } catch (e) {
    return null;
  }
}

export function setStorage(key: string, value: string, remember: boolean = true): void {
  if (typeof window === 'undefined') return;
  try {
    if (remember) {
      localStorage.setItem(key, value);
    } else {
      sessionStorage.setItem(key, value);
    }
  } catch (e) {
    console.error('setStorage error:', e);
  }
}

export function deleteStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  } catch (e) {
    console.error('deleteStorage error:', e);
  }
}

export default STORAGE;
