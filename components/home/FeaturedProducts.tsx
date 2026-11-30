import React from 'react';
import Link from 'next/link';
import { sampleChemicals } from '@/lib/mock-data';

export const FeaturedProducts: React.FC = () => {
  return (
    <section className="py-20 bg-surface-container-low border-b border-outline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-secondary">
              Verified Industrial Batch Supply
            </span>
            <h2 className="text-3xl font-extrabold text-primary tracking-tight mt-1">
              Featured Chemical Products
            </h2>
          </div>
          <Link
            href="/marketplace"
            className="text-sm font-bold text-primary hover:text-accent inline-flex items-center gap-1"
          >
            Explore all 3,800+ chemicals →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleChemicals.slice(0, 3).map((chem) => (
            <div
              key={chem.id}
              className="bg-surface border border-outline rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-mono bg-surface-container px-2 py-0.5 rounded text-secondary font-semibold">
                    CAS: {chem.casNumber}
                  </span>
                  <span className="bg-success-container text-on-success-container text-[11px] font-bold px-2 py-0.5 rounded-full uppercase">
                    {chem.grade}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary hover:text-accent transition-colors">
                  <Link href={`/chemicals/${chem.id}`}>{chem.name}</Link>
                </h3>
                <p className="text-xs text-secondary mt-1">
                  Supplier: <span className="font-semibold text-primary">{chem.supplier.name}</span> ({chem.supplier.location})
                </p>
                <div className="mt-4 pt-4 border-t border-outline/50 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-secondary block">Min Order (MOQ)</span>
                    <span className="font-bold text-primary">{chem.moq.toLocaleString()} {chem.moqUnit}</span>
                  </div>
                  <div>
                    <span className="text-secondary block">Indicative Price</span>
                    <span className="font-bold text-primary">₹{chem.indicativePrice}/{chem.moqUnit}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <Link
                  href={`/chemicals/${chem.id}`}
                  className="flex-1 text-center bg-accent text-primary text-xs uppercase font-bold py-2.5 rounded hover:bg-[#b5e227] transition-colors"
                >
                  Request Quote
                </Link>
                <Link
                  href={`/chemicals/${chem.id}`}
                  className="px-3 py-2.5 border border-outline text-secondary text-xs rounded hover:border-primary transition-colors flex items-center justify-center font-semibold"
                >
                  Specs
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
