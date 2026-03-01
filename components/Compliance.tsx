
import React from 'react';

const badges = [
  { name: 'SOC 2 TYPE II', code: 'Certified' },
  { name: 'GDPR', code: 'Compliant' },
  { name: 'ISO 27001', code: '2023 Standard' },
  { name: 'PCI DSS', code: 'Level 1' }
];

const Compliance: React.FC = () => {
  return (
    <section id="compliance" className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge) => (
            <div key={badge.name} className="flex flex-col items-center justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-500">
              <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center mb-4 text-gold">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-white font-bold text-sm tracking-widest">{badge.name}</span>
              <span className="text-gold text-[10px] font-bold uppercase mt-1">{badge.code}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Compliance;
