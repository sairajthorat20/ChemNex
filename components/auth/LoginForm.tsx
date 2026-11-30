'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { setStoredSession, defaultAccounts, UserSession } from '@/lib/session';

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const [email, setEmail] = useState('buyer@chemnex.in');
  const [password, setPassword] = useState('ChemNex2026!');
  const [selectedRole, setSelectedRole] = useState<'BUYER' | 'SUPPLIER' | 'ADMIN'>('BUYER');
  const [isForgot, setIsForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState<string | null>(null);

  const handleRoleQuickSelect = (role: 'BUYER' | 'SUPPLIER' | 'ADMIN') => {
    setSelectedRole(role);
    if (role === 'BUYER') {
      setEmail('buyer@chemnex.in');
      setPassword('ChemNex2026!');
    } else if (role === 'SUPPLIER') {
      setEmail('supplier@chemnex.in');
      setPassword('ChemNex2026!');
    } else if (role === 'ADMIN') {
      setEmail('admin@chemnex.in');
      setPassword('ChemNex2026!');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Save actual authenticated session
    const baseAccount = defaultAccounts[selectedRole];
    const session: UserSession = {
      ...baseAccount,
      email: email,
      token: `jwt_sess_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    };

    setStoredSession(session);
    setLoginSuccess(`Signed in as ${session.name} (${session.role})`);

    setTimeout(() => {
      setIsLoading(false);
      if (selectedRole === 'BUYER') {
        router.push('/buyer/dashboard');
      } else if (selectedRole === 'SUPPLIER') {
        router.push('/supplier/dashboard');
      } else {
        router.push('/admin/dashboard');
      }
    }, 600);
  };

  const handleSendReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
  };

  return (
    <div className="w-full max-w-md bg-surface border border-outline rounded-xl p-8 flex flex-col gap-6 shadow-md">
      {!isForgot ? (
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
              Enterprise Access
            </span>
            <h1 className="text-2xl font-black text-primary tracking-tight mt-1">
              Sign In to ChemNex
            </h1>
            <p className="text-xs text-secondary mt-1">
              Access your verified buyer, supplier, or compliance workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-primary">Work Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="procurement@company.in"
                className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-primary">Password</span>
                <button
                  type="button"
                  onClick={() => setIsForgot(true)}
                  className="text-[11px] text-secondary hover:text-primary font-medium"
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </label>

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              isLoading={isLoading}
              className="w-full mt-2 font-bold uppercase tracking-wider text-xs"
            >
              Sign In to {selectedRole} Portal
            </Button>
          </form>

          {/* Quick Demo Switcher */}
          <div className="border-t border-outline/60 pt-4 flex flex-col gap-2.5">
            <span className="text-[10px] font-mono uppercase font-bold text-secondary">
              Instant Role Demo Switcher
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleQuickSelect('BUYER')}
                className={`py-2 px-2 rounded text-xs font-bold border transition-colors ${
                  selectedRole === 'BUYER'
                    ? 'bg-primary text-white border-primary'
                    : 'border-outline hover:bg-surface-container text-secondary'
                }`}
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSelect('SUPPLIER')}
                className={`py-2 px-2 rounded text-xs font-bold border transition-colors ${
                  selectedRole === 'SUPPLIER'
                    ? 'bg-primary text-white border-primary'
                    : 'border-outline hover:bg-surface-container text-secondary'
                }`}
              >
                Supplier
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSelect('ADMIN')}
                className={`py-2 px-2 rounded text-xs font-bold border transition-colors ${
                  selectedRole === 'ADMIN'
                    ? 'bg-accent text-primary border-accent font-extrabold'
                    : 'border-outline hover:bg-surface-container text-secondary'
                }`}
              >
                Admin
              </button>
            </div>
            <p className="text-[10px] text-slate-400 italic">
              Pre-seeded accounts enable instantaneous inspection across roles.
            </p>
          </div>

          <div className="text-center text-xs text-secondary border-t border-outline/50 pt-3">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-bold text-primary hover:underline">
              Register Organization
            </Link>
          </div>
        </div>
      ) : (
        /* Forgot Password Panel */
        <div className="flex flex-col gap-5">
          <div>
            <span className="text-[11px] font-mono uppercase text-secondary font-bold">
              Account Recovery
            </span>
            <h2 className="text-xl font-black text-primary tracking-tight mt-1">
              Reset Password
            </h2>
            <p className="text-xs text-secondary mt-1 leading-relaxed">
              Enter your registered corporate email to receive a secure authorization link.
            </p>
          </div>

          {resetSent ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded text-xs space-y-2">
              <p className="font-bold">✓ Password Reset Link Dispatched</p>
              <p className="text-[11px]">
                We have transmitted recovery instructions to <strong className="font-mono">{forgotEmail || email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsForgot(false);
                  setResetSent(false);
                }}
                className="mt-2 text-xs font-bold text-emerald-900 underline block"
              >
                Return to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSendReset} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-primary">Business Email</span>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  placeholder="procurement@company.in"
                  className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </label>

              <Button type="submit" variant="primary" size="md" className="w-full font-bold">
                Send Reset Link
              </Button>

              <button
                type="button"
                onClick={() => setIsForgot(false)}
                className="text-xs text-secondary hover:text-primary text-center font-medium"
              >
                ← Back to Sign In
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default LoginForm;
