'use client';

import React from 'react';
import { AlertOctagon } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white min-h-screen flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-2xl text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold">Critical Application Error</h1>
          <p className="text-xs text-slate-300">
            A critical system error interrupted execution. CloudWatch logging has recorded the stack trace.
          </p>
          <div className="pt-2">
            <button
              onClick={() => reset()}
              className="bg-lime-400 text-black hover:bg-lime-300 px-5 py-2 rounded-lg text-xs font-bold transition"
            >
              Reload ChemNex
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
