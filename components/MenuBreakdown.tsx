
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download, Info, Scale } from 'lucide-react';
import { downloadCSV } from '../utils';

const MenuBreakdown: React.FC = () => {
  const [portion, setPortion] = useState<200 | 100>(200);

  // Calculate items based on selected portion
  // Note: We divide both COGS and Price by 2 for the 100g portion to represent a "Half Set"
  const displayedItems = MENU_ITEMS.map(item => ({
    ...item,
    cogs: portion === 200 ? item.cogs : item.cogs / 2,
    price: portion === 200 ? item.price : item.price / 2,
    name: portion === 200 ? item.name : `${item.name} (Small)`,
    description: portion === 200 ? item.description : item.description + " (ปริมาณ 100g)"
  }));

  const handleDownload = () => {
    const data = displayedItems.map(item => {
      const profit = item.price - item.cogs;
      const margin = (profit / item.price) * 100;
      return {
        'Menu Name': item.name,
        'Portion Size': portion + 'g',
        'Thai Name': item.thaiName,
        'Description': item.description,
        'Cost (COGS)': item.cogs.toFixed(2),
        'Selling Price': item.price.toFixed(2),
        'Gross Profit (THB)': profit.toFixed(2),
        'Margin (%)': margin.toFixed(2) + '%'
      };
    });
    downloadCSV(data, `rocket_chicken_menu_analysis_${portion}g`);
  };

  return (
    <section id="menu" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-gray-900 uppercase">Menu & Cost Analysis</h2>
            <p className="mt-2 text-lg text-gray-500">วิเคราะห์ต้นทุน (COGS) และกำไรต่อจานสำหรับเมนูทั้ง 4 รูปแบบ</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
             {/* Portion Toggle */}
            <div className="bg-white p-1 rounded-lg border border-gray-300 flex items-center shadow-sm">
                <button
                    onClick={() => setPortion(200)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center ${
                        portion === 200 
                        ? 'bg-brand-dark text-white shadow-sm' 
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                >
                    <Scale className="w-4 h-4 mr-2" />
                    200g (Regular)
                </button>
                <button
                    onClick={() => setPortion(100)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center ${
                        portion === 100 
                        ? 'bg-brand-red text-white shadow-sm' 
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                >
                    <Scale className="w-4 h-4 mr-2" />
                    100g (Small)
                </button>
            </div>

            <button 
                onClick={handleDownload}
                className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand-red transition h-[42px]"
            >
                <Download className="w-4 h-4 mr-2" />
                Download CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {displayedItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col relative z-0">
              <div className={`h-32 ${item.color} flex items-center justify-center rounded-t-2xl transition-colors duration-500`}>
                <item.icon className="w-16 h-16 opacity-80" />
                {portion === 100 && (
                    <span className="absolute top-4 right-4 bg-white/90 text-xs font-bold px-2 py-1 rounded-full text-gray-800 shadow-sm">
                        Small Set
                    </span>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                <h4 className="text-sm font-semibold text-gray-500 mb-3">{item.thaiName}</h4>
                <p className="text-gray-600 text-sm mb-4 flex-1">{item.description}</p>
                
                <div className="border-t pt-4 mt-auto">
                  <div className="flex justify-between items-center mb-2 relative">
                    <div className="flex items-center group cursor-help relative">
                        <span className="text-sm text-gray-500 mr-1">ต้นทุน (COGS)</span>
                        <Info className="w-3 h-3 text-gray-400" />
                        
                        {/* Tooltip for COGS */}
                        <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-50">
                            <p className="font-bold mb-1 text-brand-orange">Cost of Goods Sold ({portion}g):</p>
                            <ul className="list-disc pl-4 space-y-1 text-gray-300 leading-relaxed">
                                <li>วัตถุดิบหลัก (เนื้อไก่ {portion}g)</li>
                                <li>ส่วนผสม (แป้ง, น้ำมัน)</li>
                                <li>เครื่องปรุงรส (ซอส, ผงเขย่า)</li>
                                <li>บรรจุภัณฑ์ (Packaging)</li>
                                <li>ค่าดำเนินงานแฝง 15%</li>
                            </ul>
                            <div className="absolute top-full left-4 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                        </div>
                    </div>
                    <span className="font-mono font-bold text-brand-red">{item.cogs.toFixed(2)} ฿</span>
                  </div>
                  
                  <div className="flex justify-between items-center relative">
                    <div className="flex items-center group cursor-help relative">
                        <span className="text-sm text-gray-500 mr-1">ราคาขาย</span>
                        <Info className="w-3 h-3 text-gray-400" />

                        {/* Tooltip for Price */}
                        <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block w-56 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-50">
                            <p className="font-bold mb-1 text-brand-orange">Recommended Price:</p>
                            <p className="text-gray-300 leading-relaxed">
                                ราคาสำหรับปริมาณ {portion}g เพื่อรักษากำไรขั้นต้น (GP) และกำไรสุทธิ (Net Profit) ให้อยู่ในเกณฑ์เป้าหมาย
                            </p>
                            <div className="absolute top-full left-4 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                        </div>
                    </div>
                    <span className="font-mono font-bold text-gray-900">{item.price.toFixed(0)} ฿</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Profit Chart Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/3">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Profit Margin Analysis ({portion}g)</h3>
              <p className="text-gray-600 mb-6">
                จากการคำนวณต้นทุนวัตถุดิบสำหรับปริมาณ {portion}g ทำให้เห็นโครงสร้างราคาและกำไรที่คาดการณ์ได้
                โดยยังคงรักษาอัตราส่วนกำไรขั้นต้น (GP) ไว้ที่ระดับ 60-70%
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                  กำไรสุทธิเฉลี่ย: ~63%
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-brand-red rounded-full mr-2"></span>
                  ต้นทุนวัตถุดิบเฉลี่ย: ~30%
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-3 h-3 bg-gray-400 rounded-full mr-2"></span>
                  Packaging: ~7%
                </li>
              </ul>
            </div>
            <div className="w-full lg:w-2/3 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={displayedItems}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={150} tick={{fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    formatter={(value: number) => [`${value} THB`, '']}
                  />
                  <Bar dataKey="price" name="ราคาขาย" stackId="a" fill="#1A1A1A" radius={[0, 4, 4, 0]} barSize={20} />
                  <Bar dataKey="cogs" name="ต้นทุน" stackId="a" fill="#FF2E00" radius={[4, 0, 0, 4]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-center text-xs text-gray-400 mt-2">* กราฟเปรียบเทียบสัดส่วนราคาขาย (สีดำ) เทียบกับต้นทุน (สีแดง)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuBreakdown;
