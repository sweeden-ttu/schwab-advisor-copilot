export interface Holding {
  symbol: string;
  name: string;
  shares: number;
  currentPrice: number;
  costBasis: number;
  sector: string;
  allocation: number; // percentage 0-100
}

export interface Portfolio {
  totalValue: number;
  dailyChange: number;
  dailyChangePercent: number;
  holdings: Holding[];
  riskScore: number; // 1-100
  assetAllocation: {
    equity: number;
    fixedIncome: number;
    cash: number;
    alternatives: number;
  };
}

export interface Client {
  id: string;
  name: string;
  age: number;
  email: string;
  phone: string;
  persona: string; // e.g., "Conservative Retiree", "Aggressive Growth"
  goals: string[];
  portfolio: Portfolio;
  lastContactDate: string;
  nextMeetingDate?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  sources?: Array<{
    title: string;
    url: string;
  }>;
}

export type View = 'dashboard' | 'insights' | 'research' | 'meeting';
