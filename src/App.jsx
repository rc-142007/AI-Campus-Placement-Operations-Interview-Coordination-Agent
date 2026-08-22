import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import { ToastProvider } from './components/common/ToastContext';
import { mockPlacementData } from './data/mockData';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const mainRef = useRef(null);

  // GSAP Animation Example: Smooth entrance & ScrollTrigger on content load
  useEffect(() => {
    if (mainRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          mainRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: mainRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      }, mainRef);

      return () => ctx.revert();
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Fixed Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Header Bar */}
      <Header
        notifications={mockPlacementData.notifications}
        onNavigateTab={(tab) => setActiveTab(tab)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main App Canvas */}
      <main
        ref={mainRef}
        className="flex-1 ml-64 mt-16 p-8 overflow-x-hidden min-h-[calc(100vh-4rem)]"
      >
        <div className="max-w-7xl mx-auto">
          <Dashboard
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchQuery={searchQuery}
          />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
