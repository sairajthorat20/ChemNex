'use client';

import React, { useEffect, useState } from 'react';
import { Activity, Database } from 'lucide-react';

interface HealthStatus {
  status: string;
  database: {
    status: string;
    latencyMs?: number;
  };
  environment?: {
    region?: string;
  };
}

export const SystemHealthBadge: React.FC = () => {
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (active) setHealth(data);
      })
      .catch(() => {
        if (active) {
          setHealth({
            status: 'DEGRADED',
            database: { status: 'Fallback Mode' },
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const isConnected = health?.database?.status === 'CONNECTED';

  return (
    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300">
      <span
        className={`w-2 h-2 rounded-full ${
          !health
            ? 'bg-slate-400 animate-pulse'
            : isConnected
            ? 'bg-emerald-400 animate-pulse'
            : 'bg-amber-400'
        }`}
      />
      {isConnected ? (
        <>
          <Database className="w-3 h-3 text-emerald-400" />
          <span>
            RDS Connected ({health?.database?.latencyMs ?? 0}ms)
          </span>
        </>
      ) : (
        <>
          <Activity className="w-3 h-3 text-accent" />
          <span>
            {health ? `Cloud Edge • ${health.database.status}` : 'Checking Cloud Health...'}
          </span>
        </>
      )}
    </div>
  );
};

export default SystemHealthBadge;
