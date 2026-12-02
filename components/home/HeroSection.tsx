import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="bg-primary text-on-primary border-b border-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start bg-white/10 border border-white/20 px-3 py-1 rounded">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true"></span>
            <span className="text-xs font-mono uppercase tracking-wider text-white">
              India&apos;s Verified B2B Chemical Exchange
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Your Trusted Gateway to <span className="text-accent">Industrial Chemicals.</span>
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Source bulk solvents, APIs, pigments, and specialty reagents directly from GSTIN-verified Indian manufacturers. Every batch backed by digital CoA, SDS compliance, and automated purchase eligibility checks.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-3.5 rounded-lg font-bold hover:bg-[#b5e227] transition-all shadow-md"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register?role=supplier"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Become a Supplier
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/15">
            <div>
              <p className="text-3xl font-black text-accent tabular-nums">420+</p>
              <p className="text-xs text-slate-400 font-medium mt-1">Verified Manufacturers</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white tabular-nums">3,800+</p>
              <p className="text-xs text-slate-400 font-medium mt-1">CAS-Indexed Chemicals</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white tabular-nums">100%</p>
              <p className="text-xs text-slate-400 font-medium mt-1">GSTIN &amp; CoA Audited</p>
            </div>
          </div>
        </div>

        {/* Right Industrial Card */}
        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border border-white/20 bg-slate-900 shadow-2xl">
            <div className="h-64 sm:h-80 bg-gradient-to-br from-slate-800 via-slate-900 to-primary p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80')` }}></div>
              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-accent/20 border border-accent/40 text-accent text-xs font-mono uppercase px-2.5 py-1 rounded">
                  Dahej • Ankleshwar Corridor
                </span>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs px-2 py-0.5 rounded font-mono">
                  Live Dispatch
                </span>
              </div>
              <div className="relative z-10 space-y-2 bg-primary/80 backdrop-blur-sm p-4 rounded border border-white/10">
                <p className="text-xs font-mono text-slate-400">Sample Live Order #CN-7829</p>
                <div className="flex justify-between items-center text-sm font-bold text-white">
                  <span>Glycerin USP 99.7%</span>
                  <span className="text-accent">24 MT ISO Tank</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-accent h-full w-3/4"></div>
                </div>
                <p className="text-[11px] text-slate-400 flex justify-between">
                  <span>Status: QC Cleared &amp; In-Transit</span>
                  <span className="font-mono text-white">ETA: 36 Hrs</span>
                </p>
              </div>
            </div>
            <div className="p-4 bg-primary border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Gujarat Chemical Corridor</p>
                <p className="text-xs text-slate-400">Direct plant-to-plant industrial freight</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs bg-accent text-primary px-2.5 py-1 rounded font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>ISO 9001</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
