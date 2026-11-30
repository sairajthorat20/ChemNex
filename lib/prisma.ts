import { PrismaClient } from '@prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

let prismaClient: PrismaClient | null = null;

try {
  // Only initialize Prisma if DATABASE_URL is defined and valid
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl && (dbUrl.startsWith('postgres://') || dbUrl.startsWith('postgresql://'))) {
    prismaClient =
      global.prisma ||
      new PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
      });

    if (process.env.NODE_ENV !== 'production') {
      global.prisma = prismaClient;
    }
  }
} catch (e) {
  console.warn('⚠️ Prisma client initialization deferred:', (e as Error).message);
}

export const prisma = (prismaClient || {}) as PrismaClient;

/**
 * Checks connection to PostgreSQL database instance
 */
export async function checkDbConnection(): Promise<{ isConnected: boolean; latencyMs?: number; error?: string }> {
  if (!prismaClient) {
    return { isConnected: false, error: 'DATABASE_URL environment variable is not configured.' };
  }
  const start = Date.now();
  try {
    await prismaClient.$queryRaw`SELECT 1`;
    const latencyMs = Date.now() - start;
    return { isConnected: true, latencyMs };
  } catch (err) {
    return { isConnected: false, error: (err as Error).message };
  }
}

/**
 * Executes a Prisma query with automatic graceful fallback if PostgreSQL is unconfigured or offline
 */
export async function executeWithFallback<T>(dbQuery: () => Promise<T>, fallbackData: T): Promise<T> {
  if (!prismaClient) {
    return fallbackData;
  }
  try {
    return await dbQuery();
  } catch (err) {
    console.warn('⚠️ PostgreSQL query failed, using in-memory dataset fallback:', (err as Error).message);
    return fallbackData;
  }
}

export default prisma;
