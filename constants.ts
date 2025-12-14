import { Client } from './types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Robert & Sarah Jenkins',
    age: 68,
    email: 'r.jenkins@example.com',
    phone: '(555) 123-4567',
    persona: 'Conservative Retiree',
    goals: ['Wealth Preservation', 'Estate Planning', 'Income Generation'],
    lastContactDate: '2023-10-15',
    nextMeetingDate: '2023-11-20',
    portfolio: {
      totalValue: 2450000,
      dailyChange: -1250,
      dailyChangePercent: -0.05,
      riskScore: 45,
      assetAllocation: {
        equity: 40,
        fixedIncome: 50,
        cash: 10,
        alternatives: 0
      },
      holdings: [
        { symbol: 'VTI', name: 'Vanguard Total Stock Market', shares: 2500, currentPrice: 220.50, costBasis: 150.00, sector: 'ETF', allocation: 22.5 },
        { symbol: 'BND', name: 'Vanguard Total Bond Market', shares: 8000, currentPrice: 72.30, costBasis: 80.00, sector: 'Fixed Income', allocation: 23.6 },
        { symbol: 'JNJ', name: 'Johnson & Johnson', shares: 1000, currentPrice: 155.20, costBasis: 120.00, sector: 'Healthcare', allocation: 6.3 },
        { symbol: 'PG', name: 'Procter & Gamble', shares: 800, currentPrice: 148.50, costBasis: 100.00, sector: 'Consumer Defensive', allocation: 4.8 },
        { symbol: 'AAPL', name: 'Apple Inc.', shares: 500, currentPrice: 175.00, costBasis: 45.00, sector: 'Technology', allocation: 3.5 }
      ]
    }
  },
  {
    id: 'c2',
    name: 'Michael Chen',
    age: 42,
    email: 'm.chen@techstartup.io',
    phone: '(555) 987-6543',
    persona: 'Aggressive Growth',
    goals: ['Maximize Growth', 'Tax Optimization', 'Angel Investing'],
    lastContactDate: '2023-11-01',
    portfolio: {
      totalValue: 1850000,
      dailyChange: 15400,
      dailyChangePercent: 0.84,
      riskScore: 85,
      assetAllocation: {
        equity: 85,
        fixedIncome: 5,
        cash: 5,
        alternatives: 5
      },
      holdings: [
        { symbol: 'QQQ', name: 'Invesco QQQ Trust', shares: 1500, currentPrice: 365.40, costBasis: 280.00, sector: 'ETF', allocation: 29.6 },
        { symbol: 'TSLA', name: 'Tesla Inc.', shares: 400, currentPrice: 240.50, costBasis: 180.00, sector: 'Consumer Cyclical', allocation: 5.2 },
        { symbol: 'NVDA', name: 'NVIDIA Corp', shares: 300, currentPrice: 460.10, costBasis: 150.00, sector: 'Technology', allocation: 7.4 },
        { symbol: 'BTC-USD', name: 'Bitcoin Strategy ETF', shares: 2000, currentPrice: 18.50, costBasis: 12.00, sector: 'Crypto', allocation: 2.0 },
        { symbol: 'AMZN', name: 'Amazon.com Inc', shares: 600, currentPrice: 140.20, costBasis: 100.00, sector: 'Consumer Cyclical', allocation: 4.5 }
      ]
    }
  },
  {
    id: 'c3',
    name: 'Elena Rodriguez',
    age: 55,
    email: 'elena.r@lawfirm.com',
    phone: '(555) 456-7890',
    persona: 'Balanced Accumulator',
    goals: ['Retirement Planning', 'College Funding', 'Charitable Giving'],
    lastContactDate: '2023-09-20',
    nextMeetingDate: '2023-11-15',
    portfolio: {
      totalValue: 3200000,
      dailyChange: 2100,
      dailyChangePercent: 0.07,
      riskScore: 60,
      assetAllocation: {
        equity: 60,
        fixedIncome: 30,
        cash: 10,
        alternatives: 0
      },
      holdings: [
        { symbol: 'SPY', name: 'SPDR S&P 500', shares: 3000, currentPrice: 435.50, costBasis: 350.00, sector: 'ETF', allocation: 40.8 },
        { symbol: 'AGG', name: 'iShares Core US Aggregate Bond', shares: 5000, currentPrice: 94.20, costBasis: 105.00, sector: 'Fixed Income', allocation: 14.7 },
        { symbol: 'MSFT', name: 'Microsoft Corp', shares: 800, currentPrice: 350.20, costBasis: 200.00, sector: 'Technology', allocation: 8.7 }
      ]
    }
  }
];

export const MARKET_ALERTS = [
  { id: 1, type: 'earnings', title: 'Tech Sector Earnings Week', impact: 'High', date: 'Today' },
  { id: 2, type: 'fed', title: 'FOMC Meeting Minutes', impact: 'Medium', date: 'Yesterday' },
  { id: 3, type: 'geo', title: 'Oil Price Volatility', impact: 'Medium', date: '2 days ago' }
];
