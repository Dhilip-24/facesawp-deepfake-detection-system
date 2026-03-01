
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import LiveDemo from './components/LiveDemo';
import DashboardPreview from './components/DashboardPreview';
import Architecture from './components/Architecture';
import Compliance from './components/Compliance';
import Footer from './components/Footer';
import { ReviewItem } from './types';

function App() {
  const [reviewQueue, setReviewQueue] = useState<ReviewItem[]>([]);

  const addToQueue = (item: ReviewItem) => {
    setReviewQueue(prev => [item, ...prev]);
  };

  const updateQueueStatus = (id: string, status: 'approved' | 'rejected') => {
    setReviewQueue(prev => prev.map(item => item.id === id ? { ...item, status } : item));
  };

  useEffect(() => {
    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          document.querySelector(href)?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen relative selection:bg-gold selection:text-black">
      {/* Background elements */}
      <div className="fixed inset-0 noise-bg pointer-events-none"></div>
      
      <Navbar />
      
      <main>
        <Hero />
        
        <div id="stats">
          <Stats />
        </div>
        
        <div id="features">
          <Features />
        </div>

        <LiveDemo onDeepfakeDetected={addToQueue} />
        
        <div id="dashboard">
          <DashboardPreview queue={reviewQueue} onUpdateStatus={updateQueueStatus} />
        </div>
        
        <Architecture />
        
        <Compliance />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
