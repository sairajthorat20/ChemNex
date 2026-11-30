import React from 'react';

const steps = [
  {
    step: '01',
    title: 'Discover & Check Eligibility',
    desc: 'Search 3,800+ CAS-indexed chemicals. The compliance engine evaluates your company licences instantly.',
  },
  {
    step: '02',
    title: 'Submit Request for Quote',
    desc: 'Specify desired volume, grade, delivery location, and target delivery schedule with custom terms.',
  },
  {
    step: '03',
    title: 'Compare Bids Side-by-Side',
    desc: 'Receive transparent quotations from verified chemical manufacturers comparing price, MOQ, and transit days.',
  },
  {
    step: '04',
    title: 'Issue PO & Track Shipment',
    desc: 'Generate digital Purchase Orders and monitor GPS-tracked chemical bulk dispatches with digital CoA releases.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
            How Procurement Works
          </h2>
          <p className="text-secondary text-base mt-2">
            A frictionless, compliant 4-step pipeline designed for chemical plant managers and procurement officers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="relative space-y-3">
              <span className="text-5xl font-black text-slate-200 font-mono block">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-primary">{item.title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
