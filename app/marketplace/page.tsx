'use client';

import React, { useState, useMemo } from 'react';
import { sampleChemicals } from '@/lib/mock-data';
import ChemicalCard from '@/components/marketplace/ChemicalCard';
import FilterSidebar from '@/components/marketplace/FilterSidebar';

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [minPurity, setMinPurity] = useState(50);

  const filteredChemicals = useMemo(() => {
    return sampleChemicals.filter((chem) => {
      // Search matching name, CAS number, or supplier
      const matchesSearch =
        searchQuery === '' ||
        chem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chem.casNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chem.supplier.name.toLowerCase().includes(searchQuery.toLowerCase());

      // Category matching
      const matchesCategory =
        selectedCategory === '' || chem.category === selectedCategory;

      // Grade matching
      const matchesGrade =
        selectedGrade === '' || chem.grade === selectedGrade;

      // Purity matching
      const matchesPurity = chem.purity >= minPurity;

      return matchesSearch && matchesCategory && matchesGrade && matchesPurity;
    });
  }, [searchQuery, selectedCategory, selectedGrade, minPurity]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedGrade('');
    setMinPurity(50);
  };

  return (
    <div className="bg-surface-container-low min-h-screen py-8">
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
                placeholder="Search by chemical name, CAS number, or supplier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-surface border border-outline rounded focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
              />
              <span className="absolute left-3 top-2.5 text-slate-400 text-sm">
                🔍
              </span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2 text-xs text-slate-400 hover:text-primary"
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
    </div>
  );
}
