import { ASSET_CLASSES } from '../types/portfolio';
import type {
  AllocationSlice,
  Holding,
  HoldingMetrics,
  PerformancePoint,
  PortfolioSummary,
} from '../types/portfolio';

/** Percentage of part over whole; returns 0 instead of NaN/Infinity when whole is 0. */
export function safePct(part: number, whole: number): number {
  return whole === 0 ? 0 : (part / whole) * 100;
}

export const marketValue = (h: Holding) => h.quantity * h.currentPrice;
export const costBasis = (h: Holding) => h.quantity * h.avgPrice;
export const unrealizedGainLoss = (h: Holding) => marketValue(h) - costBasis(h);
export const returnPct = (h: Holding) => safePct(unrealizedGainLoss(h), costBasis(h));

export function totalPortfolioValue(holdings: Holding[]): number {
  return holdings.reduce((sum, h) => sum + marketValue(h), 0);
}

export function enrichHoldings(holdings: Holding[]): HoldingMetrics[] {
  const total = totalPortfolioValue(holdings);
  return holdings.map((h) => ({
    ...h,
    marketValue: marketValue(h),
    costBasis: costBasis(h),
    gainLoss: unrealizedGainLoss(h),
    gainLossPct: returnPct(h),
    weightPct: safePct(marketValue(h), total),
  }));
}

export function assetAllocation(holdings: Holding[]): AllocationSlice[] {
  const total = totalPortfolioValue(holdings);
  return ASSET_CLASSES.map((assetClass) => {
    const value = holdings
      .filter((h) => h.assetClass === assetClass)
      .reduce((sum, h) => sum + marketValue(h), 0);
    return { assetClass, value, pct: safePct(value, total) };
  });
}

export function summarizePortfolio(holdings: Holding[]): PortfolioSummary {
  const totalValue = totalPortfolioValue(holdings);
  const totalCost = holdings.reduce((sum, h) => sum + costBasis(h), 0);
  const totalGainLoss = totalValue - totalCost;
  return {
    totalValue,
    totalCost,
    totalGainLoss,
    totalGainLossPct: safePct(totalGainLoss, totalCost),
    holdingsCount: holdings.length,
    allocation: assetAllocation(holdings),
  };
}

/** Return over a series, computed from its first and last values. */
export function periodReturn(points: PerformancePoint[]): { change: number; pct: number } {
  if (points.length < 2) return { change: 0, pct: 0 };
  const start = points[0].value;
  const end = points[points.length - 1].value;
  return { change: end - start, pct: safePct(end - start, start) };
}

/** Builds the simulated value history scaled to the current portfolio total. */
export function buildPerformanceSeries(
  index: { date: string; factor: number }[],
  currentValue: number,
): PerformancePoint[] {
  return index.map(({ date, factor }) => ({ date, value: factor * currentValue }));
}
