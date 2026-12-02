'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
}

export function showToast(
  message: string,
  type: 'success' | 'error' | 'warning' | 'info' = 'info',
  title?: string
) {
  if (typeof window === 'undefined') return;
  const event = new CustomEvent('chemnex_toast', {
    detail: {
      id: `toast_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      type,
      message,
      title,
    },
  });
  window.dispatchEvent(event);
}

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleNewToast = (e: Event) => {
      const customEvent = e as CustomEvent<ToastMessage>;
      if (!customEvent.detail) return;

      const newToast = customEvent.detail;
      setToasts((prev) => [...prev, newToast]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4500);
    };

    window.addEventListener('chemnex_toast', handleNewToast);
    return () => {
      window.removeEventListener('chemnex_toast', handleNewToast);
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isDark = toast.type === 'info';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-xl border flex items-start justify-between gap-3 transition-all ${
              toast.type === 'success'
                ? 'bg-white border-emerald-500 text-slate-900'
                : toast.type === 'error'
                ? 'bg-white border-rose-500 text-slate-900'
                : toast.type === 'warning'
                ? 'bg-white border-amber-500 text-slate-900'
                : 'bg-slate-900 border-slate-700 text-white'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 shrink-0">
                {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                {toast.type === 'error' && <XCircle className="w-4 h-4 text-rose-600" />}
                {toast.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                {toast.type === 'info' && <Info className="w-4 h-4 text-accent" />}
              </span>
              <div>
                {toast.title && <div className="text-xs font-bold leading-tight">{toast.title}</div>}
                <div className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {toast.message}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className={`p-0.5 rounded transition-colors ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'
              }`}
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
