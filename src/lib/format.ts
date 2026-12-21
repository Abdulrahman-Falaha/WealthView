const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const currencyCompact = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 });
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });

export const formatCurrency = (v: number) => currency.format(v);
export const formatCompactCurrency = (v: number) => currencyCompact.format(v);
export const formatNumber = (v: number) => number.format(v);
export const formatPct = (v: number, digits = 1) => `${v.toFixed(digits)}%`;

/** Signed values for gains/losses, e.g. "+$1,234.00" / "−$56.00". */
export const formatSignedCurrency = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${currency.format(Math.abs(v))}`;
export const formatSignedPct = (v: number, digits = 2) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(digits)}%`;

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', opts);
}

/** Tailwind text color for a signed financial value. */
export const signColor = (v: number) => (v > 0 ? 'text-emerald-600' : v < 0 ? 'text-rose-600' : 'text-slate-500');
