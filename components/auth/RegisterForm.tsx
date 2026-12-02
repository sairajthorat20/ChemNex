'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Factory, FlaskConical } from 'lucide-react';
import Button from '@/components/ui/Button';
import { setStoredSession, UserSession } from '@/lib/session';
import { getGoogleOAuthURL } from '@/lib/google-auth';
import GoogleAuthModal from '@/components/auth/GoogleAuthModal';
import ChemNexLogo from '@/components/ui/ChemNexLogo';

export const RegisterForm: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get('role')?.toUpperCase() === 'SUPPLIER' ? 'SUPPLIER' : 'BUYER';

  const [role, setRole] = useState<'BUYER' | 'SUPPLIER'>(defaultRole);
  const [companyName, setCompanyName] = useState('Bharat Formulations Pvt. Ltd.');
  const [fullName, setFullName] = useState('Vikramaditya Rao');
  const [email, setEmail] = useState('procurement@bharatformulations.in');
  const [phone, setPhone] = useState('+91 98201 44820');
  const [password, setPassword] = useState('ChemNexSecure2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);

  const handleGoogleClick = () => {
    const googleUrl = getGoogleOAuthURL(role.toLowerCase());
    if (googleUrl) {
      window.location.href = googleUrl;
    } else {
      setIsGoogleModalOpen(true);
    }
  };

  const handleGoogleSuccess = (session: UserSession) => {
    setIsGoogleModalOpen(false);
    router.push(`/onboarding?role=${role.toLowerCase()}&company=${encodeURIComponent(session.companyName)}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email,
          password,
          role,
          companyName,
        }),
      });
      const data = await res.json();
      const userSession: UserSession =
        res.ok && data.success && data.user
          ? data.user
          : {
              id: `usr_${Date.now()}`,
              name: fullName,
              email,
              role,
              companyName,
              isVerified: false,
            };

      setStoredSession(userSession);
      router.push(`/onboarding?role=${role.toLowerCase()}&company=${encodeURIComponent(companyName)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="w-full max-w-xl bg-surface border border-outline rounded-2xl p-7 sm:p-9 flex flex-col gap-6 shadow-xl">
        <div>
          <div className="mb-4">
            <ChemNexLogo variant="light" size="sm" subtitle="Enterprise Sourcing Network" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
              Enterprise Sourcing Network
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded font-mono font-bold bg-accent/20 text-[#1a2e05] border border-accent/30">
              KYC Gated
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-primary tracking-tight mt-1">
            Register Chemical Enterprise
          </h1>
          <p className="text-xs text-secondary mt-1">
            Join India&apos;s verified chemical procurement exchange. Dual onboarding for manufacturing buyers and certified chemical suppliers.
          </p>
        </div>

        {/* Google Sign-Up Button */}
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
          <span>Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="relative flex items-center">
          <div className="flex-grow border-t border-outline"></div>
          <span className="flex-shrink mx-3 text-secondary text-[10px] font-mono uppercase tracking-wider">
            or register with enterprise details
          </span>
          <div className="flex-grow border-t border-outline"></div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Role Selector Cards */}
          <div>
            <label className="text-xs font-bold text-primary block mb-2">
              Select Organization Role
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('BUYER')}
                className={`p-4 rounded-xl border-2 text-left flex flex-col justify-between transition-all ${
                  role === 'BUYER'
                    ? 'border-primary bg-surface-container-low shadow-sm ring-1 ring-primary'
                    : 'border-outline hover:border-slate-400 bg-surface'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary text-accent flex items-center justify-center">
                    <Factory className="w-4 h-4" />
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      role === 'BUYER' ? 'border-primary' : 'border-slate-300'
                    }`}
                  >
                    {role === 'BUYER' && <span className="w-2 h-2 rounded-full bg-primary"></span>}
                  </span>
                </div>
                <span className="text-xs font-bold text-primary block">
                  Buyer / Manufacturing Co.
                </span>
                <span className="text-[11px] text-secondary mt-1 leading-snug">
                  Procure raw chemicals, request bulk RFQs, and manage compliance permits.
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRole('SUPPLIER')}
                className={`p-4 rounded-xl border-2 text-left flex flex-col justify-between transition-all ${
                  role === 'SUPPLIER'
                    ? 'border-primary bg-surface-container-low shadow-sm ring-1 ring-primary'
                    : 'border-outline hover:border-slate-400 bg-surface'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary text-accent flex items-center justify-center">
                    <FlaskConical className="w-4 h-4" />
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      role === 'SUPPLIER' ? 'border-primary' : 'border-slate-300'
                    }`}
                  >
                    {role === 'SUPPLIER' && <span className="w-2 h-2 rounded-full bg-primary"></span>}
                  </span>
                </div>
                <span className="text-xs font-bold text-primary block">
                  Chemical Manufacturer / Supplier
                </span>
                <span className="text-[11px] text-secondary mt-1 leading-snug">
                  List CAS inventory, quote on RFQs, and dispatch verified chemical batches.
                </span>
              </button>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline/50">
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-primary">Registered Company Legal Name</span>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-primary">Authorized Officer Name</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-primary">Contact Phone Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-primary">Corporate Work Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-primary">Create Secure Password</span>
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
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            className="w-full font-bold uppercase tracking-wider text-xs mt-2"
          >
            Continue to Statutory KYC Verification →
          </Button>
        </form>

        <div className="text-center text-xs text-secondary border-t border-outline/50 pt-3">
          Already registered?{' '}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Sign In to Account →
          </Link>
        </div>
      </div>

      {/* Google Auth Modal */}
      <GoogleAuthModal
        isOpen={isGoogleModalOpen}
        onClose={() => setIsGoogleModalOpen(false)}
        role={role}
        onSuccess={handleGoogleSuccess}
      />
    </>
  );
};

export default RegisterForm;
