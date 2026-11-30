import React from 'react';
import Link from 'next/link';

const sectors = [
  {
    title: 'Pharmaceutical Manufacturers',
    description: 'IP, BP, and USP grade excipients, solvents, and API intermediates with batch CoA.',
    skus: '680+ SKUs',
    category: 'Pharma',
    icon: '💊',
  },
  {
    title: 'Cosmetics & Personal Care',
    description: 'Surfactants, emollients, refined glycerin, and cosmetic preservatives.',
    skus: '410+ SKUs',
    category: 'Cosmetics',
    icon: '✨',
  },
  {
    title: 'Paints & Coatings',
    description: 'Rutile titanium dioxide, resins, industrial thinners, and dispersion additives.',
    skus: '540+ SKUs',
    category: 'Paints',
    icon: '🎨',
  },
  {
    title: 'Textile Processing',
    description: 'Reactive dyes, bleaching agents, caustic soda flakes, and scouring auxiliaries.',
    skus: '390+ SKUs',
    category: 'Textiles',
    icon: '🧵',
  },
  {
    title: 'Food & Nutrition (FSSAI)',
    description: 'Food-grade acidulants, citric acid, emulsifiers, and certified preservatives.',
    skus: '320+ SKUs',
    category: 'Food',
    icon: '🧪',
  },
  {
    title: 'Industrial Chemicals',
    description: 'Bulk acids, alkalis, industrial solvents, and water treatment compounds.',
    skus: '1,460+ SKUs',
    category: 'Industrial',
    icon: '🏭',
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
            className="text-sm font-bold text-primary inline-flex items-center gap-1.5 hover:text-accent hover:underline group"
          >
            <span>View all chemical categories</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector) => (
            <Link
              key={sector.category}
              href={`/marketplace?category=${sector.category}`}
              className="bg-[#F8FAFC] border border-outline hover:border-primary p-6 rounded-lg flex flex-col justify-between transition-all group hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{sector.icon}</span>
                  <span className="text-xs font-mono font-semibold text-secondary bg-white px-2 py-1 rounded border border-outline">
                    {sector.skus}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-primary transition-colors">
                  {sector.title}
                </h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">
                  {sector.description}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-primary">
                <span>Browse Products</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
