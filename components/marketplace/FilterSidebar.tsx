'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedGrade: string;
  onSelectGrade: (grade: string) => void;
  minPurity: number;
  onSelectPurity: (purity: number) => void;
  onReset: () => void;
}

const categories = [
  'All Categories',
  'Pharma',
  'Cosmetics',
  'Paints',
  'Food',
  'Textiles',
  'Industrial',
];

const grades = [
  'All Grades',
  'USP / Pharma Grade',
  'Food Grade (FSSAI / BP)',
  'Cosmetic Grade (95% Active)',
  'Pigment Grade (R-902+)',
  'Technical / Commercial',
];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedGrade,
  onSelectGrade,
  minPurity,
  onSelectPurity,
  onReset,
}) => {
  return (
    <aside className="w-full md:w-64 bg-surface border border-outline rounded-lg p-5 space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-outline">
        <h3 className="font-bold text-sm uppercase tracking-wider text-primary font-mono">
          Catalog Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs text-secondary hover:text-primary hover:underline font-semibold transition-colors"
        >
          Reset All
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-secondary block mb-2.5">
          Industry Sector
        </label>
        <div className="space-y-1.5 text-sm">
          {categories.map((cat) => {
            const isSelected =
              cat === 'All Categories' ? selectedCategory === '' : selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat === 'All Categories' ? '' : cat)}
                className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
                  isSelected
                    ? 'bg-primary text-white font-bold'
                    : 'text-secondary hover:bg-surface-container hover:text-primary font-medium'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <span className="text-accent text-[10px]">●</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grade Filter */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-secondary block mb-2.5">
          Chemical Grade
        </label>
        <div className="space-y-1.5 text-sm">
          {grades.map((grd) => {
            const isSelected =
              grd === 'All Grades' ? selectedGrade === '' : selectedGrade === grd;
            return (
              <button
                key={grd}
                onClick={() => onSelectGrade(grd === 'All Grades' ? '' : grd)}
                className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between truncate ${
                  isSelected
                    ? 'bg-primary text-white font-bold'
                    : 'text-secondary hover:bg-surface-container hover:text-primary font-medium'
                }`}
              >
                <span className="truncate">{grd}</span>
                {isSelected && <span className="text-accent text-[10px] shrink-0 ml-1">●</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Purity Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold uppercase tracking-wider text-secondary">
            Min Purity / Assay
          </label>
          <span className="text-xs font-mono font-bold text-primary">{minPurity}%</span>
        </div>
        <input
          type="range"
          min="50"
          max="99"
          value={minPurity}
          onChange={(e) => onSelectPurity(Number(e.target.value))}
          className="w-full accent-accent cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
          <span>50%</span>
          <span>99%+</span>
        </div>
      </div>

      {/* Regulatory Badge */}
      <div className="pt-4 border-t border-outline text-xs text-secondary space-y-1.5">
        <div className="flex items-center gap-1.5 text-primary font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Verified Sourcing</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-500">
          All suppliers are vetted for GSTIN status and regulatory clearance before listing chemicals.
        </p>
      </div>
    </aside>
  );
};

export default FilterSidebar;
