'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { sampleChemicals } from '@/lib/mock-data';
import ChemicalCard from '@/components/marketplace/ChemicalCard';
import FilterSidebar from '@/components/marketplace/FilterSidebar';
import { sanitizeSearchQuery } from '@/lib/compliance';

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedGrade, setSelectedGrade] = useState('');
  const [minPurity, setMinPurity] = useState(50);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(sanitizeSearchQuery(initialCategory));
    }
  }, [initialCategory]);

  const sanitizedQuery = useMemo(() => {
    return sanitizeSearchQuery(searchQuery).toLowerCase();
  }, [searchQuery]);

  const filteredChemicals = useMemo(() => {
    return sampleChemicals.filter((chem) => {
      // Search matching name, CAS number, or supplier
      const matchesSearch =
        sanitizedQuery === '' ||
        chem.name.toLowerCase().includes(sanitizedQuery) ||
        chem.casNumber.toLowerCase().includes(sanitizedQuery) ||
        chem.supplier.name.toLowerCase().includes(sanitizedQuery);

      // Category matching
      const matchesCategory =
        !selectedCategory ||
        chem.category.toLowerCase().includes(selectedCategory.toLowerCase());

      // Grade matching
      const matchesGrade =
        !selectedGrade || chem.grade === selectedGrade;

      // Purity matching
      const matchesPurity = chem.purity >= minPurity;

      return matchesSearch && matchesCategory && matchesGrade && matchesPurity;
    });
  }, [sanitizedQuery, selectedCategory, selectedGrade, minPurity]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedGrade('');
    setMinPurity(50);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Marketplace Header */}
      <div className="bg-surface border border-outline rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            Industrial Chemical Marketplace
          </h1>
          <p className="text-sm text-secondary mt-1">
            Discover verified chemical manufacturers, compare CAS specs, and request bulk quotation bids.
          </p>
        </div>

        {/* Search bar */}
        <div className="w-full md:w-96">
          <div className="relative">
            <input
              type="text"
              placeholder="Search chemical name, CAS, or supplier..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              maxLength={100}
              className="w-full pl-10 pr-8 py-2.5 text-xs bg-surface border border-outline rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
            />
            <span className="absolute left-3 top-2.5 text-slate-400 text-sm">
              🔍
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-primary font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Catalog Main Layout */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Left Filter Sidebar */}
        <FilterSidebar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedGrade={selectedGrade}
          onSelectGrade={setSelectedGrade}
          minPurity={minPurity}
          onSelectPurity={setMinPurity}
          onReset={handleReset}
        />

        {/* Right Product Grid */}
        <div className="flex-1 w-full space-y-4">
          <div className="flex items-center justify-between text-xs text-secondary px-1">
            <span>
              Showing <strong className="text-primary font-mono">{filteredChemicals.length}</strong> verified chemicals
            </span>
            <div className="flex items-center gap-2">
              <span>Active Filters:</span>
              <span className="font-mono bg-surface px-2 py-0.5 rounded border border-outline text-[11px]">
                {selectedCategory || 'All Categories'}
              </span>
            </div>
          </div>

          {filteredChemicals.length === 0 ? (
            <div className="bg-surface border border-outline rounded-lg p-12 text-center space-y-3">
              <span className="text-4xl">🧪</span>
              <h3 className="text-base font-bold text-primary">No matching chemicals found</h3>
              <p className="text-xs text-secondary max-w-sm mx-auto">
                Try adjusting your search criteria or resetting filters to browse all verified listings.
              </p>
              <button
                onClick={handleReset}
                className="mt-2 text-xs font-bold text-primary bg-accent px-4 py-2 rounded hover:bg-[#b5e227] transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredChemicals.map((chemical) => (
                <ChemicalCard key={chemical.id} chemical={chemical} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <Suspense fallback={
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-secondary text-sm">
          Loading chemical catalog...
        </div>
      }>
        <MarketplaceContent />
      </Suspense>
    </div>
  );
}
