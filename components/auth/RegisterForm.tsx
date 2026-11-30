'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { setStoredSession, UserSession } from '@/lib/session';

export const RegisterForm: React.FC = () => {
  const router = useRouter();
  const [role, setRole] = useState<'BUYER' | 'SUPPLIER'>('BUYER');
  const [companyName, setCompanyName] = useState('Bharat Formulations Pvt. Ltd.');
  const [fullName, setFullName] = useState('Vikramaditya Rao');
  const [email, setEmail] = useState('procurement@bharatformulations.in');
  const [phone, setPhone] = useState('+91 98201 44820');
  const [password, setPassword] = useState('ChemNexSecure2026!');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const newSession: UserSession = {
      id: `usr_${Date.now()}`,
      name: fullName,
      email: email,
      role: role,
      companyName: companyName,
      isVerified: false,
      token: `jwt_reg_${Date.now()}`,
    };
    setStoredSession(newSession);

    setTimeout(() => {
      setIsLoading(false);
      // Navigate to onboarding wizard with parameters
      router.push(`/onboarding?role=${role.toLowerCase()}&company=${encodeURIComponent(companyName)}`);
    }, 500);
  };

  return (
    <div className="w-full max-w-xl bg-surface border border-outline rounded-xl p-8 flex flex-col gap-6 shadow-md">
      <div>
        <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
          Enterprise Sourcing
        </span>
        <h1 className="text-2xl font-black text-primary tracking-tight mt-1">
          Register Chemical Enterprise
        </h1>
        <p className="text-xs text-secondary mt-1">
          Join India&apos;s verified chemical procurement exchange. Dual onboarding for manufacturing buyers and certified chemical suppliers.
        </p>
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
              className={`p-4 rounded-lg border-2 text-left flex flex-col justify-between transition-all ${
                role === 'BUYER'
                  ? 'border-primary bg-surface-container-low shadow-sm'
                  : 'border-outline hover:border-slate-400 bg-surface'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">🏭</span>
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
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
              className={`p-4 rounded-lg border-2 text-left flex flex-col justify-between transition-all ${
                role === 'SUPPLIER'
                  ? 'border-primary bg-surface-container-low shadow-sm'
                  : 'border-outline hover:border-slate-400 bg-surface'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">🧪</span>
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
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

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline/50">
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-bold text-primary">Registered Company Legal Name</span>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
              className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-primary">Authorized Officer Name</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-primary">Contact Phone Number</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-bold text-primary">Corporate Work Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-bold text-primary">Create Secure Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded border border-outline bg-surface px-3.5 py-2.5 text-xs text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          className="w-full font-bold uppercase tracking-wider text-xs mt-2"
        >
          Continue to KYC Verification →
        </Button>
      </form>

      <div className="text-center text-xs text-secondary border-t border-outline/50 pt-3">
        Already registered?{' '}
        <Link href="/login" className="font-bold text-primary hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default RegisterForm;
