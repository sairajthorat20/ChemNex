import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import IndustryGrid from '@/components/home/IndustryGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TrustSection from '@/components/home/TrustSection';
import HowItWorks from '@/components/home/HowItWorks';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <IndustryGrid />
      <FeaturedProducts />
      <TrustSection />
      <HowItWorks />
    </div>
  );
}
