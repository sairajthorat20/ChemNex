'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import Button from '@/components/ui/Button';
import { setStoredSession, defaultAccounts, UserSession } from '@/lib/session';
import { getGoogleOAuthURL } from '@/lib/google-auth';
import GoogleAuthModal from '@/components/auth/GoogleAuthModal';
import ChemNexLogo from '@/components/ui/ChemNexLogo';

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const [email, setEmail] = useState('buyer@chemnex.in');
  const [password, setPassword] = useState('ChemNex2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'BUYER' | 'SUPPLIER' | 'ADMIN'>('BUYER');
  const [isForgot, setIsForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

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

  const handleGoogleClick = () => {
    const googleUrl = getGoogleOAuthURL(selectedRole.toLowerCase());
    if (googleUrl) {
      // Real Google Cloud OAuth redirect
      window.location.href = googleUrl;
    } else {
      // Local fallback modal
      setIsGoogleModalOpen(true);
    }
  };

  const handleGoogleSuccess = (session: UserSession) => {
    setIsGoogleModalOpen(false);
    setLoginFeedback({ type: 'success', message: `Signed in with Google as ${session.name}` });
    setTimeout(() => {
      if (session.role === 'BUYER') router.push('/buyer/dashboard');
      else if (session.role === 'SUPPLIER') router.push('/supplier/dashboard');
      else router.push('/admin/dashboard');
    }, 400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginFeedback(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          role: selectedRole,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success || !data.user) {
        setLoginFeedback({ type: 'error', message: data.error || 'Invalid credentials.' });
        return;
      }

      const session: UserSession = data.user;
      setStoredSession(session);
      setLoginFeedback({ type: 'success', message: `Authenticating ${session.name}...` });

      const nextParam =
        typeof window !== 'undefined'
          ? new URLSearchParams(window.location.search).get('next')
          : null;
      const safeNext =
        nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//')
          ? nextParam
          : null;

      if (safeNext) {
        router.push(safeNext);
      } else if (session.role === 'BUYER') {
        router.push('/buyer/dashboard');
      } else if (session.role === 'SUPPLIER') {
        router.push('/supplier/dashboard');
      } else {
        router.push('/admin/dashboard');
      }
    } catch {
      setLoginFeedback({ type: 'error', message: 'Network error during authentication.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
  };

  return (
    <>
      <div className="w-full max-w-md bg-surface border border-outline rounded-2xl p-7 sm:p-8 flex flex-col gap-6 shadow-xl relative">
        {!isForgot ? (
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
              <div className="mb-4">
                <ChemNexLogo variant="light" size="sm" subtitle="Verified Sourcing Portal" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
                  Enterprise Sourcing Portal
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded font-mono font-bold bg-accent/20 text-[#1a2e05] border border-accent/30">
                  v2.0 Live
                </span>
              </div>
              <h1 className="text-2xl font-black text-primary tracking-tight mt-1">
                Sign In to ChemNex
              </h1>
              <p className="text-xs text-secondary mt-1">
                Access your verified industrial buyer, chemical supplier, or regulatory cell.
              </p>
            </div>

            {/* Role Tab Selector */}
            <div className="bg-slate-100 p-1 rounded-lg grid grid-cols-3 gap-1">
              <button
                type="button"
                onClick={() => handleRoleQuickSelect('BUYER')}
                className={`py-1.5 rounded-md text-xs font-bold transition ${
                  selectedRole === 'BUYER'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSelect('SUPPLIER')}
                className={`py-1.5 rounded-md text-xs font-bold transition ${
                  selectedRole === 'SUPPLIER'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                Supplier
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSelect('ADMIN')}
                className={`py-1.5 rounded-md text-xs font-bold transition ${
                  selectedRole === 'ADMIN'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                Admin
              </button>
            </div>

            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleClick}
              className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-800 text-xs font-bold py-2.5 px-4 rounded-lg shadow-sm transition group"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center">
              <div className="flex-grow border-t border-outline"></div>
              <span className="flex-shrink mx-3 text-secondary text-[10px] font-mono uppercase tracking-wider">
                or sign in with credentials
              </span>
              <div className="flex-grow border-t border-outline"></div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-bold text-primary">Enterprise Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="procurement@company.in"
                  className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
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
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none pr-10 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-slate-400 hover:text-primary focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>

              {loginFeedback && (
                <div
                  className={`p-2.5 rounded-lg border text-xs font-medium ${
                    loginFeedback.type === 'error'
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  {loginFeedback.message}
                </div>
              )}

              <Button
                type="submit"
                variant="secondary"
                size="lg"
                isLoading={isLoading}
                className="w-full mt-1 font-bold uppercase tracking-wider text-xs"
              >
                Sign In to {selectedRole} Portal
              </Button>
            </form>

            {/* Footer link to register */}
            <div className="pt-2 text-center text-xs text-secondary border-t border-outline/50">
              Don&apos;t have an enterprise account?{' '}
              <Link href="/register" className="font-bold text-primary hover:underline">
                Register company →
              </Link>
            </div>
          </div>
        ) : (
          /* Forgot Password View */
          <div className="flex flex-col gap-6">
            <div>
              <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
                Account Recovery
              </span>
              <h2 className="text-2xl font-black text-primary tracking-tight mt-1">
                Reset Password
              </h2>
              <p className="text-xs text-secondary mt-1">
                Enter your verified work email address to receive secure OTP reset instructions.
              </p>
            </div>

            {resetSent ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                  <span>✓</span> Password Reset Email Dispatched
                </div>
                <p className="text-[11px] text-emerald-700 leading-relaxed">
                  We have dispatched statutory verification instructions to <strong>{forgotEmail}</strong>. Check your inbox within 5 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsForgot(false);
                    setResetSent(false);
                  }}
                  className="text-xs font-bold text-emerald-900 underline mt-2 block"
                >
                  Return to sign in
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendReset} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-primary">Registered Work Email</span>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required
                    placeholder="officer@company.in"
                    className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </label>

                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="w-full mt-2 font-bold uppercase tracking-wider text-xs"
                >
                  Dispatch Recovery Link
                </Button>

                <button
                  type="button"
                  onClick={() => setIsForgot(false)}
                  className="text-xs text-secondary hover:text-primary font-medium text-center mt-2"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Google Auth Modal */}
      <GoogleAuthModal
        isOpen={isGoogleModalOpen}
        onClose={() => setIsGoogleModalOpen(false)}
        role={selectedRole === 'ADMIN' ? 'BUYER' : selectedRole}
        onSuccess={handleGoogleSuccess}
      />
    </>
  );
};

export default LoginForm;
