export const ASSET_CLASSES = ['Equities', 'Bonds', 'ETFs', 'Cash'] as const;
export type AssetClass = (typeof ASSET_CLASSES)[number];

export const SECTORS = [
  'Technology',
  'Healthcare',
  'Financials',
  'Consumer',
  'Energy',
  'Broad Market',
  'Government',
  'Cash',
] as const;
export type Sector = (typeof SECTORS)[number];

/** A position as stored – only raw inputs, never derived values. */
export interface Holding {
  id: string;
  name: string;
  ticker: string;
  assetClass: AssetClass;
  sector: Sector;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
}

/** Holding enriched with derived metrics. */
export interface HoldingMetrics extends Holding {
  marketValue: number;
  costBasis: number;
  gainLoss: number;
  gainLossPct: number;
  weightPct: number;
}

export interface AllocationSlice {
  assetClass: AssetClass;
  value: number;
  pct: number;
}

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPct: number;
  holdingsCount: number;
  allocation: AllocationSlice[];
}

export interface Client {
  name: string;
  profile: string;
  status: string;
  advisor: string;
  accountId: string;
}

export interface PerformancePoint {
  date: string; // ISO yyyy-mm-dd
  value: number;
}

export type InsightSeverity = 'warning' | 'ok';

export interface Insight {
  id: string;
  title: string;
  severity: InsightSeverity;
  metric: string;
  explanation: string;
}
