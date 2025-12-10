
import React, { useState, useRef } from 'react';
import { Inventory, CarType, Hotel, Ticket, CarPrices } from '../types';
import { Trash2, Plus, Hotel as HotelIcon, Car as CarIcon, Ticket as TicketIcon, Download, Upload } from 'lucide-react';

interface InventoryManagerProps {
  inventory: Inventory;
  onUpdate: (newInventory: Inventory) => void;
}

// --- Sub-components moved outside ---
const TabButton = ({ id, icon, label, isActive, onClick }: any) => (
  <button 
    onClick={() => onClick(id)} 
    className={`flex-1 py-2 text-[13px] font-medium rounded-[7px] transition-all flex items-center justify-center space-x-2 ${isActive ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-gray-800'}`}
  >
    {icon} <span>{label}</span>
  </button>
);

const ListItem = ({ children, onDelete }: any) => (
  <div className="flex items-center space-x-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
    {children}
    <button onClick={onDelete} className="text-gray-300 hover:text-red-500 p-2 rounded transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0">
      <Trash2 size={18} />
    </button>
  </div>
);

const Input = (props: any) => (
  <input 
    {...props} 
    className={`px-3 py-2 bg-gray-50 border border-transparent rounded-lg text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all outline-none ${props.className}`}
  />
);

const InventoryManager: React.FC<InventoryManagerProps> = ({ inventory, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'cars' | 'hotels' | 'tickets'>('cars');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Import / Export Logic ---
  const handleExport = () => {
    const dataStr = JSON.stringify(inventory, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    const date = new Date().toISOString().split('T')[0];
    link.download = `qingqiu_inventory_${date}.json`;
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsedData = JSON.parse(content);

        // Simple validation check
        if (Array.isArray(parsedData.cars) && Array.isArray(parsedData.hotels) && Array.isArray(parsedData.tickets)) {
          // Additional safety check: ensure cars have prices object
          const isValid = parsedData.cars.every((c: any) => c.prices && typeof c.prices.peak === 'number');
          
          if(isValid || parsedData.cars.length === 0) {
             onUpdate(parsedData);
             alert('数据导入成功！');
          } else {
             alert('数据格式可能已过时，请检查文件内容。');
          }
        } else {
          alert('无效的文件格式：缺少必要的数据字段。');
        }
      } catch (error) {
        console.error('Import error:', error);
        alert('无法解析文件，请确保是有效的 JSON 文件。');
      }
    };
    reader.readAsText(file);
    
    // Reset input so the same file can be selected again if needed
    event.target.value = '';
  };


  // --- Handlers for Cars ---
  const addCar = () => {
    const newCar: CarType = { 
        id: Date.now().toString(), 
        name: '新车型', 
        prices: { offPeak: 0, peak: 0, holiday: 0 } 
    };
    onUpdate({ ...inventory, cars: [...inventory.cars, newCar] });
  };
  const updateCar = (id: string, field: keyof CarType, value: any) => {
    const newCars = inventory.cars.map(c => c.id === id ? { ...c, [field]: value } : c);
    onUpdate({ ...inventory, cars: newCars });
  };
  const updateCarPrice = (id: string, tier: keyof CarPrices, value: number) => {
    const newCars = inventory.cars.map(c => {
        if (c.id === id) {
            return { ...c, prices: { ...c.prices, [tier]: value } };
        }
        return c;
    });
    onUpdate({ ...inventory, cars: newCars });
  }

  const deleteCar = (id: string) => {
    onUpdate({ ...inventory, cars: inventory.cars.filter(c => c.id !== id) });
  };

  // --- Handlers for Tickets ---
  const addTicket = () => {
    const newTicket: Ticket = { id: Date.now().toString(), name: '新景点', priceAdult: 0, priceChild: 0 };
    onUpdate({ ...inventory, tickets: [...inventory.tickets, newTicket] });
  };
  const updateTicket = (id: string, field: keyof Ticket, value: any) => {
    const newTickets = inventory.tickets.map(t => t.id === id ? { ...t, [field]: value } : t);
    onUpdate({ ...inventory, tickets: newTickets });
  };
  const deleteTicket = (id: string) => {
    onUpdate({ ...inventory, tickets: inventory.tickets.filter(t => t.id !== id) });
  };

  // --- Handlers for Hotels ---
  const addHotel = () => {
    const newHotel: Hotel = { id: Date.now().toString(), name: '新酒店', baseRate: 0 };
    onUpdate({ ...inventory, hotels: [...inventory.hotels, newHotel] });
  };
  const updateHotel = (id: string, field: keyof Hotel, value: any) => {
    const newHotels = inventory.hotels.map(h => h.id === id ? { ...h, [field]: value } : h);
    onUpdate({ ...inventory, hotels: newHotels });
  };
  const deleteHotel = (id: string) => {
    onUpdate({ ...inventory, hotels: inventory.hotels.filter(h => h.id !== id) });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">资源配置</h2>
        <div className="flex space-x-2">
            <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".json"
                className="hidden"
            />
            <button 
                onClick={handleImportClick}
                className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-black transition-colors shadow-sm"
            >
                <Upload size={14} />
                <span>导入</span>
            </button>
            <button 
                onClick={handleExport}
                className="flex items-center space-x-1 px-3 py-1.5 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors shadow-sm"
            >
                <Download size={14} />
                <span>导出</span>
            </button>
        </div>
      </div>
      
      {/* iOS Segmented Control Style Tabs */}
      <div className="flex p-1 bg-gray-200/60 rounded-[9px] mb-8 w-full max-w-md">
        <TabButton id="cars" icon={<CarIcon size={14}/>} label="车辆" isActive={activeTab === 'cars'} onClick={setActiveTab} />
        <TabButton id="hotels" icon={<HotelIcon size={14}/>} label="酒店" isActive={activeTab === 'hotels'} onClick={setActiveTab} />
        <TabButton id="tickets" icon={<TicketIcon size={14}/>} label="门票" isActive={activeTab === 'tickets'} onClick={setActiveTab} />
      </div>

      <div className="space-y-4">
        {/* CARS TAB */}
        {activeTab === 'cars' && (
          <div className="space-y-3">
             <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-500">管理包车服务的固定参考价格。</p>
                <button onClick={addCar} className="text-sm font-medium text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors flex items-center">
                    <Plus size={16} className="mr-1"/> 添加车型
                </button>
             </div>
            {inventory.cars.map(car => (
              <ListItem key={car.id} onDelete={() => deleteCar(car.id)}>
                <div className="flex-1 space-y-2">
                    <Input 
                        type="text" 
                        value={car.name} 
                        onChange={(e: any) => updateCar(car.id, 'name', e.target.value)}
                        className="w-full font-medium"
                        placeholder="车型名称"
                    />
                    <div className="grid grid-cols-3 gap-2">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 mb-0.5 ml-1">淡季</span>
                            <div className="relative">
                                <span className="absolute left-2 top-2 text-xs text-gray-400">¥</span>
                                <Input 
                                    type="number" 
                                    value={car.prices.offPeak} 
                                    onChange={(e: any) => updateCarPrice(car.id, 'offPeak', parseFloat(e.target.value) || 0)}
                                    className="w-full pl-5"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 mb-0.5 ml-1">旺季</span>
                            <div className="relative">
                                <span className="absolute left-2 top-2 text-xs text-gray-400">¥</span>
                                <Input 
                                    type="number" 
                                    value={car.prices.peak} 
                                    onChange={(e: any) => updateCarPrice(car.id, 'peak', parseFloat(e.target.value) || 0)}
                                    className="w-full pl-5"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 mb-0.5 ml-1">年团</span>
                            <div className="relative">
                                <span className="absolute left-2 top-2 text-xs text-gray-400">¥</span>
                                <Input 
                                    type="number" 
                                    value={car.prices.holiday} 
                                    onChange={(e: any) => updateCarPrice(car.id, 'holiday', parseFloat(e.target.value) || 0)}
                                    className="w-full pl-5"
                                />
                            </div>
                        </div>
                    </div>
                </div>
              </ListItem>
            ))}
          </div>
        )}

        {/* HOTELS TAB */}
        {activeTab === 'hotels' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-500">管理酒店名录及基础参考价。</p>
                <button onClick={addHotel} className="text-sm font-medium text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors flex items-center">
                    <Plus size={16} className="mr-1"/> 添加酒店
                </button>
             </div>
            {inventory.hotels.map(hotel => (
              <ListItem key={hotel.id} onDelete={() => deleteHotel(hotel.id)}>
                  <div className="flex-1">
                    <Input 
                        type="text" 
                        value={hotel.name} 
                        onChange={(e: any) => updateHotel(hotel.id, 'name', e.target.value)}
                        className="w-full font-medium"
                        placeholder="酒店名称"
                    />
                  </div>
                  <div className="w-32 flex items-center">
                      <span className="text-gray-400 text-xs mr-2">¥</span>
                      <Input 
                        type="number" 
                        value={hotel.baseRate} 
                        onChange={(e: any) => updateHotel(hotel.id, 'baseRate', parseFloat(e.target.value) || 0)}
                        className="w-full text-right"
                      />
                      <span className="text-xs text-gray-400 ml-2">/晚</span>
                  </div>
              </ListItem>
            ))}
          </div>
        )}

        {/* TICKETS TAB */}
        {activeTab === 'tickets' && (
          <div className="space-y-3">
             <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-500">管理景点门票价格。</p>
                <button onClick={addTicket} className="text-sm font-medium text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors flex items-center">
                    <Plus size={16} className="mr-1"/> 添加门票
                </button>
             </div>
            {inventory.tickets.map(ticket => (
              <ListItem key={ticket.id} onDelete={() => deleteTicket(ticket.id)}>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                    <Input 
                        type="text" 
                        value={ticket.name} 
                        onChange={(e: any) => updateTicket(ticket.id, 'name', e.target.value)}
                        className="flex-1 font-medium"
                        placeholder="景点名称"
                    />
                    <div className="flex space-x-2">
                        <div className="flex flex-col w-20">
                             <span className="text-[10px] text-gray-400 mb-0.5 ml-1">成人价</span>
                            <div className="relative">
                                <span className="absolute left-2 top-2 text-xs text-gray-400">¥</span>
                                <Input 
                                    type="number" 
                                    value={ticket.priceAdult} 
                                    onChange={(e: any) => updateTicket(ticket.id, 'priceAdult', parseFloat(e.target.value) || 0)}
                                    className="w-full pl-5 text-right"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col w-20">
                             <span className="text-[10px] text-gray-400 mb-0.5 ml-1">儿童价</span>
                             <div className="relative">
                                <span className="absolute left-2 top-2 text-xs text-gray-400">¥</span>
                                <Input 
                                    type="number" 
                                    value={ticket.priceChild} 
                                    onChange={(e: any) => updateTicket(ticket.id, 'priceChild', parseFloat(e.target.value) || 0)}
                                    className="w-full pl-5 text-right"
                                />
                            </div>
                        </div>
                    </div>
                </div>
              </ListItem>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryManager;
