import React from 'react';
import Link from 'next/link';
import {
  Pill,
  Sparkles,
  PaintBucket,
  Layers,
  Utensils,
  Factory,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';

interface SectorItem {
  title: string;
  description: string;
  skus: string;
  category: string;
  Icon: LucideIcon;
}

const sectors: SectorItem[] = [
  {
    title: 'Pharmaceutical Manufacturers',
    description: 'IP, BP, and USP grade excipients, solvents, and API intermediates with batch CoA.',
    skus: '680+ SKUs',
    category: 'Pharma',
    Icon: Pill,
  },
  {
    title: 'Cosmetics & Personal Care',
    description: 'Surfactants, emollients, refined glycerin, and cosmetic preservatives.',
    skus: '410+ SKUs',
    category: 'Cosmetics',
    Icon: Sparkles,
  },
  {
    title: 'Paints & Coatings',
    description: 'Rutile titanium dioxide, resins, industrial thinners, and dispersion additives.',
    skus: '540+ SKUs',
    category: 'Paints',
    Icon: PaintBucket,
  },
  {
    title: 'Textile Processing',
    description: 'Reactive dyes, bleaching agents, caustic soda flakes, and scouring auxiliaries.',
    skus: '390+ SKUs',
    category: 'Textiles',
    Icon: Layers,
  },
  {
    title: 'Food & Nutrition (FSSAI)',
    description: 'Food-grade acidulants, citric acid, emulsifiers, and certified preservatives.',
    skus: '320+ SKUs',
    category: 'Food',
    Icon: Utensils,
  },
  {
    title: 'Industrial Chemicals',
    description: 'Bulk acids, alkalis, industrial solvents, and water treatment compounds.',
    skus: '1,460+ SKUs',
    category: 'Industrial',
    Icon: Factory,
  },
];

export const IndustryGrid: React.FC = () => {
  return (
    <section id="industries" className="py-20 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Sectors We Power
            </h2>
            <p className="text-secondary text-base mt-2 max-w-2xl">
              Dedicated grade catalogs and regulatory workflows tailored specifically to your manufacturing vertical.
            </p>
          </div>
          <Link
            href="/marketplace"
            className="text-sm font-bold text-primary inline-flex items-center gap-1.5 hover:underline group"
          >
            <span>View all chemical categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map(({ Icon, ...sector }) => (
            <Link
              key={sector.category}
              href={`/marketplace?category=${sector.category}`}
              className="bg-[#F8FAFC] border border-outline hover:border-primary p-6 rounded-xl flex flex-col justify-between transition-all group hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary text-accent flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-secondary bg-white px-2.5 py-1 rounded border border-outline">
                    {sector.skus}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary transition-colors">
                  {sector.title}
                </h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">
                  {sector.description}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-primary">
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
