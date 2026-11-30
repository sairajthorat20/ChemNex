// Cloud Database Configuration & Diagnostics Engine

export interface CloudDbConfig {
  provider: 'AWS_RDS' | 'SUPABASE' | 'NEON' | 'LOCAL_POSTGRES' | 'CUSTOM';
  host: string;
  database: string;
  isSslEnabled: boolean;
  connectionLimit: number;
  poolTimeoutSeconds: number;
}

/**
 * Parses and verifies active DATABASE_URL parameters
 */
export function getCloudDatabaseConfig(): CloudDbConfig {
  const dbUrl = process.env.DATABASE_URL || '';

  let host = 'localhost';
  let database = 'chemnex_db';
  let provider: CloudDbConfig['provider'] = 'LOCAL_POSTGRES';
  let isSslEnabled = false;

  try {
    if (dbUrl.startsWith('postgresql://') || dbUrl.startsWith('postgres://')) {
      const parsedUrl = new URL(dbUrl);
      host = parsedUrl.hostname;
      database = parsedUrl.pathname.replace(/^\//, '');

      // Check SSL Mode
      const sslMode = parsedUrl.searchParams.get('sslmode');
      isSslEnabled = sslMode === 'require' || sslMode === 'prefer' || parsedUrl.searchParams.has('ssl');

      // Provider identification
      if (host.includes('rds.amazonaws.com')) {
        provider = 'AWS_RDS';
      } else if (host.includes('supabase.co')) {
        provider = 'SUPABASE';
      } else if (host.includes('neon.tech')) {
        provider = 'NEON';
      } else if (host === 'localhost' || host === '127.0.0.1' || host === 'chemnex-postgres') {
        provider = 'LOCAL_POSTGRES';
      } else {
        provider = 'CUSTOM';
      }
    }
  } catch (err) {
    console.warn('⚠️ Unable to parse DATABASE_URL string, using default configuration.');
  }

  return {
    provider,
    host,
    database,
    isSslEnabled,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
    poolTimeoutSeconds: 30,
  };
}

/**
 * Returns formatted connection string template for AWS RDS PostgreSQL
 */
export function formatAwsRdsUrl(params: {
  user: string;
  pass: string;
  endpoint: string;
  port?: number;
  dbName: string;
}): string {
  const port = params.port || 5432;
  return `postgresql://${encodeURIComponent(params.user)}:${encodeURIComponent(params.pass)}@${params.endpoint}:${port}/${params.dbName}?sslmode=require&connection_limit=10`;
}
