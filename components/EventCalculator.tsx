import React, { useState, useEffect } from 'react';
import { EVENT_DEFAULTS } from '../constants';
import { Calculator, DollarSign, Users, Package, Download } from 'lucide-react';
import { downloadCSV } from '../utils';

const EventCalculator: React.FC = () => {
  const [targetRevenue, setTargetRevenue] = useState<number>(EVENT_DEFAULTS.targetRevenue);
  const [fixedCost, setFixedCost] = useState<number>(EVENT_DEFAULTS.fixedCost); // OpEx
  const [staffCount, setStaffCount] = useState<number>(2);
  
  // Calculated States
  const [unitsSold, setUnitsSold] = useState(0);
  const [chickenKg, setChickenKg] = useState(0);
  const [totalCOGS, setTotalCOGS] = useState(0);
  const [grossProfit, setGrossProfit] = useState(0);
  const [totalStaffCost, setTotalStaffCost] = useState(0);
  const [netProfit, setNetProfit] = useState(0);

  useEffect(() => {
    // Logic based on PDF Page 38-40 formulas
    const calculatedUnits = Math.ceil(targetRevenue / EVENT_DEFAULTS.avgSellingPrice);
    const calculatedChicken = calculatedUnits * EVENT_DEFAULTS.chickenPerSetKg;
    const calculatedCOGS = calculatedUnits * EVENT_DEFAULTS.cogsPerSet;
    const calculatedGP = targetRevenue - calculatedCOGS;
    const calculatedStaffCost = staffCount * EVENT_DEFAULTS.staffWage;
    const calculatedNet = calculatedGP - fixedCost - calculatedStaffCost;

    setUnitsSold(calculatedUnits);
    setChickenKg(Number(calculatedChicken.toFixed(1)));
    setTotalCOGS(Math.floor(calculatedCOGS));
    setGrossProfit(Math.floor(calculatedGP));
    setTotalStaffCost(calculatedStaffCost);
    setNetProfit(Math.floor(calculatedNet));
  }, [targetRevenue, fixedCost, staffCount]);

  const handleDownload = () => {
    const data = [{
        'Scenario': 'Event Simulation',
        'Target Revenue (THB)': targetRevenue,
        'Fixed Cost (THB)': fixedCost,
        'Staff Count': staffCount,
        'Staff Cost (THB)': totalStaffCost,
        'Avg Selling Price (THB)': EVENT_DEFAULTS.avgSellingPrice,
        'Units Sold': unitsSold,
        'Chicken Required (Kg)': chickenKg,
        'Total COGS (THB)': totalCOGS,
        'Gross Profit (THB)': grossProfit,
        'Net Profit (THB)': netProfit,
        'Date': new Date().toLocaleDateString()
    }];
    downloadCSV(data, 'rocket_chicken_event_simulation');
  };

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="text-center md:text-left mb-6 md:mb-0">
                <span className="text-brand-red font-bold tracking-wider uppercase text-sm">Event Simulator</span>
                <h2 className="text-3xl font-extrabold text-gray-900 mt-2">คำนวณกำไรจากการออกงาน (Event ROI)</h2>
                <p className="mt-4 text-gray-500 max-w-2xl">
                    ลองวางแผนเป้าหมายยอดขายของคุณ ระบบจะคำนวณวัตถุดิบที่ต้องเตรียมและกำไรสุทธิโดยประมาณให้ทันที
                </p>
            </div>
             <button 
                onClick={handleDownload}
                className="flex items-center px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-slate-200 hover:text-brand-red transition"
            >
                <Download className="w-4 h-4 mr-2" />
                Export Results
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Section */}
            <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                    <Calculator className="w-5 h-5 mr-2 text-brand-red" /> 
                    ตั้งค่าเป้าหมาย
                </h3>
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            เป้าหมายยอดขาย (บาท)
                        </label>
                        <input
                            type="range"
                            min="10000"
                            max="200000"
                            step="1000"
                            value={targetRevenue}
                            onChange={(e) => setTargetRevenue(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-red"
                        />
                        <div className="mt-2 flex items-center bg-white border border-gray-300 rounded-md px-3 py-2">
                            <span className="text-gray-500 font-bold">฿</span>
                            <input 
                                type="number" 
                                value={targetRevenue} 
                                onChange={(e) => setTargetRevenue(Number(e.target.value))}
                                className="w-full ml-2 outline-none font-mono text-gray-900"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            ค่าใช้จ่ายคงที่ (ค่าที่ + ค่าไฟ)
                        </label>
                        <div className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-2">
                            <span className="text-gray-500 font-bold">฿</span>
                            <input 
                                type="number" 
                                value={fixedCost} 
                                onChange={(e) => setFixedCost(Number(e.target.value))}
                                className="w-full ml-2 outline-none font-mono text-gray-900"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            จำนวนพนักงาน (คน)
                        </label>
                        <div className="flex items-center gap-4">
                            <input
                                type="range"
                                min="1"
                                max="10"
                                step="1"
                                value={staffCount}
                                onChange={(e) => setStaffCount(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-red"
                            />
                            <div className="w-16 flex items-center justify-center bg-white border border-gray-300 rounded-md px-2 py-2">
                                <input 
                                    type="number" 
                                    value={staffCount} 
                                    onChange={(e) => setStaffCount(Number(e.target.value))}
                                    className="w-full text-center outline-none font-mono text-gray-900"
                                />
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">ค่าแรงเฉลี่ย {EVENT_DEFAULTS.staffWage} บาท/คน/งาน</p>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <h4 className="text-xs font-bold text-blue-800 uppercase mb-2">สมมติฐานการคำนวณ</h4>
                        <ul className="text-xs text-blue-600 space-y-1">
                            <li>• ราคาขายเฉลี่ย: {EVENT_DEFAULTS.avgSellingPrice} บาท/ชุด</li>
                            <li>• ต้นทุนเฉลี่ย: {EVENT_DEFAULTS.cogsPerSet} บาท/ชุด</li>
                            <li>• ไก่ดิบต่อชุด: {EVENT_DEFAULTS.chickenPerSetKg} กก.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Result Section */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Result Card: Prep */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-500">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">สิ่งที่ต้องเตรียม</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{unitsSold} <span className="text-sm font-normal text-gray-500">ชุด</span></h3>
                        </div>
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <Package className="w-6 h-6 text-orange-600" />
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-dashed border-gray-200">
                        <p className="text-sm text-gray-600 flex justify-between">
                            <span>เนื้อไก่สดที่ต้องใช้:</span>
                            <span className="font-bold">{chickenKg} กก.</span>
                        </p>
                         <p className="text-sm text-gray-600 flex justify-between mt-1">
                            <span>COGS รวม:</span>
                            <span className="font-bold">{totalCOGS.toLocaleString()} บาท</span>
                        </p>
                    </div>
                </div>

                 {/* Result Card: Profit */}
                 <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg border-l-4 border-brand-red">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-400">กำไรสุทธิ (Net Profit)</p>
                            <h3 className="text-4xl font-bold text-brand-red mt-1">฿ {netProfit.toLocaleString()}</h3>
                        </div>
                        <div className="p-2 bg-white/10 rounded-lg">
                            <DollarSign className="w-6 h-6 text-brand-red" />
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-dashed border-gray-700">
                         <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-400">กำไรขั้นต้น (GP):</span>
                            <span className="font-mono">{grossProfit.toLocaleString()} บาท</span>
                         </div>
                         <div className="flex justify-between items-center text-sm mt-1">
                            <span className="text-gray-400">หักค่าที่/ค่าไฟ:</span>
                            <span className="font-mono text-red-400">- {fixedCost.toLocaleString()} บาท</span>
                         </div>
                         <div className="flex justify-between items-center text-sm mt-1">
                            <span className="text-gray-400">หักค่าแรง ({staffCount} คน):</span>
                            <span className="font-mono text-red-400">- {totalStaffCost.toLocaleString()} บาท</span>
                         </div>
                    </div>
                </div>

                {/* Staff Recommendation */}
                <div className="sm:col-span-2 bg-green-50 p-6 rounded-2xl border border-green-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-full">
                            <Users className="w-6 h-6 text-green-700" />
                        </div>
                        <div>
                            <h4 className="font-bold text-green-900">แนะนำการจัดทีม</h4>
                            <p className="text-sm text-green-700">
                                {unitsSold > 300 
                                    ? "งานสเกลใหญ่ ควรใช้ Team A + B (4 คน) เพื่อความราบรื่น" 
                                    : unitsSold > 150 
                                        ? "งานขนาดกลาง ควรใช้ Team A (2 คน) จัดการได้" 
                                        : "งานขนาดเล็ก ทีมงาน 1-2 คน เพียงพอสำหรับการขาย"
                                }
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default EventCalculator;