import { Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { HoldingMetrics } from '../types/portfolio';
import { formatCurrency, formatNumber, formatPct, formatSignedCurrency, formatSignedPct, signColor } from '../lib/format';
import { ALLOCATION_COLORS } from './allocationColors';
import { Card } from './Card';
import { btnPrimary, btnSecondary } from './Modal';

interface Props {
  holdings: HoldingMetrics[];
  onAdd: () => void;
  onEdit: (h: HoldingMetrics) => void;
  onDelete: (h: HoldingMetrics) => void;
  onReset: () => void;
}

const th = 'whitespace-nowrap px-3 py-2.5 text-[11px] font-medium uppercase tracking-wide text-slate-500';
const td = 'whitespace-nowrap px-3 py-3 tabular';

export function HoldingsTable({ holdings, onAdd, onEdit, onDelete, onReset }: Props) {
  const sorted = [...holdings].sort((a, b) => b.marketValue - a.marketValue);
  const totalValue = holdings.reduce((sum, h) => sum + h.marketValue, 0);

  return (
    <Card
      title="Portfolio Holdings"
      subtitle={`${holdings.length} ${holdings.length === 1 ? 'position' : 'positions'} · sorted by market value · ${formatCurrency(totalValue)} total`}
      action={
        <button className={btnPrimary} onClick={onAdd}>
          <Plus size={16} /> Add holding
        </button>
      }
    >
      {holdings.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-sm text-slate-500">This portfolio has no holdings.</p>
          <button className={btnSecondary} onClick={onReset}>
            <RotateCcw size={15} /> Restore sample portfolio
          </button>
        </div>
      ) : (
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="border-y border-slate-200 bg-slate-50">
              <tr>
                <th className={`${th} pl-5 text-left`}>Asset</th>
                <th className={`${th} text-left`}>Class</th>
                <th className={`${th} text-right`}>Quantity</th>
                <th className={`${th} text-right`}>Avg. price</th>
                <th className={`${th} text-right`}>Current price</th>
                <th className={`${th} text-right`}>Market value</th>
                <th className={`${th} text-right`}>Unrealized G/L</th>
                <th className={`${th} text-right`}>G/L %</th>
                <th className={`${th} pr-5 text-right`}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((h) => (
                <tr key={h.id} className="hover:bg-slate-50/70">
                  <td className="px-3 py-3 pl-5">
                    <p className="font-medium text-slate-900">{h.name}</p>
                    <p className="text-xs text-slate-500">
                      <span className="font-mono">{h.ticker}</span> · {h.sector} · {formatPct(h.weightPct)} of portfolio
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    <span className="inline-flex items-center gap-1.5 text-slate-700">
                      <span className="h-2 w-2 rounded-sm" style={{ background: ALLOCATION_COLORS[h.assetClass] }} />
                      {h.assetClass}
                    </span>
                  </td>
                  <td className={`${td} text-right text-slate-700`}>{formatNumber(h.quantity)}</td>
                  <td className={`${td} text-right text-slate-700`}>{formatCurrency(h.avgPrice)}</td>
                  <td className={`${td} text-right text-slate-700`}>{formatCurrency(h.currentPrice)}</td>
                  <td className={`${td} text-right font-medium text-slate-900`}>{formatCurrency(h.marketValue)}</td>
                  <td className={`${td} text-right font-medium ${signColor(h.gainLoss)}`}>{formatSignedCurrency(h.gainLoss)}</td>
                  <td className={`${td} text-right`}>
                    <span className={`rounded-md px-1.5 py-0.5 text-xs font-semibold ${h.gainLoss > 0 ? 'bg-emerald-50 text-emerald-700' : h.gainLoss < 0 ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-600'}`}>
                      {formatSignedPct(h.gainLossPct)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 pr-5 text-right">
                    <button onClick={() => onEdit(h)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy-900" aria-label={`Edit ${h.ticker}`} title="Edit">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => onDelete(h)} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" aria-label={`Delete ${h.ticker}`} title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
