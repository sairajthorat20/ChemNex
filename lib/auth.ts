export type UserRole = 'BUYER' | 'SUPPLIER' | 'ADMIN';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyName: string;
  gstin?: string;
  isVerified: boolean;
}

export const DEMO_ACCOUNTS: Record<string, AuthUser> = {
  buyer: {
    id: 'usr-buyer-001',
    name: 'Vikramaditya Rao',
    email: 'buyer@chemnex.in',
    role: 'BUYER',
    companyName: 'Bharat Formulations Pvt. Ltd.',
    gstin: '27AABCD1928L1Z9',
    isVerified: true,
  },
  supplier: {
    id: 'usr-supplier-002',
    name: 'Rajesh Patel',
    email: 'supplier@chemnex.in',
    role: 'SUPPLIER',
    companyName: 'Gujarat Oleo Chemicals Ltd.',
    gstin: '24AAACG8892P1ZF',
    isVerified: true,
  },
  admin: {
    id: 'usr-admin-003',
    name: 'Meera Deshmukh (L3 Compliance Officer)',
    email: 'admin@chemnex.in',
    role: 'ADMIN',
    companyName: 'ChemNex Regulatory Division',
    isVerified: true,
  },
};

export function getDefaultUser(): AuthUser {
  return DEMO_ACCOUNTS.buyer;
}

export function getUserByRole(role: UserRole): AuthUser {
  if (role === 'SUPPLIER') return DEMO_ACCOUNTS.supplier;
  if (role === 'ADMIN') return DEMO_ACCOUNTS.admin;
  return DEMO_ACCOUNTS.buyer;
}
