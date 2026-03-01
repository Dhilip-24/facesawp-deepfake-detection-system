
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white uppercase tracking-tighter">
                FaceSwap <span className="text-gold">Shield</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Global leaders in synthetic media detection. Protecting digital trust through advanced forensic AI and neural networks.
            </p>
            <div className="flex space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold transition-colors cursor-pointer">
                  <div className="w-3 h-3 bg-gray-600 rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">Forensic API</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Video Scanning</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Audio Analysis</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Enterprise Portal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Security Whitepapers</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Deepfake Trends</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Compliance</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-bold uppercase tracking-widest">
          <p>© 2024 FaceSwap Shield Technologies Inc. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
             <span>System Status: Operational</span>
             <span className="text-gold">v2.5.4-Stable</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
