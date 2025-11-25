import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-red text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 flex flex-col items-center text-center">
        <div className="bg-white p-4 rounded-full mb-6 shadow-xl animate-bounce">
            <img 
              src="./logo.png" 
              alt="Rocket Chicken Logo" 
              className="w-24 h-24 object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/6679/6679109.png"; // Fallback if local image missing
                e.currentTarget.onerror = null;
              }}
            />
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight uppercase mb-4">
          Rocket Chicken
        </h1>
        <p className="text-xl md:text-2xl font-light text-white/90 tracking-wide max-w-2xl">
          CRISPY, JUICY, SATISFYING.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#menu" className="px-8 py-3 bg-white text-brand-red font-bold rounded-full hover:bg-gray-100 transition shadow-lg">
            ดูเมนูและต้นทุน
          </a>
          <a href="#calculator" className="px-8 py-3 bg-brand-dark text-white font-bold rounded-full hover:bg-gray-800 transition shadow-lg border border-gray-700">
            คำนวณกำไรออกบูธ
          </a>
        </div>
      </div>
      
      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-slate-50">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;