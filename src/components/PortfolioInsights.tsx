import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { Insight } from '../types/portfolio';
import { THRESHOLDS } from '../lib/insights';
import { Card } from './Card';

export function PortfolioInsights({ insights }: { insights: Insight[] }) {
  const warnings = insights.filter((i) => i.severity === 'warning').length;

  return (
    <Card
      title="Portfolio Insights"
      subtitle={insights.length ? `${warnings} of ${insights.length} checks flagged` : undefined}
      className="h-full"
    >
      {insights.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">Insights appear once the portfolio has holdings.</p>
      ) : (
        <ul className="space-y-3">
          {insights.map((i) => {
            const warn = i.severity === 'warning';
            return (
              <li key={i.id} className={`flex gap-3 rounded-lg border p-3 ${warn ? 'border-amber-200 bg-amber-50/60' : 'border-slate-200 bg-slate-50/60'}`}>
                {warn ? <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" /> : <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-slate-900">
                      <span className="sr-only">{warn ? 'Warning: ' : 'OK: '}</span>
                      {i.title}
                    </p>
                    <span className={`tabular shrink-0 rounded-md px-1.5 py-0.5 text-xs font-semibold ${warn ? 'bg-amber-100 text-amber-800' : 'bg-emerald-50 text-emerald-700'}`}>{i.metric}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{i.explanation}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-4 flex gap-1.5 text-[11px] leading-relaxed text-slate-500">
        <Info size={13} className="mt-px shrink-0" />
        Thresholds: technology &gt; {THRESHOLDS.techConcentration}%, equities &gt; {THRESHOLDS.equityAllocation}%, cash &lt; {THRESHOLDS.minCash}%, single holding &gt; {THRESHOLDS.singleHolding}% of portfolio value.
      </p>
    </Card>
  );
}
