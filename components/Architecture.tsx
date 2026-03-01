
import React from 'react';

const steps = [
  { id: '01', name: 'Upload', desc: 'Encrypted ingestion of image, video, or audio streams.' },
  { id: '02', name: 'Scanning', desc: 'Multi-layer neural processing and facial landmark mapping.' },
  { id: '03', name: 'Analysis', desc: 'Sub-pixel forensic inspection for generative artifacts.' },
  { id: '04', name: 'Verdict', desc: 'Instant binary classification with detailed confidence metadata.' }
];

const Architecture: React.FC = () => {
  return (
    <section id="architecture" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white mb-4 uppercase tracking-tighter">Technical Architecture</h2>
          <p className="text-gray-500">Proprietary pipeline built for zero-latency mission-critical infrastructure.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent transform -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={step.id} className="relative group">
                <div className="glass-panel p-8 rounded-2xl relative z-10 hover:border-gold transition-all duration-500 group-hover:-translate-y-2">
                  <span className="absolute top-4 right-4 text-4xl font-black text-white/5 group-hover:text-gold/10 transition-colors">{step.id}</span>
                  <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-6 bg-charcoal">
                    <div className="w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_#D4AF37]"></div>
                  </div>
                  <h4 className="text-white font-bold text-xl mb-3">{step.name}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <svg className="w-8 h-8 text-gold/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 p-12 glass-panel rounded-[3rem] border-white/5 bg-gradient-to-tr from-[#050505] to-[#121212]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div>
               <h3 className="text-2xl font-bold text-white mb-6">Deepfake Defense Strategy</h3>
               <ul className="space-y-4">
                 {[
                   "Always use multi-factor visual verification.",
                   "Monitor spectral audio frequencies for cloning.",
                   "Implement random movement challenges for users.",
                   "Regularly update AI models against new jailbreaks."
                 ].map((tip, i) => (
                   <li key={i} className="flex items-start">
                     <svg className="w-5 h-5 text-gold mr-3 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                     </svg>
                     <span className="text-gray-400 text-sm">{tip}</span>
                   </li>
                 ))}
               </ul>
             </div>
             <div className="relative">
                <div className="aspect-video rounded-2xl bg-black border border-white/10 flex items-center justify-center overflow-hidden">
                   <img src="https://picsum.photos/seed/cyber/800/450" alt="Cybersecurity" className="w-full h-full object-cover opacity-40" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-gold font-bold text-xs uppercase tracking-widest mb-1">Defense Matrix</p>
                      <p className="text-white text-sm font-medium">Visualizing neural network pathing in real-time.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
