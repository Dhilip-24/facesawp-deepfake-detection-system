
import React from 'react';

const features = [
  {
    title: "Video Deepfake Detection",
    description: "Temporal analysis across frames to detect inconsistencies in motion blur, eye-blinking patterns, and mouth-sync.",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    stats: "99.2% Accuracy"
  },
  {
    title: "High-Res Image Forensics",
    description: "Detect single-pixel modifications and generative noise patterns invisible to the human eye.",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    stats: "3ms Latency"
  },
  {
    title: "Voice Clone Identification",
    description: "Analyze spectral anomalies in synthesized audio to differentiate between human vocal cords and AI-cloned audio.",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    stats: "20+ Languages"
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] uppercase mb-4">The Platform</h2>
            <h3 className="text-4xl font-bold text-white mb-6">Multi-modal detection across all assets</h3>
            <p className="text-gray-400 text-lg">
              FaceSwap Shield provides a unified API for identifying AI-generated content across diverse media formats.
            </p>
          </div>
          <div className="mt-8 md:mt-0">
             <button className="text-white border-b-2 border-gold/50 pb-2 font-bold hover:border-gold transition-all">View full documentation</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-[2rem] hover:bg-white/5 transition-all duration-500 group">
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gold transition-colors duration-500">
                <div className="group-hover:text-black transition-colors duration-500">
                  {feature.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{feature.title}</h4>
              <p className="text-gray-500 mb-8 leading-relaxed">
                {feature.description}
              </p>
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-gold font-bold text-sm tracking-widest uppercase">{feature.stats}</span>
                <svg className="w-5 h-5 text-gray-700 group-hover:text-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
