import type { AssetClass } from '../types/portfolio';

/** Fixed categorical order: colour follows the asset class, never its rank. */
export const ALLOCATION_COLORS: Record<AssetClass, string> = {
  Equities: '#257de0',
  Bonds: '#f47230',
  ETFs: '#00b894',
  Cash: '#f2a600',
};
