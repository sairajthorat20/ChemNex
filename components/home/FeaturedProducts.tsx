import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { sampleChemicals } from '@/lib/mock-data';
import ChemicalCard from '@/components/marketplace/ChemicalCard';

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
            className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1.5"
          >
            <span>Explore all 3,800+ chemicals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleChemicals.slice(0, 3).map((chem) => (
            <ChemicalCard key={chem.id} chemical={chem} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
