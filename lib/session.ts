'use client';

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

export const defaultAccounts: Record<'BUYER' | 'SUPPLIER' | 'ADMIN', UserSession> = {
  BUYER: {
    id: 'usr-buyer-001',
    name: 'Rajesh Kulkarni',
    email: 'buyer@chemnex.in',
    role: 'BUYER',
    companyName: 'Bharat Formulations Pvt. Ltd.',
    isVerified: true,
  },
  SUPPLIER: {
    id: 'usr-supplier-002',
    name: 'Vikram Shah',
    email: 'supplier@chemnex.in',
    role: 'SUPPLIER',
    companyName: 'Aarti Specialty Chemicals Ltd.',
    isVerified: true,
  },
  ADMIN: {
    id: 'usr-admin-003',
    name: 'Meera Deshmukh',
    email: 'admin@chemnex.in',
    role: 'ADMIN',
    companyName: 'Central Regulatory Compliance Cell',
    isVerified: true,
  },
};
