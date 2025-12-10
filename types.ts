
export enum PricingModel {
  PER_UNIT = 'PER_UNIT',
  PER_DAY = 'PER_DAY',
  FIXED = 'FIXED'
}

export type CarTier = 'offPeak' | 'peak' | 'holiday';

export interface Ticket {
  id: string;
  name: string;
  priceAdult: number;
  priceChild: number;
}

export interface CarPrices {
  offPeak: number; // 淡季
  peak: number;    // 旺季
  holiday: number; // 年团
}

export interface CarType {
  id: string;
  name: string;
  prices: CarPrices;
}

export interface Hotel {
  id: string;
  name: string;
  baseRate: number; // Reference price
}

export interface Inventory {
  cars: CarType[];
  hotels: Hotel[];
  tickets: Ticket[];
}

export interface HotelItem {
  id: string;
  name: string; // Manual name entry
  quantity: number; // Quantity (e.g. rooms or nights)
  price: number; // Total price for this item manually entered
  unitPrice: number; // Single unit price (hidden/implicit state) used for scaling
}

export interface QuoteRequest {
  adults: number;
  children: number;
  days: number;
  
  // Car
  selectedCarId: string | null;
  selectedCarTier: CarTier; // Track selected tier
  carPrice: number;

  // Hotels (Multiple Custom Items)
  hotelItems: HotelItem[];

  // Tickets
  selectedTickets: string[]; 

  otherExpenses: number;
  profitPerPerson: number; // Fixed profit per person instead of margin %
}

export interface CostBreakdown {
  transportation: number;
  accommodation: number;
  tickets: number;
  other: number;
  totalCost: number;
  totalPriceWithMargin: number;
  pricePerPerson: number;
}
