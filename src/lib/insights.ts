import type { Holding, Insight } from '../types/portfolio';
import { marketValue, safePct, totalPortfolioValue } from './calculations';
import { formatCurrency, formatPct } from './format';

/** Illustrative thresholds – simple rule-based checks, not a professional risk model. */
export const THRESHOLDS = {
  techConcentration: 30, // % of portfolio in Technology sector
  equityAllocation: 60, // % in individual equities
  minCash: 5, // % in cash
  singleHolding: 15, // % in any one position
};

export function generateInsights(holdings: Holding[]): Insight[] {
  const total = totalPortfolioValue(holdings);
  if (total === 0) return [];

  const sumWhere = (pred: (h: Holding) => boolean) =>
    holdings.filter(pred).reduce((s, h) => s + marketValue(h), 0);

  const techPct = safePct(sumWhere((h) => h.sector === 'Technology'), total);
  const equityPct = safePct(sumWhere((h) => h.assetClass === 'Equities'), total);
  const cashValue = sumWhere((h) => h.assetClass === 'Cash');
  const cashPct = safePct(cashValue, total);

  const largest = holdings.reduce((max, h) => (marketValue(h) > marketValue(max) ? h : max));
  const largestPct = safePct(marketValue(largest), total);

  const t = THRESHOLDS;
  return [
    {
      id: 'tech',
      title: techPct > t.techConcentration ? 'High technology concentration' : 'Technology exposure within range',
      severity: techPct > t.techConcentration ? 'warning' : 'ok',
      metric: formatPct(techPct),
      explanation: `Technology holdings make up ${formatPct(techPct)} of the portfolio (check: above ${t.techConcentration}%). A downturn in one sector would have an outsized impact.`,
    },
    {
      id: 'equity',
      title: equityPct > t.equityAllocation ? 'High equity allocation' : 'Equity allocation within range',
      severity: equityPct > t.equityAllocation ? 'warning' : 'ok',
      metric: formatPct(equityPct),
      explanation: `Individual equities are ${formatPct(equityPct)} of the portfolio (check: above ${t.equityAllocation}%), relative to a Moderate Growth profile.`,
    },
    {
      id: 'cash',
      title: cashPct < t.minCash ? 'Low cash allocation' : 'Cash buffer adequate',
      severity: cashPct < t.minCash ? 'warning' : 'ok',
      metric: formatPct(cashPct),
      explanation: `Cash is ${formatCurrency(cashValue)} (${formatPct(cashPct)}) of the portfolio (check: below ${t.minCash}%). Low cash can force selling investments to meet withdrawals.`,
    },
    {
      id: 'single',
      title: largestPct > t.singleHolding ? 'Large single-holding exposure' : 'No oversized single position',
      severity: largestPct > t.singleHolding ? 'warning' : 'ok',
      metric: formatPct(largestPct),
      explanation: `Largest position is ${largest.ticker} at ${formatCurrency(marketValue(largest))} (${formatPct(largestPct)}) (check: above ${t.singleHolding}%).`,
    },
  ];
}
