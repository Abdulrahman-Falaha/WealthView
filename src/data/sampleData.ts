import type { Client, Holding } from '../types/portfolio';

/** All data in this app is fictional. Prices are simulated, not live market prices. */

export const AS_OF_DATE = '2026-12-21';

export const CLIENT: Client = {
  name: 'James Anderson',
  profile: 'Moderate Growth',
  status: 'Active · Review due Q1 2027',
  advisor: 'Sarah Mitchell',
  accountId: 'WV-204817',
};

export const SAMPLE_HOLDINGS: Holding[] = [
  { id: 'h1', name: 'Apple Inc.', ticker: 'AAPL', assetClass: 'Equities', sector: 'Technology', quantity: 120, avgPrice: 152.4, currentPrice: 228.5 },
  { id: 'h2', name: 'Microsoft Corp.', ticker: 'MSFT', assetClass: 'Equities', sector: 'Technology', quantity: 85, avgPrice: 310.2, currentPrice: 425.8 },
  { id: 'h3', name: 'NVIDIA Corp.', ticker: 'NVDA', assetClass: 'Equities', sector: 'Technology', quantity: 200, avgPrice: 48.75, currentPrice: 132.6 },
  { id: 'h4', name: 'Johnson & Johnson', ticker: 'JNJ', assetClass: 'Equities', sector: 'Healthcare', quantity: 60, avgPrice: 162.3, currentPrice: 154.9 },
  { id: 'h5', name: 'Vanguard Total Stock Market ETF', ticker: 'VTI', assetClass: 'ETFs', sector: 'Broad Market', quantity: 110, avgPrice: 205.1, currentPrice: 268.4 },
  { id: 'h6', name: 'Vanguard Total Intl Stock ETF', ticker: 'VXUS', assetClass: 'ETFs', sector: 'Broad Market', quantity: 150, avgPrice: 56.2, currentPrice: 61.3 },
  { id: 'h7', name: 'US Treasury Note 4.25% 2034', ticker: 'UST34', assetClass: 'Bonds', sector: 'Government', quantity: 300, avgPrice: 98.4, currentPrice: 96.75 },
  { id: 'h8', name: 'US Treasury Bond 4.50% 2044', ticker: 'UST44', assetClass: 'Bonds', sector: 'Government', quantity: 150, avgPrice: 101.2, currentPrice: 95.1 },
  { id: 'h9', name: 'USD Cash & Money Market', ticker: 'CASH', assetClass: 'Cash', sector: 'Cash', quantity: 18500, avgPrice: 1, currentPrice: 1 },
];

/**
 * Simulated month-end portfolio values, expressed relative to today's value
 * (1.0 = current value). The chart multiplies these by the live portfolio
 * total so the final point always equals the Total Portfolio Value card.
 */
export const SIMULATED_HISTORY_INDEX: { date: string; factor: number }[] = [
  { date: '2025-12-31', factor: 0.861 },
  { date: '2026-01-31', factor: 0.874 },
  { date: '2026-02-28', factor: 0.858 },
  { date: '2026-03-31', factor: 0.889 },
  { date: '2026-04-30', factor: 0.902 },
  { date: '2026-05-31', factor: 0.918 },
  { date: '2026-06-30', factor: 0.905 },
  { date: '2026-07-31', factor: 0.931 },
  { date: '2026-08-31', factor: 0.948 },
  { date: '2026-09-30', factor: 0.939 },
  { date: '2026-10-31', factor: 0.962 },
  { date: '2026-11-30', factor: 0.981 },
  { date: AS_OF_DATE, factor: 1 },
];
