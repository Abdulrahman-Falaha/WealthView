import { Briefcase, Layers, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import type { ReactNode } from 'react';
import type { PortfolioSummary } from '../types/portfolio';
import { formatCurrency, formatPct, formatSignedCurrency, formatSignedPct, signColor } from '../lib/format';
import { ALLOCATION_COLORS } from './allocationColors';

function StatCard({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-slate-500">
        <p className="text-xs font-medium uppercase tracking-wide">{label}</p>
        <span className="text-slate-400">{icon}</span>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function SummaryCards({ summary }: { summary: PortfolioSummary }) {
  const { totalValue, totalCost, totalGainLoss, totalGainLossPct, holdingsCount, allocation } = summary;
  const assetClassesHeld = allocation.filter((a) => a.value > 0).length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total Portfolio Value" icon={<Wallet size={18} />}>
        <p className="tabular text-2xl font-semibold text-slate-900">{formatCurrency(totalValue)}</p>
        <p className="mt-1 text-xs text-slate-500">Cost basis {formatCurrency(totalCost)}</p>
      </StatCard>

      <StatCard label="Total Gain / Loss" icon={totalGainLoss < 0 ? <TrendingDown size={18} /> : <TrendingUp size={18} />}>
        <p className={`tabular text-2xl font-semibold ${signColor(totalGainLoss)}`}>{formatSignedCurrency(totalGainLoss)}</p>
        <p className={`tabular mt-1 text-xs font-medium ${signColor(totalGainLoss)}`}>{formatSignedPct(totalGainLossPct)} unrealized</p>
      </StatCard>

      <StatCard label="Number of Holdings" icon={<Briefcase size={18} />}>
        <p className="tabular text-2xl font-semibold text-slate-900">{holdingsCount}</p>
        <p className="mt-1 text-xs text-slate-500">Across {assetClassesHeld} asset {assetClassesHeld === 1 ? 'class' : 'classes'}</p>
      </StatCard>

      <StatCard label="Asset Allocation" icon={<Layers size={18} />}>
        {totalValue > 0 ? (
          <>
            <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-slate-100">
              {allocation.filter((a) => a.pct > 0).map((a) => (
                <div key={a.assetClass} style={{ width: `${a.pct}%`, background: ALLOCATION_COLORS[a.assetClass] }} title={`${a.assetClass} ${formatPct(a.pct)}`} />
              ))}
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
              {allocation.map((a) => (
                <div key={a.assetClass} className="flex items-center justify-between">
                  <dt className="flex items-center gap-1.5 text-slate-600">
                    <span className="h-2 w-2 rounded-sm" style={{ background: ALLOCATION_COLORS[a.assetClass] }} />
                    {a.assetClass}
                  </dt>
                  <dd className="tabular font-medium text-slate-900">{formatPct(a.pct)}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="text-sm text-slate-500">No holdings</p>
        )}
      </StatCard>
    </div>
  );
}
