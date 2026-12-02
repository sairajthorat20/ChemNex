export type SessionRole = 'BUYER' | 'SUPPLIER' | 'ADMIN';

export interface SignedSessionPayload {
  id: string;
  name: string;
  email: string;
  role: SessionRole;
  companyName: string;
  isVerified: boolean;
  exp: number;
}

export const defaultAccounts: Record<
  SessionRole,
  Omit<SignedSessionPayload, 'exp'> & { token?: string }
> = {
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

export const SESSION_COOKIE_NAME = 'chemnex_auth_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getSessionSecret(): string {
  return process.env.NEXTAUTH_SECRET || 'chemnex-cloud-computing-jwt-secret-key-2026-vit';
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(getSessionSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function signSessionToken(
  user: Omit<SignedSessionPayload, 'exp'>
): Promise<string> {
  const payload: SignedSessionPayload = {
    ...user,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoder = new TextEncoder();
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey();
  const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<SignedSessionPayload | null> {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const encoder = new TextEncoder();
    const key = await importHmacKey();
    const sigBytes = fromBase64Url(sigB64);
    const sigCopy = new Uint8Array(sigBytes.length);
    sigCopy.set(sigBytes);
    const isValid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigCopy.buffer,
      encoder.encode(payloadB64)
    );
    if (!isValid) return null;

    const decoded = new TextDecoder().decode(fromBase64Url(payloadB64));
    const parsed = JSON.parse(decoded) as SignedSessionPayload;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    if (!parsed.id || !parsed.email || !parsed.role) return null;

    return parsed;
  } catch {
    return null;
  }
}
