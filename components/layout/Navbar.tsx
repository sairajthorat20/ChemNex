import React from 'react';
import Link from 'next/link';

export const Navbar: React.FC = () => {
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
