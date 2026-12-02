'use client';

import { defaultAccounts } from '@/lib/session-token';

export { defaultAccounts };

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'BUYER' | 'SUPPLIER' | 'ADMIN';
  companyName: string;
  isVerified: boolean;
  token?: string;
}

const STORAGE_KEY = 'chemnex_session';

export function getStoredSession(): UserSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function setStoredSession(session: UserSession): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event('chemnex_auth_change'));
}

export function clearStoredSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event('chemnex_auth_change'));
}
