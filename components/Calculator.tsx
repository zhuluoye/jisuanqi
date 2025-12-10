
import React, { useState, useRef, useEffect } from 'react';
import { Inventory, QuoteRequest, CostBreakdown, HotelItem, Hotel, CarTier } from '../types';
import { Car as CarIcon, Hotel as HotelIcon, Ticket as TicketIcon, Plus, Trash2, Users, Info, ChevronDown, Check, CheckCircle, Minus } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface CalculatorProps {
  inventory: Inventory;
  quote: QuoteRequest;
  onQuoteChange: React.Dispatch<React.SetStateAction<QuoteRequest>>;
  breakdown: CostBreakdown;
}

const COLORS = ['#007AFF', '#34C759', '#FF9500', '#FF3B30'];

// --- Stepper Component ---
const Stepper = ({ value, onChange, min = 0, max = 999, label, className = "" }: any) => {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };
  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {label && <span className="text-[13px] font-medium text-gray-500 mb-2 ml-1">{label}</span>}
      <div className="flex items-center justify-between bg-gray-50 rounded-xl p-1 h-[46px] w-full">
        <button 
          onClick={handleDecrement}
          disabled={value <= min}
          className="w-10 h-full flex items-center justify-center bg-white rounded-[9px] shadow-sm text-gray-600 hover:text-black disabled:opacity-30 disabled:shadow-none transition-all active:scale-95 border border-gray-100/50"
        >
          <Minus size={16} strokeWidth={2.5} />
        </button>
        
        <div className="flex-1 text-center font-semibold text-gray-900 text-lg tabular-nums">
          {value}
        </div>
        
        <button 
          onClick={handleIncrement}
          disabled={value >= max}
          className="w-10 h-full flex items-center justify-center bg-white rounded-[9px] shadow-sm text-gray-600 hover:text-black disabled:opacity-30 disabled:shadow-none transition-all active:scale-95 border border-gray-100/50"
        >
          <Plus size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

// --- Custom Select Component ---
const CustomSelect = ({ 
  options, 
  value, 
  onChange, 
  placeholder, 
  icon: Icon,
  renderOption,
  onDelete 
}: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selected = options.find((o: any) => o.id === value);

  return (
    <div className="relative w-full" ref={containerRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-3 bg-gray-50 border border-transparent rounded-xl text-[15px] cursor-pointer transition-colors duration-150 hover:bg-gray-100 ${isOpen ? 'bg-white ring-2 ring-blue-500/20 z-20 relative' : ''}`}
      >
        <div className="flex items-center truncate mr-2 overflow-hidden">
          {Icon && <Icon size={18} className="text-gray-400 mr-2.5 flex-shrink-0" />}
          <span className={`truncate ${selected ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
            {selected ? selected.name : placeholder}
          </span>
        </div>
        <div className="flex items-center flex-shrink-0">
          {onDelete && value && (
            <div 
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="mr-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
            >
              <Trash2 size={15} />
            </div>
          )}
          <ChevronDown size={16} className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-2xl z-50 overflow-hidden py-1 max-h-72 overflow-y-auto no-scrollbar">
          {options.map((option: any) => (
            <div
              key={option.id}
              onClick={() => {
                onChange(option.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-3 text-sm cursor-pointer border-b border-gray-50 last:border-0 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 ${option.id === value ? 'bg-blue-50/50 text-blue-600 font-medium' : 'text-gray-700'}`}
            >
              {renderOption ? renderOption(option) : (
                <div className="flex justify-between w-full items-center">
                  <span className="truncate mr-2 font-medium">{option.name}</span>
                </div>
              )}
              {option.id === value && <Check size={16} className="flex-shrink-0 ml-2 text-blue-600" />}
            </div>
          ))}
          {options.length === 0 && (
              <div className="px-4 py-3 text-sm text-gray-400 text-center">无可用选项</div>
          )}
        </div>
      )}
    </div>
  );
};

// --- Sub-components moved outside to prevent re-render focus loss ---
const Card = ({ title, icon, children, className = "" }: any) => (
  <div className={`bg-white rounded-[24px] shadow-sm border border-gray-100/50 p-6 ${className}`}>
    <h3 className="text-[17px] font-semibold text-gray-900 mb-6 flex items-center">
      {icon && <span className="text-gray-400 mr-2.5">{icon}</span>}
      {title}
    </h3>
    {children}
  </div>
);

const Label = ({ children }: any) => (
  <label className="block text-[13px] font-medium text-gray-500 mb-1.5 ml-1">{children}</label>
);

const Calculator: React.FC<CalculatorProps> = ({ inventory, quote, onQuoteChange, breakdown }) => {

  const handleInputChange = (field: keyof QuoteRequest, value: any) => {
    onQuoteChange(prev => ({ ...prev, [field]: value }));
  };

  const toggleTicket = (ticketId: string) => {
    const current = quote.selectedTickets;
    if (current.includes(ticketId)) {
      handleInputChange('selectedTickets', current.filter(id => id !== ticketId));
    } else {
      handleInputChange('selectedTickets', [...current, ticketId]);
    }
  };

  // --- Car Logic ---
  const handleCarSelect = (carId: string) => {
    const car = inventory.cars.find(c => c.id === carId);
    onQuoteChange(prev => ({
      ...prev,
      selectedCarId: carId,
      carPrice: car ? car.prices[prev.selectedCarTier] : 0
    }));
  };

  const handleTierChange = (tier: CarTier) => {
    const car = inventory.cars.find(c => c.id === quote.selectedCarId);
    onQuoteChange(prev => ({
      ...prev,
      selectedCarTier: tier,
      carPrice: car ? car.prices[tier] : 0
    }));
  };

  // --- Hotel Logic (Custom Items) ---
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const addMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addMenuRef.current && !addMenuRef.current.contains(event.target as Node)) {
        setIsAddMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAddHotel = (hotel?: Hotel) => {
    const newItem: HotelItem = {
      id: Date.now().toString(),
      name: hotel ? hotel.name : '',
      quantity: 1,
      price: 0,
      unitPrice: 0 // Initialize unit price
    };
    handleInputChange('hotelItems', [...quote.hotelItems, newItem]);
    setIsAddMenuOpen(false);
  };

  const removeHotelItem = (itemId: string) => {
    handleInputChange('hotelItems', quote.hotelItems.filter(item => item.id !== itemId));
  };

  // Generic update helper
  const updateHotelItemField = (itemId: string, updates: Partial<HotelItem>) => {
     onQuoteChange(prev => ({
        ...prev,
        hotelItems: prev.hotelItems.map(item => item.id === itemId ? { ...item, ...updates } : item)
      }));
  };

  const handleHotelQuantityChange = (itemId: string, newQty: number) => {
     const item = quote.hotelItems.find(i => i.id === itemId);
     if (!item) return;
     
     // Recalculate total price based on unit price
     const newTotal = newQty * item.unitPrice;
     updateHotelItemField(itemId, { quantity: newQty, price: newTotal });
  };

  const handleHotelPriceChange = (itemId: string, newTotal: number) => {
     const item = quote.hotelItems.find(i => i.id === itemId);
     if (!item) return;

     // Recalculate unit price based on current quantity
     // Prevent divide by zero if quantity is somehow 0, though Stepper min is 1
     const qty = item.quantity || 1;
     const newUnit = newTotal / qty;

     updateHotelItemField(itemId, { price: newTotal, unitPrice: newUnit });
  };

  const chartData = [
    { name: '交通', value: breakdown.transportation },
    { name: '住宿', value: breakdown.accommodation },
    { name: '门票', value: breakdown.tickets },
    { name: '杂费', value: breakdown.other },
  ].filter(d => d.value > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Column: Input Form (8/12) */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Basic Info */}
        <Card title="基础信息" icon={<Users size={18} />}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Stepper 
              label="成人数" 
              value={quote.adults} 
              onChange={(v: number) => handleInputChange('adults', v)} 
              min={1} 
            />
            <Stepper 
              label="儿童数" 
              value={quote.children} 
              onChange={(v: number) => handleInputChange('children', v)} 
              min={0} 
            />
            <Stepper 
              label="行程天数" 
              value={quote.days} 
              onChange={(v: number) => handleInputChange('days', v)} 
              min={1} 
            />
          </div>
        </Card>

        {/* Car Selection */}
        <Card title="车辆安排" icon={<CarIcon size={18} />}>
          <div className="space-y-4">
            <div>
              <Label>选择车型</Label>
              <CustomSelect 
                options={inventory.cars}
                value={quote.selectedCarId}
                onChange={handleCarSelect}
                placeholder="请选择车型"
                icon={null}
              />
            </div>

            {/* Price Tier Selector */}
             <div>
                <Label>季节/价格标准</Label>
                <div className="flex bg-gray-100/80 p-1 rounded-xl">
                  {(['offPeak', 'peak', 'holiday'] as CarTier[]).map((tier) => {
                     const labels: Record<string, string> = { offPeak: '淡季', peak: '旺季', holiday: '年团' };
                     const isActive = quote.selectedCarTier === tier;
                     return (
                      <button
                        key={tier}
                        onClick={() => handleTierChange(tier)}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-lg transition-all ${
                          isActive 
                            ? 'bg-white text-black shadow-sm' 
                            : 'text-gray-500 hover:text-gray-800'
                        }`}
                      >
                        {labels[tier]}
                      </button>
                     );
                  })}
                </div>
            </div>
            
            {quote.selectedCarId && (
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-sm font-medium text-gray-600">包车总费用 (可手改)</span>
                <div className="flex items-center bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm">
                  <span className="text-gray-400 mr-1 text-sm">¥</span>
                   <input 
                    type="number" 
                    value={quote.carPrice}
                    onChange={e => handleInputChange('carPrice', parseFloat(e.target.value) || 0)}
                    className="w-20 text-right bg-transparent border-none text-base font-semibold text-gray-900 focus:ring-0 p-0 outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

         {/* Tickets Selection (Moved Above Hotel) */}
         <Card title="景点门票" icon={<TicketIcon size={18} />}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {inventory.tickets.map(ticket => {
              const selected = quote.selectedTickets.includes(ticket.id);
              return (
                <div 
                  key={ticket.id} 
                  onClick={() => toggleTicket(ticket.id)}
                  className={`cursor-pointer px-4 py-3 rounded-xl border transition-all duration-200 flex justify-between items-center group ${selected ? 'bg-black text-white border-black shadow-lg transform scale-[1.02]' : 'bg-gray-50 text-gray-600 border-transparent hover:bg-gray-100'}`}
                >
                  <div className="flex flex-col truncate mr-2 w-full">
                    <span className={`text-[14px] font-medium truncate`}>{ticket.name}</span>
                    <div className={`flex items-center text-xs mt-1 space-x-2 ${selected ? 'text-gray-300' : 'text-gray-400'}`}>
                         <span>成: ¥{ticket.priceAdult}</span>
                         <span className="opacity-50">|</span>
                         <span>童: ¥{ticket.priceChild}</span>
                    </div>
                  </div>
                  {selected && <CheckCircle size={18} className="text-white flex-shrink-0 ml-1" />}
                </div>
              )
            })}
          </div>
        </Card>

        {/* Hotel Selection (Custom) */}
        <Card 
          title="酒店住宿" 
          icon={<HotelIcon size={18} />} 
        >
          <div className="flex justify-end -mt-12 mb-4 relative" ref={addMenuRef}>
             <button 
                onClick={() => setIsAddMenuOpen(!isAddMenuOpen)} 
                className="text-[13px] font-medium text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors flex items-center"
             >
               <Plus size={14} className="mr-1"/> 添加住宿
             </button>

             {isAddMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-30 overflow-hidden py-1 animate-fade-in-up origin-top-right">
                    <div className="max-h-64 overflow-y-auto no-scrollbar">
                        {inventory.hotels.map(h => (
                            <button
                                key={h.id}
                                onClick={() => handleAddHotel(h)}
                                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                            >
                                {h.name}
                            </button>
                        ))}
                    </div>
                    <div className="border-t border-gray-100 mt-1 pt-1">
                         <button
                            onClick={() => handleAddHotel()}
                            className="w-full text-left px-4 py-2.5 text-sm text-blue-600 hover:bg-blue-50 font-medium transition-colors"
                        >
                            + 自定义输入
                        </button>
                    </div>
                </div>
            )}
          </div>
          
          <div className="space-y-4">
            {quote.hotelItems.length === 0 && (
              <div className="text-center py-12 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                <span className="text-gray-400 text-sm">点击上方按钮添加酒店/住宿项目</span>
              </div>
            )}

            {quote.hotelItems.map((item, index) => (
              <div key={item.id} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative">
                 <button 
                    onClick={() => removeHotelItem(item.id)}
                    className="absolute top-2 right-2 text-gray-300 hover:text-red-500 p-2 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>

                <div className="grid grid-cols-12 gap-4 items-end">
                  
                  {/* Name Input */}
                  <div className="col-span-12 md:col-span-5">
                     <Label>酒店名称</Label>
                     <div className="relative group">
                        <input 
                            type="text"
                            value={item.name}
                            onChange={e => updateHotelItemField(item.id, { name: e.target.value })}
                            placeholder="输入酒店名称"
                            className="w-full px-3 py-2.5 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none text-gray-900 transition-all font-medium"
                        />
                     </div>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-6 md:col-span-4">
                    <Stepper 
                         label="数量 (间/晚)"
                         value={item.quantity} 
                         onChange={(v: number) => handleHotelQuantityChange(item.id, v)} 
                         min={1} 
                    />
                  </div>

                  {/* Price */}
                  <div className="col-span-6 md:col-span-3">
                    <Label>总价</Label>
                    <div className="flex items-center bg-blue-50/50 rounded-xl px-3 border border-transparent focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 h-[46px]">
                      <span className="text-blue-500 text-sm font-bold mr-1">¥</span>
                      <input 
                        type="number" 
                        value={item.price === 0 ? '' : item.price} // Don't show 0 to start
                        placeholder="0"
                        onChange={e => handleHotelPriceChange(item.id, parseFloat(e.target.value) || 0)}
                        className="w-full bg-transparent border-none text-right text-sm font-bold text-blue-600 focus:ring-0 outline-none p-0"
                      />
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </Card>

         {/* Other Costs */}
         <Card title="其他费用" icon={<Info size={18} />}>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label>杂费总额</Label>
              <div className="relative flex items-center bg-gray-50 rounded-xl px-3 border border-transparent focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 h-[46px]">
                <span className="text-gray-400 text-sm">¥</span>
                <input 
                  type="number" 
                  value={quote.otherExpenses} 
                  onChange={(e:any) => handleInputChange('otherExpenses', parseFloat(e.target.value) || 0)} 
                  className="w-full bg-transparent border-none pl-2 text-sm focus:ring-0 outline-none" 
                />
              </div>
            </div>
             <div>
              <Label>人均利润</Label>
              <div className="relative flex items-center bg-gray-50 rounded-xl px-3 border border-transparent focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 h-[46px]">
                <span className="text-gray-400 text-sm">¥</span>
                 <input 
                  type="number" 
                  value={quote.profitPerPerson} 
                  onChange={(e:any) => handleInputChange('profitPerPerson', parseFloat(e.target.value) || 0)} 
                  className="w-full bg-transparent border-none pl-2 text-sm focus:ring-0 outline-none"
                 />
              </div>
            </div>
          </div>
        </Card>

      </div>

      {/* Right Column: Summary Widget (4/12) */}
      <div className="lg:col-span-4">
        <div className="sticky top-24 space-y-6">
          
          {/* Total Card */}
          <div className="bg-[#1D1D1F] text-white rounded-[32px] p-8 shadow-2xl relative overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
             
             <div className="relative z-10">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">总报价 (含税)</div>
                <div className="text-5xl font-semibold tracking-tight mb-8">
                  <span className="text-3xl align-top mr-1 font-normal opacity-80">¥</span>
                  {breakdown.totalPriceWithMargin.toLocaleString()}
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-t border-white/10">
                    <span className="text-gray-400 text-sm">人均费用</span>
                    <span className="text-xl font-medium">¥{breakdown.pricePerPerson.toLocaleString()}</span>
                  </div>
                   <div className="flex justify-between items-center py-3 border-t border-white/10">
                    <span className="text-gray-400 text-sm">团队人数</span>
                    <span className="text-lg text-gray-200">{quote.adults + quote.children} 人</span>
                  </div>
                </div>
             </div>
          </div>
          
          {/* Breakdown Chart */}
          <div className="bg-white rounded-[24px] shadow-sm border border-gray-100/50 p-6 flex flex-col items-center">
            <h4 className="text-sm font-semibold text-gray-900 w-full mb-4">成本构成分析</h4>
            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={6}
                    dataKey="value"
                    stroke="none"
                    animationDuration={600}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
                    formatter={(value: number) => `¥${value}`} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="w-full space-y-3 mt-2">
                <div className="flex justify-between text-sm items-center">
                  <div className="flex items-center text-gray-600"><div className="w-2 h-2 rounded-full bg-[#007AFF] mr-2"></div>交通</div>
                  <div className="font-medium">¥{breakdown.transportation}</div>
                </div>
                 <div className="flex justify-between text-sm items-center">
                   <div className="flex items-center text-gray-600"><div className="w-2 h-2 rounded-full bg-[#34C759] mr-2"></div>住宿</div>
                  <div className="font-medium">¥{breakdown.accommodation}</div>
                </div>
                 <div className="flex justify-between text-sm items-center">
                   <div className="flex items-center text-gray-600"><div className="w-2 h-2 rounded-full bg-[#FF9500] mr-2"></div>门票</div>
                  <div className="font-medium">¥{breakdown.tickets}</div>
                </div>
                 <div className="flex justify-between text-sm items-center">
                   <div className="flex items-center text-gray-600"><div className="w-2 h-2 rounded-full bg-[#FF3B30] mr-2"></div>杂费</div>
                  <div className="font-medium">¥{breakdown.other}</div>
                </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Calculator;
