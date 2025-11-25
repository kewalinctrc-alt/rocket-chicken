import React from 'react';
import Hero from './components/Hero';
import MenuBreakdown from './components/MenuBreakdown';
import BusinessModels from './components/BusinessModels';
import EventCalculator from './components/EventCalculator';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-red selection:text-white">
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="./logo.png" 
              alt="Logo" 
              className="h-10 w-auto mr-2" 
              onError={(e) => {
                e.currentTarget.style.display = 'none'; // Hide if missing to fallback to text only
              }}
            />
            <span className="text-brand-red font-black text-xl tracking-tighter">ROCKET CHICKEN</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-bold text-gray-600">
            <a href="#menu" className="hover:text-brand-red transition">MENU & COGS</a>
            <a href="#models" className="hover:text-brand-red transition">BUSINESS MODELS</a>
            <a href="#calculator" className="hover:text-brand-red transition">CALCULATOR</a>
          </div>
        </div>
      </nav>
      
      <main className="pt-16">
        <Hero />
        <MenuBreakdown />
        <div id="models">
            <BusinessModels />
        </div>
        <EventCalculator />
      </main>

      <Footer />
    </div>
  );
}

export default App;