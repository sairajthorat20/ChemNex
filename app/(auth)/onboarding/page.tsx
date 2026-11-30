import React from 'react';
import KycWizard from '@/components/onboarding/KycWizard';

export default function OnboardingPage() {
  return (
    <div className="bg-surface-container-low min-h-[calc(100vh-4rem)] py-10 px-4 sm:px-6 lg:px-8">
      <KycWizard />
    </div>
  );
}
