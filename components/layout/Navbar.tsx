'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  FlaskConical,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import { getStoredSession, setStoredSession, clearStoredSession, UserSession } from '@/lib/session';
import { sampleChemicals } from '@/lib/mock-data';
import { sanitizeSearchQuery } from '@/lib/compliance';
import ChemNexLogo from '@/components/ui/ChemNexLogo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/marketplace?category=Pharma', label: 'Industries' },
  { href: '/about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<UserSession | null>(null);
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');

  useEffect(() => {
    setMounted(true);
    setSession(getStoredSession());

    // Sync client display state with signed httpOnly server cookie
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setStoredSession(data.user);
          setSession(data.user);
        }
      })
      .catch(() => {
        // Ignore network errors on hydration
      });

    const handleAuthChange = () => {
      setSession(getStoredSession());
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('chemnex_auth_change', handleAuthChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('chemnex_auth_change', handleAuthChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCmdOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Proceed with local cleanup
    }
    clearStoredSession();
    setSession(null);
    window.location.assign('/');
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

  const quickResults = useMemo(() => {
    const clean = sanitizeSearchQuery(cmdQuery).toLowerCase();
    if (!clean) return sampleChemicals.slice(0, 4);
    return sampleChemicals
      .filter(
        (c) =>
          c.name.toLowerCase().includes(clean) ||
          c.casNumber.toLowerCase().includes(clean) ||
          c.category.toLowerCase().includes(clean) ||
          c.supplier.name.toLowerCase().includes(clean)
      )
      .slice(0, 5);
  }, [cmdQuery]);

  const handleCmdSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sanitizeSearchQuery(cmdQuery);
    setCmdOpen(false);
    router.push(clean ? `/marketplace?q=${encodeURIComponent(clean)}` : '/marketplace');
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#0B0B0C]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo + Desktop Nav */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link href="/" className="shrink-0">
              <ChemNexLogo variant="dark" size="sm" subtitle="B2B Chemicals" />
            </Link>

            <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
              {navLinks.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href.split('?')[0] && !item.href.includes('?');
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative py-1 transition-colors ${
                      isActive ? 'text-accent font-semibold' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center-Right Quick CAS Search Trigger */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="hidden lg:flex items-center justify-between gap-3 w-64 xl:w-72 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-slate-400 transition-colors"
            aria-label="Search chemicals or CAS numbers"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">Search CAS, chemical...</span>
            </span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white/10 text-slate-300 rounded border border-white/10">
              Ctrl K
            </kbd>
          </button>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="lg:hidden p-2 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Open quick chemical search"
            >
              <Search className="w-4 h-4" />
            </button>

            {mounted && session ? (
              <div className="flex items-center gap-2">
                <Link
                  href={getDashboardHref(session.role)}
                  prefetch={false}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 px-2.5 sm:px-3 py-1.5 rounded-md text-xs transition"
                >
                  <div className="w-6 h-6 rounded-full bg-accent text-primary flex items-center justify-center font-bold text-[11px] shrink-0">
                    {session.name.charAt(0).toUpperCase()}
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
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white px-2 py-1.5 rounded transition-colors"
                  title="Sign out of account"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="text-xs uppercase tracking-wider font-semibold text-slate-300 hover:text-white px-3 py-2 rounded transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register?role=supplier"
                  className="hidden lg:inline-flex text-xs uppercase tracking-wider font-semibold text-white border border-white/20 hover:border-accent hover:text-accent px-3 py-2 rounded transition-colors"
                >
                  Become a Supplier
                </Link>
              </div>
            )}

            <Link
              href="/marketplace"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold bg-accent text-primary hover:bg-[#b5e227] px-3.5 py-2 rounded transition-colors shadow-sm"
            >
              <span>Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0B0B0C] px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              {mounted && session ? (
                <>
                  <Link
                    href={getDashboardHref(session.role)}
                    prefetch={false}
                    className="flex items-center justify-center gap-2 bg-accent text-primary font-bold text-xs uppercase py-2.5 rounded"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Open {session.role} Portal</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center justify-center gap-2 border border-white/20 text-slate-300 font-semibold text-xs py-2 rounded"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    className="text-center border border-white/20 text-white text-xs font-bold uppercase py-2.5 rounded"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register?role=supplier"
                    className="text-center bg-accent text-primary text-xs font-bold uppercase py-2.5 rounded"
                  >
                    Supplier Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Ctrl+K Quick Chemical / CAS Search Modal */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-surface border border-outline rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleCmdSearchSubmit} className="flex items-center border-b border-outline px-4">
              <Search className="w-4 h-4 text-secondary shrink-0" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to chemical by name, CAS (e.g. 56-81-5), or supplier..."
                className="w-full px-3 py-3.5 text-sm text-primary bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="text-[11px] font-mono text-secondary hover:text-primary px-2 py-1 rounded border border-outline"
              >
                ESC
              </button>
            </form>

            <div className="p-2 max-h-80 overflow-y-auto divide-y divide-outline/50">
              {quickResults.length === 0 ? (
                <div className="py-8 text-center text-xs text-secondary">
                  No direct CAS matches. Press <strong className="text-primary">Enter</strong> to search the full catalog.
                </div>
              ) : (
                quickResults.map((chem) => (
                  <Link
                    key={chem.id}
                    href={`/chemicals/${chem.id}`}
                    onClick={() => setCmdOpen(false)}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-surface-container-low transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-md bg-surface-container flex items-center justify-center text-primary shrink-0">
                        <FlaskConical className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-primary truncate group-hover:underline">
                          {chem.name}
                        </p>
                        <p className="text-[11px] text-secondary font-mono truncate">
                          CAS {chem.casNumber} • {chem.purity}% • {chem.supplier.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {chem.supplier.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      )}
                      <span className="text-xs font-mono font-bold text-primary">
                        ₹{chem.indicativePrice}/{chem.moqUnit}
                      </span>
                    </div>
                  </Link>
                ))
              )}
            </div>

            <div className="bg-surface-container-low border-t border-outline px-4 py-2.5 flex items-center justify-between text-[11px] text-secondary">
              <span>Press Enter to search full marketplace</span>
              <Link
                href="/marketplace"
                onClick={() => setCmdOpen(false)}
                className="font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>Browse All Chemicals</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
