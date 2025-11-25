import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
                <img 
                  src="./logo.png" 
                  alt="Rocket Chicken" 
                  className="h-8 w-auto mr-3 bg-white rounded-full border-2 border-white"
                  onError={(e) => {
                     e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/6679/6679109.png";
                  }}
                />
                <span className="text-xl font-bold tracking-tight">ROCKET CHICKEN</span>
            </div>
            <div className="text-gray-500 text-sm text-center md:text-right">
                <p>&copy; {new Date().getFullYear()} Rocket Chicken Franchise.</p>
                <p className="mt-1">Internal Business Planning Tool.</p>
            </div>
        </div>
    </footer>
  );
};

export default Footer;