
import React, { useState, useMemo } from 'react';
import InventoryManager from './components/InventoryManager';
import Calculator from './components/Calculator';
import QuoteSummary from './components/QuoteSummary';
import { DEFAULT_INVENTORY } from './constants';
import { Inventory, QuoteRequest, CostBreakdown } from './types';
import { Settings, Calculator as CalcIcon } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [inventory, setInventory] = useState<Inventory>(DEFAULT_INVENTORY);
  const [view, setView] = useState<'calculator' | 'settings'>('calculator');
  
  const [quote, setQuote] = useState<QuoteRequest>({
    adults: 2,
    children: 0,
    days: 3,
    selectedCarId: null,
    selectedCarTier: 'peak', // Default tier
    carPrice: 0,
    hotelItems: [], 
    selectedTickets: [],
    otherExpenses: 0,
    profitPerPerson: 1000, // Default fixed profit per person
  });

  // Calculation Logic
  const breakdown = useMemo<CostBreakdown>(() => {
    // 1. Car Cost
    const transportation = quote.carPrice;

    // 2. Hotel Cost (Sum of all hotel items)
    const accommodation = quote.hotelItems.reduce((sum, item) => sum + item.price, 0);

    // 3. Ticket Cost (Adults * Adult Price + Children * Child Price)
    const totalPax = quote.adults + quote.children;
    let tickets = 0;
    quote.selectedTickets.forEach(tid => {
      const ticket = inventory.tickets.find(t => t.id === tid);
      if (ticket) {
        tickets += (ticket.priceAdult * quote.adults) + (ticket.priceChild * quote.children);
      }
    });

    // 4. Other
    const other = quote.otherExpenses;

    // Totals
    const totalCost = transportation + accommodation + tickets + other;
    
    // Profit Calculation: Profit Per Person * Total Pax
    const totalProfit = quote.profitPerPerson * totalPax;
    
    const totalPriceWithMargin = totalCost + totalProfit;
    
    // Per Person
    const pricePerPerson = totalPax > 0 ? Math.round(totalPriceWithMargin / totalPax) : 0;

    return {
      transportation,
      accommodation,
      tickets,
      other,
      totalCost,
      totalPriceWithMargin,
      pricePerPerson
    };
  }, [inventory, quote]);

  return (
    <div className="min-h-screen bg-[#F5F5F7] font-sans text-[#1D1D1F] pb-24">
      
      {/* Apple-style Glass Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center space-x-3">
             {/* LOGO: Expecting a 'logo.png' in the root. Fallback to text if missing. */}
            <div className="h-10 w-auto flex items-center justify-center overflow-hidden">
               <img 
                 src="/logo.png" 
                 alt="青秋旅行" 
                 className="h-full w-auto object-contain"
                 onError={(e) => {
                   e.currentTarget.style.display = 'none';
                   // Show fallback text
                   const fallback = document.getElementById('logo-fallback');
                   if (fallback) fallback.classList.remove('hidden');
                 }}
               />
               <div id="logo-fallback" className="hidden flex items-center justify-center bg-black text-white px-2 py-1 rounded-md">
                 <span className="font-serif text-lg font-bold">青秋</span>
               </div>
            </div>
            <h1 className="text-lg font-semibold tracking-tight">青秋旅行报价计算器</h1>
          </div>
          <nav className="flex space-x-1 bg-gray-100/50 p-1 rounded-lg">
            <button 
              onClick={() => setView('calculator')}
              className={`px-4 py-1.5 rounded-[6px] text-sm font-medium transition-all ${view === 'calculator' ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              报价计算
            </button>
            <button 
               onClick={() => setView('settings')}
               className={`px-4 py-1.5 rounded-[6px] text-sm font-medium transition-all ${view === 'settings' ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              资源管理
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        
        {view === 'settings' ? (
          <InventoryManager inventory={inventory} onUpdate={setInventory} />
        ) : (
          <div className="space-y-10 animate-fade-in-up">
            <Calculator 
              inventory={inventory} 
              quote={quote} 
              onQuoteChange={setQuote}
              breakdown={breakdown}
            />
            
            <QuoteSummary 
              quote={quote}
              breakdown={breakdown}
              inventory={inventory}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;