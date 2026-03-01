
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white font-sans uppercase">
              FaceSwap <span className="text-gold">Shield</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-gold transition-colors">Enterprise</a>
            <a href="#demo" className="hover:text-gold transition-colors">Live Demo</a>
            <a href="#architecture" className="hover:text-gold transition-colors">Architecture</a>
            <a href="#compliance" className="hover:text-gold transition-colors">Trust</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden sm:block text-gray-300 hover:text-white transition-colors px-4 py-2">Sign In</button>
            <button className="gold-gradient text-black px-6 py-2.5 rounded-full font-bold shadow-lg shadow-gold/20 hover:scale-105 transition-transform">
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
