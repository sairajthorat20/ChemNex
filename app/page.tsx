import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

export default function HomePage() {
  return (
    <div className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <Badge variant="accent">Enterprise Procurement Platform</Badge>
        <h1 className="text-5xl font-black tracking-tight text-primary">
          Connecting Chemistry. <span className="text-[#0B0B0C] border-b-4 border-accent">Powering Industry.</span>
        </h1>
        <p className="text-secondary text-lg">
          ChemNex provides verified chemical manufacturers and industrial procurement teams with compliant chemical sourcing, CAS cataloging, and automated quotation pipelines.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link href="/marketplace">
            <Button variant="primary" size="lg">Explore Marketplace</Button>
          </Link>
          <Link href="/register?role=supplier">
            <Button variant="outline" size="lg">Become a Supplier</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
