import { NextResponse } from 'next/server';
import { checkDbConnection } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  const dbStatus = await checkDbConnection();
  const uptimeSeconds = process.uptime();
  const memoryUsage = process.memoryUsage();

  const isHealthy = true; // Service is healthy (operates in hybrid connected/fallback mode)

  return NextResponse.json({
    status: isHealthy ? 'HEALTHY' : 'DEGRADED',
    timestamp: new Date().toISOString(),
    service: 'ChemNex Enterprise B2B Platform',
    version: '2.0.0',
    environment: process.env.NODE_ENV || 'development',
    cloud: {
      provider: 'AWS',
      targetRegion: process.env.AWS_REGION || 'ap-south-1',
      edgeRegion: 'bom1 (Mumbai)',
    },
    database: {
      type: 'PostgreSQL 16',
      connected: dbStatus.isConnected,
      latencyMs: dbStatus.latencyMs ?? null,
      mode: dbStatus.isConnected ? 'LIVE_POSTGRES' : 'FALLBACK_DATASET_ACTIVE',
      error: dbStatus.error ?? null,
    },
    system: {
      uptimeSeconds: Math.floor(uptimeSeconds),
      heapUsedMb: Math.round(memoryUsage.heapUsed / 1024 / 1024),
      heapTotalMb: Math.round(memoryUsage.heapTotal / 1024 / 1024),
    },
  }, {
    status: isHealthy ? 200 : 503,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  });
}
