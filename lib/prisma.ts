import { PrismaClient } from '@prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    datasourceUrl: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma;
}

/**
 * Checks connection to PostgreSQL database instance
 */
export async function checkDbConnection(): Promise<{ isConnected: boolean; latencyMs?: number; error?: string }> {
  const start = Date.now();
  try {
    // Run lightweight query
    await prisma.$queryRaw`SELECT 1`;
    const latencyMs = Date.now() - start;
    return { isConnected: true, latencyMs };
  } catch (err) {
    return { isConnected: false, error: (err as Error).message };
  }
}

/**
 * Executes a Prisma query with automatic graceful fallback if PostgreSQL is temporarily disconnected
 */
export async function executeWithFallback<T>(dbQuery: () => Promise<T>, fallbackData: T): Promise<T> {
  try {
    return await dbQuery();
  } catch (err) {
    console.warn('⚠️ PostgreSQL query failed, using in-memory dataset fallback:', (err as Error).message);
    return fallbackData;
  }
}

export default prisma;
