
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Background glow effects */}
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-bronze/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest mb-8 animate-pulse-slow">
            <span className="w-2 h-2 rounded-full bg-gold mr-2" />
            V2.5 Enterprise Edition Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl mx-auto">
            Real-time AI deepfake detection protecting platforms from <span className="text-gold-gradient italic font-serif">face swap abuse</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Protect your ecosystem with sub-10ms analysis. The world's most advanced facial forensics engine for regulated industries, gaming, and digital banking.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#demo" className="w-full sm:w-auto gold-gradient text-black px-10 py-4 rounded-xl font-bold text-lg shadow-2xl shadow-gold/30 hover:shadow-gold/50 transition-all flex items-center justify-center group">
              Start Live Demo
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <button className="w-full sm:w-auto glass-panel text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/5 transition-all">
              Upload Analysis
            </button>
          </div>
          
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {['SECURED', 'ENCRYPTED', 'COMPLIANT', 'VERIFIED'].map((text) => (
              <div key={text} className="text-sm font-bold tracking-[0.3em] flex items-center justify-center">
                <div className="h-[1px] w-4 bg-gold mr-3"></div>
                {text}
                <div className="h-[1px] w-4 bg-gold ml-3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative scanning line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent shadow-[0_0_20px_rgba(212,175,55,0.5)] animate-[scan_4s_linear_infinite]" />
    </section>
  );
};

export default Hero;
