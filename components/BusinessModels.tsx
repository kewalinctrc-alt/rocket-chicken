import React, { useState } from 'react';
import { BUSINESS_MODELS } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const BusinessModels: React.FC = () => {
  const [activeModel, setActiveModel] = useState(BUSINESS_MODELS[0]);

  return (
    <section className="py-16 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold uppercase tracking-wider">Business Models</h2>
          <p className="mt-4 text-gray-400">รูปแบบการลงทุนที่เหมาะสมกับงบประมาณและทำเลของคุณ</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Navigation Tabs */}
          <div className="lg:w-1/3 flex flex-col gap-4">
            {BUSINESS_MODELS.map((model) => (
              <button
                key={model.id}
                onClick={() => setActiveModel(model)}
                className={`flex items-center p-6 rounded-xl transition-all duration-300 text-left group ${
                  activeModel.id === model.id
                    ? 'bg-brand-red text-white shadow-lg scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300'
                }`}
              >
                <div className={`p-3 rounded-full mr-4 ${activeModel.id === model.id ? 'bg-white/20' : 'bg-black/20'}`}>
                  <model.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{model.title}</h3>
                  <p className={`text-sm ${activeModel.id === model.id ? 'text-white/80' : 'text-gray-500'}`}>
                    {model.priceRange}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Details Content */}
          <div className="lg:w-2/3 bg-white/5 rounded-3xl p-8 border border-white/10 relative overflow-hidden">
             {/* Background decorative Icon */}
             <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                <activeModel.icon size={300} />
             </div>

             <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-brand-red rounded-lg">
                        <activeModel.icon size={32} />
                    </div>
                    <h3 className="text-3xl font-bold">{activeModel.title}</h3>
                </div>
                
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    {activeModel.description}
                </p>

                <div className="bg-black/20 rounded-xl p-6 mb-8">
                    <h4 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">Specifications & Costs</h4>
                    <ul className="space-y-4">
                        {activeModel.specs.map((spec, index) => (
                            <li key={index} className="flex items-start">
                                <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-200">{spec}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-wrap gap-4">
                     <span className="px-4 py-2 bg-white/10 rounded-lg text-sm text-gray-300">ระยะคืนทุนเร็ว</span>
                     <span className="px-4 py-2 bg-white/10 rounded-lg text-sm text-gray-300">มาตรฐานครัวอนามัย</span>
                     <span className="px-4 py-2 bg-white/10 rounded-lg text-sm text-gray-300">พร้อมอุปกรณ์ขาย</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessModels;