import React from 'react';
import Badge from '@/components/ui/Badge';
import { ChemicalProduct } from '@/lib/mock-data';

interface PurchaseEligibilityBoxProps {
  chemical: ChemicalProduct;
}

export const PurchaseEligibilityBox: React.FC<PurchaseEligibilityBoxProps> = ({ chemical }) => {
  const isRestricted = chemical.requiresLicense;

  return (
    <section className="bg-surface border border-outline rounded-lg p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-sm text-primary uppercase font-mono tracking-wider">
          Purchase Eligibility
        </h2>
        {isRestricted ? (
          <Badge variant="restricted">Restricted / License Req.</Badge>
        ) : (
          <Badge variant="verified">Standard Eligible</Badge>
        )}
      </div>

      <p className="text-xs text-secondary leading-relaxed">
        {isRestricted
          ? `Regulated chemical under Indian statutory rules. Requires active ${chemical.requiredDocType || 'precursor / explosive / poisons permit'} registered and verified in your buyer company profile.`
          : `Standard industrial procurement. Requires active GSTIN and Company Registration verification on ChemNex. No hazardous license needed.`}
      </p>

      <div className="pt-2 border-t border-outline/50 space-y-1.5 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="text-secondary">Hazard Classification:</span>
          <span className="font-mono font-bold text-primary">{chemical.hazardClass}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-secondary">GSTIN Verification:</span>
          <span className="text-emerald-700 font-bold">Mandatory</span>
        </div>
        {chemical.requiresLicense && (
          <div className="flex items-center justify-between">
            <span className="text-secondary">Special Permit:</span>
            <span className="text-rose-700 font-bold font-mono">
              {chemical.requiredDocType || 'SPECIAL_PERMIT'}
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export default PurchaseEligibilityBox;
