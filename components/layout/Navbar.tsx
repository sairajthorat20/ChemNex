'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getStoredSession, clearStoredSession, UserSession } from '@/lib/session';

export const Navbar: React.FC = () => {
  const router = useRouter();
  const [session, setSession] = useState<UserSession | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSession(getStoredSession());

    const handleAuthChange = () => {
      setSession(getStoredSession());
    };

    window.addEventListener('chemnex_auth_change', handleAuthChange);
    return () => {
      window.removeEventListener('chemnex_auth_change', handleAuthChange);
    };
  }, []);

  const handleSignOut = () => {
    clearStoredSession();
    setSession(null);
    router.push('/');
  };

  const getDashboardHref = (role: 'BUYER' | 'SUPPLIER' | 'ADMIN') => {
    switch (role) {
      case 'BUYER':
        return '/buyer/dashboard';
      case 'SUPPLIER':
        return '/supplier/dashboard';
      case 'ADMIN':
        return '/admin/dashboard';
      default:
        return '/';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B0B0C] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-accent flex items-center justify-center font-black text-primary text-xl">
              C
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
                Chem<span className="text-accent">Nex</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 -mt-1 font-mono">
                B2B Chemicals
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/marketplace" className="hover:text-accent transition-colors">
              Marketplace
            </Link>
            <Link href="/marketplace?category=Pharma" className="hover:text-accent transition-colors">
              Industries
            </Link>
            <Link href="/about" className="hover:text-accent transition-colors">
              About
            </Link>
          </nav>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          {mounted && session ? (
            /* Logged In State */
            <div className="flex items-center gap-3">
              <Link
                href={getDashboardHref(session.role)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded text-xs transition"
              >
                <div className="w-6 h-6 rounded-full bg-accent text-primary flex items-center justify-center font-bold text-[11px]">
                  {session.name.charAt(0)}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="font-bold text-white leading-none">{session.name}</span>
                  <span className="text-[10px] text-accent font-mono leading-none mt-0.5">
                    {session.role} Portal
                  </span>
                </div>
              </Link>

              <button
                onClick={handleSignOut}
                className="text-xs uppercase tracking-wider font-semibold text-slate-400 hover:text-white px-2 py-1.5 rounded transition-colors"
                title="Sign out of account"
              >
                Sign Out
              </button>
            </div>
          ) : (
            /* Logged Out State */
            <>
              <Link
                href="/login"
                className="text-xs uppercase tracking-wider font-semibold text-slate-300 hover:text-white px-3 py-2 rounded transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register?role=supplier"
                className="hidden sm:inline-flex text-xs uppercase tracking-wider font-semibold text-white border border-white/20 hover:border-accent hover:text-accent px-3 py-2 rounded transition-colors"
              >
                Become a Supplier
              </Link>
            </>
          )}

          <Link
            href="/marketplace"
            className="text-xs uppercase tracking-wider font-bold bg-accent text-primary hover:bg-[#b5e227] px-4 py-2 rounded transition-colors shadow-sm"
          >
            Explore Catalog
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
