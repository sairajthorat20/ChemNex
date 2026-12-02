'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-surface-container-low">
      <div className="max-w-md w-full bg-surface border border-outline rounded-2xl p-8 shadow-xl text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
            System Notice
          </span>
          <h2 className="text-xl font-black text-primary tracking-tight mt-1">
            An Unexpected Error Occurred
          </h2>
          <p className="text-xs text-secondary mt-1 leading-relaxed">
            ChemNex encountered an issue processing your request. The statutory transaction state was preserved safely.
          </p>
          {error.message && (
            <div className="mt-3 p-2 bg-slate-50 border border-slate-200 rounded font-mono text-[11px] text-slate-700 break-words">
              {error.message}
            </div>
          )}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto bg-primary text-white hover:bg-slate-800 px-4 py-2 rounded-lg text-xs font-bold transition shadow-sm"
          >
            Retry Request
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto bg-surface border border-outline hover:bg-surface-container text-primary px-4 py-2 rounded-lg text-xs font-bold transition"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
