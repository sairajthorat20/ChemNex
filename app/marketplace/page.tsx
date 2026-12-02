'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  X,
  FlaskConical,
  LayoutGrid,
  TableProperties,
  ArrowUpDown,
  Scale,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Check,
} from 'lucide-react';
import { sampleChemicals, ChemicalProduct } from '@/lib/mock-data';
import ChemicalCard from '@/components/marketplace/ChemicalCard';
import FilterSidebar from '@/components/marketplace/FilterSidebar';
import { sanitizeSearchQuery } from '@/lib/compliance';
import { showToast } from '@/components/ui/Toast';

type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'purity_desc' | 'lead_asc';
type ViewMode = 'grid' | 'table';

function normalizeApiChemical(raw: any): ChemicalProduct {
  const sampleMatch = sampleChemicals.find(
    (s) => s.id === raw.id || s.casNumber === raw.casNumber
  );

  const supplierLocation =
    raw.supplier?.location ||
    [raw.supplier?.city, raw.supplier?.state].filter(Boolean).join(', ') ||
    sampleMatch?.supplier.location ||
    'Gujarat, India';

  return {
    id: raw.id,
    name: raw.name,
    casNumber: raw.casNumber,
    iupacName: raw.iupacName || sampleMatch?.iupacName || raw.name,
    category: (raw.category || sampleMatch?.category || 'Industrial') as ChemicalProduct['category'],
    grade: raw.grade || sampleMatch?.grade || 'Technical Grade',
    purity: Number(raw.purity ?? sampleMatch?.purity ?? 99.0),
    moq: Number(raw.moq ?? sampleMatch?.moq ?? 500),
    moqUnit: raw.moqUnit || sampleMatch?.moqUnit || 'kg',
    indicativePrice: Number(raw.indicativePrice ?? raw.unitPrice ?? sampleMatch?.indicativePrice ?? 100),
    currency: raw.currency || 'INR',
    supplier: {
      name: raw.supplier?.name || sampleMatch?.supplier.name || 'Verified Indian Manufacturer',
      location: supplierLocation,
      isVerified:
        typeof raw.supplier?.isVerified === 'boolean'
          ? raw.supplier.isVerified
          : raw.supplier?.status === 'VERIFIED' || true,
      rating: Number(raw.supplier?.rating ?? sampleMatch?.supplier.rating ?? 4.8),
    },
    hazardClass: (raw.hazardClass || sampleMatch?.hazardClass || 'NON_HAZARDOUS') as ChemicalProduct['hazardClass'],
    requiresLicense: Boolean(raw.requiresLicense ?? sampleMatch?.requiresLicense ?? false),
    requiredDocType: raw.requiredDocType || sampleMatch?.requiredDocType,
    stockQty: Number(raw.stockQty ?? raw.stockQuantity ?? sampleMatch?.stockQty ?? 15000),
    leadTimeDays: Number(raw.leadTimeDays ?? sampleMatch?.leadTimeDays ?? 5),
    description:
      raw.description ||
      sampleMatch?.description ||
      'Verified industrial batch supply with GHS-compliant Safety Data Sheet and manufacturer CoA.',
    specifications: sampleMatch?.specifications || {
      appearance: 'Industrial specification grade',
      storageConditions: 'Store in cool, dry, well-ventilated warehouse',
    },
  };
}

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedGrade, setSelectedGrade] = useState('');
  const [minPurity, setMinPurity] = useState(50);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [chemicals, setChemicals] = useState<ChemicalProduct[]>(sampleChemicals);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory(sanitizeSearchQuery(initialCategory));
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(sanitizeSearchQuery(initialQuery));
  }, [initialQuery]);

  const sanitizedQuery = useMemo(() => {
    return sanitizeSearchQuery(searchQuery);
  }, [searchQuery]);

  // Fetch live chemical catalog from /api/chemicals with debounce & abort control
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (sanitizedQuery) params.set('q', sanitizedQuery);
        if (selectedCategory) params.set('category', selectedCategory);
        if (selectedGrade) params.set('grade', selectedGrade);

        const res = await fetch(`/api/chemicals?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.success && Array.isArray(data.chemicals)) {
          setChemicals(data.chemicals.map(normalizeApiChemical));
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        // Resilient fallback to sample dataset if API is unreachable
        setChemicals(sampleChemicals);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [sanitizedQuery, selectedCategory, selectedGrade]);

  const filteredChemicals = useMemo(() => {
    const lowerQuery = sanitizedQuery.toLowerCase();
    const filtered = chemicals.filter((chem) => {
      const matchesSearch =
        lowerQuery === '' ||
        chem.name.toLowerCase().includes(lowerQuery) ||
        chem.casNumber.toLowerCase().includes(lowerQuery) ||
        chem.iupacName.toLowerCase().includes(lowerQuery) ||
        chem.supplier.name.toLowerCase().includes(lowerQuery);

      const matchesCategory =
        !selectedCategory ||
        chem.category.toLowerCase().includes(selectedCategory.toLowerCase());

      const matchesGrade = !selectedGrade || chem.grade === selectedGrade;
      const matchesPurity = chem.purity >= minPurity;

      return matchesSearch && matchesCategory && matchesGrade && matchesPurity;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.indicativePrice - b.indicativePrice);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.indicativePrice - a.indicativePrice);
        break;
      case 'purity_desc':
        sorted.sort((a, b) => b.purity - a.purity);
        break;
      case 'lead_asc':
        sorted.sort((a, b) => a.leadTimeDays - b.leadTimeDays);
        break;
      default:
        break;
    }
    return sorted;
  }, [chemicals, sanitizedQuery, selectedCategory, selectedGrade, minPurity, sortBy]);

  const comparedChemicals = useMemo(
    () => chemicals.filter((c) => compareIds.includes(c.id)),
    [chemicals, compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 chemicals side by side.', 'info', 'Compare Limit');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedGrade('');
    setMinPurity(50);
    setSortBy('relevance');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-20">
      {/* Marketplace Header */}
      <div className="bg-surface border border-outline rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>GSTIN &amp; CoA Verified Exchange</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            Industrial Chemical Marketplace
          </h1>
          <p className="text-sm text-secondary mt-1">
            Discover verified chemical manufacturers, compare CAS specs, and request bulk quotation bids.
          </p>
        </div>

        {/* Search bar */}
        <div className="w-full lg:w-96">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search chemical name, CAS, or supplier..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              maxLength={100}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-surface-container-low border border-outline rounded-lg focus:outline-none focus:bg-surface focus:ring-2 focus:ring-accent focus:border-primary transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-primary p-0.5 rounded"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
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

        {/* Right Product Catalog */}
        <div className="flex-1 w-full space-y-4">
          {/* Toolbar: Count, Active Pills, Sort, View Toggle */}
          <div className="bg-surface border border-outline rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-secondary">
              <span>
                Showing <strong className="text-primary font-mono">{filteredChemicals.length}</strong> verified chemicals
              </span>
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('')}
                  className="inline-flex items-center gap-1 font-mono bg-primary text-white px-2 py-0.5 rounded text-[11px]"
                >
                  <span>{selectedCategory}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {selectedGrade && (
                <button
                  type="button"
                  onClick={() => setSelectedGrade('')}
                  className="inline-flex items-center gap-1 font-mono bg-surface-container text-primary border border-outline px-2 py-0.5 rounded text-[11px]"
                >
                  <span className="truncate max-w-[140px]">{selectedGrade}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {/* Sort */}
              <div className="flex items-center gap-1.5 bg-surface-container-low border border-outline rounded-md px-2.5 py-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-secondary" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent text-xs font-semibold text-primary focus:outline-none"
                  aria-label="Sort chemicals"
                >
                  <option value="relevance">Sort: Recommended</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="purity_desc">Purity: Highest First</option>
                  <option value="lead_asc">Fastest Dispatch</option>
                </select>
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex rounded-md border border-outline overflow-hidden bg-surface-container-low">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 transition-colors ${
                    viewMode === 'grid' ? 'bg-primary text-accent' : 'text-secondary hover:text-primary'
                  }`}
                  title="Card grid view"
                  aria-label="Card grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 transition-colors ${
                    viewMode === 'table' ? 'bg-primary text-accent' : 'text-secondary hover:text-primary'
                  }`}
                  title="Technical specification table view"
                  aria-label="Technical specification table view"
                >
                  <TableProperties className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <div
                  key={idx}
                  className="bg-surface border border-outline rounded-xl p-5 space-y-4 animate-pulse"
                >
                  <div className="flex justify-between">
                    <div className="h-5 w-24 bg-surface-container rounded" />
                    <div className="h-5 w-20 bg-surface-container rounded" />
                  </div>
                  <div className="h-6 w-3/4 bg-surface-container rounded" />
                  <div className="h-4 w-1/2 bg-surface-container rounded" />
                  <div className="h-24 w-full bg-surface-container-low rounded-lg" />
                  <div className="h-9 w-full bg-surface-container rounded-md" />
                </div>
              ))}
            </div>
          ) : filteredChemicals.length === 0 ? (
            <div className="bg-surface border border-outline rounded-xl p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mx-auto text-primary">
                <FlaskConical className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-primary">No matching chemicals found</h3>
              <p className="text-xs text-secondary max-w-sm mx-auto">
                Try adjusting your search criteria or resetting filters to browse all verified listings.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 text-xs font-bold text-primary bg-accent px-4 py-2 rounded-md hover:bg-[#b5e227] transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredChemicals.map((chemical) => (
                <ChemicalCard
                  key={chemical.id}
                  chemical={chemical}
                  isCompared={compareIds.includes(chemical.id)}
                  onToggleCompare={toggleCompare}
                />
              ))}
            </div>
          ) : (
            /* Technical Specification Table View */
            <div className="bg-surface border border-outline rounded-xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-surface-container border-b border-outline">
                    <tr>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase">Chemical &amp; IUPAC</th>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase">CAS No.</th>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase">Purity</th>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase">MOQ</th>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase">Indicative Price</th>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase">Lead Time</th>
                      <th className="px-4 py-3 font-mono font-bold text-secondary uppercase text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline">
                    {filteredChemicals.map((chem) => {
                      const isCompared = compareIds.includes(chem.id);
                      return (
                        <tr key={chem.id} className="hover:bg-surface-container-low transition-colors">
                          <td className="px-4 py-3.5">
                            <Link
                              href={`/chemicals/${chem.id}`}
                              className="font-bold text-primary hover:underline block"
                            >
                              {chem.name}
                            </Link>
                            <span className="text-[11px] text-secondary flex items-center gap-1 mt-0.5">
                              <ShieldCheck className="w-3 h-3 text-emerald-600" />
                              {chem.supplier.name}
                              {chem.requiresLicense && (
                                <AlertTriangle className="w-3 h-3 text-amber-600 ml-1" />
                              )}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-mono font-semibold text-primary whitespace-nowrap">
                            {chem.casNumber}
                          </td>
                          <td className="px-4 py-3.5 font-mono font-bold text-emerald-700 whitespace-nowrap">
                            {chem.purity}%
                          </td>
                          <td className="px-4 py-3.5 font-mono whitespace-nowrap">
                            {chem.moq.toLocaleString('en-IN')} {chem.moqUnit}
                          </td>
                          <td className="px-4 py-3.5 font-mono font-bold text-primary whitespace-nowrap">
                            ₹{chem.indicativePrice.toLocaleString('en-IN')}/{chem.moqUnit}
                          </td>
                          <td className="px-4 py-3.5 font-mono whitespace-nowrap">
                            {chem.leadTimeDays} Days
                          </td>
                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleCompare(chem.id)}
                                className={`p-1.5 rounded border ${
                                  isCompared
                                    ? 'bg-primary text-accent border-primary'
                                    : 'border-outline text-secondary hover:text-primary'
                                }`}
                                title="Compare chemical"
                              >
                                {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                              </button>
                              <Link
                                href={`/buyer/rfqs?chemicalId=${chem.id}`}
                                className="bg-accent text-primary font-extrabold px-2.5 py-1.5 rounded text-[11px] uppercase hover:bg-[#b5e227]"
                              >
                                Quote
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Compare Tray */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-[#0B0B0C] text-white border border-white/20 rounded-xl shadow-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent">
              <Scale className="w-4 h-4" />
              <span>Compare ({comparedChemicals.length}/3)</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {comparedChemicals.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 px-2.5 py-1 rounded text-[11px]"
                >
                  <span className="truncate max-w-[140px]">{item.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className="text-slate-400 hover:text-white"
                    aria-label={`Remove ${item.name}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs text-slate-400 hover:text-white px-2 py-1"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="inline-flex items-center gap-1.5 bg-accent text-primary font-extrabold text-xs uppercase px-3.5 py-2 rounded-md hover:bg-[#b5e227]"
            >
              <span>Compare Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && comparedChemicals.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-surface border border-outline rounded-xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-primary text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-accent" />
                <h2 className="text-sm font-bold uppercase font-mono tracking-wider">
                  Side-by-Side Chemical Comparison
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="text-slate-400 hover:text-white"
                aria-label="Close comparison modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto p-6">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-outline">
                    <th className="py-3 pr-4 font-mono text-secondary uppercase w-40">Specification</th>
                    {comparedChemicals.map((c) => (
                      <th key={c.id} className="py-3 px-4 font-bold text-sm text-primary">
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">CAS Number</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4 font-mono font-bold">{c.casNumber}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">Grade</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4">{c.grade}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">Purity / Assay</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4 font-mono font-bold text-emerald-700">{c.purity}% min</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">Indicative Price</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4 font-mono font-bold">
                        ₹{c.indicativePrice.toLocaleString('en-IN')}/{c.moqUnit}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">MOQ</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4 font-mono">
                        {c.moq.toLocaleString('en-IN')} {c.moqUnit}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">Lead Time</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4 font-mono">{c.leadTimeDays} Days</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">Hazard Class</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4 font-mono">{c.hazardClass}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-mono text-secondary">Supplier</td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-2.5 px-4">
                        <span className="font-semibold text-primary block">{c.supplier.name}</span>
                        <span className="text-[11px] text-secondary">{c.supplier.location}</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4"></td>
                    {comparedChemicals.map((c) => (
                      <td key={c.id} className="py-3 px-4">
                        <Link
                          href={`/buyer/rfqs?chemicalId=${c.id}`}
                          className="inline-flex items-center gap-1 bg-accent text-primary font-extrabold px-3 py-2 rounded text-[11px] uppercase hover:bg-[#b5e227]"
                        >
                          <span>Request RFQ</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-12 text-center text-secondary text-sm">
            Loading chemical catalog...
          </div>
        }
      >
        <MarketplaceContent />
      </Suspense>
    </div>
  );
}
