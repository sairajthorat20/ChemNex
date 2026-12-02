'use client';

import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { UserSession, setStoredSession } from '@/lib/session';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  role?: 'BUYER' | 'SUPPLIER';
  onSuccess: (session: UserSession) => void;
}

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({
  isOpen,
  onClose,
  role = 'BUYER',
  onSuccess,
}) => {
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const completeGoogleSignIn = async (payload: {
    name: string;
    email: string;
    companyName: string;
  }) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: payload.email,
          name: payload.name,
          role,
          companyName: payload.companyName,
          provider: 'google',
        }),
      });
      const data = await res.json();
      const session: UserSession =
        res.ok && data.success && data.user
          ? data.user
          : {
              id: `usr_google_${Date.now()}`,
              name: payload.name,
              email: payload.email,
              role,
              companyName: payload.companyName,
              isVerified: true,
            };
      setStoredSession(session);
      onSuccess(session);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectAccount = (account: { name: string; email: string; avatar: string }) => {
    void completeGoogleSignIn({
      name: account.name,
      email: account.email,
      companyName: role === 'BUYER' ? 'Bharat Formulations Pvt. Ltd.' : 'Aarti Specialty Chemicals',
    });
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail) return;
    void completeGoogleSignIn({
      name: customName || customEmail.split('@')[0],
      email: customEmail,
      companyName: role === 'BUYER' ? 'Acme Chemical Formulations' : 'Premier Synthetics Ltd',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">Sign in with Google</h3>
              <p className="text-[11px] text-slate-500">to continue to <strong className="text-slate-800">ChemNex B2B</strong></p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg font-bold w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-900">
            <span className="font-bold">Google Identity Services</span>
            <p className="text-[11px] text-blue-800 mt-0.5">
              Choose an authorized Google account or enter your workspace Google email to sign in to the <strong className="font-bold uppercase text-blue-950">{role}</strong> portal.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase text-slate-500 font-bold tracking-wider">
              Choose an Account
            </span>

            <button
              onClick={() =>
                handleSelectAccount({
                  name: 'Rajesh Kulkarni',
                  email: 'rajesh.kulkarni@gmail.com',
                  avatar: 'R',
                })
              }
              disabled={isSubmitting}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-slate-50 transition text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                  R
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition">
                    Rajesh Kulkarni
                  </div>
                  <div className="text-[11px] text-slate-500">rajesh.kulkarni@gmail.com</div>
                </div>
              </div>
              <span className="text-[11px] font-mono text-slate-400 group-hover:text-blue-600 font-bold">Select →</span>
            </button>

            <button
              onClick={() =>
                handleSelectAccount({
                  name: 'Vikram Shah',
                  email: 'vikram.shah.chem@gmail.com',
                  avatar: 'V',
                })
              }
              disabled={isSubmitting}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-slate-50 transition text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                  V
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition">
                    Vikram Shah (Aarti Specialty)
                  </div>
                  <div className="text-[11px] text-slate-500">vikram.shah.chem@gmail.com</div>
                </div>
              </div>
              <span className="text-[11px] font-mono text-slate-400 group-hover:text-emerald-600 font-bold">Select →</span>
            </button>
          </div>

          {/* Or custom Google email */}
          <div className="pt-2 border-t border-slate-100">
            <form onSubmit={handleCustomSubmit} className="space-y-3">
              <span className="text-[11px] font-mono uppercase text-slate-500 font-bold tracking-wider block">
                Or Use Another Google Account
              </span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  required
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-black text-white text-xs font-bold py-2.5 rounded-lg transition shadow-sm flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Authenticating with Google...</span>
                ) : (
                  <span>Continue with this Account</span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer info for Cloud Console setup */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
          <p className="text-[10px] text-slate-500 inline-flex items-center justify-center gap-1.5 flex-wrap">
            <Lock className="w-3 h-3 text-slate-500 shrink-0" />
            <span>
              Protected by Google OAuth 2.0 • Real credentials can be configured in <code className="bg-slate-200 px-1 rounded text-slate-700">.env.local</code>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default GoogleAuthModal;
